(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="174",ed=0,ol=1,nd=2,Rh=1,zh=2,Kn=3,vi=0,tn=1,de=2,fi=0,hs=1,rl=2,al=3,cl=4,id=5,Pi=100,sd=101,od=102,rd=103,ad=104,cd=200,ld=201,hd=202,ud=203,ba=204,Ta=205,dd=206,fd=207,pd=208,md=209,gd=210,xd=211,yd=212,vd=213,_d=214,Ea=0,Aa=1,Ca=2,ms=3,Ra=4,za=5,Pa=6,La=7,Ph=0,Md=1,wd=2,pi=0,Sd=1,bd=2,Td=3,Lh=4,Ed=5,Ad=6,Cd=7,Ih=300,gs=301,xs=302,Ia=303,Da=304,_r=306,ln=1e3,di=1001,Ua=1002,Ln=1003,Rd=1004,Mo=1005,Nn=1006,Dr=1007,Fi=1008,ni=1009,Dh=1010,Uh=1011,to=1012,Mc=1013,Oi=1014,jn=1015,lo=1016,wc=1017,Sc=1018,ys=1020,Nh=35902,Fh=1021,Oh=1022,Pn=1023,Bh=1024,kh=1025,us=1026,vs=1027,Gh=1028,bc=1029,Vh=1030,Tc=1031,Ec=1033,Qo=33776,tr=33777,er=33778,nr=33779,Na=35840,Fa=35841,Oa=35842,Ba=35843,ka=36196,Ga=37492,Va=37496,Ha=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ka=37814,$a=37815,Ja=37816,ja=37817,Qa=37818,tc=37819,ec=37820,nc=37821,ir=36492,ic=36494,sc=36495,Hh=36283,oc=36284,rc=36285,ac=36286,zd=3200,Pd=3201,Wh=0,Ld=1,ui="",ze="srgb",_s="srgb-linear",ar="linear",ye="srgb",Hi=7680,ll=519,Id=512,Dd=513,Ud=514,Xh=515,Nd=516,Fd=517,Od=518,Bd=519,hl=35044,ul="300 es",Qn=2e3,cr=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const $s=Math.PI/180,eo=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ac(i,t){return(i%t+t)%t}function kd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gd(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Vd(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function Hd(i,t=1){return t-Math.abs(Ac(i,t*2)-t)}function Wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yd(i,t){return i+Math.random()*(t-i)}function Zd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(dl=i);let t=dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*$s}function Jd(i){return i*eo}function jd(i){return(i&i-1)===0&&i!==0}function Qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ef(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),u=r((t-n)/2),g=o((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*g,a*l);break;case"YXY":i.set(c*g,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*g,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const cc={DEG2RAD:$s,RAD2DEG:eo,generateUUID:Gi,clamp:oe,euclideanModulo:Ac,mapLinear:kd,inverseLerp:Gd,lerp:Js,damp:Vd,pingpong:Hd,smoothstep:Wd,smootherstep:Xd,randInt:qd,randFloat:Yd,randFloatSpread:Zd,seededRandom:Kd,degToRad:$d,radToDeg:Jd,isPowerOfTwo:jd,ceilPowerOfTwo:Qd,floorPowerOfTwo:tf,setQuaternionFromProperEuler:ef,normalize:je,denormalize:as};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,o,r,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],g=n[5],m=n[8],x=s[0],f=s[3],p=s[6],_=s[1],v=s[4],y=s[7],A=s[2],C=s[5],R=s[8];return o[0]=r*x+a*_+c*A,o[3]=r*f+a*v+c*C,o[6]=r*p+a*y+c*R,o[1]=l*x+h*_+d*A,o[4]=l*f+h*v+d*C,o[7]=l*p+h*y+d*R,o[2]=u*x+g*_+m*A,o[5]=u*f+g*v+m*C,o[8]=u*p+g*y+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,u=a*c-h*o,g=l*o-r*c,m=e*d+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ur=new ee;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){const i=lr("canvas");return i.style.display="block",i}const fl={};function Ci(i){i in fl||(fl[i]=!0,console.warn(i))}function sf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ye&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?ar:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const ue=af();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class cf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=lr("canvas")),Wi.width=t.width,Wi.height=t.height;const n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ei(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Nr(s[r].image)):o.push(Nr(s[r]))}else o=Nr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class en extends bs{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=di,s=di,o=Nn,r=Fi,a=Pn,c=ni,l=en.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Gi(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ih;en.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],g=c[5],m=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(g+1)/2,A=(p+1)/2,C=(h+u)/4,R=(d+x)/4,z=(m+f)/4;return v>y&&v>A?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=C/n,o=R/n):y>A?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=z/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=R/o,s=z/o),this.set(n,s,o,e),this}let _=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yh extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=o[r+0],g=o[r+1],m=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=g,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==g||h!==m){let f=1-a;const p=c*u+l*g+h*m+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),C=Math.atan2(A,p*_);f=Math.sin(f*C)/A,a=Math.sin(a*C)/A}const y=a*_;if(c=c*f+u*y,l=l*f+g*y,h=h*f+m*y,d=d*f+x*y,f===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],u=o[r+1],g=o[r+2],m=o[r+3];return t[e]=a*m+h*d+c*g-l*u,t[e+1]=c*m+h*u+l*d-a*g,t[e+2]=l*m+h*g+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),u=c(n/2),g=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=u*h*d+l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d-u*g*m;break;case"YXZ":this._x=u*h*d+l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d+u*g*m;break;case"ZXY":this._x=u*h*d-l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d-u*g*m;break;case"ZYX":this._x=u*h*d-l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d+u*g*m;break;case"YZX":this._x=u*h*d+l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d-u*g*m;break;case"XZY":this._x=u*h*d-l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d+u*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(o-l)*g,this._z=(r-s)*g}else if(n>a&&n>d){const g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(o+l)/g}else if(a>d){const g=2*Math.sqrt(1+a-n-d);this._w=(o-l)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(c+h)/g}else{const g=2*Math.sqrt(1+d-n-a);this._w=(r-s)/g,this._x=(o+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const g=1-e;return this._w=g*r+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fr.copy(this).projectOnVector(t),this.sub(Fr)}reflect(t){return this.sub(Fr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fr=new L,gl=new mi;class ho{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,An):An.fromBufferAttribute(o,r),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),So.subVectors(this.max,Is),Xi.subVectors(t.a,Is),qi.subVectors(t.b,Is),Yi.subVectors(t.c,Is),oi.subVectors(qi,Xi),ri.subVectors(Yi,qi),wi.subVectors(Xi,Yi);let e=[0,-oi.z,oi.y,0,-ri.z,ri.y,0,-wi.z,wi.y,oi.z,0,-oi.x,ri.z,0,-ri.x,wi.z,0,-wi.x,-oi.y,oi.x,0,-ri.y,ri.x,0,-wi.y,wi.x,0];return!Or(e,Xi,qi,Yi,So)||(e=[1,0,0,0,1,0,0,0,1],!Or(e,Xi,qi,Yi,So))?!1:(bo.crossVectors(oi,ri),e=[bo.x,bo.y,bo.z],Or(e,Xi,qi,Yi,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new L,new L,new L,new L,new L,new L,new L,new L],An=new L,wo=new ho,Xi=new L,qi=new L,Yi=new L,oi=new L,ri=new L,wi=new L,Is=new L,So=new L,bo=new L,Si=new L;function Or(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Si.fromArray(i,o);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ff=new ho,Ds=new L,Br=new L;class Mr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Br)),this.expandByPoint(Ds.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new L,kr=new L,To=new L,ai=new L,Gr=new L,Eo=new L,Vr=new L;class Zh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kr.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(kr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(To),a=ai.dot(this.direction),c=-ai.dot(To),l=ai.lengthSq(),h=Math.abs(1-r*r);let d,u,g,m;if(h>0)if(d=r*c-a,u=r*a-c,m=o*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,g=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;else u=-o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-c),o),g=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-o,-c),o),g=u*(u+2*c)+l):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-c),o),g=-d*d+u*(u+2*c)+l);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kr).addScaledVector(To,u),g}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,o){Gr.subVectors(e,t),Eo.subVectors(n,t),Vr.crossVectors(Gr,Eo);let r=this.direction.dot(Vr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ai.subVectors(this.origin,t);const c=a*this.direction.dot(Eo.crossVectors(ai,Eo));if(c<0)return null;const l=a*this.direction.dot(Gr.cross(ai));if(l<0||c+l>r)return null;const h=-a*ai.dot(Vr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f)}set(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=g,p[7]=m,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),o=1/Zi.setFromMatrixColumn(t,1).length(),r=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,g=r*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+g*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,g=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-g,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=g*a-m,e[6]=x+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,g=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-r*d,e[8]=m+g*a,e[1]=g+m*a,e[5]=r*h,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,g=r*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-g,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=g*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+g,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=r*h,e[9]=g*d-m,e[2]=m*d-g,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ci.crossVectors(n,un),ci.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ci.crossVectors(n,un)),ci.normalize(),Ao.crossVectors(un,ci),s[0]=ci.x,s[4]=Ao.x,s[8]=un.x,s[1]=ci.y,s[5]=Ao.y,s[9]=un.y,s[2]=ci.z,s[6]=Ao.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],g=n[13],m=n[2],x=n[6],f=n[10],p=n[14],_=n[3],v=n[7],y=n[11],A=n[15],C=s[0],R=s[4],z=s[8],S=s[12],M=s[1],T=s[5],N=s[9],U=s[13],V=s[2],q=s[6],Y=s[10],j=s[14],O=s[3],G=s[7],K=s[11],st=s[15];return o[0]=r*C+a*M+c*V+l*O,o[4]=r*R+a*T+c*q+l*G,o[8]=r*z+a*N+c*Y+l*K,o[12]=r*S+a*U+c*j+l*st,o[1]=h*C+d*M+u*V+g*O,o[5]=h*R+d*T+u*q+g*G,o[9]=h*z+d*N+u*Y+g*K,o[13]=h*S+d*U+u*j+g*st,o[2]=m*C+x*M+f*V+p*O,o[6]=m*R+x*T+f*q+p*G,o[10]=m*z+x*N+f*Y+p*K,o[14]=m*S+x*U+f*j+p*st,o[3]=_*C+v*M+y*V+A*O,o[7]=_*R+v*T+y*q+A*G,o[11]=_*z+v*N+y*Y+A*K,o[15]=_*S+v*U+y*j+A*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],g=t[14],m=t[3],x=t[7],f=t[11],p=t[15];return m*(+o*c*d-s*l*d-o*a*u+n*l*u+s*a*g-n*c*g)+x*(+e*c*g-e*l*u+o*r*u-s*r*g+s*l*h-o*c*h)+f*(+e*l*d-e*a*g-o*r*d+n*r*g+o*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*r*d-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],g=t[11],m=t[12],x=t[13],f=t[14],p=t[15],_=d*f*l-x*u*l+x*c*g-a*f*g-d*c*p+a*u*p,v=m*u*l-h*f*l-m*c*g+r*f*g+h*c*p-r*u*p,y=h*x*l-m*d*l+m*a*g-r*x*g-h*a*p+r*d*p,A=m*d*c-h*x*c-m*a*u+r*x*u+h*a*f-r*d*f,C=e*_+n*v+s*y+o*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=_*R,t[1]=(x*u*o-d*f*o-x*s*g+n*f*g+d*s*p-n*u*p)*R,t[2]=(a*f*o-x*c*o+x*s*l-n*f*l-a*s*p+n*c*p)*R,t[3]=(d*c*o-a*u*o-d*s*l+n*u*l+a*s*g-n*c*g)*R,t[4]=v*R,t[5]=(h*f*o-m*u*o+m*s*g-e*f*g-h*s*p+e*u*p)*R,t[6]=(m*c*o-r*f*o-m*s*l+e*f*l+r*s*p-e*c*p)*R,t[7]=(r*u*o-h*c*o+h*s*l-e*u*l-r*s*g+e*c*g)*R,t[8]=y*R,t[9]=(m*d*o-h*x*o-m*n*g+e*x*g+h*n*p-e*d*p)*R,t[10]=(r*x*o-m*a*o+m*n*l-e*x*l-r*n*p+e*a*p)*R,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*g-e*a*g)*R,t[12]=A*R,t[13]=(h*x*s-m*d*s+m*n*u-e*x*u-h*n*f+e*d*f)*R,t[14]=(m*a*s-r*x*s-m*n*c+e*x*c+r*n*f-e*a*f)*R,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*u+e*a*u)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,u=o*l,g=o*h,m=o*d,x=r*h,f=r*d,p=a*d,_=c*l,v=c*h,y=c*d,A=n.x,C=n.y,R=n.z;return s[0]=(1-(x+p))*A,s[1]=(g+y)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(g-y)*C,s[5]=(1-(u+p))*C,s[6]=(f+_)*C,s[7]=0,s[8]=(m+v)*R,s[9]=(f-_)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Zi.set(s[0],s[1],s[2]).length();const r=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/o,h=1/r,d=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Qn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let g,m;if(a===Qn)g=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===cr)g=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Qn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),u=(e+t)*l,g=(n+s)*h;let m,x;if(a===Qn)m=(r+o)*d,x=-2*d;else if(a===cr)m=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new L,Cn=new we,pf=new L(0,0,0),mf=new L(1,1,1),ci=new L,Ao=new L,un=new L,xl=new we,yl=new mi;class Bn{constructor(t=0,e=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const vl=new L,Ki=new mi,qn=new we,Co=new L,Us=new L,xf=new L,yf=new mi,_l=new L(1,0,0),Ml=new L(0,1,0),wl=new L(0,0,1),Sl={type:"added"},vf={type:"removed"},$i={type:"childadded",child:null},Hr={type:"childremoved",child:null};class Ge extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new L,e=new Bn,n=new mi,s=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ee}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Us,Co,this.up):qn.lookAt(Co,Us,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(qn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),g=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new L(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new L,Yn=new L,Wr=new L,Zn=new L,Ji=new L,ji=new L,bl=new L,Xr=new L,qr=new L,Yr=new L,Zr=new ve,Kr=new ve,$r=new ve;class zn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Rn.subVectors(s,e),Yn.subVectors(n,e),Wr.subVectors(t,e);const r=Rn.dot(Rn),a=Rn.dot(Yn),c=Rn.dot(Wr),l=Yn.dot(Yn),h=Yn.dot(Wr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,g=(l*c-a*h)*u,m=(r*h-a*c)*u;return o.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Zn.x),c.addScaledVector(r,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Zr.setScalar(0),Kr.setScalar(0),$r.setScalar(0),Zr.fromBufferAttribute(t,e),Kr.fromBufferAttribute(t,n),$r.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Zr,o.x),r.addScaledVector(Kr,o.y),r.addScaledVector($r,o.z),r}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Yn.subVectors(t,e),Rn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return zn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ji.subVectors(s,n),ji.subVectors(o,n),Xr.subVectors(t,n);const c=Ji.dot(Xr),l=ji.dot(Xr);if(c<=0&&l<=0)return e.copy(n);qr.subVectors(t,s);const h=Ji.dot(qr),d=ji.dot(qr);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ji,r);Yr.subVectors(t,o);const g=Ji.dot(Yr),m=ji.dot(Yr);if(m>=0&&g<=m)return e.copy(o);const x=g*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ji,a);const f=h*m-g*d;if(f<=0&&d-h>=0&&g-m>=0)return bl.subVectors(o,s),a=(d-h)/(d-h+(g-m)),e.copy(s).addScaledVector(bl,a);const p=1/(f+x+u);return r=x*p,a=u*p,e.copy(n).addScaledVector(Ji,r).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Ac(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Jr(r,o,t+1/3),this.g=Jr(r,o,t),this.b=Jr(r,o,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=$h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ue.fromWorkingColorSpace(Ze.copy(this),t),Math.round(oe(Ze.r*255,0,255))*65536+Math.round(oe(Ze.g*255,0,255))*256+Math.round(oe(Ze.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,o=Ze.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ze){ue.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ro);const n=Js(li.h,Ro.h,e),s=Js(li.s,Ro.s,e),o=Js(li.l,Ro.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Gt;Gt.NAMES=$h;let _f=0;class Ts extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=hs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ta,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qt extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new L,zo=new _t;let Mf=0;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),o=je(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}}class Jh extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wf=0;const vn=new we,jr=new Ge,Qi=new L,dn=new ho,Ns=new ho,ke=new L;class Ve extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?jh:Jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ee().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(dn.min,Ns.min),dn.expandByPoint(ke),ke.addVectors(dn.max,Ns.max),dn.expandByPoint(ke)):(dn.expandByPoint(Ns.min),dn.expandByPoint(Ns.max))}dn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)ke.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),ke.add(Qi)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new L,c[z]=new L;const l=new L,h=new L,d=new L,u=new _t,g=new _t,m=new _t,x=new L,f=new L;function p(z,S,M){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(o,z),g.fromBufferAttribute(o,S),m.fromBufferAttribute(o,M),h.sub(l),d.sub(l),g.sub(u),m.sub(u);const T=1/(g.x*m.y-m.x*g.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(T),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(T),a[z].add(x),a[S].add(x),a[M].add(x),c[z].add(f),c[S].add(f),c[M].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let z=0,S=_.length;z<S;++z){const M=_[z],T=M.start,N=M.count;for(let U=T,V=T+N;U<V;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new L,y=new L,A=new L,C=new L;function R(z){A.fromBufferAttribute(s,z),C.copy(A);const S=a[z];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(C,S);const T=y.dot(c[z])<0?-1:1;r.setXYZW(z,v.x,v.y,v.z,T)}for(let z=0,S=_.length;z<S;++z){const M=_[z],T=M.start,N=M.count;for(let U=T,V=T+N;U<V;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,g=t.count;u<g;u+=3){const m=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let g=0,m=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[g++]}return new wn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tl=new we,bi=new Zh,Po=new Mr,El=new L,Lo=new L,Io=new L,Do=new L,Qr=new L,Uo=new L,Al=new L,No=new L;class D extends Ge{constructor(t=new Ve,e=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Uo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Qr.fromBufferAttribute(d,t),r?Uo.addScaledVector(Qr,h):Uo.addScaledVector(Qr.sub(e),h))}e.add(Uo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(o),bi.copy(t.ray).recast(t.near),!(Po.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Po,El)===null||bi.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(Tl.copy(o).invert(),bi.copy(t.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,g=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const f=u[m],p=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,A=v;y<A;y+=3){const C=a.getX(y),R=a.getX(y+1),z=a.getX(y+2);s=Fo(this,p,t,n,l,h,d,C,R,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let f=m,p=x;f<p;f+=3){const _=a.getX(f),v=a.getX(f+1),y=a.getX(f+2);s=Fo(this,r,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const f=u[m],p=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,A=v;y<A;y+=3){const C=y,R=y+1,z=y+2;s=Fo(this,p,t,n,l,h,d,C,R,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let f=m,p=x;f<p;f+=3){const _=f,v=f+1,y=f+2;s=Fo(this,r,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Sf(i,t,e,n,s,o,r,a){let c;if(t.side===tn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===vi,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function Fo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Lo),i.getVertexPosition(c,Io),i.getVertexPosition(l,Do);const h=Sf(i,t,e,n,Lo,Io,Do,Al);if(h){const d=new L;zn.getBarycoord(Al,Lo,Io,Do,d),s&&(h.uv=zn.getInterpolatedAttribute(s,a,c,l,d,new _t)),o&&(h.uv1=zn.getInterpolatedAttribute(o,a,c,l,d,new _t)),r&&(h.normal=zn.getInterpolatedAttribute(r,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};zn.getNormal(Lo,Io,Do,u.normal),h.face=u,h.barycoord=d}return h}class Lt extends Ve{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,g=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function m(x,f,p,_,v,y,A,C,R,z,S){const M=y/R,T=A/z,N=y/2,U=A/2,V=C/2,q=R+1,Y=z+1;let j=0,O=0;const G=new L;for(let K=0;K<Y;K++){const st=K*T-U;for(let lt=0;lt<q;lt++){const tt=lt*M-N;G[x]=tt*_,G[f]=st*v,G[p]=V,l.push(G.x,G.y,G.z),G[x]=0,G[f]=0,G[p]=C>0?1:-1,h.push(G.x,G.y,G.z),d.push(lt/R),d.push(1-K/z),j+=1}}for(let K=0;K<z;K++)for(let st=0;st<R;st++){const lt=u+st+q*K,tt=u+st+q*(K+1),W=u+(st+1)+q*(K+1),nt=u+(st+1)+q*K;c.push(lt,tt,nt),c.push(tt,W,nt),O+=6}a.addGroup(g,O,S),g+=O,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function bf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Tf={clone:Ms,merge:Qe};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tu extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new L,Cl=new _t,Rl=new _t;class fn extends tu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Rl),e.subVectors(Rl,Cl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class Cf extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(ts,es,t,e);s.layers=this.layers,this.add(s);const o=new fn(ts,es,t,e);o.layers=this.layers,this.add(o);const r=new fn(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new fn(ts,es,t,e);a.layers=this.layers,this.add(a);const c=new fn(ts,es,t,e);c.layers=this.layers,this.add(c);const l=new fn(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class eu extends en{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rf extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),o=new kn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:fi});o.uniforms.tEquirect.value=e;const r=new D(s,o),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Nn),new Cf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Mt extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zf={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,m=.005;l.inputState.pinching&&u>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Rc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new Rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Pf extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ea=new L,Lf=new L,If=new ee;class Ri{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ea.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||If.getNormalMatrix(t),s=this.coplanarPoint(ea).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Mr,Oo=new L;class zc{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,o=new Ri,r=new Ri){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],g=s[8],m=s[9],x=s[10],f=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-o,u-l,f-g,y-p).normalize(),n[1].setComponents(c+o,u+l,f+g,y+p).normalize(),n[2].setComponents(c+r,u+h,f+m,y+_).normalize(),n[3].setComponents(c-r,u-h,f-m,y-_).normalize(),n[4].setComponents(c-a,u-d,f-x,y-v).normalize(),e===Qn)n[5].setComponents(c+a,u+d,f+x,y+v).normalize();else if(e===cr)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pc extends Ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const hr=new L,ur=new L,zl=new we,Fs=new Zh,Bo=new Mr,na=new L,Pl=new L;class nu extends Ge{constructor(t=new Ve,e=new Pc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)hr.fromBufferAttribute(e,s-1),ur.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hr.distanceTo(ur);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=o,t.ray.intersectsSphere(Bo)===!1)return;zl.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(zl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const g=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const p=h.getX(x),_=h.getX(x+1),v=ko(this,t,Fs,c,p,_,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(m-1),f=h.getX(g),p=ko(this,t,Fs,c,x,f,m-1);p&&e.push(p)}}else{const g=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const p=ko(this,t,Fs,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ko(this,t,Fs,c,m-1,g,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ko(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(hr.fromBufferAttribute(a,s),ur.fromBufferAttribute(a,o),e.distanceSqToSegment(hr,ur,na,Pl)>n)return;na.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(na);if(!(l<t.near||l>t.far))return{distance:l,point:Pl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Ll=new L,Il=new L;class Df extends nu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Ll.fromBufferAttribute(e,s),Il.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ll.distanceTo(Il);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mn extends en{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class iu extends en{constructor(t,e,n,s,o,r,a,c,l,h=us){if(h!==us&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Oi),n===void 0&&h===vs&&(n=ys),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,g=(r-h)/u;return(s+g)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new _t:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],o=[],r=[],a=new L,c=new we;for(let g=0;g<=t;g++){const m=g/t;s[g]=this.getTangentAt(m,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let g=1;g<=t;g++){if(o[g]=o[g-1].clone(),r[g]=r[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(oe(s[g-1].dot(s[g]),-1,1));o[g].applyMatrix4(c.makeRotationAxis(a,m))}r[g].crossVectors(s[g],o[g])}if(e===!0){let g=Math.acos(oe(o[0].dot(o[t]),-1,1));g/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(g=-g);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],g*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lc extends Vn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,g=l-this.aY;c=u*h-g*d+this.aX,l=u*d+g*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uf extends Lc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,g=(a-r)/h-(c-r)/(h+d)+(c-a)/d;u*=h,g*=h,s(r,a,u,g)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Go=new L,ia=new Ic,sa=new Ic,oa=new Ic;class Nf extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);const d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Go.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(u),g),f=Math.pow(u.distanceToSquared(h),g);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),ia.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,f),sa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,f),oa.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,f)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),sa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),oa.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ia.calc(c),sa.calc(c),oa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Ff(i,t){const e=1-i;return e*e*t}function Of(i,t){return 2*(1-i)*i*t}function Bf(i,t){return i*i*t}function js(i,t,e,n){return Ff(i,t)+Of(i,e)+Bf(i,n)}function kf(i,t){const e=1-i;return e*e*e*t}function Gf(i,t){const e=1-i;return 3*e*e*i*t}function Vf(i,t){return 3*(1-i)*i*i*t}function Hf(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return kf(i,t)+Gf(i,e)+Vf(i,n)+Hf(i,s)}class su extends Vn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qs(t,s.x,o.x,r.x,a.x),Qs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends Vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qs(t,s.x,o.x,r.x,a.x),Qs(t,s.y,o.y,r.y,a.y),Qs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ou extends Vn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends Vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends Vn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(js(t,s.x,o.x,r.x),js(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends Vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(js(t,s.x,o.x,r.x),js(t,s.y,o.y,r.y),js(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Dl(a,c.x,l.x,h.x,d.x),Dl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:Uf,CatmullRomCurve3:Nf,CubicBezierCurve:su,CubicBezierCurve3:Wf,EllipseCurve:Lc,LineCurve:ou,LineCurve3:Xf,QuadraticBezierCurve:ru,QuadraticBezierCurve3:qf,SplineCurve:au});class Yf extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this}}class dr extends Yf{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ou(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ru(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new su(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Lc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class On extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new L,h=new _t;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const g=n+d/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends Ve{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],u=[],g=[];let m=0;const x=[],f=n/2;let p=0;_(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(g,2));function _(){const y=new L,A=new L;let C=0;const R=(e-t)/n;for(let z=0;z<=o;z++){const S=[],M=z/o,T=M*(e-t)+t;for(let N=0;N<=s;N++){const U=N/s,V=U*c+a,q=Math.sin(V),Y=Math.cos(V);A.x=T*q,A.y=-M*n+f,A.z=T*Y,d.push(A.x,A.y,A.z),y.set(q,R,Y).normalize(),u.push(y.x,y.y,y.z),g.push(U,1-M),S.push(m++)}x.push(S)}for(let z=0;z<s;z++)for(let S=0;S<o;S++){const M=x[S][z],T=x[S+1][z],N=x[S+1][z+1],U=x[S][z+1];(t>0||S!==0)&&(h.push(M,T,U),C+=3),(e>0||S!==o-1)&&(h.push(T,N,U),C+=3)}l.addGroup(p,C,0),p+=C}function v(y){const A=m,C=new _t,R=new L;let z=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*M,0),u.push(0,M,0),g.push(.5,.5),m++;const T=m;for(let N=0;N<=s;N++){const V=N/s*c+a,q=Math.cos(V),Y=Math.sin(V);R.x=S*Y,R.y=f*M,R.z=S*q,d.push(R.x,R.y,R.z),u.push(0,M,0),C.x=q*.5+.5,C.y=Y*.5*M+.5,g.push(C.x,C.y),m++}for(let N=0;N<s;N++){const U=A+N,V=T+N;y===!0?h.push(V,V+1,U):h.push(V+1,V,U),z+=3}l.addGroup(p,z,y===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn extends Vt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class uo extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(o.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new L,y=new L,A=new L;for(let C=0;C<e.length;C+=3)g(e[C+0],v),g(e[C+1],y),g(e[C+2],A),c(v,y,A,_)}function c(_,v,y,A){const C=A+1,R=[];for(let z=0;z<=C;z++){R[z]=[];const S=_.clone().lerp(y,z/C),M=v.clone().lerp(y,z/C),T=C-z;for(let N=0;N<=T;N++)N===0&&z===C?R[z][N]=S:R[z][N]=S.clone().lerp(M,N/T)}for(let z=0;z<C;z++)for(let S=0;S<2*(C-z)-1;S++){const M=Math.floor(S/2);S%2===0?(u(R[z][M+1]),u(R[z+1][M]),u(R[z][M])):(u(R[z][M+1]),u(R[z+1][M+1]),u(R[z+1][M]))}}function l(_){const v=new L;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(_),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){const _=new L;for(let v=0;v<o.length;v+=3){_.x=o[v+0],_.y=o[v+1],_.z=o[v+2];const y=f(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;r.push(y,1-A)}m(),d()}function d(){for(let _=0;_<r.length;_+=6){const v=r[_+0],y=r[_+2],A=r[_+4],C=Math.max(v,y,A),R=Math.min(v,y,A);C>.9&&R<.1&&(v<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),A<.2&&(r[_+4]+=1))}}function u(_){o.push(_.x,_.y,_.z)}function g(_,v){const y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){const _=new L,v=new L,y=new L,A=new L,C=new _t,R=new _t,z=new _t;for(let S=0,M=0;S<o.length;S+=9,M+=6){_.set(o[S+0],o[S+1],o[S+2]),v.set(o[S+3],o[S+4],o[S+5]),y.set(o[S+6],o[S+7],o[S+8]),C.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),z.set(r[M+4],r[M+5]),A.copy(_).add(v).add(y).divideScalar(3);const T=f(A);x(C,M+0,_,T),x(R,M+2,v,T),x(z,M+4,y,T)}}function x(_,v,y,A){A<0&&_.x===1&&(r[v]=_.x-1),y.x===0&&y.z===0&&(r[v]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uo(t.vertices,t.indices,t.radius,t.details)}}class Es extends uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Es(t.radius,t.detail)}}class As extends dr{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dr().fromJSON(s))}return this}}class Zf{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=cu(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,d,u,g,m;if(s&&(r=Qf(t,e,r,n)),t.length>80*n){c=h=t[0],l=d=t[1];for(let x=n;x<o;x+=n)u=t[x],g=t[x+1],u<c&&(c=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g);m=Math.max(h-c,d-l),m=m!==0?32767/m:0}return no(r,a,n,c,l,m,0),a}}function cu(i,t,e,n,s){let o,r;if(s===hp(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Ul(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Ul(o,i[o],i[o+1],r);return r&&wr(r,r.next)&&(so(r),r=r.next),r}function ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Ae(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,o,r){if(!i)return;!r&&o&&sp(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?$f(i,n,s,o):Kf(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),so(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Jf(ki(i),t,e),no(i,t,e,n,s,o,2)):r===2&&jf(i,t,e,n,s,o):no(ki(i),t,e,n,s,o,1);break}}}function Kf(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,g=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=g&&cs(s,a,o,c,r,l,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $f(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ae(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,d=o.y,u=r.y,g=a<c?a<l?a:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,x=a>c?a>l?a:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,p=hc(g,m,t,e,n),_=hc(x,f,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&cs(a,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&cs(a,h,c,d,l,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&cs(a,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&cs(a,h,c,d,l,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jf(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!wr(s,o)&&lu(s,n,n.next,o)&&io(s,o)&&io(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),so(n),so(n.next),n=i=o),n=n.next}while(n!==i);return ki(n)}function jf(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ap(r,a)){let c=hu(r,a);r=ki(r,r.next),c=ki(c,c.next),no(r,t,e,n,s,o,0),no(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Qf(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=cu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(rp(l));for(s.sort(tp),o=0;o<s.length;o++)e=ep(s[o],e);return e}function tp(i,t){return i.x-t.x}function ep(i,t){const e=np(i,t);if(!e)return t;const n=hu(e,i);return ki(n,n.next),ki(e,e.next)}function np(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&cs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),io(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ip(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ip(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function sp(i,t,e,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,op(s)}function op(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function hc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function ap(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cp(i,t)&&(io(i,t)&&io(t,i)&&lp(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||wr(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function lu(i,t,e,n){const s=Ho(Ae(i,t,e)),o=Ho(Ae(i,t,n)),r=Ho(Ae(e,n,i)),a=Ho(Ae(e,n,t));return!!(s!==o&&r!==a||s===0&&Vo(i,e,t)||o===0&&Vo(i,n,t)||r===0&&Vo(e,i,n)||a===0&&Vo(e,t,n))}function Vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function cp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function lp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hu(i,t){const e=new uc(i.i,i.x,i.y),n=new uc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ul(i,t,e,n){const s=new uc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hp(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class gi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return gi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Nl(t),Fl(n,t);let r=t.length;e.forEach(Nl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Fl(n,e[c]);const a=Zf.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Nl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fo extends Ve{constructor(t=new As([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:g-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:up;let v,y=!1,A,C,R,z;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,A=p.computeFrenetFrames(h,!1),C=new L,R=new L,z=new L),u||(f=0,g=0,m=0,x=0);const S=a.extractPoints(l);let M=S.shape;const T=S.holes;if(!gi.isClockWise(M)){M=M.reverse();for(let ht=0,at=T.length;ht<at;ht++){const P=T[ht];gi.isClockWise(P)&&(T[ht]=P.reverse())}}const U=gi.triangulateShape(M,T),V=M;for(let ht=0,at=T.length;ht<at;ht++){const P=T[ht];M=M.concat(P)}function q(ht,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(at,P)}const Y=M.length,j=U.length;function O(ht,at,P){let Ot,dt,Ct;const yt=ht.x-at.x,Wt=ht.y-at.y,I=P.x-ht.x,b=P.y-ht.y,w=yt*yt+Wt*Wt,k=yt*b-Wt*I;if(Math.abs(k)>Number.EPSILON){const Q=Math.sqrt(w),Z=Math.sqrt(I*I+b*b),F=at.x-Wt/Q,vt=at.y+yt/Q,ft=P.x-b/Z,gt=P.y+I/Z,Yt=((ft-F)*b-(gt-vt)*I)/(yt*b-Wt*I);Ot=F+yt*Yt-ht.x,dt=vt+Wt*Yt-ht.y;const pt=Ot*Ot+dt*dt;if(pt<=2)return new _t(Ot,dt);Ct=Math.sqrt(pt/2)}else{let Q=!1;yt>Number.EPSILON?I>Number.EPSILON&&(Q=!0):yt<-Number.EPSILON?I<-Number.EPSILON&&(Q=!0):Math.sign(Wt)===Math.sign(b)&&(Q=!0),Q?(Ot=-Wt,dt=yt,Ct=Math.sqrt(w)):(Ot=yt,dt=Wt,Ct=Math.sqrt(w/2))}return new _t(Ot/Ct,dt/Ct)}const G=[];for(let ht=0,at=V.length,P=at-1,Ot=ht+1;ht<at;ht++,P++,Ot++)P===at&&(P=0),Ot===at&&(Ot=0),G[ht]=O(V[ht],V[P],V[Ot]);const K=[];let st,lt=G.concat();for(let ht=0,at=T.length;ht<at;ht++){const P=T[ht];st=[];for(let Ot=0,dt=P.length,Ct=dt-1,yt=Ot+1;Ot<dt;Ot++,Ct++,yt++)Ct===dt&&(Ct=0),yt===dt&&(yt=0),st[Ot]=O(P[Ot],P[Ct],P[yt]);K.push(st),lt=lt.concat(st)}for(let ht=0;ht<f;ht++){const at=ht/f,P=g*Math.cos(at*Math.PI/2),Ot=m*Math.sin(at*Math.PI/2)+x;for(let dt=0,Ct=V.length;dt<Ct;dt++){const yt=q(V[dt],G[dt],Ot);it(yt.x,yt.y,-P)}for(let dt=0,Ct=T.length;dt<Ct;dt++){const yt=T[dt];st=K[dt];for(let Wt=0,I=yt.length;Wt<I;Wt++){const b=q(yt[Wt],st[Wt],Ot);it(b.x,b.y,-P)}}}const tt=m+x;for(let ht=0;ht<Y;ht++){const at=u?q(M[ht],lt[ht],tt):M[ht];y?(R.copy(A.normals[0]).multiplyScalar(at.x),C.copy(A.binormals[0]).multiplyScalar(at.y),z.copy(v[0]).add(R).add(C),it(z.x,z.y,z.z)):it(at.x,at.y,0)}for(let ht=1;ht<=h;ht++)for(let at=0;at<Y;at++){const P=u?q(M[at],lt[at],tt):M[at];y?(R.copy(A.normals[ht]).multiplyScalar(P.x),C.copy(A.binormals[ht]).multiplyScalar(P.y),z.copy(v[ht]).add(R).add(C),it(z.x,z.y,z.z)):it(P.x,P.y,d/h*ht)}for(let ht=f-1;ht>=0;ht--){const at=ht/f,P=g*Math.cos(at*Math.PI/2),Ot=m*Math.sin(at*Math.PI/2)+x;for(let dt=0,Ct=V.length;dt<Ct;dt++){const yt=q(V[dt],G[dt],Ot);it(yt.x,yt.y,d+P)}for(let dt=0,Ct=T.length;dt<Ct;dt++){const yt=T[dt];st=K[dt];for(let Wt=0,I=yt.length;Wt<I;Wt++){const b=q(yt[Wt],st[Wt],Ot);y?it(b.x,b.y+v[h-1].y,v[h-1].x+P):it(b.x,b.y,d+P)}}}W(),nt();function W(){const ht=s.length/3;if(u){let at=0,P=Y*at;for(let Ot=0;Ot<j;Ot++){const dt=U[Ot];xt(dt[2]+P,dt[1]+P,dt[0]+P)}at=h+f*2,P=Y*at;for(let Ot=0;Ot<j;Ot++){const dt=U[Ot];xt(dt[0]+P,dt[1]+P,dt[2]+P)}}else{for(let at=0;at<j;at++){const P=U[at];xt(P[2],P[1],P[0])}for(let at=0;at<j;at++){const P=U[at];xt(P[0]+Y*h,P[1]+Y*h,P[2]+Y*h)}}n.addGroup(ht,s.length/3-ht,0)}function nt(){const ht=s.length/3;let at=0;ut(V,at),at+=V.length;for(let P=0,Ot=T.length;P<Ot;P++){const dt=T[P];ut(dt,at),at+=dt.length}n.addGroup(ht,s.length/3-ht,1)}function ut(ht,at){let P=ht.length;for(;--P>=0;){const Ot=P;let dt=P-1;dt<0&&(dt=ht.length-1);for(let Ct=0,yt=h+f*2;Ct<yt;Ct++){const Wt=Y*Ct,I=Y*(Ct+1),b=at+Ot+Wt,w=at+dt+Wt,k=at+dt+I,Q=at+Ot+I;kt(b,w,k,Q)}}}function it(ht,at,P){c.push(ht),c.push(at),c.push(P)}function xt(ht,at,P){St(ht),St(at),St(P);const Ot=s.length/3,dt=_.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);jt(dt[0]),jt(dt[1]),jt(dt[2])}function kt(ht,at,P,Ot){St(ht),St(at),St(Ot),St(at),St(P),St(Ot);const dt=s.length/3,Ct=_.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);jt(Ct[0]),jt(Ct[1]),jt(Ct[3]),jt(Ct[1]),jt(Ct[2]),jt(Ct[3])}function St(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function jt(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dp(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lc[s.type]().fromJSON(s)),new fo(n,t.options)}}const up={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new _t(o,r),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],g=t[s*3+1],m=t[s*3+2],x=t[o*3],f=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new _t(r,1-c),new _t(l,1-d),new _t(u,1-m),new _t(x,1-p)]:[new _t(a,1-c),new _t(h,1-d),new _t(g,1-m),new _t(f,1-p)]}};function dp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class po extends uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new po(t.radius,t.detail)}}class Sn extends uo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sn(t.radius,t.detail)}}class In extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,g=[],m=[],x=[],f=[];for(let p=0;p<h;p++){const _=p*u-r;for(let v=0;v<l;v++){const y=v*d-o;m.push(y,-_,0),x.push(0,0,1),f.push(v/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const v=_+l*p,y=_+l*(p+1),A=_+1+l*(p+1),C=_+1+l*p;g.push(v,y,C),g.push(y,A,C)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class on extends Ve{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,g=new L,m=new _t;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){const p=o+f/n*r;g.x=d*Math.cos(p),g.y=d*Math.sin(p),c.push(g.x,g.y,g.z),l.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){const f=x*(n+1);for(let p=0;p<n;p++){const _=p+f,v=_,y=_+n+1,A=_+n+2,C=_+1;a.push(v,y,C),a.push(y,A,C)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Dc extends Ve{constructor(t=new As([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(r,2));function l(h){const d=s.length/3,u=h.extractPoints(e);let g=u.shape;const m=u.holes;gi.isClockWise(g)===!1&&(g=g.reverse());for(let f=0,p=m.length;f<p;f++){const _=m[f];gi.isClockWise(_)===!0&&(m[f]=_.reverse())}const x=gi.triangulateShape(g,m);for(let f=0,p=m.length;f<p;f++){const _=m[f];g=g.concat(_)}for(let f=0,p=g.length;f<p;f++){const _=g[f];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let f=0,p=x.length;f<p;f++){const _=x[f],v=_[0]+d,y=_[1]+d,A=_[2]+d;n.push(v,y,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return fp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Dc(n,t.curveSegments)}}function fp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Me extends Ve{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new L,u=new L,g=[],m=[],x=[],f=[];for(let p=0;p<=n;p++){const _=[],v=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const C=A/e;d.x=-t*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=t*Math.cos(r+v*a),d.z=t*Math.sin(s+C*o)*Math.sin(r+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(C+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const v=h[p][_+1],y=h[p][_],A=h[p+1][_],C=h[p+1][_+1];(p!==0||r>0)&&g.push(v,y,C),(p!==n-1||c<Math.PI)&&g.push(y,A,C)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Se extends Ve{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let g=0;g<=n;g++)for(let m=0;m<=s;m++){const x=m/s*o,f=g/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,f=(s+1)*(g-1)+m-1,p=(s+1)*(g-1)+m,_=(s+1)*g+m;r.push(x,f,_),r.push(f,p,_)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ct extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pp extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mp extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uc extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gp extends Uc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ra=new we,Ol=new L,Bl=new L;class uu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kl=new we,Os=new L,aa=new L;class xp extends uu{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),aa.copy(n.position),aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(aa),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl)}}class Nc extends Uc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class du extends tu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yp extends uu{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gl extends Uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new yp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vp extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Vl(i,t,e,n){const s=_p(n);switch(e){case Fh:return i*t;case Bh:return i*t;case kh:return i*t*2;case Gh:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case Qo:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(t,8)/4;case Na:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ir:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(i){switch(i){case ni:case Dh:return{byteLength:1,components:1};case to:case Uh:case lo:return{byteLength:2,components:1};case wc:case Sc:return{byteLength:2,components:4};case Oi:case Mc:case jn:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Mp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((g,m)=>g.start-m.start);let u=0;for(let g=1;g<d.length;g++){const m=d[u],x=d[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let g=0,m=d.length;g<m;g++){const x=d[g];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,_0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:wp,alphahash_pars_fragment:Sp,alphamap_fragment:bp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Cp,aomap_pars_fragment:Rp,batching_pars_vertex:zp,batching_vertex:Pp,begin_vertex:Lp,beginnormal_vertex:Ip,bsdfs:Dp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:kp,color_fragment:Gp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Wp,common:Xp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Kp,emissivemap_fragment:$p,emissivemap_pars_fragment:Jp,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:o0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:y0,lights_physical_fragment:v0,lights_physical_pars_fragment:_0,lights_fragment_begin:M0,lights_fragment_maps:w0,lights_fragment_end:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:C0,map_pars_fragment:R0,map_particle_fragment:z0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:I0,morphinstance_vertex:D0,morphcolor_vertex:U0,morphnormal_vertex:N0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:J0,project_vertex:j0,dithering_fragment:Q0,dithering_pars_fragment:tm,roughnessmap_fragment:em,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:om,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:cm,skinning_vertex:lm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:ym,uv_vertex:vm,worldpos_vertex:_m,background_vert:Mm,background_frag:wm,backgroundCube_vert:Sm,backgroundCube_frag:bm,cube_vert:Tm,cube_frag:Em,depth_vert:Am,depth_frag:Cm,distanceRGBA_vert:Rm,distanceRGBA_frag:zm,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Im,linedashed_frag:Dm,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:km,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Zm,points_vert:Km,points_frag:$m,shadow_vert:Jm,shadow_frag:jm,sprite_vert:Qm,sprite_frag:tg},bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Un={basic:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Qe([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Qe([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Qe([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Qe([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Qe([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Un.physical={uniforms:Qe([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Wo={r:0,b:0,g:0},Ei=new Bn,eg=new we;function ng(i,t,e,n,s,o,r){const a=new Gt(0);let c=o===!0?0:1,l,h,d=null,u=0,g=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const A=m(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,y){const A=m(y);A&&(A.isCubeTexture||A.mapping===_r)?(h===void 0&&(h=new D(new Lt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ms(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(y.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(Ei)),h.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,(d!==A||u!==A.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,g=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new D(new In(2,2),new kn({name:"BackgroundMaterial",uniforms:Ms(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,g=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Wo,Qh(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,y,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:f,dispose:_}}function ig(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(M,T,N,U,V){let q=!1;const Y=d(U,N,T);o!==Y&&(o=Y,l(o.object)),q=g(M,U,N,V),q&&m(M,U,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,y(M,T,N,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,T,N){const U=N.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[T.id];q===void 0&&(q={},V[T.id]=q);let Y=q[U];return Y===void 0&&(Y=u(c()),q[U]=Y),Y}function u(M){const T=[],N=[],U=[];for(let V=0;V<e;V++)T[V]=0,N[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:U,object:M,attributes:{},index:null}}function g(M,T,N,U){const V=o.attributes,q=T.attributes;let Y=0;const j=N.getAttributes();for(const O in j)if(j[O].location>=0){const K=V[O];let st=q[O];if(st===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;Y++}return o.attributesNum!==Y||o.index!==U}function m(M,T,N,U){const V={},q=T.attributes;let Y=0;const j=N.getAttributes();for(const O in j)if(j[O].location>=0){let K=q[O];K===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));const st={};st.attribute=K,K&&K.data&&(st.data=K.data),V[O]=st,Y++}o.attributes=V,o.attributesNum=Y,o.index=U}function x(){const M=o.newAttributes;for(let T=0,N=M.length;T<N;T++)M[T]=0}function f(M){p(M,0)}function p(M,T){const N=o.newAttributes,U=o.enabledAttributes,V=o.attributeDivisors;N[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),V[M]!==T&&(i.vertexAttribDivisor(M,T),V[M]=T)}function _(){const M=o.newAttributes,T=o.enabledAttributes;for(let N=0,U=T.length;N<U;N++)T[N]!==M[N]&&(i.disableVertexAttribArray(N),T[N]=0)}function v(M,T,N,U,V,q,Y){Y===!0?i.vertexAttribIPointer(M,T,N,V,q):i.vertexAttribPointer(M,T,N,U,V,q)}function y(M,T,N,U){x();const V=U.attributes,q=N.getAttributes(),Y=T.defaultAttributeValues;for(const j in q){const O=q[j];if(O.location>=0){let G=V[j];if(G===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){const K=G.normalized,st=G.itemSize,lt=t.get(G);if(lt===void 0)continue;const tt=lt.buffer,W=lt.type,nt=lt.bytesPerElement,ut=W===i.INT||W===i.UNSIGNED_INT||G.gpuType===Mc;if(G.isInterleavedBufferAttribute){const it=G.data,xt=it.stride,kt=G.offset;if(it.isInstancedInterleavedBuffer){for(let St=0;St<O.locationSize;St++)p(O.location+St,it.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<O.locationSize;St++)f(O.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<O.locationSize;St++)v(O.location+St,st/O.locationSize,W,K,xt*nt,(kt+st/O.locationSize*St)*nt,ut)}else{if(G.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)p(O.location+it,G.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let it=0;it<O.locationSize;it++)f(O.location+it);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let it=0;it<O.locationSize;it++)v(O.location+it,st/O.locationSize,W,K,st*nt,st/O.locationSize*it*nt,ut)}}else if(Y!==void 0){const K=Y[j];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}_()}function A(){z();for(const M in n){const T=n[M];for(const N in T){const U=T[N];for(const V in U)h(U[V].object),delete U[V];delete T[N]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const N in T){const U=T[N];for(const V in U)h(U[V].object),delete U[V];delete T[N]}delete n[M.id]}function R(M){for(const T in n){const N=n[T];if(N[M.id]===void 0)continue;const U=N[M.id];for(const V in U)h(U[V].object),delete U[V];delete N[M.id]}}function z(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function sg(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m];e.update(g,n,1)}function c(l,h,d,u){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)r(l[m],h[m],u[m]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function og(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const z=R===lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ni&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==jn&&!z)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function rg(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ri,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const g=d.length!==0||u||n!==0||s;return s=u,n=d.length,g},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,g){const m=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||o&&!f)o?h(null):l();else{const _=o?0:n,v=_*4;let y=p.clippingState||null;c.value=y,y=h(m,u,v,g);for(let A=0;A!==v;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,g,m){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=c.value,m!==!0||f===null){const p=g+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,y=g;v!==x;++v,y+=4)r.copy(d[v]).applyMatrix4(_,a),r.normal.toArray(f,y),f[y+3]=r.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function ag(i){let t=new WeakMap;function e(r,a){return a===Ia?r.mapping=gs:a===Da&&(r.mapping=xs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ia||a===Da)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Rf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ls=4,Hl=[.125,.215,.35,.446,.526,.582],Li=20,ca=new du,Wl=new Gt;let la=null,ha=0,ua=0,da=!1;const zi=(1+Math.sqrt(5))/2,ns=1/zi,Xl=[new L(-zi,ns,0),new L(zi,ns,0),new L(-ns,0,zi),new L(ns,0,zi),new L(0,zi,-ns),new L(0,zi,ns),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],cg=new L;class ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=cg}=o;la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ha,ua),this._renderer.xr.enabled=da,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:lo,format:Pn,colorSpace:_s,depthBuffer:!1},s=Yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(o)),this._blurMaterial=hg(o,t,e)}return s}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s,o){const c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,g=d.toneMapping;d.getClearColor(Wl),d.toneMapping=pi,d.autoClear=!1;const m=new Qt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),x=new D(new Lt,m);let f=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,f=!0):(m.color.copy(Wl),f=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));const y=this._cubeSize;Xo(s,v*y,_>2?y:0,y,y),d.setRenderTarget(s),f&&d.render(x,c),d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=g,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Xl[(s-o-1)%Xl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[s],l),u=l.uniforms,g=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Li-1),x=o/m,f=isFinite(o)?1+Math.floor(h*x):Li;f>Li&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Li}`);const p=[];let _=0;for(let R=0;R<Li;++R){const z=R/x,S=Math.exp(-z*z/2);p.push(S),R===0?_+=S:R<f&&(_+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;const y=this._sizeLods[s],A=3*y*(s>v-ls?s-v+ls:0),C=4*(this._cubeSize-y);Xo(e,A,C,3*y,2*y),c.setRenderTarget(e),c.render(d,ca)}}function lg(i){const t=[],e=[],n=[];let s=i;const o=i-ls+1+Hl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ls?c=Hl[r-i+ls-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,m=6,x=3,f=2,p=1,_=new Float32Array(x*m*g),v=new Float32Array(f*m*g),y=new Float32Array(p*m*g);for(let C=0;C<g;C++){const R=C%3*2/3-1,z=C>2?0:-1,S=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];_.set(S,x*m*C),v.set(u,f*m*C);const M=[C,C,C,C,C,C];y.set(M,p*m*C)}const A=new Ve;A.setAttribute("position",new wn(_,x)),A.setAttribute("uv",new wn(v,f)),A.setAttribute("faceIndex",new wn(y,p)),t.push(A),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yl(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hg(i,t,e){const n=new Float32Array(Li),s=new L(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Zl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Kl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function ug(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ia||c===Da,h=c===gs||c===xs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ql(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const g=a.image;return l&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new ql(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function dg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ci("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){const s={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete s[u.id];const g=o.get(u);g&&(t.remove(g),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER)}function l(d){const u=[],g=d.index,m=d.attributes.position;let x=0;if(g!==null){const _=g.array;x=g.version;for(let v=0,y=_.length;v<y;v+=3){const A=_[v+0],C=_[v+1],R=_[v+2];u.push(A,C,C,R,R,A)}}else if(m!==void 0){const _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const A=v+0,C=v+1,R=v+2;u.push(A,C,C,R,R,A)}}else return;const f=new(qh(u)?jh:Jh)(u,1);f.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,f)}function h(d){const u=o.get(d);if(u){const g=d.index;g!==null&&u.version<g.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function pg(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,g){i.drawElements(n,g,o,u*r),e.update(g,n,1)}function l(u,g,m){m!==0&&(i.drawElementsInstanced(n,g,o,u*r,m),e.update(g,n,m))}function h(u,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,u,0,m);let f=0;for(let p=0;p<m;p++)f+=g[p];e.update(f,n,1)}function d(u,g,m,x){if(m===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)l(u[p]/r,g[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,o,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=g[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function mg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,t,e){const n=new WeakMap,s=new ve;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){z.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var g=M;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),f===!0&&(y=3);let A=a.attributes.position.count*y,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*C*4*d),z=new Yh(R,A,C,d);z.type=jn,z.needsUpdate=!0;const S=y*4;for(let T=0;T<d;T++){const N=p[T],U=_[T],V=v[T],q=A*C*4*T;for(let Y=0;Y<N.count;Y++){const j=Y*S;m===!0&&(s.fromBufferAttribute(N,Y),R[q+j+0]=s.x,R[q+j+1]=s.y,R[q+j+2]=s.z,R[q+j+3]=0),x===!0&&(s.fromBufferAttribute(U,Y),R[q+j+4]=s.x,R[q+j+5]=s.y,R[q+j+6]=s.z,R[q+j+7]=0),f===!0&&(s.fromBufferAttribute(V,Y),R[q+j+8]=s.x,R[q+j+9]=s.y,R[q+j+10]=s.z,R[q+j+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:z,size:new _t(A,C)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let f=0;f<l.length;f++)m+=l[f];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function xg(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const pu=new en,$l=new iu(1,1),mu=new Yh,gu=new df,xu=new eu,Jl=[],jl=[],Ql=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Jl[s];if(o===void 0&&(o=new Float32Array(s),Jl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sr(i,t){let e=jl[t];e===void 0&&(e=new Int32Array(t),jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Be(e,n)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Be(e,n)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),Be(e,n)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?($l.compareFunction=Xh,o=$l):o=pu,e.setTexture2D(t||o,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function Fg(i){switch(i){case 5126:return yg;case 35664:return vg;case 35665:return _g;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return zg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Yg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function $g(i,t){i.uniform2uiv(this.addr,t)}function Jg(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){const n=this.cache,s=t.length,o=Sr(e,s);Oe(n,o)||(i.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||pu,o[r])}function tx(i,t,e){const n=this.cache,s=t.length,o=Sr(e,s);Oe(n,o)||(i.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||gu,o[r])}function ex(i,t,e){const n=this.cache,s=t.length,o=Sr(e,s);Oe(n,o)||(i.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||xu,o[r])}function nx(i,t,e){const n=this.cache,s=t.length,o=Sr(e,s);Oe(n,o)||(i.uniform1iv(this.addr,o),Be(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||mu,o[r])}function ix(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return kg;case 35666:return Gg;case 35674:return Vg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return $g;case 36295:return Jg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}class sx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}}class rx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function nh(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const o=fa.exec(n),r=fa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){nh(e,l===void 0?new sx(a,i,t):new ox(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new rx(a),nh(e,d)),e=d}}}class sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);ax(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function ih(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cx=37297;let lx=0;function hx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const sh=new ee;function ux(i){ue._getMatrix(sh,ue.workingColorSpace,i);const t=`mat3( ${sh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hx(i.getShaderSource(t),r)}else return s}function dx(i,t){const e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case Sd:e="Linear";break;case bd:e="Reinhard";break;case Td:e="Cineon";break;case Lh:e="ACESFilmic";break;case Ad:e="AgX";break;case Cd:e="Neutral";break;case Ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qo=new L;function px(){ue.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function gx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Hs(i){return i!==""}function rh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(yx,_x)}const vx=new Map;function _x(i,t){let e=se[t];if(e===void 0){const n=vx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(Mx,wx)}function wx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function lh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function bx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case _r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ex(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:t="ENVMAP_BLENDING_MULTIPLY";break;case Md:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cx(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Sx(e),l=bx(e),h=Tx(e),d=Ex(e),u=Ax(e),g=mx(e),m=gx(o),x=s.createProgram();let f,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hs).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(f=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?se.tonemapping_pars_fragment:"",e.toneMapping!==pi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),r=dc(r),r=rh(r,e),r=ah(r,e),a=dc(a),a=rh(a,e),a=ah(a,e),r=ch(r),a=ch(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+f+r,y=_+p+a,A=ih(s,s.VERTEX_SHADER,v),C=ih(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(C).trim();let q=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,C);else{const j=oh(s,A,"vertex"),O=oh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+j+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||V==="")&&(Y=!1);Y&&(T.diagnostics={runnable:q,programLog:N,vertexShader:{log:U,prefix:f},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(C),z=new sr(s,x),S=xx(s,x)}let z;this.getUniforms=function(){return z===void 0&&R(this),z};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,cx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}let Rx=0;class zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Px(t),e.set(t,n)),n}}class Px{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}}function Lx(i,t,e,n,s,o,r){const a=new Kh,c=new zx,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let g=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function f(S,M,T,N,U){const V=N.fog,q=U.geometry,Y=S.isMeshStandardMaterial?N.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),O=j&&j.mapping===_r?j.image.height:null,G=m[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const K=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,st=K!==void 0?K.length:0;let lt=0;q.morphAttributes.position!==void 0&&(lt=1),q.morphAttributes.normal!==void 0&&(lt=2),q.morphAttributes.color!==void 0&&(lt=3);let tt,W,nt,ut;if(G){const ge=Un[G];tt=ge.vertexShader,W=ge.fragmentShader}else tt=S.vertexShader,W=S.fragmentShader,c.update(S),nt=c.getVertexShaderID(S),ut=c.getFragmentShaderID(S);const it=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,jt=!!S.map,ht=!!S.matcap,at=!!j,P=!!S.aoMap,Ot=!!S.lightMap,dt=!!S.bumpMap,Ct=!!S.normalMap,yt=!!S.displacementMap,Wt=!!S.emissiveMap,I=!!S.metalnessMap,b=!!S.roughnessMap,w=S.anisotropy>0,k=S.clearcoat>0,Q=S.dispersion>0,Z=S.iridescence>0,F=S.sheen>0,vt=S.transmission>0,ft=w&&!!S.anisotropyMap,gt=k&&!!S.clearcoatMap,Yt=k&&!!S.clearcoatNormalMap,pt=k&&!!S.clearcoatRoughnessMap,Dt=Z&&!!S.iridescenceMap,Zt=Z&&!!S.iridescenceThicknessMap,Kt=F&&!!S.sheenColorMap,Ut=F&&!!S.sheenRoughnessMap,ce=!!S.specularMap,ie=!!S.specularColorMap,_e=!!S.specularIntensityMap,B=vt&&!!S.transmissionMap,Et=vt&&!!S.thicknessMap,et=!!S.gradientMap,rt=!!S.alphaMap,zt=S.alphaTest>0,Rt=!!S.alphaHash,te=!!S.extensions;let Ce=pi;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const qe={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:W,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:ht,envMap:at,envMapMode:at&&j.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:Ot,bumpMap:dt,normalMap:Ct,displacementMap:u&&yt,emissiveMap:Wt,normalMapObjectSpace:Ct&&S.normalMapType===Ld,normalMapTangentSpace:Ct&&S.normalMapType===Wh,metalnessMap:I,roughnessMap:b,anisotropy:w,anisotropyMap:ft,clearcoat:k,clearcoatMap:gt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:pt,dispersion:Q,iridescence:Z,iridescenceMap:Dt,iridescenceThicknessMap:Zt,sheen:F,sheenColorMap:Kt,sheenRoughnessMap:Ut,specularMap:ce,specularColorMap:ie,specularIntensityMap:_e,transmission:vt,transmissionMap:B,thicknessMap:Et,gradientMap:et,opaque:S.transparent===!1&&S.blending===hs&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:zt,alphaHash:Rt,combine:S.combine,mapUv:jt&&x(S.map.channel),aoMapUv:P&&x(S.aoMap.channel),lightMapUv:Ot&&x(S.lightMap.channel),bumpMapUv:dt&&x(S.bumpMap.channel),normalMapUv:Ct&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Wt&&x(S.emissiveMap.channel),metalnessMapUv:I&&x(S.metalnessMap.channel),roughnessMapUv:b&&x(S.roughnessMap.channel),anisotropyMapUv:ft&&x(S.anisotropyMap.channel),clearcoatMapUv:gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(S.sheenRoughnessMap.channel),specularMapUv:ce&&x(S.specularMap.channel),specularColorMapUv:ie&&x(S.specularColorMap.channel),specularIntensityMapUv:_e&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:Et&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ct||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(jt||rt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===de,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=m[S.type];let T;if(M){const N=Un[M];T=Tf.clone(N.uniforms)}else T=S.uniforms;return T}function A(S,M){let T;for(let N=0,U=h.length;N<U;N++){const V=h[N];if(V.cacheKey===M){T=V,++T.usedTimes;break}}return T===void 0&&(T=new Cx(i,M,S,o),h.push(T)),T}function C(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function z(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:z}}function Ix(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,g,m,x,f){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:g,groupOrder:m,renderOrder:d.renderOrder,z:x,group:f},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=g,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=f),t++,p}function a(d,u,g,m,x,f){const p=r(d,u,g,m,x,f);g.transmission>0?n.push(p):g.transparent===!0?s.push(p):e.push(p)}function c(d,u,g,m,x,f){const p=r(d,u,g,m,x,f);g.transmission>0?n.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Dx),n.length>1&&n.sort(u||hh),s.length>1&&s.sort(u||hh)}function h(){for(let d=t,u=i.length;d<u;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Ux(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new uh,i.set(n,[r])):s>=o.length?(r=new uh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ox=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){const t=new Nx,e=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new we,r=new we;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,m=0,x=0,f=0,p=0,_=0,v=0,y=0,A=0,C=0,R=0;l.sort(Bx);for(let S=0,M=l.length;S<M;S++){const T=l[S],N=T.color,U=T.intensity,V=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*U,d+=N.g*U,u+=N.b*U;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(T.sh.coefficients[Y],U);R++}else if(T.isDirectionalLight){const Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,O=e.get(T);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=T.shadow.matrix,_++}n.directional[g]=Y,g++}else if(T.isSpotLight){const Y=t.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(N).multiplyScalar(U),Y.distance=V,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,n.spot[x]=Y;const j=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,j.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,T.castShadow){const O=e.get(T);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=q,y++}x++}else if(T.isRectAreaLight){const Y=t.get(T);Y.color.copy(N).multiplyScalar(U),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),n.rectArea[f]=Y,f++}else if(T.isPointLight){const Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){const j=T.shadow,O=e.get(T);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,O.shadowCameraNear=j.camera.near,O.shadowCameraFar=j.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=T.shadow.matrix,v++}n.point[m]=Y,m++}else if(T.isHemisphereLight){const Y=t.get(T);Y.skyColor.copy(T.color).multiplyScalar(U),Y.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[p]=Y,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const z=n.hash;(z.directionalLength!==g||z.pointLength!==m||z.spotLength!==x||z.rectAreaLength!==f||z.hemiLength!==p||z.numDirectionalShadows!==_||z.numPointShadows!==v||z.numSpotShadows!==y||z.numSpotMaps!==A||z.numLightProbes!==R)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=f,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,z.directionalLength=g,z.pointLength=m,z.spotLength=x,z.rectAreaLength=f,z.hemiLength=p,z.numDirectionalShadows=_,z.numPointShadows=v,z.numSpotShadows=y,z.numSpotMaps=A,z.numLightProbes=R,n.version=Ox++)}function c(l,h){let d=0,u=0,g=0,m=0,x=0;const f=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const v=l[p];if(v.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(v.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),g++}else if(v.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),r.identity(),o.copy(v.matrixWorld),o.premultiply(f),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),u++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function dh(i){const t=new kx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Gx(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new dh(i),t.set(s,[a])):o>=r.length?(a=new dh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Wx(i,t,e){let n=new zc;const s=new _t,o=new _t,r=new ve,a=new pp({depthPacking:Pd}),c=new mp,l={},h=e.maxTextureSize,d={[vi]:tn,[tn]:vi,[de]:de},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const m=new Ve;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new D(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(C,R,z){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==Kn&&this.type===Kn,V=p===Kn&&this.type!==Kn;for(let q=0,Y=C.length;q<Y;q++){const j=C[q],O=j.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const G=O.getFrameExtents();if(s.multiply(G),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/G.x),s.x=o.x*G.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/G.y),s.y=o.y*G.y,O.mapSize.y=o.y)),O.map===null||U===!0||V===!0){const st=this.type!==Kn?{minFilter:Ln,magFilter:Ln}:{};O.map!==null&&O.map.dispose(),O.map=new Bi(s.x,s.y,st),O.map.texture.name=j.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const K=O.getViewportCount();for(let st=0;st<K;st++){const lt=O.getViewport(st);r.set(o.x*lt.x,o.y*lt.y,o.x*lt.z,o.y*lt.w),N.viewport(r),O.updateMatrices(j,st),n=O.getFrustum(),y(R,z,O.camera,j,this.type)}O.isPointLightShadow!==!0&&this.type===Kn&&_(O,z),O.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(S,M,T)};function _(C,R){const z=t.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bi(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,z,u,x,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,z,g,x,null)}function v(C,R,z,S){let M=null;const T=z.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)M=T;else if(M=z.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=M.uuid,U=R.uuid;let V=l[N];V===void 0&&(V={},l[N]=V);let q=V[U];q===void 0&&(q=M.clone(),V[U]=q,R.addEventListener("dispose",A)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Kn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=z}return M}function y(C,R,z,S,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,C.matrixWorld);const U=t.update(C),V=C.material;if(Array.isArray(V)){const q=U.groups;for(let Y=0,j=q.length;Y<j;Y++){const O=q[Y],G=V[O.materialIndex];if(G&&G.visible){const K=v(C,G,S,M);C.onBeforeShadow(i,C,R,z,U,K,O),i.renderBufferDirect(z,null,U,K,C,O),C.onAfterShadow(i,C,R,z,U,K,O)}}}else if(V.visible){const q=v(C,V,S,M);C.onBeforeShadow(i,C,R,z,U,q,null),i.renderBufferDirect(z,null,U,q,C,null),C.onAfterShadow(i,C,R,z,U,q,null)}}const N=C.children;for(let U=0,V=N.length;U<V;U++)y(N[U],R,z,S,M)}function A(C){C.target.removeEventListener("dispose",A);for(const z in l){const S=l[z],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Xx={[Ea]:Aa,[Ca]:Pa,[Ra]:La,[ms]:za,[Aa]:Ea,[Pa]:Ca,[La]:Ra,[za]:ms};function qx(i,t){function e(){let B=!1;const Et=new ve;let et=null;const rt=new ve(0,0,0,0);return{setMask:function(zt){et!==zt&&!B&&(i.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){B=zt},setClear:function(zt,Rt,te,Ce,qe){qe===!0&&(zt*=Ce,Rt*=Ce,te*=Ce),Et.set(zt,Rt,te,Ce),rt.equals(Et)===!1&&(i.clearColor(zt,Rt,te,Ce),rt.copy(Et))},reset:function(){B=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let B=!1,Et=!1,et=null,rt=null,zt=null;return{setReversed:function(Rt){if(Et!==Rt){const te=t.get("EXT_clip_control");Et?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ce=zt;zt=null,this.setClear(Ce)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?it(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Rt){et!==Rt&&!B&&(i.depthMask(Rt),et=Rt)},setFunc:function(Rt){if(Et&&(Rt=Xx[Rt]),rt!==Rt){switch(Rt){case Ea:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){zt!==Rt&&(Et&&(Rt=1-Rt),i.clearDepth(Rt),zt=Rt)},reset:function(){B=!1,et=null,rt=null,zt=null,Et=!1}}}function s(){let B=!1,Et=null,et=null,rt=null,zt=null,Rt=null,te=null,Ce=null,qe=null;return{setTest:function(ge){B||(ge?it(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(ge){Et!==ge&&!B&&(i.stencilMask(ge),Et=ge)},setFunc:function(ge,Tn,Hn){(et!==ge||rt!==Tn||zt!==Hn)&&(i.stencilFunc(ge,Tn,Hn),et=ge,rt=Tn,zt=Hn)},setOp:function(ge,Tn,Hn){(Rt!==ge||te!==Tn||Ce!==Hn)&&(i.stencilOp(ge,Tn,Hn),Rt=ge,te=Tn,Ce=Hn)},setLocked:function(ge){B=ge},setClear:function(ge){qe!==ge&&(i.clearStencil(ge),qe=ge)},reset:function(){B=!1,Et=null,et=null,rt=null,zt=null,Rt=null,te=null,Ce=null,qe=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,g=[],m=null,x=!1,f=null,p=null,_=null,v=null,y=null,A=null,C=null,R=new Gt(0,0,0),z=0,S=!1,M=null,T=null,N=null,U=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),Y=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Y=j>=2);let G=null,K={};const st=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),tt=new ve().fromArray(st),W=new ve().fromArray(lt);function nt(B,Et,et,rt){const zt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(B,Rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<et;te++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Et+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Rt}const ut={};ut[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),it(i.DEPTH_TEST),r.setFunc(ms),dt(!1),Ct(ol),it(i.CULL_FACE),P(fi);function it(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function xt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function kt(B,Et){return d[B]!==Et?(i.bindFramebuffer(B,Et),d[B]=Et,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function St(B,Et){let et=g,rt=!1;if(B){et=u.get(Et),et===void 0&&(et=[],u.set(Et,et));const zt=B.textures;if(et.length!==zt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,te=zt.length;Rt<te;Rt++)et[Rt]=i.COLOR_ATTACHMENT0+Rt;et.length=zt.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function jt(B){return m!==B?(i.useProgram(B),m=B,!0):!1}const ht={[Pi]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};ht[rd]=i.MIN,ht[ad]=i.MAX;const at={[cd]:i.ZERO,[ld]:i.ONE,[hd]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,Et,et,rt,zt,Rt,te,Ce,qe,ge){if(B===fi){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),B!==id){if(B!==f||ge!==S){if((p!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,y=Pi),ge)switch(B){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,v=null,A=null,C=null,R.set(0,0,0),z=0,f=B,S=ge}return}zt=zt||Et,Rt=Rt||et,te=te||rt,(Et!==p||zt!==y)&&(i.blendEquationSeparate(ht[Et],ht[zt]),p=Et,y=zt),(et!==_||rt!==v||Rt!==A||te!==C)&&(i.blendFuncSeparate(at[et],at[rt],at[Rt],at[te]),_=et,v=rt,A=Rt,C=te),(Ce.equals(R)===!1||qe!==z)&&(i.blendColor(Ce.r,Ce.g,Ce.b,qe),R.copy(Ce),z=qe),f=B,S=!1}function Ot(B,Et){B.side===de?xt(i.CULL_FACE):it(i.CULL_FACE);let et=B.side===tn;Et&&(et=!et),dt(et),B.blending===hs&&B.transparent===!1?P(fi):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const rt=B.stencilWrite;a.setTest(rt),rt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Wt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function Ct(B){B!==ed?(it(i.CULL_FACE),B!==T&&(B===ol?i.cullFace(i.BACK):B===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),T=B}function yt(B){B!==N&&(Y&&i.lineWidth(B),N=B)}function Wt(B,Et,et){B?(it(i.POLYGON_OFFSET_FILL),(U!==Et||V!==et)&&(i.polygonOffset(Et,et),U=Et,V=et)):xt(i.POLYGON_OFFSET_FILL)}function I(B){B?it(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function b(B){B===void 0&&(B=i.TEXTURE0+q-1),G!==B&&(i.activeTexture(B),G=B)}function w(B,Et,et){et===void 0&&(G===null?et=i.TEXTURE0+q-1:et=G);let rt=K[et];rt===void 0&&(rt={type:void 0,texture:void 0},K[et]=rt),(rt.type!==B||rt.texture!==Et)&&(G!==et&&(i.activeTexture(et),G=et),i.bindTexture(B,Et||ut[B]),rt.type=B,rt.texture=Et)}function k(){const B=K[G];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function F(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Zt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(B){tt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),tt.copy(B))}function Ut(B){W.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function ce(B,Et){let et=l.get(Et);et===void 0&&(et=new WeakMap,l.set(Et,et));let rt=et.get(B);rt===void 0&&(rt=i.getUniformBlockIndex(Et,B.name),et.set(B,rt))}function ie(B,Et){const rt=l.get(Et).get(B);c.get(Et)!==rt&&(i.uniformBlockBinding(Et,rt,B.__bindingPointIndex),c.set(Et,rt))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,K={},d={},u=new WeakMap,g=[],m=null,x=!1,f=null,p=null,_=null,v=null,y=null,A=null,C=null,R=new Gt(0,0,0),z=0,S=!1,M=null,T=null,N=null,U=null,V=null,tt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:it,disable:xt,bindFramebuffer:kt,drawBuffers:St,useProgram:jt,setBlending:P,setMaterial:Ot,setFlipSided:dt,setCullFace:Ct,setLineWidth:yt,setPolygonOffset:Wt,setScissorTest:I,activeTexture:b,bindTexture:w,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:Z,texImage2D:Dt,texImage3D:Zt,updateUBOMapping:ce,uniformBlockBinding:ie,texStorage2D:Yt,texStorage3D:pt,texSubImage2D:F,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:gt,scissor:Kt,viewport:Ut,reset:_e}}function Yx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,h=new WeakMap;let d;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,w){return g?new OffscreenCanvas(b,w):lr("canvas")}function x(b,w,k){let Q=1;const Z=I(b);if((Z.width>k||Z.height>k)&&(Q=k/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const F=Math.floor(Q*Z.width),vt=Math.floor(Q*Z.height);d===void 0&&(d=m(F,vt));const ft=w?m(F,vt):d;return ft.width=F,ft.height=vt,ft.getContext("2d").drawImage(b,0,0,F,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+F+"x"+vt+")."),ft}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function f(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(b,w,k,Q,Z=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let F=w;if(w===i.RED&&(k===i.FLOAT&&(F=i.R32F),k===i.HALF_FLOAT&&(F=i.R16F),k===i.UNSIGNED_BYTE&&(F=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(F=i.R8UI),k===i.UNSIGNED_SHORT&&(F=i.R16UI),k===i.UNSIGNED_INT&&(F=i.R32UI),k===i.BYTE&&(F=i.R8I),k===i.SHORT&&(F=i.R16I),k===i.INT&&(F=i.R32I)),w===i.RG&&(k===i.FLOAT&&(F=i.RG32F),k===i.HALF_FLOAT&&(F=i.RG16F),k===i.UNSIGNED_BYTE&&(F=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(F=i.RG8UI),k===i.UNSIGNED_SHORT&&(F=i.RG16UI),k===i.UNSIGNED_INT&&(F=i.RG32UI),k===i.BYTE&&(F=i.RG8I),k===i.SHORT&&(F=i.RG16I),k===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(F=i.RGB8UI),k===i.UNSIGNED_SHORT&&(F=i.RGB16UI),k===i.UNSIGNED_INT&&(F=i.RGB32UI),k===i.BYTE&&(F=i.RGB8I),k===i.SHORT&&(F=i.RGB16I),k===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),k===i.UNSIGNED_INT&&(F=i.RGBA32UI),k===i.BYTE&&(F=i.RGBA8I),k===i.SHORT&&(F=i.RGBA16I),k===i.INT&&(F=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),w===i.RGBA){const vt=Z?ar:ue.getTransfer(Q);k===i.FLOAT&&(F=i.RGBA32F),k===i.HALF_FLOAT&&(F=i.RGBA16F),k===i.UNSIGNED_BYTE&&(F=vt===ye?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function y(b,w){let k;return b?w===null||w===Oi||w===ys?k=i.DEPTH24_STENCIL8:w===jn?k=i.DEPTH32F_STENCIL8:w===to&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===ys?k=i.DEPTH_COMPONENT24:w===jn?k=i.DEPTH_COMPONENT32F:w===to&&(k=i.DEPTH_COMPONENT16),k}function A(b,w){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ln&&b.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function C(b){const w=b.target;w.removeEventListener("dispose",C),z(w),w.isVideoTexture&&h.delete(w)}function R(b){const w=b.target;w.removeEventListener("dispose",R),M(w)}function z(b){const w=n.get(b);if(w.__webglInit===void 0)return;const k=b.source,Q=u.get(k);if(Q){const Z=Q[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(b),Object.keys(Q).length===0&&u.delete(k)}n.remove(b)}function S(b){const w=n.get(b);i.deleteTexture(w.__webglTexture);const k=b.source,Q=u.get(k);delete Q[w.__cacheKey],r.memory.textures--}function M(b){const w=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let Z=0;Z<w.__webglFramebuffer[Q].length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Q][Z]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=b.textures;for(let Q=0,Z=k.length;Q<Z;Q++){const F=n.get(k[Q]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),r.memory.textures--),n.remove(k[Q])}n.remove(b)}let T=0;function N(){T=0}function U(){const b=T;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),T+=1,b}function V(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function q(b,w){const k=n.get(b);if(b.isVideoTexture&&yt(b),b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){const Q=b.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,b,w);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function Y(b,w){const k=n.get(b);if(b.version>0&&k.__version!==b.version){W(k,b,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function j(b,w){const k=n.get(b);if(b.version>0&&k.__version!==b.version){W(k,b,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function O(b,w){const k=n.get(b);if(b.version>0&&k.__version!==b.version){nt(k,b,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const G={[ln]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},K={[Ln]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Dr]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},st={[Id]:i.NEVER,[Bd]:i.ALWAYS,[Dd]:i.LESS,[Xh]:i.LEQUAL,[Ud]:i.EQUAL,[Od]:i.GEQUAL,[Nd]:i.GREATER,[Fd]:i.NOTEQUAL};function lt(b,w){if(w.type===jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Nn||w.magFilter===Dr||w.magFilter===Mo||w.magFilter===Fi||w.minFilter===Nn||w.minFilter===Dr||w.minFilter===Mo||w.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,G[w.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,G[w.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,G[w.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==Mo&&w.minFilter!==Fi||w.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function tt(b,w){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",C));const Q=w.source;let Z=u.get(Q);Z===void 0&&(Z={},u.set(Q,Z));const F=V(w);if(F!==b.__cacheKey){Z[F]===void 0&&(Z[F]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Z[F].usedTimes++;const vt=Z[b.__cacheKey];vt!==void 0&&(Z[b.__cacheKey].usedTimes--,vt.usedTimes===0&&S(w)),b.__cacheKey=F,b.__webglTexture=Z[F].texture}return k}function W(b,w,k){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);const Z=tt(b,w),F=w.source;e.bindTexture(Q,b.__webglTexture,i.TEXTURE0+k);const vt=n.get(F);if(F.version!==vt.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);const ft=ue.getPrimaries(ue.workingColorSpace),gt=w.colorSpace===ui?null:ue.getPrimaries(w.colorSpace),Yt=w.colorSpace===ui||ft===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let pt=x(w.image,!1,s.maxTextureSize);pt=Wt(w,pt);const Dt=o.convert(w.format,w.colorSpace),Zt=o.convert(w.type);let Kt=v(w.internalFormat,Dt,Zt,w.colorSpace,w.isVideoTexture);lt(Q,w);let Ut;const ce=w.mipmaps,ie=w.isVideoTexture!==!0,_e=vt.__version===void 0||Z===!0,B=F.dataReady,Et=A(w,pt);if(w.isDepthTexture)Kt=y(w.format===vs,w.type),_e&&(ie?e.texStorage2D(i.TEXTURE_2D,1,Kt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,pt.width,pt.height,0,Dt,Zt,null));else if(w.isDataTexture)if(ce.length>0){ie&&_e&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,ce[0].width,ce[0].height);for(let et=0,rt=ce.length;et<rt;et++)Ut=ce[et],ie?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Dt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Kt,Ut.width,Ut.height,0,Dt,Zt,Ut.data);w.generateMipmaps=!1}else ie?(_e&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,pt.width,pt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Dt,Zt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,pt.width,pt.height,0,Dt,Zt,pt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Kt,ce[0].width,ce[0].height,pt.depth);for(let et=0,rt=ce.length;et<rt;et++)if(Ut=ce[et],w.format!==Pn)if(Dt!==null)if(ie){if(B)if(w.layerUpdates.size>0){const zt=Vl(Ut.width,Ut.height,w.format,w.type);for(const Rt of w.layerUpdates){const te=Ut.data.subarray(Rt*zt/Ut.data.BYTES_PER_ELEMENT,(Rt+1)*zt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Rt,Ut.width,Ut.height,1,Dt,te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,pt.depth,Dt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Kt,Ut.width,Ut.height,pt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,pt.depth,Dt,Zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Kt,Ut.width,Ut.height,pt.depth,0,Dt,Zt,Ut.data)}else{ie&&_e&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,ce[0].width,ce[0].height);for(let et=0,rt=ce.length;et<rt;et++)Ut=ce[et],w.format!==Pn?Dt!==null?ie?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Dt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Kt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Dt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Kt,Ut.width,Ut.height,0,Dt,Zt,Ut.data)}else if(w.isDataArrayTexture)if(ie){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Kt,pt.width,pt.height,pt.depth),B)if(w.layerUpdates.size>0){const et=Vl(pt.width,pt.height,w.format,w.type);for(const rt of w.layerUpdates){const zt=pt.data.subarray(rt*et/pt.data.BYTES_PER_ELEMENT,(rt+1)*et/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,Dt,Zt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,Zt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,pt.width,pt.height,pt.depth,0,Dt,Zt,pt.data);else if(w.isData3DTexture)ie?(_e&&e.texStorage3D(i.TEXTURE_3D,Et,Kt,pt.width,pt.height,pt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,Zt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,pt.width,pt.height,pt.depth,0,Dt,Zt,pt.data);else if(w.isFramebufferTexture){if(_e)if(ie)e.texStorage2D(i.TEXTURE_2D,Et,Kt,pt.width,pt.height);else{let et=pt.width,rt=pt.height;for(let zt=0;zt<Et;zt++)e.texImage2D(i.TEXTURE_2D,zt,Kt,et,rt,0,Dt,Zt,null),et>>=1,rt>>=1}}else if(ce.length>0){if(ie&&_e){const et=I(ce[0]);e.texStorage2D(i.TEXTURE_2D,Et,Kt,et.width,et.height)}for(let et=0,rt=ce.length;et<rt;et++)Ut=ce[et],ie?B&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt,Zt,Ut):e.texImage2D(i.TEXTURE_2D,et,Kt,Dt,Zt,Ut);w.generateMipmaps=!1}else if(ie){if(_e){const et=I(pt);e.texStorage2D(i.TEXTURE_2D,Et,Kt,et.width,et.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Zt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Dt,Zt,pt);f(w)&&p(Q),vt.__version=F.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function nt(b,w,k){if(w.image.length!==6)return;const Q=tt(b,w),Z=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+k);const F=n.get(Z);if(Z.version!==F.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);const vt=ue.getPrimaries(ue.workingColorSpace),ft=w.colorSpace===ui?null:ue.getPrimaries(w.colorSpace),gt=w.colorSpace===ui||vt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,pt=w.image[0]&&w.image[0].isDataTexture,Dt=[];for(let rt=0;rt<6;rt++)!Yt&&!pt?Dt[rt]=x(w.image[rt],!0,s.maxCubemapSize):Dt[rt]=pt?w.image[rt].image:w.image[rt],Dt[rt]=Wt(w,Dt[rt]);const Zt=Dt[0],Kt=o.convert(w.format,w.colorSpace),Ut=o.convert(w.type),ce=v(w.internalFormat,Kt,Ut,w.colorSpace),ie=w.isVideoTexture!==!0,_e=F.__version===void 0||Q===!0,B=Z.dataReady;let Et=A(w,Zt);lt(i.TEXTURE_CUBE_MAP,w);let et;if(Yt){ie&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ce,Zt.width,Zt.height);for(let rt=0;rt<6;rt++){et=Dt[rt].mipmaps;for(let zt=0;zt<et.length;zt++){const Rt=et[zt];w.format!==Pn?Kt!==null?ie?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Rt.width,Rt.height,Kt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,ce,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Rt.width,Rt.height,Kt,Ut,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,ce,Rt.width,Rt.height,0,Kt,Ut,Rt.data)}}}else{if(et=w.mipmaps,ie&&_e){et.length>0&&Et++;const rt=I(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ce,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){ie?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt[rt].width,Dt[rt].height,Kt,Ut,Dt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ce,Dt[rt].width,Dt[rt].height,0,Kt,Ut,Dt[rt].data);for(let zt=0;zt<et.length;zt++){const te=et[zt].image[rt].image;ie?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,te.width,te.height,Kt,Ut,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,ce,te.width,te.height,0,Kt,Ut,te.data)}}else{ie?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Kt,Ut,Dt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ce,Kt,Ut,Dt[rt]);for(let zt=0;zt<et.length;zt++){const Rt=et[zt];ie?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,Kt,Ut,Rt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,ce,Kt,Ut,Rt.image[rt])}}}f(w)&&p(i.TEXTURE_CUBE_MAP),F.__version=Z.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ut(b,w,k,Q,Z,F){const vt=o.convert(k.format,k.colorSpace),ft=o.convert(k.type),gt=v(k.internalFormat,vt,ft,k.colorSpace),Yt=n.get(w),pt=n.get(k);if(pt.__renderTarget=w,!Yt.__hasExternalTextures){const Dt=Math.max(1,w.width>>F),Zt=Math.max(1,w.height>>F);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,F,gt,Dt,Zt,w.depth,0,vt,ft,null):e.texImage2D(Z,F,gt,Dt,Zt,0,vt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,pt.__webglTexture,0,dt(w)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,pt.__webglTexture,F),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(b,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,b),w.depthBuffer){const Q=w.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,F=y(w.stencilBuffer,Z),vt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=dt(w);Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,F,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,F,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,F,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,b)}else{const Q=w.textures;for(let Z=0;Z<Q.length;Z++){const F=Q[Z],vt=o.convert(F.format,F.colorSpace),ft=o.convert(F.type),gt=v(F.internalFormat,vt,ft,F.colorSpace),Yt=dt(w);k&&Ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,gt,w.width,w.height):Ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const Z=Q.__webglTexture,F=dt(w);if(w.depthTexture.format===us)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(w.depthTexture.format===vs)Ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function kt(b){const w=n.get(b),k=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const Q=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=Q}if(b.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");xt(w.__webglFramebuffer,b)}else if(k){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),it(w.__webglDepthbuffer[Q],b,!1);else{const Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,F)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,b,!1);else{const Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(b,w,k){const Q=n.get(b);w!==void 0&&ut(Q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&kt(b)}function jt(b){const w=b.texture,k=n.get(b),Q=n.get(w);b.addEventListener("dispose",R);const Z=b.textures,F=b.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,r.memory.textures++),F){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let gt=0;gt<w.mipmaps.length;gt++)k.__webglFramebuffer[ft][gt]=i.createFramebuffer()}else k.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)k.__webglFramebuffer[ft]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ft=0,gt=Z.length;ft<gt;ft++){const Yt=n.get(Z[ft]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&Ct(b)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<Z.length;ft++){const gt=Z[ft];k.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const Yt=o.convert(gt.format,gt.colorSpace),pt=o.convert(gt.type),Dt=v(gt.internalFormat,Yt,pt,gt.colorSpace,b.isXRRenderTarget===!0),Zt=dt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),it(k.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),lt(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)ut(k.__webglFramebuffer[ft][gt],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else ut(k.__webglFramebuffer[ft],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);f(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ft=0,gt=Z.length;ft<gt;ft++){const Yt=Z[ft],pt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),lt(i.TEXTURE_2D,Yt),ut(k.__webglFramebuffer,b,Yt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),f(Yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Q.__webglTexture),lt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)ut(k.__webglFramebuffer[gt],b,w,i.COLOR_ATTACHMENT0,ft,gt);else ut(k.__webglFramebuffer,b,w,i.COLOR_ATTACHMENT0,ft,0);f(w)&&p(ft),e.unbindTexture()}b.depthBuffer&&kt(b)}function ht(b){const w=b.textures;for(let k=0,Q=w.length;k<Q;k++){const Z=w[k];if(f(Z)){const F=_(b),vt=n.get(Z).__webglTexture;e.bindTexture(F,vt),p(F),e.unbindTexture()}}}const at=[],P=[];function Ot(b){if(b.samples>0){if(Ct(b)===!1){const w=b.textures,k=b.width,Q=b.height;let Z=i.COLOR_BUFFER_BIT;const F=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(b),ft=w.length>1;if(ft)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Yt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,Z,i.NEAREST),c===!0&&(at.length=0,P.length=0,at.push(i.COLOR_ATTACHMENT0+gt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(at.push(F),P.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Yt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const w=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function dt(b){return Math.min(s.maxSamples,b.samples)}function Ct(b){const w=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(b){const w=r.render.frame;h.get(b)!==w&&(h.set(b,w),b.update())}function Wt(b,w){const k=b.colorSpace,Q=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==_s&&k!==ui&&(ue.getTransfer(k)===ye?(Q!==Pn||Z!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function I(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=O,this.rebindTextures=St,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Ct}function Zx(i,t){function e(n,s=ui){let o;const r=ue.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===lo)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Pn)return i.RGBA;if(n===Bh)return i.LUMINANCE;if(n===kh)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===Qo||n===tr||n===er||n===nr)if(r===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Qo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Qo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ba)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Na)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ka||n===Ga)return r===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Va)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===$a||n===Ja||n===ja||n===Qa||n===tc||n===ec||n===nc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ha)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ir||n===ic||n===sc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ir)return r===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===oc||n===rc||n===ac)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ir)return o.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new en,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:Kx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jx extends bs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,g=null,m=null;const x=new Jx,f=e.getContextAttributes();let p=null,_=null;const v=[],y=[],A=new _t;let C=null;const R=new fn;R.viewport=new ve;const z=new fn;z.viewport=new ve;const S=[R,z],M=new vp;let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=v[W];return nt===void 0&&(nt=new ta,v[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=v[W];return nt===void 0&&(nt=new ta,v[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=v[W];return nt===void 0&&(nt=new ta,v[W]=nt),nt.getHandSpace()};function U(W){const nt=y.indexOf(W.inputSource);if(nt===-1)return;const ut=v[nt];ut!==void 0&&(ut.update(W.inputSource,W.frame,l||r),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let W=0;W<v.length;W++){const nt=y[W];nt!==null&&(y[W]=null,v[W].disconnect(nt))}T=null,N=null,x.reset(),t.setRenderTarget(p),g=null,u=null,d=null,s=null,_=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,it=null,xt=null;f.depth&&(xt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=f.stencil?vs:us,it=f.stencil?ys:Oi);const kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Bi(u.textureWidth,u.textureHeight,{format:Pn,type:ni,depthTexture:new iu(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Bi(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(W){for(let nt=0;nt<W.removed.length;nt++){const ut=W.removed[nt],it=y.indexOf(ut);it>=0&&(y[it]=null,v[it].disconnect(ut))}for(let nt=0;nt<W.added.length;nt++){const ut=W.added[nt];let it=y.indexOf(ut);if(it===-1){for(let kt=0;kt<v.length;kt++)if(kt>=y.length){y.push(ut),it=kt;break}else if(y[kt]===null){y[kt]=ut,it=kt;break}if(it===-1)break}const xt=v[it];xt&&xt.connect(ut)}}const Y=new L,j=new L;function O(W,nt,ut){Y.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(ut.matrixWorld);const it=Y.distanceTo(j),xt=nt.projectionMatrix.elements,kt=ut.projectionMatrix.elements,St=xt[14]/(xt[10]-1),jt=xt[14]/(xt[10]+1),ht=(xt[9]+1)/xt[5],at=(xt[9]-1)/xt[5],P=(xt[8]-1)/xt[0],Ot=(kt[8]+1)/kt[0],dt=St*P,Ct=St*Ot,yt=it/(-P+Ot),Wt=yt*-P;if(nt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Wt),W.translateZ(yt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xt[10]===-1)W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const I=St+yt,b=jt+yt,w=dt-Wt,k=Ct+(it-Wt),Q=ht*jt/b*I,Z=at*jt/b*I;W.projectionMatrix.makePerspective(w,k,Q,Z,I,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,ut=W.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),M.near=z.near=R.near=nt,M.far=z.far=R.far=ut,(T!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,N=M.far),R.layers.mask=W.layers.mask|2,z.layers.mask=W.layers.mask|4,M.layers.mask=R.layers.mask|z.layers.mask;const it=W.parent,xt=M.cameras;G(M,it);for(let kt=0;kt<xt.length;kt++)G(xt[kt],it);xt.length===2?O(M,R,z):M.projectionMatrix.copy(R.projectionMatrix),K(W,M,it)};function K(W,nt,ut){ut===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=eo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let st=null;function lt(W,nt){if(h=nt.getViewerPose(l||r),m=nt,h!==null){const ut=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let it=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let St=0;St<ut.length;St++){const jt=ut[St];let ht=null;if(g!==null)ht=g.getViewport(jt);else{const P=d.getViewSubImage(u,jt);ht=P.viewport,St===0&&(t.setRenderTargetTextures(_,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(_))}let at=S[St];at===void 0&&(at=new fn,at.layers.enable(St),at.viewport=new ve,S[St]=at),at.matrix.fromArray(jt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(jt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ht.x,ht.y,ht.width,ht.height),St===0&&(M.matrix.copy(at.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(at)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const St=d.getDepthInformation(ut[0]);St&&St.isValid&&St.texture&&x.init(t,St,s.renderState)}}for(let ut=0;ut<v.length;ut++){const it=y[ut],xt=v[ut];it!==null&&xt!==void 0&&xt.update(it,nt,l||r)}st&&st(W,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const tt=new fu;tt.setAnimationLoop(lt),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}}const Ai=new Bn,Qx=new we;function ty(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Qh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(f,p):p.isMeshToonMaterial?(o(f,p),d(f,p)):p.isMeshPhongMaterial?(o(f,p),h(f,p)):p.isMeshStandardMaterial?(o(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,y)):p.isMeshMatcapMaterial?(o(f,p),m(f,p)):p.isMeshDepthMaterial?o(f,p):p.isMeshDistanceMaterial?(o(f,p),x(f,p)):p.isMeshNormalMaterial?o(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,_,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===tn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===tn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(f.envMap.value=v,Ai.copy(y),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),f.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(Ai)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,_,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=v*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,_){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){const _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",f));const A=v.program;n.updateUBOMapping(_,A);const C=t.render.frame;o[_.id]!==C&&(u(_),o[_.id]=C)}function h(_){const v=d();_.__bindingPointIndex=v;const y=i.createBuffer(),A=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const v=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,R=y.length;C<R;C++){const z=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,M=z.length;S<M;S++){const T=z[S];if(g(T,C,S,A)===!0){const N=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let q=0;q<U.length;q++){const Y=U[q],j=x(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,N+V,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(_,v,y,A){const C=_.value,R=v+"_"+y;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{const z=A[R];if(typeof C=="number"||typeof C=="boolean"){if(z!==C)return A[R]=C,!0}else if(z.equals(C)===!1)return z.copy(C),!0}return!1}function m(_){const v=_.uniforms;let y=0;const A=16;for(let R=0,z=v.length;R<z;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,T=S.length;M<T;M++){const N=S[M],U=Array.isArray(N.value)?N.value:[N.value];for(let V=0,q=U.length;V<q;V++){const Y=U[V],j=x(Y),O=y%A,G=O%j.boundary,K=O+G;y+=G,K!==0&&A-K<j.storage&&(y+=A-K),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=j.storage}}}const C=y%A;return C>0&&(y+=A-C),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function f(_){const v=_.target;v.removeEventListener("dispose",f);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class ny{constructor(t={}){const{canvas:e=nf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const m=new Uint32Array(4),x=new Int32Array(4);let f=null,p=null;const _=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=pi,this.toneMappingExposure=1;const y=this;let A=!1,C=0,R=0,z=null,S=-1,M=null;const T=new ve,N=new ve;let U=null;const V=new Gt(0);let q=0,Y=e.width,j=e.height,O=1,G=null,K=null;const st=new ve(0,0,Y,j),lt=new ve(0,0,Y,j);let tt=!1;const W=new zc;let nt=!1,ut=!1;this.transmissionResolutionScale=1;const it=new we,xt=new we,kt=new L,St=new ve,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function at(){return z===null?O:1}let P=n;function Ot(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){const H="webgl2";if(P=Ot(H,E),P===null)throw Ot(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let dt,Ct,yt,Wt,I,b,w,k,Q,Z,F,vt,ft,gt,Yt,pt,Dt,Zt,Kt,Ut,ce,ie,_e,B;function Et(){dt=new dg(P),dt.init(),ie=new Zx(P,dt),Ct=new og(P,dt,t,ie),yt=new qx(P,dt),Ct.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),Wt=new mg(P),I=new Ix,b=new Yx(P,dt,yt,I,Ct,ie,Wt),w=new ag(y),k=new ug(y),Q=new Mp(P),_e=new ig(P,Q),Z=new fg(P,Q,Wt,_e),F=new xg(P,Z,Q,Wt),Kt=new gg(P,Ct,b),pt=new rg(I),vt=new Lx(y,w,k,dt,Ct,_e,pt),ft=new ty(y,I),gt=new Ux,Yt=new Gx(dt),Zt=new ng(y,w,k,yt,F,g,c),Dt=new Wx(y,F,Ct),B=new ey(P,Wt,Ct,yt),Ut=new sg(P,dt,Wt),ce=new pg(P,dt,Wt),Wt.programs=vt.programs,y.capabilities=Ct,y.extensions=dt,y.properties=I,y.renderLists=gt,y.shadowMap=Dt,y.state=yt,y.info=Wt}Et();const et=new jx(y,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(Y,j,!1))},this.getSize=function(E){return E.set(Y,j)},this.setSize=function(E,H,$=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,j=H,e.width=Math.floor(E*O),e.height=Math.floor(H*O),$===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Y*O,j*O).floor()},this.setDrawingBufferSize=function(E,H,$){Y=E,j=H,O=$,e.width=Math.floor(E*$),e.height=Math.floor(H*$),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,H,$,J){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,H,$,J),yt.viewport(T.copy(st).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,H,$,J){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,H,$,J),yt.scissor(N.copy(lt).multiplyScalar(O).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){yt.setScissorTest(tt=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,$=!0){let J=0;if(E){let X=!1;if(z!==null){const mt=z.texture.format;X=mt===Ec||mt===Tc||mt===bc}if(X){const mt=z.texture.type,At=mt===ni||mt===Oi||mt===to||mt===ys||mt===wc||mt===Sc,Pt=Zt.getClearColor(),Nt=Zt.getClearAlpha(),$t=Pt.r,Jt=Pt.g,Ht=Pt.b;At?(m[0]=$t,m[1]=Jt,m[2]=Ht,m[3]=Nt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=$t,x[1]=Jt,x[2]=Ht,x[3]=Nt,P.clearBufferiv(P.COLOR,0,x))}else J|=P.COLOR_BUFFER_BIT}H&&(J|=P.DEPTH_BUFFER_BIT),$&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Zt.dispose(),gt.dispose(),Yt.dispose(),I.dispose(),w.dispose(),k.dispose(),F.dispose(),_e.dispose(),B.dispose(),vt.dispose(),et.dispose(),et.removeEventListener("sessionstart",jc),et.removeEventListener("sessionend",Qc),_i.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Wt.autoReset,H=Dt.enabled,$=Dt.autoUpdate,J=Dt.needsUpdate,X=Dt.type;Et(),Wt.autoReset=E,Dt.enabled=H,Dt.autoUpdate=$,Dt.needsUpdate=J,Dt.type=X}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){const H=E.target;H.removeEventListener("dispose",te),Ce(H)}function Ce(E){qe(E),I.remove(E)}function qe(E){const H=I.get(E).programs;H!==void 0&&(H.forEach(function($){vt.releaseProgram($)}),E.isShaderMaterial&&vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,$,J,X,mt){H===null&&(H=jt);const At=X.isMesh&&X.matrixWorld.determinant()<0,Pt=Ku(E,H,$,J,X);yt.setMaterial(J,At);let Nt=$.index,$t=1;if(J.wireframe===!0){if(Nt=Z.getWireframeAttribute($),Nt===void 0)return;$t=2}const Jt=$.drawRange,Ht=$.attributes.position;let le=Jt.start*$t,pe=(Jt.start+Jt.count)*$t;mt!==null&&(le=Math.max(le,mt.start*$t),pe=Math.min(pe,(mt.start+mt.count)*$t)),Nt!==null?(le=Math.max(le,0),pe=Math.min(pe,Nt.count)):Ht!=null&&(le=Math.max(le,0),pe=Math.min(pe,Ht.count));const Ie=pe-le;if(Ie<0||Ie===1/0)return;_e.setup(X,J,Pt,$,Nt);let Re,he=Ut;if(Nt!==null&&(Re=Q.get(Nt),he=ce,he.setIndex(Re)),X.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*at()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(X.isLine){let Xt=J.linewidth;Xt===void 0&&(Xt=1),yt.setLineWidth(Xt*at()),X.isLineSegments?he.setMode(P.LINES):X.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else X.isPoints?he.setMode(P.POINTS):X.isSprite&&he.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Xt=X._multiDrawStarts,He=X._multiDrawCounts,me=X._multiDrawCount,En=Nt?Q.get(Nt).bytesPerElement:1,Vi=I.get(J).currentProgram.getUniforms();for(let hn=0;hn<me;hn++)Vi.setValue(P,"_gl_DrawID",hn),he.render(Xt[hn]/En,He[hn])}else if(X.isInstancedMesh)he.renderInstances(le,Ie,X.count);else if($.isInstancedBufferGeometry){const Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,Xt);he.renderInstances(le,Ie,He)}else he.render(le,Ie)};function ge(E,H,$){E.transparent===!0&&E.side===de&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,_o(E,H,$),E.side=vi,E.needsUpdate=!0,_o(E,H,$),E.side=de):_o(E,H,$)}this.compile=function(E,H,$=null){$===null&&($=E),p=Yt.get($),p.init(H),v.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),E!==$&&E.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const J=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Pt=mt[At];ge(Pt,$,X),J.add(Pt)}else ge(mt,$,X),J.add(mt)}),p=v.pop(),J},this.compileAsync=function(E,H,$=null){const J=this.compile(E,H,$);return new Promise(X=>{function mt(){if(J.forEach(function(At){I.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){X(E);return}setTimeout(mt,10)}dt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Tn=null;function Hn(E){Tn&&Tn(E)}function jc(){_i.stop()}function Qc(){_i.start()}const _i=new fu;_i.setAnimationLoop(Hn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){Tn=E,et.setAnimationLoop(E),E===null?_i.stop():_i.start()},et.addEventListener("sessionstart",jc),et.addEventListener("sessionend",Qc),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,z),p=Yt.get(E,v.length),p.init(H),v.push(p),xt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W.setFromProjectionMatrix(xt),ut=this.localClippingEnabled,nt=pt.init(this.clippingPlanes,ut),f=gt.get(E,_.length),f.init(),_.push(f),et.enabled===!0&&et.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Lr(mt,H,-1/0,y.sortObjects)}Lr(E,H,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(G,K),ht=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ht&&Zt.addToRenderList(f,E),this.info.render.frame++,nt===!0&&pt.beginShadows();const $=p.state.shadowsArray;Dt.render($,E,H),nt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=f.opaque,X=f.transmissive;if(p.setupLights(),H.isArrayCamera){const mt=H.cameras;if(X.length>0)for(let At=0,Pt=mt.length;At<Pt;At++){const Nt=mt[At];el(J,X,E,Nt)}ht&&Zt.render(E);for(let At=0,Pt=mt.length;At<Pt;At++){const Nt=mt[At];tl(f,E,Nt,Nt.viewport)}}else X.length>0&&el(J,X,E,H),ht&&Zt.render(E),tl(f,E,H);z!==null&&R===0&&(b.updateMultisampleRenderTarget(z),b.updateRenderTargetMipmap(z)),E.isScene===!0&&E.onAfterRender(y,E,H),_e.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],nt===!0&&pt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?f=_[_.length-1]:f=null};function Lr(E,H,$,J){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){J&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);const At=F.update(E),Pt=E.material;Pt.visible&&f.push(E,At,Pt,$,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){const At=F.update(E),Pt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),St.copy(At.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(Pt)){const Nt=At.groups;for(let $t=0,Jt=Nt.length;$t<Jt;$t++){const Ht=Nt[$t],le=Pt[Ht.materialIndex];le&&le.visible&&f.push(E,At,le,$,St.z,Ht)}}else Pt.visible&&f.push(E,At,Pt,$,St.z,null)}}const mt=E.children;for(let At=0,Pt=mt.length;At<Pt;At++)Lr(mt[At],H,$,J)}function tl(E,H,$,J){const X=E.opaque,mt=E.transmissive,At=E.transparent;p.setupLightsView($),nt===!0&&pt.setGlobalState(y.clippingPlanes,$),J&&yt.viewport(T.copy(J)),X.length>0&&vo(X,H,$),mt.length>0&&vo(mt,H,$),At.length>0&&vo(At,H,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function el(E,H,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Bi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?lo:ni,minFilter:Fi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const mt=p.state.transmissionRenderTarget[J.id],At=J.viewport||T;mt.setSize(At.z*y.transmissionResolutionScale,At.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(V),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),ht&&Zt.render($);const Nt=y.toneMapping;y.toneMapping=pi;const $t=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),nt===!0&&pt.setGlobalState(y.clippingPlanes,J),vo(E,$,J),b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ht=0,le=H.length;Ht<le;Ht++){const pe=H[Ht],Ie=pe.object,Re=pe.geometry,he=pe.material,Xt=pe.group;if(he.side===de&&Ie.layers.test(J.layers)){const He=he.side;he.side=tn,he.needsUpdate=!0,nl(Ie,$,J,Re,he,Xt),he.side=He,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt))}y.setRenderTarget(Pt),y.setClearColor(V,q),$t!==void 0&&(J.viewport=$t),y.toneMapping=Nt}function vo(E,H,$){const J=H.isScene===!0?H.overrideMaterial:null;for(let X=0,mt=E.length;X<mt;X++){const At=E[X],Pt=At.object,Nt=At.geometry,$t=J===null?At.material:J,Jt=At.group;Pt.layers.test($.layers)&&nl(Pt,H,$,Nt,$t,Jt)}}function nl(E,H,$,J,X,mt){E.onBeforeRender(y,H,$,J,X,mt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(y,H,$,J,E,mt),X.transparent===!0&&X.side===de&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,y.renderBufferDirect($,H,J,X,E,mt),X.side=vi,X.needsUpdate=!0,y.renderBufferDirect($,H,J,X,E,mt),X.side=de):y.renderBufferDirect($,H,J,X,E,mt),E.onAfterRender(y,H,$,J,X,mt)}function _o(E,H,$){H.isScene!==!0&&(H=jt);const J=I.get(E),X=p.state.lights,mt=p.state.shadowsArray,At=X.state.version,Pt=vt.getParameters(E,X.state,mt,H,$),Nt=vt.getProgramCacheKey(Pt);let $t=J.programs;J.environment=E.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(E.isMeshStandardMaterial?k:w).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",te),$t=new Map,J.programs=$t);let Jt=$t.get(Nt);if(Jt!==void 0){if(J.currentProgram===Jt&&J.lightsStateVersion===At)return sl(E,Pt),Jt}else Pt.uniforms=vt.getUniforms(E),E.onBeforeCompile(Pt,y),Jt=vt.acquireProgram(Pt,Nt),$t.set(Nt,Jt),J.uniforms=Pt.uniforms;const Ht=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=pt.uniform),sl(E,Pt),J.needsLights=Ju(E),J.lightsStateVersion=At,J.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Jt,J.uniformsList=null,Jt}function il(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=sr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function sl(E,H){const $=I.get(E);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Ku(E,H,$,J,X){H.isScene!==!0&&(H=jt),b.resetTextureUnits();const mt=H.fog,At=J.isMeshStandardMaterial?H.environment:null,Pt=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:_s,Nt=(J.isMeshStandardMaterial?k:w).get(J.envMap||At),$t=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,pe=!!$.morphAttributes.color;let Ie=pi;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ie=y.toneMapping);const Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=Re!==void 0?Re.length:0,Xt=I.get(J),He=p.state.lights;if(nt===!0&&(ut===!0||E!==M)){const Je=E===M&&J.id===S;pt.setState(J,E,Je)}let me=!1;J.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==He.state.version||Xt.outputColorSpace!==Pt||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==Nt||J.fog===!0&&Xt.fog!==mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==pt.numPlanes||Xt.numIntersection!==pt.numIntersection)||Xt.vertexAlphas!==$t||Xt.vertexTangents!==Jt||Xt.morphTargets!==Ht||Xt.morphNormals!==le||Xt.morphColors!==pe||Xt.toneMapping!==Ie||Xt.morphTargetsCount!==he)&&(me=!0):(me=!0,Xt.__version=J.version);let En=Xt.currentProgram;me===!0&&(En=_o(J,H,X));let Vi=!1,hn=!1,Ls=!1;const be=En.getUniforms(),xn=Xt.uniforms;if(yt.useProgram(En.program)&&(Vi=!0,hn=!0,Ls=!0),J.id!==S&&(S=J.id,hn=!0),Vi||M!==E){yt.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),of(it),rf(it),be.setValue(P,"projectionMatrix",it)):be.setValue(P,"projectionMatrix",E.projectionMatrix),be.setValue(P,"viewMatrix",E.matrixWorldInverse);const rn=be.map.cameraPosition;rn!==void 0&&rn.setValue(P,kt.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&be.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&be.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,hn=!0,Ls=!0)}if(X.isSkinnedMesh){be.setOptional(P,X,"bindMatrix"),be.setOptional(P,X,"bindMatrixInverse");const Je=X.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),be.setValue(P,"boneTexture",Je.boneTexture,b))}X.isBatchedMesh&&(be.setOptional(P,X,"batchingTexture"),be.setValue(P,"batchingTexture",X._matricesTexture,b),be.setOptional(P,X,"batchingIdTexture"),be.setValue(P,"batchingIdTexture",X._indirectTexture,b),be.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&be.setValue(P,"batchingColorTexture",X._colorsTexture,b));const yn=$.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Kt.update(X,$,En),(hn||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,be.setValue(P,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(xn.envMap.value=Nt,xn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(xn.envMapIntensity.value=H.environmentIntensity),hn&&(be.setValue(P,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&$u(xn,Ls),mt&&J.fog===!0&&ft.refreshFogUniforms(xn,mt),ft.refreshMaterialUniforms(xn,J,O,j,p.state.transmissionRenderTarget[E.id]),sr.upload(P,il(Xt),xn,b)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(P,il(Xt),xn,b),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&be.setValue(P,"center",X.center),be.setValue(P,"modelViewMatrix",X.modelViewMatrix),be.setValue(P,"normalMatrix",X.normalMatrix),be.setValue(P,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Je=J.uniformsGroups;for(let rn=0,Ir=Je.length;rn<Ir;rn++){const Mi=Je[rn];B.update(Mi,En),B.bind(Mi,En)}}return En}function $u(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Ju(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,H,$){I.get(E.texture).__webglTexture=H,I.get(E.depthTexture).__webglTexture=$;const J=I.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){const $=I.get(E);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const ju=P.createFramebuffer();this.setRenderTarget=function(E,H=0,$=0){z=E,C=H,R=$;let J=!0,X=null,mt=!1,At=!1;if(E){const Nt=I.get(E);if(Nt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(Nt.__webglFramebuffer===void 0)b.setupRenderTarget(E);else if(Nt.__hasExternalTextures)b.rebindTextures(E,I.get(E.texture).__webglTexture,I.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ht=E.depthTexture;if(Nt.__boundDepthTexture!==Ht){if(Ht!==null&&I.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const Jt=I.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?X=Jt[H][$]:X=Jt[H],mt=!0):E.samples>0&&b.useMultisampledRTT(E)===!1?X=I.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?X=Jt[$]:X=Jt,T.copy(E.viewport),N.copy(E.scissor),U=E.scissorTest}else T.copy(st).multiplyScalar(O).floor(),N.copy(lt).multiplyScalar(O).floor(),U=tt;if($!==0&&(X=ju),yt.bindFramebuffer(P.FRAMEBUFFER,X)&&J&&yt.drawBuffers(E,X),yt.viewport(T),yt.scissor(N),yt.setScissorTest(U),mt){const Nt=I.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Nt.__webglTexture,$)}else if(At){const Nt=I.get(E.texture),$t=H;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,$,$t)}else if(E!==null&&$!==0){const Nt=I.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nt.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(E,H,$,J,X,mt,At){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=I.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){yt.bindFramebuffer(P.FRAMEBUFFER,Pt);try{const Nt=E.texture,$t=Nt.format,Jt=Nt.type;if(!Ct.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-J&&$>=0&&$<=E.height-X&&P.readPixels(H,$,J,X,ie.convert($t),ie.convert(Jt),mt)}finally{const Nt=z!==null?I.get(z).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,H,$,J,X,mt,At){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=I.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){const Nt=E.texture,$t=Nt.format,Jt=Nt.type;if(!Ct.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-J&&$>=0&&$<=E.height-X){yt.bindFramebuffer(P.FRAMEBUFFER,Pt);const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(H,$,J,X,ie.convert($t),ie.convert(Jt),0);const le=z!==null?I.get(z).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,le);const pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sf(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.deleteBuffer(Ht),P.deleteSync(pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,$=0){E.isTexture!==!0&&(Ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);const J=Math.pow(2,-$),X=Math.floor(E.image.width*J),mt=Math.floor(E.image.height*J),At=H!==null?H.x:0,Pt=H!==null?H.y:0;b.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,At,Pt,X,mt),yt.unbindTexture()};const Qu=P.createFramebuffer(),td=P.createFramebuffer();this.copyTextureToTexture=function(E,H,$=null,J=null,X=0,mt=null){E.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],H=arguments[2],mt=arguments[3]||0,$=null),mt===null&&(X!==0?(Ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=X,X=0):mt=0);let At,Pt,Nt,$t,Jt,Ht,le,pe,Ie;const Re=E.isCompressedTexture?E.mipmaps[mt]:E.image;if($!==null)At=$.max.x-$.min.x,Pt=$.max.y-$.min.y,Nt=$.isBox3?$.max.z-$.min.z:1,$t=$.min.x,Jt=$.min.y,Ht=$.isBox3?$.min.z:0;else{const yn=Math.pow(2,-X);At=Math.floor(Re.width*yn),Pt=Math.floor(Re.height*yn),E.isDataArrayTexture?Nt=Re.depth:E.isData3DTexture?Nt=Math.floor(Re.depth*yn):Nt=1,$t=0,Jt=0,Ht=0}J!==null?(le=J.x,pe=J.y,Ie=J.z):(le=0,pe=0,Ie=0);const he=ie.convert(H.format),Xt=ie.convert(H.type);let He;H.isData3DTexture?(b.setTexture3D(H,0),He=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(b.setTexture2DArray(H,0),He=P.TEXTURE_2D_ARRAY):(b.setTexture2D(H,0),He=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const me=P.getParameter(P.UNPACK_ROW_LENGTH),En=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vi=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),Ls=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);const be=E.isDataArrayTexture||E.isData3DTexture,xn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const yn=I.get(E),Je=I.get(H),rn=I.get(yn.__renderTarget),Ir=I.get(Je.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,rn.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let Mi=0;Mi<Nt;Mi++)be&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(E).__webglTexture,X,Ht+Mi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(H).__webglTexture,mt,Ie+Mi)),P.blitFramebuffer($t,Jt,At,Pt,le,pe,At,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||I.has(E)){const yn=I.get(E),Je=I.get(H);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Qu),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,td);for(let rn=0;rn<Nt;rn++)be?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,X,Ht+rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,X),xn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Ie+rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,mt),X!==0?P.blitFramebuffer($t,Jt,At,Pt,le,pe,At,Pt,P.COLOR_BUFFER_BIT,P.NEAREST):xn?P.copyTexSubImage3D(He,mt,le,pe,Ie+rn,$t,Jt,At,Pt):P.copyTexSubImage2D(He,mt,le,pe,$t,Jt,At,Pt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else xn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(He,mt,le,pe,Ie,At,Pt,Nt,he,Xt,Re.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(He,mt,le,pe,Ie,At,Pt,Nt,he,Re.data):P.texSubImage3D(He,mt,le,pe,Ie,At,Pt,Nt,he,Xt,Re):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,le,pe,At,Pt,he,Xt,Re.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,le,pe,Re.width,Re.height,he,Re.data):P.texSubImage2D(P.TEXTURE_2D,mt,le,pe,At,Pt,he,Xt,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,me),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,En),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vi),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ls),mt===0&&H.generateMipmaps&&P.generateMipmap(He),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,$=null,J=null,X=0){return E.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,E=arguments[2],H=arguments[3],X=arguments[4]||0),Ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,$,J,X)},this.initRenderTarget=function(E){I.get(E).__webglFramebuffer===void 0&&b.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?b.setTextureCube(E,0):E.isData3DTexture?b.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?b.setTexture2DArray(E,0):b.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){C=0,R=0,z=null,yt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Pe=[{id:1,name:"Smuggler's Cove",par:2,hint:"Pull back to set power • Slide left/right to aim • Release to shoot",tee:{x:0,y:0,z:4.1},cup:{x:0,y:0,z:-4,radius:.36},camera:{yaw:.22,pitch:.72,distance:13.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:4.6,rz:7.5,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:4.4,d:11.2,y0:0,y1:0,poly:[[-2.2,5.6],[2.2,5.6],[2.2,-2.6],[1.35,-5.6],[-1.35,-5.6],[-2.2,-2.6]]}],walls:[{x1:-2.2,z1:5.6,x2:-2.2,z2:-2.6,y:0},{x1:2.2,z1:5.6,x2:2.2,z2:-2.6,y:0},{x1:-2.2,z1:5.6,x2:2.2,z2:5.6,y:0},{x1:-2.2,z1:-2.6,x2:-1.35,z2:-5.6,y:0},{x1:2.2,z1:-2.6,x2:1.35,z2:-5.6,y:0},{x1:-1.35,z1:-5.6,x2:1.35,z2:-5.6,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-3.5,y:-.1,z:-4.1,scale:1.15,variant:0},{type:"palm",x:3.4,y:-.1,z:-3.2,scale:1,variant:1},{type:"barrel",x:-3.1,y:-.12,z:3.4,scale:1.05},{type:"torch",x:-2.6,y:-.1,z:-4.9,scale:.95},{type:"torch",x:2.6,y:-.1,z:4.5,scale:.95},{type:"bush",x:3.3,y:-.1,z:2.4,scale:1.05},{type:"anchor",x:-3.2,y:-.12,z:-.4,scale:.95,rot:.8}]},{id:2,name:"Cutlass Bend",par:3,hint:"Hit the glowing chest for a Curve Ball — or bank off the powder wall!",tee:{x:-3.2,y:0,z:4.5},cup:{x:4.5,y:0,z:-2.6,radius:.36},camera:{yaw:.32,pitch:.74,distance:15.8,target:[.3,.2,.5]},island:{cx:.4,cz:.6,rx:7.5,rz:7.4,baseY:-.22},surfaces:[{type:"green",x:-3.2,z:2.2,w:3.6,d:7.6,y0:0,y1:0},{type:"green",x:.6,z:-2.6,w:11.2,d:3.6,y0:0,y1:0}],walls:[{x1:-5,z1:6,x2:-1.4,z2:6,y:0},{x1:-5,z1:6,x2:-5,z2:-2,y:0},{x1:-5,z1:-2,x2:-2.6,z2:-4.4,y:0,bouncy:!0},{x1:-2.6,z1:-4.4,x2:6.2,z2:-4.4,y:0},{x1:6.2,z1:-4.4,x2:6.2,z2:-.8,y:0},{x1:6.2,z1:-.8,x2:-1.4,z2:-.8,y:0},{x1:-1.4,z1:-.8,x2:-1.4,z2:6,y:0}],bumpers:[{x:-2.9,y:0,z:-2.6,r:.42,bounce:1.15}],chests:[{x:-4.05,y:0,z:.4,r:.52,item:"curve",rot:.5}],movers:[],scenery:[{type:"palm",x:1.8,y:-.1,z:2.6,scale:1.2,variant:1},{type:"cannon",x:3.6,y:-.12,z:2.2,scale:1.1,rot:-2.5},{type:"shipwreck",x:-6.2,y:-.2,z:-3.6,scale:.95,rot:.4},{type:"barrel",x:.5,y:-.12,z:1,scale:1},{type:"skullRock",x:-6,y:-.15,z:3.2,scale:.95,rot:.9},{type:"bush",x:2.6,y:-.1,z:4.2,scale:1}]},{id:3,name:"Twin Sandbars",par:4,hint:"Roll over both Sun Switches in the sandbars to lower the stone barrier!",tee:{x:0,y:0,z:4.7},cup:{x:0,y:.9,z:-4.9,radius:.36},camera:{yaw:.24,pitch:.72,distance:15.6,target:[0,.45,-.3]},island:{cx:0,cz:-.3,rx:5.6,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:5.2,d:3.2,y0:0,y1:0},{type:"green",x:0,z:1.4,w:5.2,d:2.8,y0:.9,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.2,w:6.4,d:6.4,y0:.9,y1:.9},{type:"sand",x:-2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"sand",x:2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"fast",x:0,z:-2.1,w:1.45,d:2.7,y0:.9,y1:.9}],walls:[{x1:-2.6,z1:6,x2:2.6,z2:6,y:0},{x1:-2.6,z1:6,x2:-2.6,z2:2.8,y:0},{x1:2.6,z1:6,x2:2.6,z2:2.8,y:0},{x1:-2.6,z1:2.8,x2:-2.6,z2:0,y:0,h:1.38},{x1:2.6,z1:2.8,x2:2.6,z2:0,y:0,h:1.38},{x1:-2.6,z1:0,x2:-3.2,z2:0,y:.9},{x1:2.6,z1:0,x2:3.2,z2:0,y:.9},{x1:-3.2,z1:0,x2:-3.2,z2:-6.4,y:.9},{x1:3.2,z1:0,x2:3.2,z2:-6.4,y:.9},{x1:-3.2,z1:-6.4,x2:3.2,z2:-6.4,y:.9}],puzzleGates:[{id:"h3_barrier",kind:"barrier",x1:-3.1,z1:-3.7,x2:3.1,z2:-3.7,y:.9,h:.65}],puzzleNodes:[{kind:"floorSwitch",x:-2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}},{kind:"floorSwitch",x:2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}}],runeLines:[{color:"#38bdf8",points:[[-2.05,.9,-2.1],[-2.05,.9,-3.7],[0,.9,-3.7]]},{color:"#38bdf8",points:[[2.05,.9,-2.1],[2.05,.9,-3.7],[0,.9,-3.7]]}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.4,z:-5.4,scale:1.2,variant:2},{type:"palm",x:4.3,y:.4,z:-4.5,scale:1.05,variant:0},{type:"palm",x:3.8,y:-.05,z:3.9,scale:.95,variant:1},{type:"skullRock",x:-4.2,y:.25,z:-1.4,scale:1,rot:.8},{type:"barrel",x:4.1,y:.25,z:-.8,scale:1},{type:"torch",x:-3.6,y:.45,z:-6.1,scale:.9},{type:"torch",x:3.6,y:.45,z:-6.1,scale:.9}]},{id:4,name:"Walk the Plank",par:5,hint:"Cross the ship plank and collect all 6 gems to reveal the hidden cup!",hiddenCup:!0,tee:{x:0,y:0,z:5.1},cup:{x:0,y:0,z:-5.2,radius:.36},gems:[{x:-1.7,y:0,z:-3.7,r:.34,color:"#ff4d6d"},{x:1.7,y:0,z:-3.7,r:.34,color:"#4cc9f0"},{x:-1.9,y:0,z:-5.1,r:.34,color:"#2ec4b6"},{x:1.9,y:0,z:-5.1,r:.34,color:"#ffd166"},{x:-1.4,y:0,z:-6.3,r:.34,color:"#c77dff"},{x:1.4,y:0,z:-6.3,r:.34,color:"#ff9f1c"}],camera:{yaw:.28,pitch:.72,distance:16.5,target:[0,.1,-.2]},island:{cx:0,cz:-.2,rx:6.3,rz:9.1,baseY:-.78},surfaces:[{type:"water",x:0,z:.2,w:9.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:0,z:4.8,w:4.8,d:3.4,y0:0,y1:0},{type:"wood",x:0,z:.2,w:2.2,d:6,y0:0,y1:0},{type:"boost",x:0,z:1.7,w:1.4,d:1.7,y0:0,y1:0,boostDir:[0,-1],boostForce:9.5},{type:"green",x:0,z:-4.9,w:5.6,d:4.6,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.5,x2:2.4,z2:6.5,y:0},{x1:-2.4,z1:6.5,x2:-2.4,z2:3.1,y:0},{x1:2.4,z1:6.5,x2:2.4,z2:3.1,y:0},{x1:-2.4,z1:3.1,x2:-1.1,z2:3.1,y:0},{x1:2.4,z1:3.1,x2:1.1,z2:3.1,y:0},{x1:-1.1,z1:3.1,x2:-1.1,z2:1.1,y:0,h:.34},{x1:1.1,z1:3.1,x2:1.1,z2:1.1,y:0,h:.34},{x1:-1.1,z1:-1,x2:-1.1,z2:-2.6,y:0,h:.34},{x1:1.1,z1:-1,x2:1.1,z2:-2.6,y:0,h:.34},{x1:-2.8,z1:-2.6,x2:-1.1,z2:-2.6,y:0},{x1:2.8,z1:-2.6,x2:1.1,z2:-2.6,y:0},{x1:-2.8,z1:-2.6,x2:-2.8,z2:-7.2,y:0},{x1:2.8,z1:-2.6,x2:2.8,z2:-7.2,y:0},{x1:-2.8,z1:-7.2,x2:2.8,z2:-7.2,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.1,y:-.1,z:-5.8,scale:1.15,variant:0},{type:"palm",x:4.1,y:-.1,z:-4.4,scale:1,variant:2},{type:"shipwreck",x:-3.7,y:-.55,z:.3,scale:1,rot:.6},{type:"skullRock",x:3.6,y:-.48,z:-.5,scale:1.1,rot:-.8},{type:"cannon",x:-3.7,y:-.12,z:4.9,scale:1,rot:.5},{type:"barrel",x:3.5,y:-.12,z:5.1,scale:1}]},{id:5,name:"Galleon Mill",par:3,hint:"Hit the glowing chest for a Cannon Ball — or time the spinning mill sails!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:.75,z:-4.6,radius:.36},camera:{yaw:.28,pitch:.68,distance:15.8,target:[0,.55,-.3]},island:{cx:0,cz:-.2,rx:5.4,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.2,w:4.8,d:4.4,y0:0,y1:0},{type:"green",x:0,z:.5,w:4.8,d:3,y0:.75,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.6,w:5.2,d:5.2,y0:.75,y1:.75}],walls:[{x1:-2.4,z1:6.4,x2:2.4,z2:6.4,y:0},{x1:-2.4,z1:6.4,x2:-2.4,z2:2,y:0},{x1:2.4,z1:6.4,x2:2.4,z2:2,y:0},{x1:-2.4,z1:2,x2:-2.4,z2:-1,y:0,h:1.25},{x1:2.4,z1:2,x2:2.4,z2:-1,y:0,h:1.25},{x1:-2.6,z1:-1,x2:-.95,z2:-1,y:.75,h:1.2},{x1:2.6,z1:-1,x2:.95,z2:-1,y:.75,h:1.2},{x1:-2.6,z1:-1,x2:-2.6,z2:-6.2,y:.75},{x1:2.6,z1:-1,x2:2.6,z2:-6.2,y:.75},{x1:-2.6,z1:-6.2,x2:2.6,z2:-6.2,y:.75}],bumpers:[],chests:[{x:1.55,y:0,z:3.1,r:.52,item:"cannon",rot:-.45}],movers:[{kind:"windmill",x:0,y:.75,z:-.85,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:1.15}],scenery:[{type:"palm",x:-4,y:.3,z:-4.2,scale:1.2,variant:1},{type:"palm",x:4,y:.3,z:-5,scale:1.1,variant:0},{type:"cannon",x:-3.6,y:-.05,z:3.8,scale:1,rot:.6},{type:"barrel",x:3.6,y:-.05,z:4.4,scale:1.05},{type:"torch",x:-3.2,y:.55,z:-1.3,scale:.95},{type:"torch",x:3.2,y:.55,z:-1.3,scale:.95}]},{id:6,name:"Powder Keg Alley",par:3,hint:"Hit a glowing Fuse Keg (or use a Cannon Ball) to blast open the Cracked Wall!",tee:{x:0,y:0,z:4.5},cup:{x:0,y:0,z:-4.4,radius:.36},camera:{yaw:.18,pitch:.76,distance:16,target:[0,.2,0]},island:{cx:0,cz:0,rx:5.9,rz:7.9,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:7.4,d:11.4,y0:0,y1:0,poly:[[-2.2,5.7],[2.2,5.7],[3.7,4],[3.7,-4],[2,-5.7],[-2,-5.7],[-3.7,-4],[-3.7,4]]},{type:"fast",x:0,z:-.2,w:4.6,d:5.2,y0:0,y1:0}],walls:[{x1:-2.2,z1:5.7,x2:2.2,z2:5.7,y:0},{x1:-3.7,z1:4,x2:-2.2,z2:5.7,y:0,bouncy:!0},{x1:3.7,z1:4,x2:2.2,z2:5.7,y:0,bouncy:!0},{x1:-3.7,z1:4,x2:-3.7,z2:-4,y:0},{x1:3.7,z1:4,x2:3.7,z2:-4,y:0},{x1:-3.7,z1:-4,x2:-2,z2:-5.7,y:0,bouncy:!0},{x1:3.7,z1:-4,x2:2,z2:-5.7,y:0,bouncy:!0},{x1:-2,z1:-5.7,x2:2,z2:-5.7,y:0}],bumpers:[{x:-1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:0,y:0,z:-.25,r:.54,bounce:1.38}],puzzleGates:[{id:"h6_cracked",kind:"crackedWall",x1:-3.55,z1:-3.3,x2:3.55,z2:-3.3,y:0,h:.72}],puzzleNodes:[{kind:"fuseKeg",x:-1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}},{kind:"fuseKeg",x:1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}}],runeLines:[{color:"#fb923c",points:[[-1.75,0,-2.2],[-1.75,0,-3.3],[0,0,-3.3]]},{color:"#fb923c",points:[[1.75,0,-2.2],[1.75,0,-3.3],[0,0,-3.3]]}],movers:[],scenery:[{type:"palm",x:-4.6,y:-.1,z:-4.6,scale:1.15,variant:0},{type:"palm",x:4.6,y:-.1,z:-4.4,scale:1.05,variant:2},{type:"cannon",x:-4.7,y:-.1,z:0,scale:1.05,rot:1.5},{type:"cannon",x:4.7,y:-.1,z:0,scale:1.05,rot:-1.5},{type:"barrel",x:-4.5,y:-.1,z:4.3,scale:1.05}]},{id:7,name:"Portcullis Passage",par:4,hint:"Strike the Crystal Switches to flip the Blue & Red Portcullis Gates!",tee:{x:-3,y:0,z:4.4},cup:{x:3,y:0,z:-4.4,radius:.36},camera:{yaw:.22,pitch:.76,distance:16.5,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.5,rz:8.1,baseY:-.22},surfaces:[{type:"green",x:-1.3,z:4.4,w:6,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:0,w:3.4,d:6,y0:0,y1:0},{type:"green",x:1.3,z:-4.4,w:6,d:3.2,y0:0,y1:0}],walls:[{x1:-4.3,z1:6,x2:1.7,z2:6,y:0},{x1:-4.3,z1:6,x2:-4.3,z2:2.8,y:0},{x1:-4.3,z1:2.8,x2:-1.7,z2:2.8,y:0},{x1:1.7,z1:6,x2:1.7,z2:-2.8,y:0},{x1:-1.7,z1:2.8,x2:-1.7,z2:-6,y:0},{x1:-1.7,z1:-6,x2:4.3,z2:-6,y:0},{x1:4.3,z1:-6,x2:4.3,z2:-2.8,y:0},{x1:4.3,z1:-2.8,x2:1.7,z2:-2.8,y:0}],bumpers:[{x:.9,y:0,z:5.1,r:.38,bounce:1.18},{x:-.9,y:0,z:-5.1,r:.38,bounce:1.18}],puzzleNodes:[{kind:"crystalSwitch",x:-1.1,y:0,z:3.45,r:.42},{kind:"crystalSwitch",x:1.15,y:0,z:0,r:.42}],runeLines:[{color:"#38bdf8",points:[[-1.1,0,3.45],[0,0,3.45],[0,0,1.25]]},{color:"#f43f5e",points:[[1.15,0,0],[0,0,0],[0,0,-1.25]]}],movers:[{kind:"gate",crystalColor:"blue",x1:-.85,z1:1.25,x2:.85,z2:1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:0},{kind:"gate",crystalColor:"red",x1:-.85,z1:-1.25,x2:.85,z2:-1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:Math.PI}],scenery:[{type:"palm",x:-3.7,y:-.1,z:-1.6,scale:1.2,variant:2},{type:"palm",x:3.7,y:-.1,z:1.8,scale:1.15,variant:0},{type:"skullRock",x:-3.6,y:-.15,z:-4.2,scale:1.1,rot:.6},{type:"torch",x:-2.4,y:-.05,z:0,scale:.95},{type:"torch",x:2.4,y:-.05,z:0,scale:.95},{type:"barrel",x:3.4,y:-.1,z:4.1,scale:1.05},{type:"anchor",x:-3.6,y:-.1,z:.8,scale:1,rot:-.5}]},{id:8,name:"Cannonball Leap",par:4,hint:"Blast up the cursed-gold ramp to leap the lagoon — or take the side plank!",tee:{x:0,y:0,z:5.2},cup:{x:-.3,y:.5,z:-5.1,radius:.36},camera:{yaw:.34,pitch:.68,distance:17.5,target:[.4,.3,-.3]},island:{cx:.4,cz:-.2,rx:6.9,rz:9.3,baseY:-.78},surfaces:[{type:"water",x:.2,z:-.3,w:10.2,d:6.6,y0:-.52,y1:-.52},{type:"green",x:.6,z:5,w:6.4,d:3.6,y0:0,y1:0},{type:"green",x:-.4,z:1.8,w:2.6,d:2.8,y0:1.12,y1:0,slopeAxis:"z"},{type:"boost",x:-.4,z:1.9,w:1.8,d:2,y0:1,y1:.2,slopeAxis:"z",boostDir:[0,-1],boostForce:17.5},{type:"wood",x:2.95,z:.7,w:1.7,d:5,y0:.5,y1:0,slopeAxis:"z"},{type:"green",x:.6,z:-4.4,w:6.4,d:5.2,y0:.5,y1:.5},{type:"sand",x:-1.7,z:-3.2,w:1.6,d:2,y0:.5,y1:.5}],walls:[{x1:-2.6,z1:6.8,x2:3.8,z2:6.8,y:0},{x1:-2.6,z1:6.8,x2:-2.6,z2:3.2,y:0},{x1:3.8,z1:6.8,x2:3.8,z2:3.2,y:0},{x1:-2.6,z1:3.2,x2:-1.7,z2:3.2,y:0},{x1:.9,z1:3.2,x2:2.1,z2:3.2,y:0},{x1:-1.7,z1:3.2,x2:-1.7,z2:.4,y:0,h:1.48},{x1:.9,z1:3.2,x2:.9,z2:.4,y:0,h:1.48},{x1:3.8,z1:3.2,x2:3.8,z2:-1.8,y:0,h:.85},{x1:-2.6,z1:-1.8,x2:-2.6,z2:-7,y:.5},{x1:3.8,z1:-1.8,x2:3.8,z2:-7,y:.5},{x1:-2.6,z1:-7,x2:3.8,z2:-7,y:.5}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.1,z:-5.8,scale:1.2,variant:1},{type:"palm",x:5,y:.1,z:-5.2,scale:1.1,variant:0},{type:"cannon",x:-3.7,y:-.05,z:4.8,scale:1.15,rot:2.9},{type:"shipwreck",x:-3.9,y:-.55,z:-.4,scale:1.05,rot:.9},{type:"torch",x:-3.2,y:.3,z:-2.2,scale:.95}]},{id:9,name:"Capstan Courtyard",par:6,hint:"Roll through the fire pit to ignite your ball, then light both unlit torches!",tee:{x:-3.2,y:0,z:5.4},cup:{x:2.3,y:.1,z:-7.6,radius:.36},camera:{yaw:.3,pitch:.72,distance:18.8,target:[-.3,.35,-1.2]},island:{cx:-.2,cz:-1.3,rx:7.5,rz:10.7,baseY:-.78},surfaces:[{type:"water",x:-1.8,z:-5.8,w:6,d:5.2,y0:-.52,y1:-.52},{type:"green",x:-3.2,z:5,w:3.8,d:3.4,y0:0,y1:0},{type:"green",x:-3.2,z:2.1,w:3.8,d:2.4,y0:.7,y1:0,slopeAxis:"z"},{type:"green",x:-.6,z:-1.5,w:9,d:4.8,y0:.7,y1:.7},{type:"sand",x:-.2,z:0,w:2.1,d:1.6,y0:.7,y1:.7},{type:"wood",x:2.3,z:-5,w:2.8,d:2.2,y0:.1,y1:.7,slopeAxis:"z"},{type:"green",x:2.3,z:-7.7,w:4.6,d:3.4,y0:.1,y1:.1}],walls:[{x1:-5.1,z1:6.7,x2:-1.3,z2:6.7,y:0},{x1:-5.1,z1:6.7,x2:-5.1,z2:3.3,y:0},{x1:-1.3,z1:6.7,x2:-1.3,z2:3.3,y:0},{x1:-5.1,z1:3.3,x2:-5.1,z2:.9,y:0,h:1.15},{x1:-1.3,z1:3.3,x2:-1.3,z2:.9,y:0,h:1.15},{x1:-5.1,z1:.9,x2:-5.1,z2:-2.3,y:.7},{x1:-5.1,z1:-2.3,x2:-3.5,z2:-3.9,y:.7,bouncy:!0},{x1:-3.5,z1:-3.9,x2:.9,z2:-3.9,y:.7},{x1:-1.3,z1:.9,x2:3.9,z2:.9,y:.7},{x1:3.9,z1:.9,x2:3.9,z2:-3.9,y:.7},{x1:3.9,z1:-3.9,x2:3.7,z2:-3.9,y:.7},{x1:.9,z1:-3.9,x2:.9,z2:-6.1,y:.1,h:.95},{x1:3.7,z1:-3.9,x2:3.7,z2:-6.1,y:.1,h:.95},{x1:0,z1:-6,x2:.9,z2:-6,y:.1},{x1:3.7,z1:-6,x2:4.6,z2:-6,y:.1},{x1:0,z1:-6,x2:0,z2:-9.4,y:.1},{x1:4.6,z1:-6,x2:4.6,z2:-9.4,y:.1},{x1:0,z1:-9.4,x2:4.6,z2:-9.4,y:.1}],bumpers:[{x:2.3,y:.7,z:-1.6,r:.44,bounce:1.22}],puzzleGates:[{id:"h9_barrier",kind:"barrier",x1:.95,z1:-6,x2:3.65,z2:-6,y:.1,h:.68}],puzzleNodes:[{kind:"firePit",x:-.2,y:.7,z:-2.55,r:.68},{kind:"brazier",x:2.85,y:.7,z:-.35,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}},{kind:"brazier",x:2.85,y:.7,z:-2.9,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}}],runeLines:[{color:"#ff922b",points:[[2.85,.7,-.35],[2.3,.7,-3.9],[2.3,.1,-6]]},{color:"#ff922b",points:[[2.85,.7,-2.9],[2.3,.7,-3.9]]}],movers:[{kind:"turnstile",x:-2.1,y:.7,z:-1.6,len:1.55,thick:.28,h:.55,omega:1.1}],scenery:[{type:"palm",x:1.4,y:-.05,z:3.8,scale:1.25,variant:0},{type:"palm",x:5.6,y:-.05,z:-8.2,scale:1.1,variant:1},{type:"skullRock",x:-3.2,y:-.42,z:-6.4,scale:1.25,rot:.5},{type:"cannon",x:-5.8,y:.2,z:-4.2,scale:1.1,rot:.8},{type:"barrel",x:5.1,y:.25,z:-1.4,scale:1.05},{type:"torch",x:-.5,y:.05,z:-9,scale:.95},{type:"torch",x:5.1,y:.05,z:-9,scale:.95}]},{id:10,name:"Anchor's Away",par:3,hint:"Time your drive under the swinging iron ship anchor!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:0,z:-4.8,radius:.36},camera:{yaw:.28,pitch:.7,distance:15.8,target:[0,.35,-.1]},island:{cx:0,cz:0,rx:5.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:4.8,d:3.6,y0:0,y1:0},{type:"wood",x:0,z:.4,w:4.4,d:4.4,y0:0,y1:0},{type:"green",x:0,z:-4,w:5.6,d:4.4,y0:0,y1:0},{type:"sand",x:-1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0},{type:"sand",x:1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.2,x2:2.4,z2:6.2,y:0},{x1:-2.4,z1:6.2,x2:-2.4,z2:2.6,y:0},{x1:2.4,z1:6.2,x2:2.4,z2:2.6,y:0},{x1:-2.4,z1:2.6,x2:-2.2,z2:2.6,y:0},{x1:2.4,z1:2.6,x2:2.2,z2:2.6,y:0},{x1:-2.2,z1:2.6,x2:-2.2,z2:-1.8,y:0},{x1:2.2,z1:2.6,x2:2.2,z2:-1.8,y:0},{x1:-2.2,z1:-1.8,x2:-2.8,z2:-1.8,y:0},{x1:2.2,z1:-1.8,x2:2.8,z2:-1.8,y:0},{x1:-2.8,z1:-1.8,x2:-2.8,z2:-6.2,y:0},{x1:2.8,z1:-1.8,x2:2.8,z2:-6.2,y:0},{x1:-2.8,z1:-6.2,x2:2.8,z2:-6.2,y:0}],bumpers:[],movers:[{kind:"pendulum",x:0,y:0,z:.4,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.85,freq:1.55,phase:0,frameSpan:2.35}],scenery:[{type:"palm",x:-3.9,y:-.1,z:-4.8,scale:1.2,variant:0},{type:"palm",x:3.9,y:-.1,z:-4.6,scale:1.1,variant:2},{type:"anchor",x:-3.4,y:-.1,z:3.8,scale:1.15,rot:.5},{type:"barrel",x:3.4,y:-.1,z:4.2,scale:1.05},{type:"torch",x:-3.2,y:-.05,z:-5.9,scale:.95}]},{id:11,name:"Ricochet Brig",par:4,hint:"Bank off the 45° crimson wall to strike the Golden Eye Switch and lower the brig gate!",tee:{x:2.8,y:0,z:4.8},cup:{x:-2.8,y:0,z:-4.8,radius:.36},camera:{yaw:-.22,pitch:.76,distance:16.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.8,rz:8.2,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:9,d:12.4,y0:0,y1:0,poly:[[1.1,6.2],[4.5,6.2],[4.5,.1],[2.7,-1.7],[-1.1,-1.7],[-1.1,-6.2],[-4.5,-6.2],[-4.5,-.1],[-2.7,1.7],[1.1,1.7]]},{type:"fast",x:0,z:0,w:5,d:2.6,y0:0,y1:0}],walls:[{x1:1.1,z1:6.2,x2:4.5,z2:6.2,y:0},{x1:4.5,z1:6.2,x2:4.5,z2:.1,y:0},{x1:4.5,z1:.1,x2:2.7,z2:-1.7,y:0,bouncy:!0},{x1:2.7,z1:-1.7,x2:-1.1,z2:-1.7,y:0},{x1:-1.1,z1:-1.7,x2:-1.1,z2:-6.2,y:0},{x1:-1.1,z1:-6.2,x2:-4.5,z2:-6.2,y:0},{x1:-4.5,z1:-6.2,x2:-4.5,z2:-.1,y:0},{x1:-4.5,z1:-.1,x2:-2.7,z2:1.7,y:0,bouncy:!0},{x1:-2.7,z1:1.7,x2:1.1,z2:1.7,y:0},{x1:1.1,z1:1.7,x2:1.1,z2:6.2,y:0}],bumpers:[{x:.7,y:0,z:-.55,r:.4,bounce:1.25},{x:-.7,y:0,z:.55,r:.4,bounce:1.25}],chests:[{x:3.6,y:0,z:2,r:.52,item:"magic",rot:-.5}],puzzleGates:[{id:"h11_eye_gate",kind:"barrier",x1:-4.45,z1:-2.8,x2:-1.15,z2:-2.8,y:0,h:.68}],puzzleNodes:[{kind:"eyeSwitch",x:2.35,y:0,z:-1.05,r:.48,action:{openGateIds:["h11_eye_gate"],message:"👁️ Golden Eye Struck! Brig Gate Lowered!"}}],runeLines:[{color:"#fbbf24",points:[[2.35,0,-1.05],[-2.8,0,-1.05],[-2.8,0,-2.8]]}],movers:[],scenery:[{type:"palm",x:-3.2,y:-.1,z:4.2,scale:1.2,variant:1},{type:"palm",x:3.3,y:-.1,z:-4.2,scale:1.15,variant:0},{type:"cannon",x:-1.6,y:-.1,z:3.8,scale:1.05,rot:.4},{type:"skullRock",x:4.9,y:-.15,z:-3,scale:1,rot:-1},{type:"barrel",x:-4.9,y:-.12,z:3.1,scale:1},{type:"torch",x:.3,y:-.1,z:4.6,scale:.9},{type:"torch",x:-.3,y:-.1,z:-4.6,scale:.9}]},{id:12,name:"Dead Man's Split",par:4,hint:"Risk the narrow left boost plank at the flag, or time the right gate!",tee:{x:0,y:0,z:5.2},cup:{x:-1.6,y:0,z:-5.4,radius:.36},camera:{yaw:.24,pitch:.72,distance:17.2,target:[0,.1,-.2]},island:{cx:0,cz:-.1,rx:6.8,rz:9.4,baseY:-.78},surfaces:[{type:"water",x:0,z:0,w:10.6,d:6.4,y0:-.52,y1:-.52},{type:"green",x:0,z:5,w:6.6,d:3.6,y0:0,y1:0},{type:"wood",x:-2.1,z:0,w:1.7,d:6.6,y0:0,y1:0},{type:"boost",x:-2.1,z:1.2,w:1.15,d:2.2,y0:0,y1:0,boostDir:[0,-1],boostForce:11.5},{type:"wood",x:2,z:0,w:2.4,d:6.6,y0:0,y1:0},{type:"green",x:0,z:-5.1,w:6.6,d:3.8,y0:0,y1:0}],walls:[{x1:-3.3,z1:6.8,x2:3.3,z2:6.8,y:0},{x1:-3.3,z1:6.8,x2:-3.3,z2:3.2,y:0},{x1:3.3,z1:6.8,x2:3.3,z2:3.2,y:0},{x1:-3.3,z1:3.2,x2:-2.95,z2:3.2,y:0},{x1:-1.25,z1:3.2,x2:.8,z2:3.2,y:0},{x1:3.2,z1:3.2,x2:3.3,z2:3.2,y:0},{x1:-2.95,z1:3.2,x2:-2.95,z2:1.2,y:0,h:.34},{x1:-2.95,z1:-1.2,x2:-2.95,z2:-3.2,y:0,h:.34},{x1:.8,z1:3.2,x2:.8,z2:-3.2,y:0,h:.36},{x1:3.2,z1:3.2,x2:3.2,z2:-3.2,y:0,h:.36},{x1:-3.3,z1:-3.2,x2:-2.95,z2:-3.2,y:0},{x1:-1.25,z1:-3.2,x2:.8,z2:-3.2,y:0},{x1:3.2,z1:-3.2,x2:3.3,z2:-3.2,y:0},{x1:-3.3,z1:-3.2,x2:-3.3,z2:-7,y:0},{x1:-3.3,z1:-7,x2:1.5,z2:-7,y:0},{x1:1.5,z1:-7,x2:3.3,z2:-5.2,y:0,bouncy:!0},{x1:3.3,z1:-5.2,x2:3.3,z2:-3.2,y:0}],bumpers:[],chests:[{x:2.1,y:0,z:-4.4,r:.52,item:"empty",rot:-.55}],movers:[{kind:"gate",x1:1.38,z1:0,x2:2.62,z2:0,y:0,w:.96,d:.36,h:.52,freq:1.4,phase:0}],scenery:[{type:"palm",x:-4.8,y:-.1,z:-5.8,scale:1.2,variant:2},{type:"palm",x:4.8,y:-.1,z:5.4,scale:1.1,variant:0},{type:"skullRock",x:-.25,y:-.45,z:0,scale:1.05,rot:.1},{type:"shipwreck",x:-4.7,y:-.55,z:.4,scale:1,rot:.7},{type:"barrel",x:-4.4,y:-.1,z:5.5,scale:1}]},{id:13,name:"Crosswind Ramparts",par:5,hint:"Strike the Wind Vane on the east bastion to shift the gale & halt the 4-arm capstan!",tee:{x:-3.6,y:0,z:4.5},cup:{x:-2.4,y:.75,z:-4.1,radius:.36},camera:{yaw:.28,pitch:.74,distance:17.6,target:[.4,.4,.2]},island:{cx:.4,cz:.2,rx:7.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:-3.6,z:4.5,w:3.4,d:3.6,y0:0,y1:0},{type:"wood",x:-.2,z:4.5,w:3.4,d:3.6,y0:0,y1:.75,slopeAxis:"x"},{type:"green",x:3.5,z:.2,w:4,d:12.2,y0:.75,y1:.75},{type:"sand",x:2.35,z:1.3,w:1.5,d:2.4,y0:.75,y1:.75},{type:"green",x:-1.2,z:-4.1,w:5.4,d:3.6,y0:.75,y1:.75}],walls:[{x1:-5.3,z1:6.3,x2:-5.3,z2:2.7,y:0},{x1:-5.3,z1:6.3,x2:-1.9,z2:6.3,y:0},{x1:-5.3,z1:2.7,x2:-1.9,z2:2.7,y:0},{x1:-1.9,z1:6.3,x2:1.5,z2:6.3,y:0,h:1.25},{x1:-1.9,z1:2.7,x2:1.5,z2:2.7,y:0,h:1.25},{x1:1.5,z1:6.3,x2:3.7,z2:6.3,y:.75},{x1:3.7,z1:6.3,x2:5.5,z2:4.5,y:.75,bouncy:!0},{x1:5.5,z1:4.5,x2:5.5,z2:-4.1,y:.75},{x1:5.5,z1:-4.1,x2:3.7,z2:-5.9,y:.75,bouncy:!0},{x1:3.7,z1:-5.9,x2:-3.9,z2:-5.9,y:.75},{x1:-3.9,z1:-5.9,x2:-3.9,z2:-2.3,y:.75},{x1:-3.9,z1:-2.3,x2:1.5,z2:-2.3,y:.75},{x1:1.5,z1:-2.3,x2:1.5,z2:2.7,y:.75}],bumpers:[],puzzleNodes:[{kind:"windVane",x:4.55,y:.75,z:3.6,r:.5,newWind:{x:-.92,z:-.38,mph:14},action:{freezeMoverIndices:[0],message:"🌬️ Wind Shifted! Tailwind & Capstan Halted!"}}],runeLines:[{color:"#38bdf8",points:[[4.55,.75,3.6],[4.55,.75,-1.6],[3.5,.75,-1.6]]}],movers:[{kind:"turnstile",x:3.5,y:.75,z:-1.6,len:1.55,thick:.24,h:.55,omega:1.05,arms:4}],scenery:[{type:"palm",x:-1.4,y:0,z:.2,scale:1.25,variant:1},{type:"cannon",x:-3.4,y:0,z:.3,scale:1.1,rot:1.6},{type:"palm",x:6.2,y:.25,z:-5.2,scale:1.1,variant:0},{type:"barrel",x:-4.8,y:.25,z:-4.8,scale:1.05},{type:"torch",x:6,y:.3,z:.2,scale:.95}]},{id:14,name:"Double-Deck Galleon",par:4,hint:"Climb to the upper ship deck, dodge the kegs & gate, then drop to the bow!",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.15,z:-7.5,radius:.36},camera:{yaw:.34,pitch:.68,distance:19.2,target:[0,.4,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.6,baseY:-.22},surfaces:[{type:"green",x:0,z:6.4,w:4.8,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:3.6,w:3.2,d:2.4,y0:.85,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-.2,w:5.6,d:5.2,y0:.85,y1:.85},{type:"wood",x:0,z:-3.9,w:3,d:2.2,y0:.15,y1:.85,slopeAxis:"z"},{type:"green",x:0,z:-7.1,w:5.2,d:4.2,y0:.15,y1:.15}],walls:[{x1:-2.4,z1:8,x2:2.4,z2:8,y:0},{x1:-2.4,z1:8,x2:-2.4,z2:4.8,y:0},{x1:2.4,z1:8,x2:2.4,z2:4.8,y:0},{x1:-2.4,z1:4.8,x2:-1.6,z2:4.8,y:0},{x1:2.4,z1:4.8,x2:1.6,z2:4.8,y:0},{x1:-1.6,z1:4.8,x2:-1.6,z2:2.4,y:0,h:1.32},{x1:1.6,z1:4.8,x2:1.6,z2:2.4,y:0,h:1.32},{x1:-2.8,z1:2.4,x2:-1.6,z2:2.4,y:.85},{x1:2.8,z1:2.4,x2:1.6,z2:2.4,y:.85},{x1:-2.8,z1:2.4,x2:-2.8,z2:-2.8,y:.85},{x1:2.8,z1:2.4,x2:2.8,z2:-2.8,y:.85},{x1:-2.8,z1:-2.8,x2:-1.5,z2:-2.8,y:.85},{x1:2.8,z1:-2.8,x2:1.5,z2:-2.8,y:.85},{x1:-1.5,z1:-2.8,x2:-1.5,z2:-5,y:.15,h:1.18},{x1:1.5,z1:-2.8,x2:1.5,z2:-5,y:.15,h:1.18},{x1:-2.6,z1:-5,x2:-1.5,z2:-5,y:.15},{x1:2.6,z1:-5,x2:1.5,z2:-5,y:.15},{x1:-2.6,z1:-5,x2:-2.6,z2:-9.2,y:.15},{x1:2.6,z1:-5,x2:2.6,z2:-9.2,y:.15},{x1:-2.6,z1:-9.2,x2:2.6,z2:-9.2,y:.15}],bumpers:[{x:-1.4,y:.85,z:.85,r:.44,bounce:1.25},{x:1.4,y:.85,z:.85,r:.44,bounce:1.25}],chests:[{x:1.55,y:0,z:5.5,r:.52,item:"empty",rot:-.5}],movers:[{kind:"gate",x1:-1.45,z1:-1.35,x2:1.45,z2:-1.35,y:.85,w:1.45,d:.36,h:.55,freq:1.4,phase:0}],scenery:[{type:"shipwreck",x:-4.2,y:.25,z:-.2,scale:1.15,rot:.2},{type:"cannon",x:4.1,y:.25,z:.4,scale:1.1,rot:-1.5},{type:"cannon",x:4.1,y:.25,z:-1.2,scale:1.1,rot:-1.5},{type:"palm",x:-3.9,y:-.1,z:-7.8,scale:1.15,variant:0},{type:"palm",x:3.9,y:-.1,z:6.4,scale:1.1,variant:2},{type:"barrel",x:-3.7,y:-.1,z:6.4,scale:1.05}]},{id:15,name:"Twin Anchors",par:5,hint:"Ring the Brass Bells in order (I → II → III) to lock the Twin Anchors high!",tee:{x:0,y:0,z:6},cup:{x:0,y:0,z:-6.8,radius:.36},camera:{yaw:.26,pitch:.7,distance:18.6,target:[0,.35,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.8,w:5,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:.2,w:4.4,d:8,y0:0,y1:0},{type:"fast",x:0,z:.2,w:2,d:7.4,y0:0,y1:0},{type:"green",x:0,z:-6.2,w:6.4,d:4.8,y0:0,y1:0},{type:"sand",x:-2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0},{type:"sand",x:2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0}],walls:[{x1:-2.5,z1:7.4,x2:2.5,z2:7.4,y:0},{x1:-2.5,z1:7.4,x2:-2.5,z2:4.2,y:0},{x1:2.5,z1:7.4,x2:2.5,z2:4.2,y:0},{x1:-2.5,z1:4.2,x2:-2.2,z2:4.2,y:0},{x1:2.5,z1:4.2,x2:2.2,z2:4.2,y:0},{x1:-2.2,z1:4.2,x2:-2.2,z2:-3.8,y:0},{x1:2.2,z1:4.2,x2:2.2,z2:-3.8,y:0},{x1:-2.2,z1:-3.8,x2:-3.2,z2:-3.8,y:0},{x1:2.2,z1:-3.8,x2:3.2,z2:-3.8,y:0},{x1:-3.2,z1:-3.8,x2:-3.2,z2:-8.6,y:0},{x1:3.2,z1:-3.8,x2:3.2,z2:-8.6,y:0},{x1:-3.2,z1:-8.6,x2:3.2,z2:-8.6,y:0}],bumpers:[],puzzleNodes:[{kind:"bell",x:-1.65,y:0,z:4.95,r:.44,order:1,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}},{kind:"bell",x:1.65,y:0,z:4.95,r:.44,order:2,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}},{kind:"bell",x:-1.55,y:0,z:3.25,r:.44,order:3,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}}],runeLines:[{color:"#fbbf24",points:[[-1.65,0,4.95],[1.65,0,4.95],[-1.55,0,3.25],[0,0,2],[0,0,-1.6]]}],movers:[{kind:"pendulum",x:0,y:0,z:2,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:0,frameSpan:2.35},{kind:"pendulum",x:0,y:0,z:-1.6,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:Math.PI,frameSpan:2.35}],scenery:[{type:"palm",x:-4.2,y:-.1,z:-7.4,scale:1.2,variant:1},{type:"palm",x:4.2,y:-.1,z:-7,scale:1.1,variant:0},{type:"anchor",x:-3.7,y:-.1,z:.2,scale:1.15,rot:.9},{type:"anchor",x:3.7,y:-.1,z:.2,scale:1.15,rot:-.9},{type:"torch",x:-3.5,y:-.05,z:4.8,scale:.95},{type:"torch",x:3.5,y:-.05,z:4.8,scale:.95},{type:"skullRock",x:-4.1,y:-.12,z:6.2,scale:1,rot:.7}]},{id:16,name:"Skull Lagoon",par:4,hint:"Launch straight across Skull Lagoon — or loop around the capstan boardwalk!",tee:{x:-2.4,y:0,z:5},cup:{x:-2.4,y:0,z:-5.4,radius:.36},camera:{yaw:.32,pitch:.72,distance:18.6,target:[.2,.2,-.2]},island:{cx:.2,cz:-.2,rx:7.4,rz:9.6,baseY:-.78},surfaces:[{type:"water",x:-.6,z:-.2,w:6.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:-.2,z:4.8,w:9.6,d:3.6,y0:0,y1:0},{type:"green",x:-2.4,z:1.7,w:2.4,d:2.6,y0:1.05,y1:0,slopeAxis:"z"},{type:"boost",x:-2.4,z:1.8,w:1.7,d:2,y0:.95,y1:.15,slopeAxis:"z",boostDir:[0,-1],boostForce:17},{type:"wood",x:3.2,z:0,w:3.2,d:6.4,y0:0,y1:0},{type:"green",x:-.2,z:-5,w:9.6,d:5,y0:0,y1:0},{type:"sand",x:.3,z:-4.2,w:1.8,d:2,y0:0,y1:0}],walls:[{x1:-5,z1:6.6,x2:3,z2:6.6,y:0},{x1:3,z1:6.6,x2:4.8,z2:4.8,y:0,bouncy:!0},{x1:-5,z1:6.6,x2:-5,z2:3,y:0},{x1:-5,z1:3,x2:-3.6,z2:3,y:0},{x1:-1.2,z1:3,x2:1.6,z2:3,y:0},{x1:-3.6,z1:3,x2:-3.6,z2:.4,y:0,h:1.42},{x1:-1.2,z1:3,x2:-1.2,z2:.4,y:0,h:1.42},{x1:4.8,z1:4.8,x2:4.8,z2:-5.7,y:0},{x1:1.6,z1:3,x2:1.6,z2:-2.5,y:0},{x1:4.8,z1:-5.7,x2:3,z2:-7.5,y:0,bouncy:!0},{x1:3,z1:-7.5,x2:-5,z2:-7.5,y:0},{x1:-5,z1:-7.5,x2:-5,z2:-2.5,y:0}],bumpers:[],movers:[{kind:"turnstile",x:3.2,y:0,z:.1,len:1.25,thick:.24,h:.52,omega:1.15}],scenery:[{type:"skullRock",x:.1,y:-.45,z:-.3,scale:1.35,rot:-.4},{type:"palm",x:-5.8,y:-.1,z:-6.4,scale:1.2,variant:0},{type:"palm",x:5.9,y:-.1,z:-5.6,scale:1.1,variant:2},{type:"palm",x:-5.8,y:-.1,z:5.6,scale:1.05,variant:1},{type:"shipwreck",x:-5.4,y:-.5,z:-.5,scale:1.05,rot:.5},{type:"torch",x:-4.4,y:-.05,z:-2.9,scale:.95}]},{id:17,name:"Bastion Windmill",par:5,hint:"",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.8,z:-6.2,radius:.36},camera:{yaw:.28,pitch:.68,distance:18.8,target:[0,.55,-.4]},island:{cx:0,cz:-.2,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.2,w:5.2,d:5.6,y0:0,y1:0},{type:"wood",x:0,z:1,w:4.8,d:2.8,y0:.8,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-4.2,w:5.6,d:7.6,y0:.8,y1:.8}],walls:[{x1:-2.6,z1:8,x2:2.6,z2:8,y:0},{x1:-2.6,z1:8,x2:-2.6,z2:2.4,y:0},{x1:2.6,z1:8,x2:2.6,z2:2.4,y:0},{x1:-2.6,z1:2.4,x2:-2.4,z2:2.4,y:0},{x1:2.6,z1:2.4,x2:2.4,z2:2.4,y:0},{x1:-2.4,z1:2.4,x2:-2.4,z2:-.4,y:0,h:1.3},{x1:2.4,z1:2.4,x2:2.4,z2:-.4,y:0,h:1.3},{x1:-2.8,z1:-.4,x2:-.95,z2:-.4,y:.8,h:1.2},{x1:2.8,z1:-.4,x2:.95,z2:-.4,y:.8,h:1.2},{x1:-2.8,z1:-.4,x2:-2.8,z2:-8,y:.8},{x1:2.8,z1:-.4,x2:2.8,z2:-8,y:.8},{x1:-2.8,z1:-8,x2:2.8,z2:-8,y:.8}],bumpers:[{x:-1.65,y:.8,z:-4,r:.44,bounce:1.25},{x:1.65,y:.8,z:-4,r:.44,bounce:1.25}],chests:[{x:0,y:.8,z:-4.8,r:.52,item:"wing",rot:0,dropOnAllPiratesKnocked:!0}],puzzleNodes:[{kind:"stormConduit",x:-1.85,y:0,z:5.2,r:.48,action:{freezeMoverIndices:[0,1],clearLightning:!0}}],runeLines:[{color:"#74c0fc",points:[[-1.85,0,5.2],[-1.85,0,2.4],[0,.8,-.4],[0,.8,-3.2]]}],movers:[{kind:"gate",x1:-1.45,z1:3.9,x2:1.45,z2:3.9,y:0,w:1.45,d:.36,h:.55,freq:1.3,phase:0},{kind:"windmill",x:0,y:.8,z:-.4,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:-1.25}],scenery:[{type:"palm",x:-4.2,y:.35,z:-6.4,scale:1.2,variant:2},{type:"palm",x:4.2,y:.35,z:-6.6,scale:1.15,variant:0},{type:"cannon",x:-4,y:-.05,z:5.8,scale:1.1,rot:.5},{type:"cannon",x:4,y:-.05,z:5.8,scale:1.1,rot:-.5},{type:"torch",x:-3.5,y:.55,z:-1.2,scale:.95},{type:"torch",x:3.5,y:.55,z:-1.2,scale:.95},{type:"barrel",x:-4,y:.35,z:-3.5,scale:1.05}]},{id:18,name:"The Ghost Galleon",par:9,hauntedShip:!0,cupSealed:!0,hint:"Break all 4 emerald Cursed Seals across the haunted decks to unseal the Captain's Cup!",tee:{x:0,y:0,z:16.4},cup:{x:0,y:1.5,z:-17.8,radius:.36},camera:{yaw:.24,pitch:.72,distance:23,target:[0,.5,9.5]},island:{cx:0,cz:-.5,rx:6.8,rz:21.5,baseY:-.35},surfaces:[{type:"wood",x:0,z:14.75,w:6.4,d:6.5,y0:0,y1:0},{type:"water",x:0,z:8,w:2.2,d:7,y0:-.22,y1:-.22},{type:"wood",x:-2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"boost",x:-2.15,z:8,w:1.2,d:3.4,y0:0,y1:0,boostDir:[0,-1],boostForce:11},{type:"wood",x:2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"sand",x:2.15,z:6.6,w:1.6,d:2.2,y0:0,y1:0},{type:"wood",x:0,z:.5,w:7.2,d:8,y0:0,y1:0},{type:"fast",x:0,z:.5,w:2.2,d:6.2,y0:0,y1:0},{type:"wood",x:0,z:-5,w:4.6,d:3,y0:.9,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-9.5,w:6.8,d:6,y0:.9,y1:.9},{type:"sand",x:-2.1,z:-8.2,w:1.7,d:2.2,y0:.9,y1:.9},{type:"wood",x:0,z:-13.5,w:3.8,d:2,y0:1.5,y1:.9,slopeAxis:"z"},{type:"green",x:0,z:-17,w:6.4,d:5,y0:1.5,y1:1.5,poly:[[-3.2,-14.5],[3.2,-14.5],[3.2,-17.5],[1.5,-19.5],[-1.5,-19.5],[-3.2,-17.5]]}],walls:[{x1:-3.2,z1:18,x2:3.2,z2:18,y:0},{x1:-3.2,z1:18,x2:-3.2,z2:4.5,y:0},{x1:3.2,z1:18,x2:3.2,z2:4.5,y:0},{x1:-3.2,z1:4.5,x2:-3.6,z2:4.5,y:0},{x1:3.2,z1:4.5,x2:3.6,z2:4.5,y:0},{x1:-3.6,z1:4.5,x2:-3.6,z2:-3.5,y:0},{x1:3.6,z1:4.5,x2:3.6,z2:-3.5,y:0},{x1:-3.6,z1:-3.5,x2:-2.3,z2:-3.5,y:0},{x1:3.6,z1:-3.5,x2:2.3,z2:-3.5,y:0},{x1:-2.3,z1:-3.5,x2:-2.3,z2:-6.5,y:0,h:1.4},{x1:2.3,z1:-3.5,x2:2.3,z2:-6.5,y:0,h:1.4},{x1:-3.4,z1:-6.5,x2:-2.3,z2:-6.5,y:.9},{x1:2.3,z1:-6.5,x2:3.4,z2:-6.5,y:.9},{x1:-3.4,z1:-6.5,x2:-3.4,z2:-12.5,y:.9},{x1:3.4,z1:-6.5,x2:3.4,z2:-12.5,y:.9},{x1:-3.4,z1:-12.5,x2:-1.9,z2:-12.5,y:.9},{x1:3.4,z1:-12.5,x2:1.9,z2:-12.5,y:.9},{x1:-1.9,z1:-12.5,x2:-1.9,z2:-14.5,y:.9,h:1.1},{x1:1.9,z1:-12.5,x2:1.9,z2:-14.5,y:.9,h:1.1},{x1:-3.2,z1:-14.5,x2:-1.9,z2:-14.5,y:1.5},{x1:1.9,z1:-14.5,x2:3.2,z2:-14.5,y:1.5},{x1:-3.2,z1:-14.5,x2:-3.2,z2:-17.5,y:1.5},{x1:3.2,z1:-14.5,x2:3.2,z2:-17.5,y:1.5},{x1:-3.2,z1:-17.5,x2:-1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:3.2,z1:-17.5,x2:1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:-1.5,z1:-19.5,x2:1.5,z2:-19.5,y:1.5}],bumpers:[{x:-1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:2,y:.9,z:-11,r:.44,bounce:1.4},{x:-1.45,y:1.5,z:-16,r:.42,bounce:1.4},{x:1.45,y:1.5,z:-16,r:.42,bounce:1.4}],puzzleNodes:[{kind:"cursedSeal",x:-2.2,y:0,z:14.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.15,y:0,z:9.6,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:-2.6,y:0,z:.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.4,y:.9,z:-8.2,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}}],runeLines:[{color:"#2dd4bf",points:[[-2.2,0,14.4],[0,0,12],[2.15,0,9.6],[2.15,0,4.5],[-2.6,0,.4],[0,0,-3.5],[0,.9,-6.5],[2.4,.9,-8.2],[0,.9,-12.5],[0,1.5,-14.5],[0,1.5,-17.8]]}],movers:[{kind:"gate",x1:-2,z1:2.2,x2:2,z2:2.2,y:0,w:1.45,d:.36,h:.56,freq:1.15,phase:0},{kind:"turnstile",x:0,y:0,z:-1.2,len:1.75,thick:.26,h:.55,omega:1.15},{kind:"pendulum",x:0,y:.9,z:-9.5,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.88,freq:1.5,phase:.5,frameSpan:3.2}],fallingObstacles:[{kind:"barrel",label:"Rum Barrels",x:-1.1,y:0,z:12.2,r:.48},{kind:"beam",label:"Mast Beam",x1:.85,z1:3.8,x2:2.85,z2:2.8,y:0,thick:.34,h:.52},{kind:"crate",label:"Cursed Crate",x:-1.8,y:0,z:-2.4,w:1.2,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:1.2,y:.9,z:-7.2,r:.46,bounce:1.35},{kind:"beam",label:"Broken Spar",x1:-2.8,z1:-11.4,x2:-.9,z2:-10.5,y:.9,thick:.34,h:.52},{kind:"barrel",label:"Grog Barrels",x:0,y:1.5,z:-15.4,r:.46},{kind:"crate",label:"Cargo Crate",x:1.85,y:0,z:15.2,w:1.15,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:-1.9,y:0,z:3.4,r:.46,bounce:1.35},{kind:"barrel",label:"Salt Barrels",x:2.2,y:0,z:-.4,r:.48},{kind:"crate",label:"Gunner Crate",x:-.95,y:.9,z:-7.1,w:1.1,d:.95,h:.72},{kind:"keg",label:"Powder Keg",x:1.7,y:0,z:12.4,r:.46,bounce:1.35},{kind:"beam",label:"Yardarm Timber",x1:.9,z1:-16.8,x2:2.55,z2:-17.4,y:1.5,thick:.32,h:.5}],scenery:[{type:"cannon",x:-4.2,y:.05,z:3,scale:1.05,rot:1.55},{type:"cannon",x:4.2,y:.05,z:-.6,scale:1.05,rot:-1.55},{type:"cannon",x:-4,y:.95,z:-8.6,scale:1,rot:1.55},{type:"cannon",x:4,y:.95,z:-10.6,scale:1,rot:-1.55},{type:"barrel",x:-4.1,y:0,z:14.8,scale:1.05},{type:"skullRock",x:0,y:1.5,z:-20.6,scale:.95,rot:0},{type:"shipwreck",x:-5,y:-.35,z:8.2,scale:1.1,rot:.3},{type:"shipwreck",x:5,y:-.35,z:-4.8,scale:1.05,rot:-.4}]}],fh={1:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},2:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},3:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},4:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},5:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},6:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},7:{timeOfDay:"sunset",condition:"breezy",icon:"🌅",label:"Golden Sunset",rain:0,lightning:!1,wind:{x:.9,z:.35,mph:9}},8:{timeOfDay:"sunset",condition:"windy",icon:"🌅",label:"Sunset Gale",rain:0,lightning:!1,wind:{x:-1,z:-.2,mph:13}},9:{timeOfDay:"sunset",condition:"clear",icon:"🌅",label:"Amber Dusk",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},10:{timeOfDay:"morning",condition:"breezy",icon:"⛅",label:"Harbor Breeze",rain:0,lightning:!1,wind:{x:-.9,z:.3,mph:10}},11:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Thunder Squall",rain:.85,lightning:!0,wind:{x:.85,z:-.5,mph:9}},12:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Stormy Reef",rain:.9,lightning:!0,wind:{x:-.95,z:-.25,mph:12}},13:{timeOfDay:"moonlit",condition:"windy",icon:"🌙",label:"Moonlit Gale",rain:0,lightning:!1,wind:{x:-.6,z:-.8,mph:14}},14:{timeOfDay:"moonlit",condition:"breezy",icon:"🌙",label:"Moonlit Galleon",rain:0,lightning:!1,wind:{x:.9,z:-.35,mph:8}},15:{timeOfDay:"moonlit",condition:"rain",icon:"🌙",label:"Midnight Drizzle",rain:.68,lightning:!1,wind:{x:-.85,z:-.45,mph:11}},16:{timeOfDay:"tempest",condition:"storm",icon:"⛈️",label:"Haunted Tempest",rain:.88,lightning:!0,wind:{x:.95,z:-.3,mph:13}},17:{timeOfDay:"tempest",condition:"storm",icon:"⚡",label:"Lightning Bastion",rain:.92,lightning:!0,wind:{x:0,z:0,mph:0},lightningSpot:{x:0,y:.8,z:-3.2,r:1.2}},18:{timeOfDay:"tempest",condition:"storm",icon:"👻",label:"Haunted Galleon",rain:0,lightning:!0,sheltered:!0,wind:{x:0,z:0,mph:0}}},iy={10:[{x:1.3,y:0,z:-3.5,aggroRadius:7,speed:.82}],11:[{x:-1.6,y:0,z:-3.6,aggroRadius:7,speed:.85}],12:[{x:.4,y:0,z:-4.4,aggroRadius:7.2,speed:.85}],13:[{x:-.8,y:.75,z:-3.4,aggroRadius:7.2,speed:.85}],14:[{x:1.2,y:.15,z:-6.2,aggroRadius:7.5,speed:.88}],15:[{x:-1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.88},{x:1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.84}],16:[{x:-.9,y:0,z:-4.2,aggroRadius:7.5,speed:.9},{x:1.6,y:0,z:-5.2,aggroRadius:7.5,speed:.85}],17:[{x:1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.9},{x:-1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.86}],18:[{x:1.8,y:0,z:.6,aggroRadius:7.2,speed:.88},{x:-1.3,y:.9,z:-10.4,aggroRadius:7.2,speed:.88},{x:1.1,y:1.5,z:-16.8,aggroRadius:7.5,speed:.92}]};Pe.forEach(i=>{var s;const t=fh[i.id]||fh[1],e=!!((s=i.puzzleNodes)!=null&&s.some(o=>o.kind==="brazier"||o.kind==="firePit")),n=Math.hypot(t.wind.x,t.wind.z);i.weather={...t,rain:e?0:t.rain,wind:{x:n>.001?t.wind.x/n:0,z:n>.001?t.wind.z/n:0,mph:t.wind.mph}},i.pirates=iy[i.id]||[]});const br=Pe.reduce((i,t)=>i+t.par,0);function Dn(i=1337){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ph(i="#49b563",t="#3ca055"){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),o=8,r=512/o;for(let l=0;l<o;l++){s.fillStyle=l%2===0?i:t,s.fillRect(l*r,0,r,512);const h=s.createLinearGradient(l*r,0,(l+1)*r,0);h.addColorStop(0,"rgba(255,250,220,0.06)"),h.addColorStop(.5,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,0.05)"),s.fillStyle=h,s.fillRect(l*r,0,r,512)}const a=Dn(42);for(let l=0;l<6500;l++){const h=a()*512,d=a()*512,u=a()>.5;s.fillStyle=u?"rgba(225,255,205,0.08)":"rgba(15,60,28,0.08)",s.fillRect(h,d,2,2)}const c=new mn(n);return c.colorSpace=ze,c.wrapS=ln,c.wrapT=ln,c.anisotropy=8,c}function sy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=e.createImageData(256,256),r=s.createImageData(256,256),a=Dn(99);for(let h=0;h<256;h++)for(let d=0;d<256;d++){const u=(h*256+d)*4,g=d/256*Math.PI*2,m=h/256*Math.PI*2,x=Math.sin(g*5+Math.sin(m*2)*.9)*.5+.5,f=(a()-.5)*16;o.data[u]=Math.min(255,Math.max(0,236+x*17+f)),o.data[u+1]=Math.min(255,Math.max(0,206+x*16+f*.8)),o.data[u+2]=Math.min(255,Math.max(0,142+x*15+f*.6)),o.data[u+3]=255;const p=Math.min(255,Math.max(0,95+x*130+f*1.4));r.data[u]=p,r.data[u+1]=p,r.data[u+2]=p,r.data[u+3]=255}e.putImageData(o,0,0),s.putImageData(r,0,0);const c=new mn(t);c.colorSpace=ze,c.wrapS=c.wrapT=ln;const l=new mn(n);return l.wrapS=l.wrapT=ln,{map:c,bumpMap:l}}function oy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#9c6b43",e.fillRect(0,0,256,256);const n=Dn(777);for(let o=0;o<256;o+=2){const r=(n()-.5)*18;e.fillStyle=r>0?`rgba(255,225,180,${r/110})`:`rgba(55,28,12,${-r/100})`,e.fillRect(0,o,256,2)}e.strokeStyle="rgba(48, 26, 12, 0.45)",e.lineWidth=3;for(let o=1;o<4;o++){const r=o*256/4;e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}for(let o=0;o<4;o++){const r=o*256/4;e.strokeStyle="rgba(42, 24, 12, 0.32)",e.lineWidth=2,e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.fillStyle="#3b3733";for(let a=0;a<4;a++){const c=(a+.5)*64;e.beginPath(),e.arc(r+10,c,3.2,0,Math.PI*2),e.fill()}}const s=new mn(t);return s.colorSpace=ze,s.wrapS=s.wrapT=ln,s}function ry(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#bd814c",e.fillRect(0,0,256,256);const n=Dn(314),s=6,o=256/s;for(let a=0;a<s;a++){const c=(n()-.5)*20;e.fillStyle=c>0?`rgba(255,230,190,${c/140})`:`rgba(60,30,10,${-c/140})`,e.fillRect(a*o,0,o,256),e.strokeStyle="rgba(65, 36, 16, 0.42)",e.lineWidth=2,e.beginPath(),e.moveTo(a*o,0),e.lineTo(a*o,256),e.stroke()}for(let a=0;a<256;a+=3)e.fillStyle=n()>.5?"rgba(255,230,195,0.05)":"rgba(55,28,10,0.06)",e.fillRect(0,a,256,2);const r=new mn(t);return r.colorSpace=ze,r.wrapS=r.wrapT=ln,r}function ay(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#0f8c82",e.fillRect(0,0,256,256),e.fillStyle="rgba(255, 212, 82, 0.35)",e.fillRect(0,0,14,256),e.fillRect(242,0,14,256),e.lineWidth=24,e.lineCap="round",e.lineJoin="round";for(let s=-1;s<3;s++){const o=s*96+48;e.strokeStyle="rgba(255, 224, 102, 0.96)",e.beginPath(),e.moveTo(36,o+42),e.lineTo(128,o-22),e.lineTo(220,o+42),e.stroke()}const n=new mn(t);return n.colorSpace=ze,n.wrapS=n.wrapT=ln,n}function yu(){const e=document.createElement("canvas");e.width=256,e.height=144;const n=e.getContext("2d");n.fillStyle="#1b1d22",n.fillRect(0,0,256,144),n.fillStyle="#c92a2a",n.fillRect(0,0,256,14),n.fillRect(0,130,256,14),n.fillStyle="#ffd166",n.fillRect(0,14,256,4),n.fillRect(0,126,256,4);const s=256*.36,o=144*.5;n.save(),n.translate(s,o),n.strokeStyle="#f8f5ec",n.lineWidth=9,n.lineCap="round";for(const a of[-.48,.48]){n.save(),n.rotate(a),n.beginPath(),n.moveTo(-38,0),n.lineTo(38,0),n.stroke(),n.fillStyle="#f8f5ec";for(const c of[-38,38])n.beginPath(),n.arc(c,-5,5,0,Math.PI*2),n.arc(c,5,5,0,Math.PI*2),n.fill();n.restore()}n.fillStyle="#fcfaf2",n.beginPath(),n.arc(0,-6,22,0,Math.PI*2),n.fill(),n.fillRect(-12,8,24,14),n.fillStyle="#1b1d22",n.beginPath(),n.arc(-8,-6,5.5,0,Math.PI*2),n.arc(8,-6,5.5,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(0,1),n.lineTo(-3.5,8),n.lineTo(3.5,8),n.closePath(),n.fill(),n.strokeStyle="#1b1d22",n.lineWidth=2;for(const a of[-6,0,6])n.beginPath(),n.moveTo(a,13),n.lineTo(a,22),n.stroke();n.restore();const r=new mn(e);return r.colorSpace=ze,r}function cy(){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),s=n.createImageData(512,256),o=document.createElement("canvas");o.width=512,o.height=256;const r=o.getContext("2d");r.fillStyle="#fdfaf2",r.fillRect(0,0,512,256),r.fillStyle="#c92a2a",r.fillRect(0,256*.465,512,256*.07),r.fillStyle="#ffd166",r.fillRect(0,256*.488,512,256*.024);const a=14,c=28,l=[];for(let g=1;g<a;g++){const m=g/a,x=(m-.5)*Math.PI,f=Math.max(6,Math.round(c*Math.cos(x)));for(let p=0;p<f;p++){const _=(p+g%2*.5)/f;l.push({u:_,v:m,cosLat:Math.max(.25,Math.cos(x))})}}const h=.027;for(let g=0;g<256;g++){const m=g/256;for(let x=0;x<512;x++){const f=x/512;let p=0,_=0,v=1;for(let A=0;A<l.length;A++){const C=l[A];let R=f-C.u;R>.5&&(R-=1),R<-.5&&(R+=1);const z=R*C.cosLat*2,S=m-C.v,M=z*z+S*S,T=h*h;if(M<T){const U=Math.sqrt(M)/h*.72,V=Math.atan2(S,z);p=Math.cos(V)*U,_=Math.sin(V)*U,v=Math.sqrt(Math.max(.05,1-p*p-_*_));break}}const y=(g*512+x)*4;s.data[y]=Math.round((p*.5+.5)*255),s.data[y+1]=Math.round((_*.5+.5)*255),s.data[y+2]=Math.round((v*.5+.5)*255),s.data[y+3]=255}}n.putImageData(s,0,0);const d=new mn(e);d.wrapS=ln,d.wrapT=di;const u=new mn(o);return u.colorSpace=ze,u.wrapS=ln,{map:u,normalMap:d}}function ly(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);return n.addColorStop(0,"rgba(18, 22, 16, 0.58)"),n.addColorStop(.55,"rgba(18, 22, 16, 0.24)"),n.addColorStop(1,"rgba(18, 22, 16, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new mn(t)}function hy(){const i=new Me(195,32,24),t=new kn({side:tn,depthWrite:!1,uniforms:{uTopColor:{value:new Gt("#165a96")},uMidColor:{value:new Gt("#4eb7dc")},uHorizonColor:{value:new Gt("#ffe0a8")},uBottomColor:{value:new Gt("#8cd3dc")},uSunDir:{value:new L(.58,.52,-.62).normalize()},uSunColor:{value:new Gt("#ffe8b3")},uSunGlow:{value:.52},uMoonMode:{value:0},uStarIntensity:{value:0},uFlash:{value:0},uTime:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform float uMoonMode;
      uniform float uStarIntensity;
      uniform float uFlash;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash31(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col;
        if (h >= 0.0) {
          float t1 = smoothstep(0.0, 0.26, h);
          float t2 = smoothstep(0.20, 0.85, h);
          col = mix(uHorizonColor, uMidColor, t1);
          col = mix(col, uTopColor, t2);
        } else {
          float tb = smoothstep(0.0, -0.45, h);
          col = mix(uHorizonColor, uBottomColor, tb);
        }

        // Crisp twinkling night stars on moonlit & sunset holes
        if (uStarIntensity > 0.01 && h > 0.04) {
          vec3 grid = floor(dir * 135.0);
          float rnd = hash31(grid);
          if (rnd > 0.992) {
            float twinkle = 0.58 + 0.42 * sin(uTime * (2.2 + fract(rnd * 73.1) * 4.5) + rnd * 120.0);
            float starMask = smoothstep(0.04, 0.24, h);
            col += vec3(0.86, 0.94, 1.0) * starMask * twinkle * uStarIntensity * 1.15;
          }
        }

        // Sun halo or crisp silver full moon disc
        float sunAmt = max(dot(dir, uSunDir), 0.0);
        if (uMoonMode > 0.5) {
          float moonHalo = pow(sunAmt, 16.0) * 0.42;
          float moonDisc = smoothstep(0.9968, 0.9978, sunAmt);
          col += uSunColor * (moonHalo + moonDisc * 1.15) * uSunGlow;
        } else {
          col += uSunColor * pow(sunAmt, 12.0) * 0.48 * uSunGlow;
          col += mix(uSunColor, vec3(1.0), 0.5) * pow(sunAmt, 140.0) * 0.92 * uSunGlow;
        }

        // Electric blue-white storm lightning sky flash
        if (uFlash > 0.001) {
          col = mix(col, vec3(0.78, 0.89, 1.0), clamp(uFlash * 0.72, 0.0, 0.85));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `});return new D(i,t)}function uy(){return new kn({transparent:!0,uniforms:{uTime:{value:0},uDeepColor:{value:new Gt("#0c6e8c")},uShallowColor:{value:new Gt("#2ad8c6")},uFoamColor:{value:new Gt("#eafffc")}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float w = sin(pos.x * 2.0 + uTime * 2.3) * 0.038 + cos(pos.y * 2.4 - uTime * 1.9) * 0.032;
        pos.z += w;
        vWave = w;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        float edgeX = min(vUv.x, 1.0 - vUv.x);
        float edgeY = min(vUv.y, 1.0 - vUv.y);
        float edge = min(edgeX, edgeY);

        float ripple = sin(vWorldPos.x * 2.6 + uTime * 2.4) * cos(vWorldPos.z * 2.4 - uTime * 1.9);
        float caustic = smoothstep(0.55, 0.95, sin(vWorldPos.x * 3.8 + vWorldPos.z * 3.1 + uTime * 2.0) * 0.5 + 0.5);

        vec3 col = mix(uDeepColor, uShallowColor, clamp(0.46 + ripple * 0.26 + vWave * 4.2, 0.0, 1.0));
        col += vec3(0.16, 0.26, 0.25) * caustic;

        float foamBand = smoothstep(0.11 + sin(uTime * 2.5 + vWorldPos.x * 3.0) * 0.02, 0.02, edge);
        col = mix(col, uFoamColor, foamBand * 0.8);

        gl_FragColor = vec4(col, 0.9);
      }
    `})}function dy(){const i=ph("#4eb865","#3ea356"),t=ph("#78de87","#63cb74"),e=sy(),n=oy(),s=ry(),o=ay(),r=cy(),a=ly(),c=yu();return{turfTex:i,fastTurfTex:t,boostTex:o,shadowTex:a,jollyRogerTex:c,green:new ct({map:i,roughness:.78,metalness:.02}),fastGreen:new ct({map:t,roughness:.34,metalness:.06}),roughBorder:new ct({color:"#2e884b",roughness:.86,metalness:0}),sand:new ct({map:e.map,bumpMap:e.bumpMap,bumpScale:.06,roughness:.94,metalness:0}),wall:new ct({map:n,roughness:.62,metalness:.05}),wallCap:new ct({color:"#d9b97e",roughness:.44,metalness:.14}),wood:new ct({map:s,roughness:.7,metalness:.04}),darkWood:new ct({color:"#5c361d",roughness:.78,metalness:.06}),iron:new ct({color:"#2f343a",roughness:.46,metalness:.68}),gold:new ct({color:"#ffd147",emissive:"#d48906",emissiveIntensity:.18,roughness:.26,metalness:.72}),islandSoil:new ct({color:"#d2a871",roughness:.88,flatShading:!0}),islandRock:new ct({color:"#6e635d",roughness:.92,flatShading:!0}),boost:new ct({map:o,emissive:new Gt("#0f8074"),emissiveIntensity:.4,roughness:.28}),bumperBase:new ct({color:"#b83227",emissive:new Gt("#801810"),emissiveIntensity:.18,roughness:.44,metalness:.14}),bumperRing:new ct({color:"#ffd55a",emissive:new Gt("#e09112"),emissiveIntensity:.26,roughness:.28,metalness:.58}),movingGate:new ct({color:"#703d22",roughness:.58,metalness:.12}),cupInner:new ct({color:"#14191d",roughness:.92,side:de}),cupRim:new ct({color:"#f2c96b",roughness:.26,metalness:.68}),ball:new ct({map:r.map,normalMap:r.normalMap,normalScale:new _t(.85,.85),roughness:.22,metalness:.06,clearcoat:.4}),curveBall:new ct({map:py(),normalMap:r.normalMap,normalScale:new _t(.65,.65),emissive:new Gt("#7b2cbf"),emissiveIntensity:.36,roughness:.18,metalness:.28}),cannonBall:new ct({color:"#25292e",emissive:new Gt("#3b1408"),emissiveIntensity:.22,roughness:.42,metalness:.82}),magicBall:new ct({map:fy(),normalMap:r.normalMap,normalScale:new _t(.55,.55),emissive:new Gt("#10b981"),emissiveIntensity:.42,roughness:.15,metalness:.38}),wingBall:new ct({color:new Gt("#f0f9ff"),normalMap:r.normalMap,normalScale:new _t(.45,.45),emissive:new Gt("#38bdf8"),emissiveIntensity:.38,roughness:.14,metalness:.3}),water:uy()}}function fy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#059669"),n.addColorStop(.5,"#14b8a6"),n.addColorStop(1,"#f59e0b"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let r=0;r<6;r++)e.strokeStyle=r%2===0?"rgba(255, 243, 176, 0.78)":"rgba(167, 243, 208, 0.65)",e.lineWidth=r%2===0?10:6,e.beginPath(),e.moveTo(0,r*44),e.bezierCurveTo(256*.35,r*44+28,256*.65,r*44-24,256,r*44+14),e.stroke();const s=Dn(888);e.fillStyle="#fffbeb";for(let r=0;r<36;r++){const a=s()*256,c=s()*256,l=1.8+s()*2.6;e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}const o=new mn(t);return o.colorSpace=ze,o.wrapS=o.wrapT=ln,o}function py(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#5a189a"),n.addColorStop(.5,"#7b2cbf"),n.addColorStop(1,"#3a0ca3"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let o=-2;o<8;o++)e.strokeStyle=o%2===0?"rgba(76, 201, 240, 0.85)":"rgba(255, 224, 102, 0.55)",e.lineWidth=o%2===0?18:8,e.beginPath(),e.moveTo(o*48-40,0),e.bezierCurveTo(o*48+30,256*.33,o*48-20,256*.66,o*48+56,256),e.stroke();const s=new mn(t);return s.colorSpace=ze,s.wrapS=s.wrapT=ln,s}function my(i){const t=new gp("#d6f3ff","#5c7c48",.98);t.position.set(0,30,0),i.add(t);const e=new Gl("#fff0cf",1.82);e.position.set(17,26,15),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.near=2,e.shadow.camera.far=85;const n=26;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.bias=-5e-4,e.shadow.normalBias=.03,i.add(e);const s=new Gl("#7fd8ff",.58);return s.position.set(-18,13,-16),i.add(s),{hemi:t,sun:e,rim:s,baseSunIntensity:1.82,baseHemiIntensity:.98}}const mh={morning:{skyTop:"#165a96",skyMid:"#4eb7dc",skyHorizon:"#ffe0a8",skyBottom:"#8cd3dc",sunDir:[.58,.52,-.62],sunColor:"#ffe8b3",sunGlow:1,moonMode:0,stars:0,fogColor:"#b2e0e8",hemiSky:"#d6f3ff",hemiGround:"#5c7c48",hemiInt:.98,sunLightColor:"#fff0cf",sunInt:1.82,sunPos:[17,26,15],rimColor:"#7fd8ff",rimInt:.58,cloudColor:"#fffaf0",cloudEmissive:"#ffe9c8",cloudEmissiveInt:.24,waterDeep:"#0c6e8c",waterShallow:"#2ad8c6",waterFoam:"#eafffc",exposure:1.08,moonlitBall:!1},afternoon:{skyTop:"#144c8a",skyMid:"#43a5d6",skyHorizon:"#ffd596",skyBottom:"#7ec7d8",sunDir:[.68,.44,-.58],sunColor:"#ffdc99",sunGlow:1.05,moonMode:0,stars:0,fogColor:"#a8d8e6",hemiSky:"#d4eeff",hemiGround:"#567545",hemiInt:.94,sunLightColor:"#ffe7ba",sunInt:1.86,sunPos:[20,23,14],rimColor:"#78d2ff",rimInt:.56,cloudColor:"#fff5e4",cloudEmissive:"#ffdca8",cloudEmissiveInt:.22,waterDeep:"#0a6585",waterShallow:"#24cfbe",waterFoam:"#e8fffb",exposure:1.07,moonlitBall:!1},sunset:{skyTop:"#2c1e54",skyMid:"#b84a62",skyHorizon:"#ff9652",skyBottom:"#7a4562",sunDir:[-.62,.16,-.76],sunColor:"#ff9d42",sunGlow:1.25,moonMode:0,stars:.22,fogColor:"#d98a6c",hemiSky:"#ffc299",hemiGround:"#4a3538",hemiInt:.86,sunLightColor:"#ff9e5e",sunInt:1.72,sunPos:[-20,14,-18],rimColor:"#9b72ff",rimInt:.65,cloudColor:"#ffd4b8",cloudEmissive:"#ff7b47",cloudEmissiveInt:.34,waterDeep:"#1b3b5c",waterShallow:"#cc6d5e",waterFoam:"#ffe5c8",exposure:1.04,moonlitBall:!1},overcast:{skyTop:"#1c2b38",skyMid:"#3d5668",skyHorizon:"#708a99",skyBottom:"#435866",sunDir:[.35,.65,-.5],sunColor:"#c4d8e6",sunGlow:.32,moonMode:0,stars:0,fogColor:"#667e8c",hemiSky:"#9db6c7",hemiGround:"#32423a",hemiInt:.82,sunLightColor:"#d6e5f0",sunInt:1.12,sunPos:[12,26,12],rimColor:"#6aa4c4",rimInt:.55,cloudColor:"#778a96",cloudEmissive:"#354857",cloudEmissiveInt:.22,waterDeep:"#0b384d",waterShallow:"#1f7082",waterFoam:"#cde5eb",exposure:.98,moonlitBall:!1},moonlit:{skyTop:"#050b1f",skyMid:"#102247",skyHorizon:"#23446e",skyBottom:"#0d2238",sunDir:[-.46,.5,-.73],sunColor:"#d9ecff",sunGlow:1.12,moonMode:1,stars:1,fogColor:"#152b47",hemiSky:"#7fb3eb",hemiGround:"#1b2b38",hemiInt:.78,sunLightColor:"#b5d8ff",sunInt:1.24,sunPos:[-16,24,-18],rimColor:"#48cae4",rimInt:.82,cloudColor:"#3a5373",cloudEmissive:"#1d3659",cloudEmissiveInt:.32,waterDeep:"#041f33",waterShallow:"#14b8a6",waterFoam:"#8ef9f3",exposure:1.02,moonlitBall:!0},tempest:{skyTop:"#040814",skyMid:"#101d33",skyHorizon:"#243a54",skyBottom:"#0c1829",sunDir:[-.42,.46,-.78],sunColor:"#bdd9ff",sunGlow:.72,moonMode:1,stars:.42,fogColor:"#162538",hemiSky:"#7198c2",hemiGround:"#172330",hemiInt:.72,sunLightColor:"#a6c8f5",sunInt:1.06,sunPos:[-15,22,-16],rimColor:"#4cc9f0",rimInt:.78,cloudColor:"#2a394d",cloudEmissive:"#142236",cloudEmissiveInt:.28,waterDeep:"#041929",waterShallow:"#0e8f8a",waterFoam:"#7de8e8",exposure:1,moonlitBall:!0}};function gy(i,t,e,n,s,o,r){const a=(r==null?void 0:r.timeOfDay)||"morning",c=mh[a]||mh.morning,l=(r==null?void 0:r.rain)||0,h=n.material.uniforms;h.uTopColor.value.set(c.skyTop),h.uMidColor.value.set(c.skyMid),h.uHorizonColor.value.set(c.skyHorizon),h.uBottomColor.value.set(c.skyBottom),h.uSunDir.value.set(c.sunDir[0],c.sunDir[1],c.sunDir[2]).normalize(),h.uSunColor.value.set(c.sunColor),h.uSunGlow.value=c.sunGlow,h.uMoonMode.value=c.moonMode,h.uStarIntensity.value=c.stars,h.uFlash.value=0,i.fog.color.set(c.fogColor),i.fog.near=l>.4?38:52,i.fog.far=l>.4?115:145,t.toneMappingExposure=c.exposure,e.hemi.color.set(c.hemiSky),e.hemi.groundColor.set(c.hemiGround),e.hemi.intensity=c.hemiInt,e.baseHemiIntensity=c.hemiInt,e.sun.color.set(c.sunLightColor),e.sun.intensity=c.sunInt,e.baseSunIntensity=c.sunInt,e.sun.position.set(c.sunPos[0],c.sunPos[1],c.sunPos[2]),e.rim.color.set(c.rimColor),e.rim.intensity=c.rimInt,s.userData.mat&&(s.userData.mat.color.set(c.cloudColor),s.userData.mat.emissive.set(c.cloudEmissive),s.userData.mat.emissiveIntensity=c.cloudEmissiveInt);const d=o.water.uniforms;d.uDeepColor.value.set(c.waterDeep),d.uShallowColor.value.set(c.waterShallow),d.uFoamColor.value.set(c.waterFoam);const u=Math.min(1,l);o.green.roughness=.78-u*.52,o.green.metalness=.02+u*.14,o.fastGreen.roughness=.34-u*.18,o.wood.roughness=.7-u*.42,o.wood.metalness=.04+u*.12,c.moonlitBall?(o.ball.emissive.set("#46688a"),o.ball.emissiveIntensity=.32):(o.ball.emissive.set("#000000"),o.ball.emissiveIntensity=0)}function xy(i=1,t=0){const e=new Mt,n=Dn(t*73+19),s=new ct({color:"#9c6e44",roughness:.86,flatShading:!0}),o=new ct({color:"#7f5532",roughness:.88,flatShading:!0}),r=["#3da854","#2e9552","#52b85b"],a=new ct({color:r[t%r.length],roughness:.68,flatShading:!0,side:de}),c=6,l=n()*Math.PI*2,h=.09+n()*.09;let d=0,u=0,g=0;for(let p=0;p<c;p++){const _=.16-p*.015,v=.145-p*.015,y=.42,A=new D(new Vt(v,_,y+.04,7),p%2===0?s:o),C=Math.pow((p+.5)/c,1.35)*h*5.2,R=Math.cos(l)*C,z=Math.sin(l)*C;A.position.set(R,u+y*.5,z),A.rotation.z=-Math.cos(l)*(p*.065),A.rotation.x=Math.sin(l)*(p*.065),A.castShadow=!0,A.receiveShadow=!0,e.add(A),d=R,u+=y*.94,g=z}const m=new Mt;m.position.set(d,u+.06,g);const x=new ct({color:"#5c3820",roughness:.82,flatShading:!0});for(let p=0;p<3;p++){const _=p/3*Math.PI*2+t,v=new D(new Es(.11,0),x);v.position.set(Math.cos(_)*.13,-.06,Math.sin(_)*.13),v.castShadow=!0,m.add(v)}const f=6+t%2;for(let p=0;p<f;p++){const _=new Mt;_.rotation.y=p/f*Math.PI*2+n()*.25;const v=new D(new sn(.24,.88,4),a);v.rotation.z=-Math.PI*.42,v.scale.set(.32,1,1),v.position.set(.42,.12,0),v.castShadow=!0,_.add(v);const y=new D(new sn(.18,.72,4),a);y.rotation.z=-Math.PI*.72,y.scale.set(.28,1,.95),y.position.set(.98,-.08,0),y.castShadow=!0,_.add(y),m.add(_)}return e.add(m),e.scale.setScalar(i),e}function yy(i=1,t=1){const e=Dn(t),n=new Mt,s=["#339b4e","#4ab85d","#247f45"];for(let r=0;r<3;r++){const a=new ct({color:s[r%s.length],roughness:.78,flatShading:!0}),c=.28+e()*.14,l=new D(new po(c,1),a);l.position.set((e()-.5)*.36,c*.75,(e()-.5)*.36),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const o=["#ff595e","#ffd166","#ff85a1"];for(let r=0;r<3;r++){const a=new ct({color:o[Math.floor(e()*o.length)],roughness:.48,emissive:"#ffffff",emissiveIntensity:.1}),c=new D(new Me(.06,6,6),a);c.position.set((e()-.5)*.42,.3+e()*.16,(e()-.5)*.42),n.add(c)}return n.scale.setScalar(i),n}function vy(i=1,t=1){const e=Dn(t),n=new Es(.42,0),s=n.attributes.position;for(let a=0;a<s.count;a++){const c=.85+e()*.35,l=.6+e()*.32,h=.85+e()*.35;s.setXYZ(a,s.getX(a)*c,s.getY(a)*l,s.getZ(a)*h)}n.computeVertexNormals();const o=new ct({color:e()>.5?"#8f8780":"#7a726c",roughness:.88,flatShading:!0}),r=new D(n,o);return r.scale.setScalar(i),r.castShadow=!0,r.receiveShadow=!0,r}function _y(i="curve",t=0){const e=new Mt,n=i==="empty",s=new ct({color:"#5c2e14",roughness:.62}),o=new ct({color:"#24140a",roughness:.92}),r=new ct({color:"#ffd859",emissive:"#d48906",emissiveIntensity:.34,roughness:.22,metalness:.82}),a=new ct({color:"#ffe066",emissive:"#f59f00",emissiveIntensity:.85,roughness:.16,metalness:.35}),c=new Mt;c.rotation.y=t,e.add(c);const l=new D(new Lt(.76,.42,.5),s);l.position.y=.21,l.castShadow=!0,l.receiveShadow=!0,c.add(l);for(const z of[-.31,.31]){const S=new D(new Lt(.075,.44,.54),r);S.position.set(z,.22,0),c.add(S)}const h=new D(new Lt(.16,.17,.08),r);h.position.set(0,.32,.26),c.add(h);const d=new D(new Sn(.065,0),a);if(d.position.set(0,.32,.31),c.add(d),n){const z=new D(new Lt(.64,.04,.38),o);z.position.set(0,.415,0),c.add(z)}else{const z=new D(new Me(.29,10,8),r);z.scale.set(1.12,.46,.7),z.position.set(0,.4,0),c.add(z)}const u=new Mt;u.position.set(0,.42,-.25);const g=new D(new Vt(.25,.25,.76,12,1,!1,0,Math.PI),s);g.rotation.z=Math.PI/2,g.rotation.y=Math.PI,g.position.set(0,0,.25),g.castShadow=!0,u.add(g);const m=new D(new Lt(.76,.04,.5),s);m.position.set(0,0,.25),u.add(m);for(const z of[-.31,.31]){const S=new D(new Se(.255,.032,6,12,Math.PI),r);S.rotation.y=Math.PI/2,S.position.set(z,0,.25),u.add(S)}c.add(u);const x=new Qt({color:"#ffd166",transparent:!0,opacity:.72,side:de,depthWrite:!1}),f=new D(new on(.52,.66,30),x);f.rotation.x=-Math.PI/2,f.position.y=.02,e.add(f);let p=!1,_=!1,v=0,y=0,A=!1,C=0;e.userData.setHidden=z=>{e.visible=!z},e.userData.dropIn=()=>{_||(e.visible=!0,A=!0,C=0,c.position.y=6.2,f.visible=!1)};const R=()=>{if(_)return;_=!0,e.visible=!1,e.parent&&e.parent.remove(e);const z=new Set,S=new Set;e.traverse(M=>{if(M.geometry&&!z.has(M.geometry)&&(z.add(M.geometry),M.geometry.dispose()),M.material){const T=Array.isArray(M.material)?M.material:[M.material];for(const N of T)S.has(N)||(S.add(N),N.dispose())}})};return e.userData.setOpened=(z,S=!1)=>{p=z,z&&(y=0),S&&z?R():S&&(v=0,u.rotation.x=0,f.visible=!0)},e.userData.update=(z,S=.016)=>{if(_||!e.visible)return;if(A){C+=S;const T=.42,N=.22;if(C<T){const U=C/T;c.position.y=6.2*(1-U*U),c.scale.set(1-U*.1,1+U*.18,1-U*.1)}else if(C<T+N){const U=(C-T)/N,V=Math.sin(U*Math.PI);c.position.y=0,c.scale.set(1+V*.22,1-V*.2,1+V*.22)}else A=!1,c.position.y=0,c.scale.set(1,1,1),f.visible=!p;return}if(v+=((p?-1.18:0)-v)*.16,u.rotation.x=v,p){f.visible=!1,y+=S;const T=.55,N=.28;if(y<T)c.scale.set(1,1,1);else{const U=Math.min(1,(y-T)/N),V=Math.max(.001,1-U*U);c.scale.setScalar(V),c.position.y=U*.22,U>=1&&R()}}else{const T=1+Math.sin(z*4.2)*.09;f.scale.setScalar(T),x.opacity=.45+Math.sin(z*4.2)*.28,c.scale.set(1+Math.sin(z*3.2)*.025,1-Math.sin(z*3.2)*.025,1+Math.sin(z*3.2)*.025)}},e}function My(i=1,t=0){const e=new Mt,n=new ct({color:"#2b3036",roughness:.42,metalness:.72}),s=new ct({color:"#e6b84c",roughness:.3,metalness:.7}),o=new ct({color:"#784421",roughness:.76}),r=new D(new Lt(.54,.28,.84),o);r.position.set(0,.24,0),r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new Vt(.16,.16,.08,12);a.rotateZ(Math.PI/2);for(const[u,g]of[[-.3,-.26],[.3,-.26],[-.3,.26],[.3,.26]]){const m=new D(a,o);m.position.set(u,.16,g),m.castShadow=!0,e.add(m)}const c=new D(new Vt(.15,.22,1.32,14),n);c.rotation.x=Math.PI/2-.18,c.position.set(0,.54,.08),c.castShadow=!0,e.add(c);const l=new D(new Se(.155,.035,8,16),s);l.position.set(0,.65,.72),e.add(l);const h=new D(new Me(.11,10,10),n);h.position.set(0,.42,-.62),e.add(h);const d=new Me(.11,10,10);for(const[u,g,m]of[[.56,.11,.12],[.78,.11,.12],[.67,.11,-.07],[.67,.28,.05]]){const x=new D(d,n);x.position.set(u,g,m),x.castShadow=!0,e.add(x)}return e.rotation.y=t,e.scale.setScalar(i),e}function vu(i=1,t=1){const e=Dn(t*41),n=new Mt,s=new ct({color:"#875029",roughness:.76}),o=new ct({color:"#33373d",roughness:.48,metalness:.65}),r=()=>{const l=new Mt,h=new D(new Vt(.24,.24,.68,12),s);h.scale.set(1.08,1,1.08),h.position.y=.34,h.castShadow=!0,h.receiveShadow=!0,l.add(h);for(const d of[.16,.52]){const u=new D(new Se(.26,.024,6,14),o);u.rotation.x=Math.PI/2,u.position.y=d,l.add(u)}return l},a=r();a.position.set(-.2,0,.12),n.add(a);const c=r();if(c.position.set(.28,0,-.08),c.rotation.z=.06,n.add(c),e()>.35){const l=r();l.rotation.z=Math.PI/2,l.rotation.y=e()*Math.PI,l.position.set(.05,.26,.44),n.add(l)}return n.scale.setScalar(i),n}function wy(i=1,t=0){const e=new Mt,n=new ct({color:"#9c958c",roughness:.9,flatShading:!0}),s=new ct({color:"#1b1d20",roughness:.95}),o=new D(new Es(.68,1),n);o.position.y=.66,o.scale.set(1,1.08,.94),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const r=new D(new Lt(.62,.36,.52),n);r.position.set(0,.22,.18),r.castShadow=!0,e.add(r);for(const c of[-.22,.22]){const l=new D(new Me(.16,8,8),s);l.position.set(c,.64,.54),l.scale.set(1,.85,.55),e.add(l)}const a=new D(new sn(.1,.18,4),s);return a.position.set(0,.44,.6),e.add(a),e.rotation.y=t,e.scale.setScalar(i),e}function Sy(i=1,t=0){const e=new Mt,n=new ct({color:"#6b4022",roughness:.82}),s=new ct({color:"#f5ead6",roughness:.72,side:de}),o=new ct({color:"#c92a2a",roughness:.68,side:de}),r=new Mt;r.rotation.z=.16,r.rotation.x=-.08;const a=new D(new Vt(.09,.15,3.3,8),n);a.position.y=1.65,a.castShadow=!0,r.add(a);const c=new D(new Vt(.055,.055,1.9,8),n);c.rotation.z=Math.PI/2,c.position.y=2.1,c.castShadow=!0,r.add(c);const l=new In(1.65,1.15,8,4),h=l.attributes.position;for(let f=0;f<h.count;f++){const p=h.getX(f),_=h.getY(f),v=Math.cos(p/.85*1.1)*Math.cos(_/.6*1.1)*.28;h.setZ(f,v)}l.computeVertexNormals();const d=new D(l,s);d.position.set(0,1.54,.08),d.castShadow=!0,r.add(d);const u=new In(1.66,.2,8,1),g=u.attributes.position;for(let f=0;f<g.count;f++){const p=g.getX(f),_=Math.cos(p/.85*1.1)*.28+.015;g.setZ(f,_)}u.computeVertexNormals();const m=new D(u,o);m.position.set(0,1.54,.08),r.add(m);const x=new D(new Vt(.28,.2,.34,8),n);return x.position.y=2.85,x.castShadow=!0,r.add(x),e.add(r),e.rotation.y=t,e.scale.setScalar(i),e}function by(i=1){const t=new Mt,e=new ct({color:"#61381c",roughness:.82}),n=new ct({color:"#2b3036",roughness:.45,metalness:.65}),s=new ct({color:"#ff7b29",emissive:"#ff5500",emissiveIntensity:.9,roughness:.3}),o=new ct({color:"#fff08a",emissive:"#ffd000",emissiveIntensity:1,roughness:.2}),r=new D(new Vt(.07,.1,1.25,7),e);r.position.y=.62,r.castShadow=!0,t.add(r);const a=new D(new Vt(.18,.11,.24,8),n);a.position.y=1.28,t.add(a);const c=new D(new sn(.16,.42,7),s);c.position.y=1.56,t.add(c);const l=new D(new sn(.09,.25,6),o);return l.position.y=1.52,t.add(l),t.userData.flame=c,t.userData.core=l,t.scale.setScalar(i),t}function Ty(i=1,t=0){const e=new Mt,n=new ct({color:"#3b4249",roughness:.52,metalness:.68}),s=new ct({color:"#c49d68",roughness:.9}),o=new Mt;o.rotation.x=.35;const r=new D(new Vt(.055,.065,1.15,8),n);r.position.y=.62,r.castShadow=!0,o.add(r);const a=new D(new Lt(.68,.1,.1),s);a.position.y=1.02,o.add(a);const c=new D(new Se(.12,.032,6,14),n);c.position.y=1.26,o.add(c);const l=new D(new Se(.36,.055,7,14,Math.PI),n);return l.rotation.z=Math.PI,l.position.y=.42,l.castShadow=!0,o.add(l),e.add(o),e.rotation.y=t,e.scale.setScalar(i),e}function Ey(){const i=new Mt,t=new ct({color:"#fffaf0",roughness:.9,emissive:"#ffe9c8",emissiveIntensity:.24,flatShading:!0}),e=Dn(2026),n=[];for(let s=0;s<10;s++){const o=new Mt,r=3+Math.floor(e()*3);for(let h=0;h<r;h++){const d=1.15+e()*1.15,u=new D(new po(d,1),t);u.position.set((h-r/2)*1.25,(e()-.5)*.4,(e()-.5)*.7),u.scale.set(1.2,.65,.9),o.add(u)}const a=s/10*Math.PI*2+e()*.4,c=26+e()*18,l=-5+e()*14;o.position.set(Math.cos(a)*c,l,Math.sin(a)*c),o.userData={angle:a,dist:c,speed:.015+e()*.02,baseY:l,phase:e()*Math.PI*2},i.add(o),n.push(o)}return i.userData.mat=t,i.userData.update=s=>{for(const o of n){const r=o.userData,a=r.angle+s*r.speed;o.position.x=Math.cos(a)*r.dist,o.position.z=Math.sin(a)*r.dist,o.position.y=r.baseY+Math.sin(s*.6+r.phase)*.45,o.rotation.y=-a}},i}function Ay(i=null){const t=new Mt,e=new ct({color:"#d8be8a",roughness:.36,metalness:.35}),n=new D(new Vt(.032,.038,2.4,10),e);n.position.y=1.2,n.castShadow=!0,t.add(n);const s=new D(new Me(.078,12,12),new ct({color:"#ffd147",roughness:.24,metalness:.72}));s.position.y=2.44,t.add(s);const o=new In(1.08,.6,9,2);o.translate(.54,0,0);const r=o.attributes.position;for(let m=0;m<r.count;m++){const x=r.getX(m),f=r.getY(m),p=1-x/1.08*.42;r.setY(m,f*p)}o.computeVertexNormals();const a=new Float32Array(r.count),c=i||yu(),l=new ct({map:c,roughness:.58,side:de}),h=new Mt;h.position.set(0,2.08,0);const d=new D(o,l);d.position.set(.02,0,0),d.castShadow=!0,h.add(d),t.add(h);let u=0,g=0;return t.userData.update=(m,x,f=null)=>{const p=(f==null?void 0:f.mph)??0,_=4.6+p*.55,v=.065+Math.min(.14,p*.0085),y=o.attributes.position;for(let C=0;C<y.count;C++){const R=y.getX(C),z=Math.sin(m*_-R*4.8)*v*(R/1.08);y.setZ(C,a[C]+z)}if(y.needsUpdate=!0,o.computeVertexNormals(),f&&p>.5){let R=Math.atan2(-f.z,f.x)-g;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;g+=R*.14,h.rotation.y=g}const A=x<1.85?1.55:0;u+=(A-u)*.12,t.position.y=u,n.scale.y=x<1.3?.65:1},t}function Cy(i="#4cc9f0",t=0){const e=new Mt,n=new Mt;n.position.y=.36;const s=new ct({color:i,emissive:i,emissiveIntensity:.42,roughness:.14,metalness:.28,flatShading:!0}),o=new D(new Sn(.24,0),s);o.scale.set(.84,1.32,.84),o.castShadow=!0,n.add(o);const r=new Qt({color:"#ffffff",transparent:!0,opacity:.55}),a=new D(new Sn(.11,0),r);a.scale.set(.8,1.25,.8),n.add(a),e.add(n);const c=new Qt({color:i,transparent:!0,opacity:.48,side:de,depthWrite:!1}),l=new D(new on(.14,.24,22),c);l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l);let h=!1,d=0;return e.userData.collect=()=>{h||(h=!0,d=0)},e.userData.update=(u,g=.016)=>{if(!e.visible)return;if(h){d+=g;const x=Math.min(1,d/.24),f=x<.35?1+x/.35*.38:Math.max(.001,1.38*(1-(x-.35)/.65));n.scale.setScalar(f),n.position.y=.36+x*.65,n.rotation.y+=g*14,c.opacity=.48*(1-x),l.scale.setScalar(1+x*.9),x>=1&&(e.visible=!1);return}n.position.y=.36+Math.sin(u*2.8+t)*.08,n.rotation.y=u*1.9+t,n.rotation.z=Math.sin(u*1.6+t)*.1;const m=.92+Math.sin(u*3.4+t)*.12;l.scale.setScalar(m),c.opacity=.34+Math.sin(u*3.4+t)*.14},e}function Ry(i=0){const t=new Mt,e=new Mt;t.add(e);const n=i%2===0?"#c92a2a":"#1d4ed8",s=i%2===0?"#e03131":"#7c3aed",o=new ct({color:"#ffddb8",roughness:.65}),r=new ct({color:n,roughness:.72}),a=new ct({color:"#1e293b",roughness:.78}),c=new ct({color:"#ffd43b",metalness:.65,roughness:.28}),l=new ct({color:s,roughness:.7}),h=new ct({color:"#f8fafc",roughness:.6}),d=new D(new On(.32,18),new Qt({color:"#000000",transparent:!0,opacity:.28,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.014,t.add(d);const u=new Me(.1,10,8);u.scale(1,.65,1.35);const g=new D(u,a);g.position.set(-.12,.07,.04),g.castShadow=!0,e.add(g);const m=new D(u,a);m.position.set(.12,.07,.04),m.castShadow=!0,e.add(m);const x=new D(new Me(.28,16,14),r);x.position.y=.34,x.scale.set(1.04,.96,1),x.castShadow=!0,e.add(x);const f=new D(new Se(.275,.036,8,20),a);f.rotation.x=Math.PI/2,f.position.y=.28,e.add(f);const p=new D(new Lt(.1,.09,.05),c);p.position.set(0,.28,.28),e.add(p);const _=new D(new Me(.21,14,12),o);_.position.set(0,.61,.02),_.castShadow=!0,e.add(_);const v=new D(new Me(.032,8,8),a);v.position.set(.075,.63,.195),e.add(v);const y=new D(new On(.052,10),a);y.position.set(-.075,.63,.222),e.add(y);const A=new D(new Me(.11,10,8),a);A.scale.set(1.15,.55,.65),A.position.set(0,.52,.17),e.add(A);const C=new D(new Me(.222,14,10,0,Math.PI*2,0,Math.PI*.48),l);C.position.set(0,.63,.02),e.add(C);const R=new D(new Vt(.29,.31,.055,3),a);R.position.set(0,.78,.01),R.rotation.y=Math.PI,R.castShadow=!0,e.add(R);const z=new D(new Vt(.14,.18,.14,10),a);z.position.set(0,.85,.01),z.castShadow=!0,e.add(z);const S=new D(new Me(.036,8,8),h);S.position.set(0,.85,.16),e.add(S);const M=new Me(.085,10,8);M.scale(.85,1.25,.85);const T=new D(M,r);T.position.set(-.3,.38,.04),T.castShadow=!0,e.add(T);const N=new D(M,r);N.position.set(.3,.38,.04),N.castShadow=!0,e.add(N);let U=0,V=!1;return t.userData.sync=(q,Y,j=.016)=>{if(V)return;if(q.state==="knocked"){U+=j;const st=Math.min(1,U/.24);if(e.rotation.x=-st*(Math.PI*.52),e.rotation.z=st*.35,e.position.y=Math.sin(st*Math.PI)*.28,U>.34){const lt=Math.min(1,(U-.34)/.26),tt=Math.max(.001,1-lt*lt);t.scale.setScalar(tt),lt>=1&&(V=!0,t.visible=!1,t.parent&&t.parent.remove(t))}return}t.position.set(q.x,q.y,q.z),t.rotation.y=q.yaw;const O=(q.curSpeed??q.speed??0)>.06,G=q.chasing?11.5:6.5,K=O?Math.sin(Y*G+i*1.7):0;if(q.throwAnim>0){const st=Math.sin(q.throwAnim/.55*Math.PI);e.position.y=st*.22,e.rotation.z=0,e.rotation.x=-st*.28,T.position.y=.38+st*.22,N.position.y=.38+st*.22}else e.position.y=Math.abs(K)*.065,e.rotation.z=K*.14,e.rotation.x=q.chasing?.12:0,g.position.z=.04+K*.08,m.position.z=.04-K*.08,T.position.y=.38+(q.chasing?.08+K*.06:K*.04),N.position.y=.38+(q.chasing?.08-K*.06:-K*.04)},t}const wt=.19,_u=.48,Mu=19,wu=1.15,zy=.35,Py=22,pa=1/240;function gh(i,t,e){const n=i.w*.5,s=i.d*.5;if(t<i.x-n||t>i.x+n||e<i.z-s||e>i.z+s)return null;let o=i.y0,r=0,a=1,c=0;if(i.slopeAxis==="z"&&i.y0!==i.y1){const l=(e-(i.z-s))/i.d;o=i.y0+(i.y1-i.y0)*l;const h=(i.y1-i.y0)/i.d,d=1/Math.sqrt(1+h*h);c=-h*d,a=d}else if(i.slopeAxis==="x"&&i.y0!==i.y1){const l=(t-(i.x-n))/i.w;o=i.y0+(i.y1-i.y0)*l;const h=(i.y1-i.y0)/i.w,d=1/Math.sqrt(1+h*h);r=-h*d,a=d}return{y:o,nx:r,ny:a,nz:c,surf:i}}function _n(i,t,e,n,s=null){let o=null,r=-1;const a=c=>c==="boost"?4:c==="sand"||c==="fast"?3:c==="wood"||c==="green"?2:c==="water"?1:0;for(let c=0;c<i.surfaces.length;c++){const l=i.surfaces[c],h=gh(l,t,n);if(!h||h.y>e+.36)continue;const d=a(l.type);o?(h.y>o.y+.08||Math.abs(h.y-o.y)<=.08&&d>r)&&(o=h,r=d):(o=h,r=d)}if(s&&i.puzzleGates&&i.puzzleGates.length>0)for(let c=0;c<i.puzzleGates.length;c++){const l=i.puzzleGates[c];if(l.kind!=="bridge"||!s.has(l.id))continue;const h={type:"wood",x:l.x,z:l.z,w:l.w,d:l.d,y0:l.y0??0,y1:l.y1??l.y0??0,slopeAxis:l.slopeAxis},d=gh(h,t,n);if(!d||d.y>e+.36)continue;const u=3;(!o||d.y>o.y+.08||Math.abs(d.y-o.y)<=.08&&u>r)&&(o=d,r=u)}return o}function Ws(i,t){if(i.kind==="gate"){const e=Math.sin(t*i.freq+(i.phase||0)),n=Math.cos(t*i.freq+(i.phase||0))*i.freq,s=.5+.5*e,o=.5*n,r=i.x1+(i.x2-i.x1)*s,a=i.z1+(i.z2-i.z1)*s,c=(i.x2-i.x1)*o,l=(i.z2-i.z1)*o;return{cx:r,cz:a,vx:c,vz:l}}if(i.kind==="turnstile")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="windmill")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="pendulum"){const e=i.maxAngle??.92,n=i.phase||0,s=i.freq??1.45,o=Math.sin(t*s+n)*e,r=Math.cos(t*s+n)*s*e,a=i.y+(i.pivotHeight??2.65),c=i.armLen??2.4,l=Math.sin(o),h=Math.cos(o),d=i.axis||"x",u=d==="x"?i.x+l*c:i.x,g=d==="z"?i.z+l*c:i.z,m=a-h*c,x=d==="x"?h*c*r:0,f=d==="z"?h*c*r:0,p=l*c*r;return{theta:o,dTheta:r,bobX:u,bobY:m,bobZ:g,bobVx:x,bobVy:p,bobVz:f}}return{}}class Ly{constructor(t={}){this.cb=t,this.course=null,this.pos=new L,this.vel=new L,this.quat=new mi,this.spinY=0,this.lastSafePos=new L,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor=new L,this.lastBarrierHitTime=-999,this.cupRattleCooldown=0,this.accumulator=0,this.courseTime=0,this.hazardTimer=0,this.sunkTimer=0,this.rollSoundSpeed=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set,this.hiddenChests=new Set,this.wingCruiseY=wt,this.collectedGems=new Set,this.cupRevealed=!0,this.cupSealed=!1,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates=new Set,this.activatedNodes=new Set,this.frozenMovers=new Set,this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups=new Set,this.destroyedBumpers=new Set,this.destroyedMovers=new Set,this.activeFallingObstacles=new Set,this.destroyedFallingObstacles=new Set,this.pirates=[],this.throwState=null,this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor=new L,this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents=[],this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}clearMechanismTracking(){this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents.length=0,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}loadCourse(t,e=new Set){if(this.course=t,this.pos.set(t.tee.x,t.tee.y+wt,t.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.quat.identity(),this.spinY=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.accumulator=0,this.hazardTimer=0,this.sunkTimer=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set(e),this.hiddenChests=new Set,this.wingCruiseY=t.tee.y+wt,t.chests&&t.chests.forEach((n,s)=>{n.dropOnAllPiratesKnocked&&!this.openedChests.has(s)&&this.hiddenChests.add(s)}),this.collectedGems.clear(),this.cupRevealed=!t.hiddenCup,this.cupSealed=!!t.cupSealed,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates.clear(),t.puzzleGates)for(const n of t.puzzleGates)n.openInitially&&this.openGates.add(n.id);this.activatedNodes.clear(),t.puzzleNodes&&t.puzzleNodes.forEach((n,s)=>{n.kind==="brazier"&&n.lit&&this.activatedNodes.add(s)}),this.frozenMovers.clear(),this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups.clear(),this.destroyedBumpers.clear(),this.destroyedMovers.clear(),this.activeFallingObstacles.clear(),this.destroyedFallingObstacles.clear(),this.throwState=null,this.pirates=(t.pirates||[]).map((n,s)=>({homeX:n.x,homeY:n.y??0,homeZ:n.z,x:n.x,y:n.y??0,z:n.z,r:n.r??.34,speed:n.speed??.85,aggroRadius:n.aggroRadius??7.2,yaw:0,curSpeed:0,chasing:!1,state:"active",throwCooldown:0,throwAnim:0,patrolPhase:s*2.1})),this.clearMechanismTracking()}activateFallingObstacle(t){this.destroyedFallingObstacles.has(t)||this.activeFallingObstacles.add(t)}strike(t,e,n=0,s=0,o=null,r="standard"){return this.state!=="ready"?!1:(this.currentStroke=o??this.currentStroke+1,this.activeBallType=r,this.ballElement==="fire"&&this.fireStrokesRemaining>0&&(this.fireStrokesRemaining-=1),this.lastSafePos.copy(this.pos),this.vel.set(t,s,e),this.spinY=n,this.state="moving",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),!0)}recoverFromHazard(){var t,e;this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(e=(t=this.cb).onRecovered)==null||e.call(t)}resetBallManually(){if(!this.course)return null;const t=this.pos.clone();return this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.throwState=null,this.clearMechanismTracking(),{fromPos:t,toPos:this.pos.clone()}}resetFromStuckMechanism(){var e,n;if(!this.course)return;const t=this.pos.clone();this.pos.set(this.course.tee.x,this.course.tee.y+wt,this.course.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(n=(e=this.cb).onMechanismStuck)==null||n.call(e,t,this.pos.clone())}update(t){var r,a;if(!this.course)return 1;const e=Math.min(t,.05);this.updateSlowMo(e);const n=e*this.slowMoFactor;if(this.courseTime+=n,this.state==="hazard")return this.hazardTimer-=e,this.hazardTimer<=0&&this.recoverFromHazard(),this.slowMoFactor;if(this.state==="thrown"&&this.throwState){const c=this.throwState;c.elapsed+=e;const l=Math.min(1,c.elapsed/c.duration);return this.pos.lerpVectors(c.start,c.end,l),this.pos.y+=Math.sin(l*Math.PI)*c.arcHeight,this.rollSoundSpeed=0,this.updatePirates(n),l>=1&&(this.pos.copy(c.end),this.vel.set(0,0,0),this.spinY=0,this.grounded=!0,this.state="ready",this.lastSafePos.copy(c.end),this.restAnchor.copy(c.end),this.restTimer=0,this.throwState=null,(a=(r=this.cb).onRecovered)==null||a.call(r)),this.slowMoFactor}if(this.state==="sunk"){this.sunkTimer+=e;const c=this.course.cup,l=c.y-.34+wt;return this.pos.x+=(c.x-this.pos.x)*Math.min(1,e*8),this.pos.z+=(c.z-this.pos.z)*Math.min(1,e*8),this.pos.y+=(l-this.pos.y)*Math.min(1,e*12),this.rollSoundSpeed=0,this.slowMoFactor}this.accumulator+=n;let s=0;for(;this.accumulator>=pa&&s<14;)this.step(pa),this.accumulator-=pa,s++;const o=Math.hypot(this.vel.x,this.vel.z);return this.rollSoundSpeed=this.grounded&&this.state==="moving"?o:0,this.pirates.length>0&&(this.state==="ready"||this.state==="moving")&&this.updatePirates(n),this.slowMoFactor}updateSlowMo(t){var a,c;let e=!1;const n=this.course&&this.currentStroke>0&&(this.currentStroke===1||this.currentStroke<=this.course.par-2);if(this.state==="moving"&&n&&this.cupRevealed&&!this.cupSealed){const l=this.course.cup,h=l.x-this.pos.x,d=l.z-this.pos.z,u=Math.hypot(h,d),g=Math.hypot(this.vel.x,this.vel.z),m=Math.abs(this.pos.y-(l.y+wt));u<2.9&&u>.08&&m<.7&&g>.45&&g<9.5&&(this.vel.x*h+this.vel.z*d)/(g*u)>.84&&(e=!0)}const s=e?.3:1,o=e?7.5:5.5;this.slowMoFactor+=(s-this.slowMoFactor)*Math.min(1,t*o);const r=this.slowMoFactor<.65;r!==this.isSlowMo&&(this.isSlowMo=r,(c=(a=this.cb).onSlowMoChange)==null||c.call(a,r))}step(t){var z,S,M,T,N,U,V,q,Y,j,O,G;if(this.cupRattleCooldown>0&&(this.cupRattleCooldown-=t),this.crystalCooldown>0&&(this.crystalCooldown-=t),this.bellCooldown>0&&(this.bellCooldown-=t),this.state==="ready"){const K=this.resolveMovers(t),st=K.hitCount>0?this.resolveWalls():!1;return this.evaluateMechanismStuck(t,K,st,!1),void 0}const e=this.course,n=e.cup;if(this.vel.y-=Py*t,Math.abs(this.spinY)>.05){const K=Math.hypot(this.vel.x,this.vel.z);if(K>.25){const lt=Math.min(K,Mu),tt=this.spinY*lt*_u/K*t,W=Math.cos(tt),nt=Math.sin(tt),ut=this.vel.x*W-this.vel.z*nt,it=this.vel.x*nt+this.vel.z*W;this.vel.x=ut,this.vel.z=it}const st=this.grounded?wu:zy;this.spinY*=Math.exp(-st*t),Math.abs(this.spinY)<.04&&(this.spinY=0)}const s=this.windOverride||((z=e.weather)==null?void 0:z.wind);if(s&&s.mph>.5&&this.activeBallType!=="magic"){const K=Math.hypot(this.vel.x,this.vel.z),st=this.activeBallType==="cannon"?.25:1;if(this.grounded){if(K>.24){const lt=Math.min(1,(K-.24)/2.8),tt=this.vel.x/K,W=this.vel.z/K,nt=s.x*tt+s.z*W,ut=s.x-nt*tt,it=s.z-nt*W,xt=s.mph*.175*lt*st;this.vel.x+=ut*xt*t,this.vel.z+=it*xt*t;let kt=s.mph*(nt<0?.125:.115)*lt*st*nt;if(kt>0){const St=.5*(.45*K+.15);kt=Math.min(kt,St)}this.vel.x+=tt*kt*t,this.vel.z+=W*kt*t}}else{const lt=s.mph*.24*st;this.vel.x+=s.x*lt*t,this.vel.z+=s.z*lt*t}}const o=this.pos.x,r=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.y+=this.vel.y*t,this.pos.z+=this.vel.z*t;const a=this.pos.x-n.x,c=this.pos.z-n.z,l=Math.hypot(a,c),h=this.cupRevealed&&!this.cupSealed&&l<n.radius&&this.pos.y<=n.y+wt+.14;let d=!1;if(h){const K=Math.hypot(this.vel.x,this.vel.z),st=n.radius-wt*.2;if(this.pos.y<n.y+wt-.025||l<st&&K<6.4&&this.pos.y<=n.y+wt+.08){d=!0,this.grounded=!1,this.vel.x-=a*16*t,this.vel.z-=c*16*t,this.vel.x*=Math.exp(-3.8*t),this.vel.z*=Math.exp(-3.8*t);const tt=n.radius-wt*.82;if(l>tt&&this.pos.y<n.y+.05){const W=a/l,nt=c/l;this.pos.x=n.x+W*tt,this.pos.z=n.z+nt*tt;const ut=this.vel.x*W+this.vel.z*nt;ut>0&&(this.vel.x-=1.45*ut*W,this.vel.z-=1.45*ut*nt,this.cupRattleCooldown<=0&&(this.cupRattleCooldown=.09,(M=(S=this.cb).onCupRim)==null||M.call(S,Math.min(1,K/6))))}if(this.pos.y<n.y-.08){this.state="sunk",this.sunkTimer=0,this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",(N=(T=this.cb).onHoleSunk)==null||N.call(T);return}}else if(l<n.radius&&this.pos.y<=n.y+wt+.06){const tt=K<1.2?14:7.5*(1-l/n.radius);this.vel.x-=a/(l+.001)*tt*t,this.vel.z-=c/(l+.001)*tt*t,this.cupRattleCooldown<=0&&K>1.8&&(this.cupRattleCooldown=.16,(V=(U=this.cb).onCupRim)==null||V.call(U,Math.min(1,K/8)))}}const u=_n(e,this.pos.x,this.pos.y-wt,this.pos.z,this.openGates);if(u&&!d){const K=u.y+wt;if(u.surf.type==="water"){if(this.activeBallType==="wing"){const st=Math.max(this.wingCruiseY+.35,K+.45);this.pos.y+=(st-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const lt=Math.hypot(this.vel.x,this.vel.z);if(lt>.05&&lt<2.6){const tt=2.6/lt;this.vel.x*=tt,this.vel.z*=tt}this.grounded=!1}else if(this.pos.y<=K+.05){this.triggerHazard("water");return}}else if(this.pos.y<=K+.025){this.wingCruiseY=K;const st=this.vel.x*u.nx+this.vel.y*u.ny+this.vel.z*u.nz;if(this.pos.y=K,st<-1.8){const lt=u.surf.type==="sand"?.12:.34;this.vel.x-=(1+lt)*st*u.nx,this.vel.y-=(1+lt)*st*u.ny,this.vel.z-=(1+lt)*st*u.nz,this.grounded=!1,(Y=(q=this.cb).onGroundBounce)==null||Y.call(q,Math.min(1,-st/10),u.surf.type,this.pos.clone())}else{st<0&&(this.vel.x-=st*u.nx,this.vel.y-=st*u.ny,this.vel.z-=st*u.nz),this.grounded=!0,this.surfaceType=u.surf.type;let lt=1.08,tt=.42;const W=this.activeBallType==="magic"?0:((j=e.weather)==null?void 0:j.rain)||0;if(u.surf.type==="sand")this.activeBallType==="cannon"?(lt=1.25,tt=.48):(lt=5.4,tt=2.8);else if(u.surf.type==="fast")lt=.42,tt=.16,W>0&&(lt*=1-W*.28,tt*=1-W*.3);else if(u.surf.type==="wood")lt=.85,tt=.3,W>0&&(lt*=1-W*.5,tt*=1-W*.52);else if(u.surf.type==="boost"){lt=.3,tt=.1;const[ut,it]=u.surf.boostDir||[0,-1],xt=u.surf.boostForce||12;if(this.vel.x+=ut*xt*t,this.vel.z+=it*xt*t,u.surf.slopeAxis==="z"||u.surf.slopeAxis==="x"){const kt=-(ut*u.nx+it*u.nz)/Math.max(.2,u.ny);this.vel.y+=Math.max(0,kt)*xt*.95*t}}else W>0&&(lt*=1-W*.44,tt*=1-W*.48);const nt=this.vel.length();if(nt>1e-4){const ut=Math.exp(-lt*t),xt=Math.max(0,nt*ut-tt*t)/nt;this.vel.multiplyScalar(xt)}}}else this.grounded=!1}else if(!h){if(this.activeBallType==="wing"){const K=e.island||{cx:0,cz:0,rx:12,rz:16};if(!(Math.hypot(this.pos.x-K.cx,this.pos.z-K.cz)>Math.max(K.rx,K.rz)+5.5)){const lt=this.wingCruiseY+.38;this.pos.y+=(lt-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const tt=Math.hypot(this.vel.x,this.vel.z);if(tt>.05&&tt<2.6){const W=2.6/tt;this.vel.x*=W,this.vel.z*=W}}}this.grounded=!1}if(this.pos.y<-3.2){this.triggerHazard("oob");return}const g=this.resolveWalls()||this.resolvePuzzleGates();this.resolveChests(),this.resolveGems();const m=this.resolvePuzzleNodes(),x=this.resolveBumpers(),f=this.resolveFallingObstacles();(g||m||f)&&(this.lastBarrierHitTime=this.courseTime);const p=this.resolveMovers(t);if(this.evaluateMechanismStuck(t,p,g,x))return;const _=this.pos.x-o,v=this.pos.z-r,y=Math.hypot(_,v);if(y>.015*t){const K=new L(v/y,0,-_/y),st=y/wt,lt=new mi().setFromAxisAngle(K,st);this.quat.premultiply(lt)}if(Math.abs(this.spinY)>.02){const K=new mi().setFromAxisAngle(new L(0,1,0),this.spinY*t*2.5);this.quat.premultiply(K)}const A=this.vel.length(),C=!u||u.ny>.985,R=!C&&this.courseTime-this.lastBarrierHitTime<.15;if(this.grounded&&(C||R)&&A<.14&&!h){this.restTimer===0&&this.restAnchor.copy(this.pos);const K=Math.hypot(this.pos.x-this.restAnchor.x,this.pos.z-this.restAnchor.z);C||K<.05?this.restTimer+=t:(this.restAnchor.copy(this.pos),this.restTimer=0);const st=C?.22:.28;if(this.restTimer>st){const lt=this.activeBallType;this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement==="fire"?this.fireStrokesRemaining<=0&&(this.ballElement=null):this.ballElement=null,this.state="ready",this.restTimer=0,this.mechStallTimer=0,(G=(O=this.cb).onBallStopped)==null||G.call(O,lt)}}else this.restTimer=0}evaluateMechanismStuck(t,e,n,s){if(this.activeBallType==="cannon"||!(this.course&&this.course.movers&&this.course.movers.length>0))return!1;this.squishKnockCooldown>0&&(this.squishKnockCooldown=Math.max(0,this.squishKnockCooldown-t));const r=e.hitCount>0;return r?(this.mechOverlapTimer+=t,this.lastMoverHitTime=this.courseTime):this.mechOverlapTimer=Math.max(0,this.mechOverlapTimer-t*2),e.deepPenetration||e.hitCount>=2||r&&(n||s)?this.mechPinchTimer+=t:this.mechPinchTimer=Math.max(0,this.mechPinchTimer-t*2.5),this.squishKnockCooldown<=0&&(e.deepPenetration||this.mechPinchTimer>=.04||this.mechOverlapTimer>=.14)&&(this.knockOutOfSquish(e),this.mechPinchTimer=0,this.mechOverlapTimer=0,this.squishKnockCooldown=.25),!1}knockOutOfSquish(t){var h,d;const e=Math.hypot(t.pushX||0,t.pushZ||0),n=e>1e-4?t.pushX/e:0,s=e>1e-4?t.pushZ/e:0;let o=-1/0,r=n||1,a=s||0;const c=16;for(let u=0;u<c;u++){const g=u/c*Math.PI*2,m=Math.cos(g),x=Math.sin(g);let f=0;const p=_n(this.course,this.pos.x+m*.9,this.pos.y+.55,this.pos.z+x*.9,this.openGates),_=_n(this.course,this.pos.x+m*2,this.pos.y+.55,this.pos.z+x*2,this.openGates);p&&p.surf.type!=="water"?f+=3.2:f-=6,_&&_.surf.type!=="water"?f+=2.6:f-=2.2,e>1e-4&&(f+=(m*n+x*s)*2.2);const v=this.pos.x+m*.65,y=this.pos.z+x*.65;for(const A of this.course.bumpers||[])Math.hypot(v-A.x,y-A.z)<A.r+wt+.2&&(f-=3.5);for(const A of this.course.walls||[]){if(this.pos.y<(A.y??0)-.1||this.pos.y>(A.y??0)+(A.h??.55)+.25)continue;const C=A.x2-A.x1,R=A.z2-A.z1,z=C*C+R*R;if(z<1e-6)continue;const S=Math.max(0,Math.min(1,((v-A.x1)*C+(y-A.z1)*R)/z)),M=A.x1+C*S,T=A.z1+R*S;Math.hypot(v-M,y-T)<wt+.24&&(f-=4)}f+=(Math.random()-.5)*.35,f>o&&(o=f,r=m,a=x)}this.pos.x+=r*.22,this.pos.z+=a*.22;const l=4.6+Math.random()*1.4;this.vel.x=r*l,this.vel.z=a*l,this.vel.y=Math.max(this.vel.y,1.85+Math.random()*.55),this.grounded=!1,this.spinY=(Math.random()-.5)*3.5,this.state="moving",this.restTimer=0,(d=(h=this.cb).onWallHit)==null||d.call(h,l,!1,this.pos.clone())}triggerHazard(t){var e,n;this.state="hazard",this.hazardTimer=1.05,this.vel.set(0,0,0),this.spinY=0,(n=(e=this.cb).onHazard)==null||n.call(e,t,this.pos.clone())}resolveWalls(){var n,s;let t=!1;const e=this.course.walls;for(let o=0;o<e.length;o++){const r=e[o],a=r.h??.48,c=(r.thick??.22)*.5;if(this.pos.y+wt<r.y-.05||this.pos.y-wt>r.y+a)continue;const l=this.collideSegment2D(r.x1,r.z1,r.x2,r.z2,wt+c,r.bouncy?1.12:.78,0,0);l&&(t=!0,l.impactSpeed>.05&&((s=(n=this.cb).onWallHit)==null||s.call(n,l.impactSpeed,!!r.bouncy,this.pos.clone())))}return t}resolvePuzzleGates(){var s,o,r,a;const t=this.course.puzzleGates;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(let c=0;c<t.length;c++){const l=t[c];if(l.kind==="bridge"||this.openGates.has(l.id))continue;const h=l.h??.68,d=(l.thick??.28)*.5;if(this.pos.y+wt<l.y-.05||this.pos.y-wt>l.y+h)continue;if(l.kind==="crackedWall"&&n){const g=l.x2-l.x1,m=l.z2-l.z1,x=g*g+m*m,f=x>1e-6?Math.max(0,Math.min(1,((this.pos.x-l.x1)*g+(this.pos.z-l.z1)*m)/x)):0,p=l.x1+g*f,_=l.z1+m*f;if(Math.hypot(this.pos.x-p,this.pos.z-_)<wt+d){this.openGates.add(l.id),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onPuzzleSolved)==null||o.call(s,{openGateIds:[l.id],wallShatter:!0,message:"💥 Cracked Wall Blasted Open!"},new L(p,l.y+.35,_));continue}}const u=this.collideSegment2D(l.x1,l.z1,l.x2,l.z2,wt+d,.78,0,0);u&&(e=!0,u.impactSpeed>.05&&((a=(r=this.cb).onWallHit)==null||a.call(r,u.impactSpeed,!1,this.pos.clone())))}return e}resolvePuzzleNodes(){var a,c,l,h,d,u,g,m,x,f,p,_,v,y,A,C,R,z,S,M,T,N,U,V,q,Y,j;const t=this.course.puzzleNodes;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="magic",s=this.activeBallType==="cannon",o=n?1.7:1,r=(a=this.course.weather)==null?void 0:a.lightningSpot;if(r&&this.ballElement!=="electric"&&!this.solvedGroups.has("storm_conduit")){const O=Math.hypot(this.pos.x-r.x,this.pos.z-r.z),G=r.r??1.2;O<G+.35&&Math.abs(this.pos.y-(r.y+wt))<.4&&(this.ballElement="electric",(l=(c=this.cb).onBallElement)==null||l.call(c,"electric",this.pos.clone()))}for(let O=0;O<t.length;O++){const G=t[O],K=G.y??0;if(this.pos.y<K-.25||this.pos.y>K+1.15)continue;const st=this.pos.x-G.x,lt=this.pos.z-G.z,tt=Math.hypot(st,lt),W=G.r??.48,nt=W*o+wt,ut=(G.physR??W*.78)+wt,it=new L(G.x,K+.35,G.z);if(G.kind==="floorSwitch")!this.activatedNodes.has(O)&&tt<nt&&(this.activatedNodes.add(O),(d=(h=this.cb).onPuzzleNode)==null||d.call(h,O,G,it,{type:"floorSwitch"}),this.checkGroupComplete(G.group,"floorSwitch",G.action,it));else if(G.kind==="fuseKeg"){if(this.activatedNodes.has(O))continue;if(tt<nt){if(this.activatedNodes.add(O),!s&&tt>1e-4){const xt=st/tt,kt=lt/tt;this.pos.x=G.x+xt*nt,this.pos.z=G.z+kt*nt;const St=5.2;this.vel.x+=xt*St,this.vel.z+=kt*St}(g=(u=this.cb).onPuzzleNode)==null||g.call(u,O,G,it,{type:"fuseKeg"}),G.action&&this.triggerPuzzleAction(G.action,it)}}else if(G.kind==="crystalSwitch")tt<nt&&(this.crystalCooldown<=0&&(this.crystalCooldown=.42,this.crystalState=this.crystalState==="blue"?"red":"blue",(x=(m=this.cb).onCrystalToggle)==null||x.call(m,this.crystalState,O,it)),tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.92)&&(e=!0));else if(G.kind==="firePit"){if(tt<nt){const xt=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=1,xt||(p=(f=this.cb).onBallElement)==null||p.call(f,"fire",it)}}else if(G.kind==="brazier"){const xt=this.activatedNodes.has(O);if(tt<nt)if(xt){const kt=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=1,kt||(v=(_=this.cb).onBallElement)==null||v.call(_,"fire",it)}else this.ballElement==="fire"&&(this.activatedNodes.add(O),(A=(y=this.cb).onPuzzleNode)==null||A.call(y,O,G,it,{type:"brazier"}),this.checkGroupComplete(G.group,"brazier",G.action,it));tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.72)&&(e=!0)}else if(G.kind==="eyeSwitch")tt<nt&&(this.activatedNodes.has(O)||(this.activatedNodes.add(O),(R=(C=this.cb).onPuzzleNode)==null||R.call(C,O,G,it,{type:"eyeSwitch"}),G.action&&this.triggerPuzzleAction(G.action,it)),tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.85)&&(e=!0));else if(G.kind==="windVane"){if(tt<nt){if(!this.activatedNodes.has(O)){if(this.activatedNodes.add(O),G.newWind){const xt=Math.hypot(G.newWind.x,G.newWind.z)||1;this.windOverride={x:G.newWind.x/xt,z:G.newWind.z/xt,mph:G.newWind.mph}}(S=(z=this.cb).onPuzzleNode)==null||S.call(z,O,G,it,{type:"windVane",newWind:this.windOverride}),G.action&&this.triggerPuzzleAction(G.action,it)}tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.85)&&(e=!0)}}else if(G.kind==="bell")tt<nt&&(!(G.group&&this.solvedGroups.has(G.group))&&this.bellCooldown<=0&&(this.bellCooldown=.36,G.order===this.bellProgress+1?(this.bellProgress+=1,this.activatedNodes.add(O),(T=(M=this.cb).onBellRing)==null||T.call(M,O,G,!0,this.bellProgress,it),this.checkGroupComplete(G.group,"bell",G.action,it)):this.activatedNodes.has(O)||(this.bellProgress=0,t.forEach((kt,St)=>{kt.kind==="bell"&&kt.group===G.group&&this.activatedNodes.delete(St)}),(U=(N=this.cb).onBellRing)==null||U.call(N,O,G,!1,0,it))),tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.88)&&(e=!0));else if(G.kind==="stormConduit"){if(tt<nt){const xt=Math.hypot(this.vel.x,this.vel.z);!this.activatedNodes.has(O)&&(this.ballElement==="electric"||n||s||xt>1.8)&&(this.activatedNodes.add(O),this.solvedGroups.add("storm_conduit"),(q=(V=this.cb).onPuzzleNode)==null||q.call(V,O,G,it,{type:"stormConduit"}),G.action&&this.triggerPuzzleAction(G.action,it)),tt<ut&&!s&&tt>1e-4&&this.bounceOffCircle(G.x,G.z,ut,.85)&&(e=!0)}}else if(G.kind==="cursedSeal"&&!this.activatedNodes.has(O)&&tt<nt){this.activatedNodes.add(O);const xt=t.filter(St=>St.kind==="cursedSeal"&&St.group===G.group),kt=t.reduce((St,jt,ht)=>jt.kind==="cursedSeal"&&jt.group===G.group&&this.activatedNodes.has(ht)?St+1:St,0);(j=(Y=this.cb).onPuzzleNode)==null||j.call(Y,O,G,it,{type:"cursedSeal",count:kt,total:xt.length}),this.checkGroupComplete(G.group,"cursedSeal",G.action,it)}}return e}bounceOffCircle(t,e,n,s=.82){const o=this.pos.x-t,r=this.pos.z-e,a=Math.hypot(o,r);if(a<n&&a>1e-4){const c=o/a,l=r/a;this.pos.x=t+c*n,this.pos.z=e+l*n;const h=this.vel.x*c+this.vel.z*l;if(h<0){const d=s<=1&&-h<.35?0:s;this.vel.x-=(1+d)*h*c,this.vel.z-=(1+d)*h*l}return!0}return!1}checkGroupComplete(t,e,n,s){if(!t||this.solvedGroups.has(t))return;const o=this.course.puzzleNodes||[];let r=!0;for(let a=0;a<o.length;a++){const c=o[a];if(c.kind===e&&c.group===t&&!this.activatedNodes.has(a)){r=!1;break}}r&&(this.solvedGroups.add(t),n&&this.triggerPuzzleAction(n,s))}triggerPuzzleAction(t,e){var n,s;if(t){if(t.openGateIds)for(const o of t.openGateIds)this.openGates.add(o);if(t.freezeMoverIndices)for(const o of t.freezeMoverIndices)this.frozenMovers.add(o);t.unsealCup&&(this.cupSealed=!1),(s=(n=this.cb).onPuzzleSolved)==null||s.call(n,t,e)}}resolveChests(){var e,n;const t=this.course.chests;if(!(!t||t.length===0))for(let s=0;s<t.length;s++){if(this.openedChests.has(s)||this.hiddenChests.has(s))continue;const o=t[s];if(this.pos.y<o.y-.25||this.pos.y>o.y+.95)continue;const r=this.pos.x-o.x,a=this.pos.z-o.z,c=Math.hypot(r,a),l=(o.r??.52)+wt;if(c<l){if(this.openedChests.add(s),this.activeBallType!=="cannon"&&c>1e-4){const h=r/c,d=a/c;this.pos.x=o.x+h*l,this.pos.z=o.z+d*l;const u=this.vel.x*h+this.vel.z*d;u<0&&(this.vel.x-=1.45*u*h,this.vel.z-=1.45*u*d)}(n=(e=this.cb).onChestHit)==null||n.call(e,s,o,new L(o.x,o.y+.35,o.z))}}}resolveGems(){var e,n,s,o;const t=this.course.gems;if(!(!t||t.length===0))for(let r=0;r<t.length;r++){if(this.collectedGems.has(r))continue;const a=t[r];if(this.pos.y<a.y-.25||this.pos.y>a.y+.95)continue;const c=this.pos.x-a.x,l=this.pos.z-a.z,h=Math.hypot(c,l),d=(a.r??.34)+wt;if(h<d){this.collectedGems.add(r);const u=this.collectedGems.size,g=t.length;if((n=(e=this.cb).onGemCollect)==null||n.call(e,r,a,new L(a.x,a.y+.35,a.z),u,g),!this.cupRevealed&&u>=g){this.cupRevealed=!0;const m=this.course.cup;(o=(s=this.cb).onCupRevealed)==null||o.call(s,new L(m.x,m.y+.15,m.z))}}}}resolveBumpers(){var n,s,o,r;let t=!1;const e=this.course.bumpers;for(let a=0;a<e.length;a++){if(this.destroyedBumpers.has(a))continue;const c=e[a];if(this.pos.y<c.y-.2||this.pos.y>c.y+.9)continue;const l=this.pos.x-c.x,h=this.pos.z-c.z,d=Math.hypot(l,h),u=c.r+wt;if(d<u&&d>1e-4){if(this.activeBallType==="cannon"){this.destroyedBumpers.add(a),this.vel.x*=.94,this.vel.z*=.94,(s=(n=this.cb).onCannonSmash)==null||s.call(n,"bumper",a,new L(c.x,c.y+.35,c.z));continue}t=!0;const g=l/d,m=h/d;this.pos.x=c.x+g*u,this.pos.z=c.z+m*u;const x=this.vel.x*g+this.vel.z*m;if(x<0){const f=c.bounce??1.25,p=Math.max(-x*f,4.2);this.vel.x+=(p-x)*g,this.vel.z+=(p-x)*m,(r=(o=this.cb).onBumperHit)==null||r.call(o,a,Math.min(1,p/12),new L(c.x,c.y+.3,c.z))}}}return t}resolveFallingObstacles(){var s,o,r,a,c,l,h,d,u,g,m,x,f,p;const t=this.course.fallingObstacles;if(!t||this.activeFallingObstacles.size===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(const _ of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(_))continue;const v=t[_];if(!v)continue;const y=v.y??0,A=v.h??.85;if(!(this.pos.y<y-.2||this.pos.y>y+A+wt)){if(v.kind==="barrel"||v.kind==="keg"){const C=v.r??.5,R=this.pos.x-v.x,z=this.pos.z-v.z,S=Math.hypot(R,z),M=C+wt;if(S<M&&S>1e-4){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onCannonSmash)==null||o.call(s,"falling",_,new L(v.x,y+.35,v.z));continue}const T=R/S,N=z/S;this.pos.x=v.x+T*M,this.pos.z=v.z+N*M,v.kind!=="keg"&&(e=!0);const U=this.vel.x*T+this.vel.z*N;if(U<0)if(v.kind==="keg"){const V=Math.max(-U*(v.bounce??1.32),4);this.vel.x+=(V-U)*T,this.vel.z+=(V-U)*N,(a=(r=this.cb).onWallHit)==null||a.call(r,V,!0,new L(v.x,y+.3,v.z))}else{const V=-U<.35?0:.72;this.vel.x-=(1+V)*U*T,this.vel.z-=(1+V)*U*N,(l=(c=this.cb).onWallHit)==null||l.call(c,Math.abs(U),!1,this.pos.clone())}}}else if(v.kind==="crate"){const C=(v.w??1.25)*.5,R=(v.d??1.05)*.5,z=Math.max(v.x-C,Math.min(this.pos.x,v.x+C)),S=Math.max(v.z-R,Math.min(this.pos.z,v.z+R)),M=this.pos.x-z,T=this.pos.z-S,N=Math.hypot(M,T);if(N<wt){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(d=(h=this.cb).onCannonSmash)==null||d.call(h,"falling",_,new L(v.x,y+.35,v.z));continue}let U=0,V=0;N>1e-4?(U=M/N,V=T/N,this.pos.x=z+U*wt,this.pos.z=S+V*wt):(U=1,this.pos.x+=wt),e=!0;const q=this.vel.x*U+this.vel.z*V;if(q<0){const Y=-q<.35?0:.74;this.vel.x-=(1+Y)*q*U,this.vel.z-=(1+Y)*q*V,(g=(u=this.cb).onWallHit)==null||g.call(u,Math.abs(q),!1,this.pos.clone())}}}else if(v.kind==="beam"){const C=wt+(v.thick??.34)*.5;if(n){const z=v.x2-v.x1,S=v.z2-v.z1,M=z*z+S*S,T=M>1e-6?Math.max(0,Math.min(1,((this.pos.x-v.x1)*z+(this.pos.z-v.z1)*S)/M)):0,N=v.x1+z*T,U=v.z1+S*T;Math.hypot(this.pos.x-N,this.pos.z-U)<C&&(this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(x=(m=this.cb).onCannonSmash)==null||x.call(m,"falling",_,new L(N,y+.35,U)));continue}const R=this.collideSegment2D(v.x1,v.z1,v.x2,v.z2,C,.78,0,0);R&&(e=!0,R.impactSpeed>.05&&((p=(f=this.cb).onWallHit)==null||p.call(f,R.impactSpeed,!1,this.pos.clone())))}}}return e}resolveMovers(t){var c,l,h,d,u,g,m,x,f,p,_,v,y,A,C,R,z,S;let e=0,n=!1,s=0,o=0;const r=this.course.movers,a=this.activeBallType==="cannon";for(let M=0;M<r.length;M++){if(this.destroyedMovers.has(M)||this.frozenMovers.has(M))continue;const T=r[M];if(T.crystalColor&&this.crystalState===T.crystalColor)continue;const N=Ws(T,this.courseTime);if(T.kind==="gate"){if(this.pos.y<T.y-.1||this.pos.y>T.y+T.h+wt)continue;const U=T.w*.5,V=T.d*.5,q=Math.max(N.cx-U,Math.min(this.pos.x,N.cx+U)),Y=Math.max(N.cz-V,Math.min(this.pos.z,N.cz+V)),j=this.pos.x-q,O=this.pos.z-Y,G=Math.hypot(j,O);if(G<wt){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(l=(c=this.cb).onCannonSmash)==null||l.call(c,"gate",M,new L(N.cx,T.y+T.h*.5,N.cz));continue}e++,G<wt*.35&&(n=!0);let K=0,st=0;G>1e-4?(K=j/G,st=O/G,this.pos.x=q+K*wt,this.pos.z=Y+st*wt):(K=N.vx>=0?1:-1,this.pos.x+=K*wt);const lt=(this.vel.x-N.vx)*K+(this.vel.z-N.vz)*st;s+=N.vx+K*2,o+=N.vz+st*2,lt<0&&(this.vel.x-=1.82*lt*K,this.vel.z-=1.82*lt*st,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(d=(h=this.cb).onWallHit)==null||d.call(h,Math.abs(lt),!1,this.pos.clone()))}}else if(T.kind==="turnstile"){if(this.pos.y<T.y-.1||this.pos.y>T.y+T.h+wt)continue;const U=this.pos.x-T.x,V=this.pos.z-T.z,q=Math.hypot(U,V),Y=.28+wt;if(q<Y){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(g=(u=this.cb).onCannonSmash)==null||g.call(u,"turnstile",M,new L(T.x,T.y+.4,T.z));continue}e++,q<Y-wt*.5&&(n=!0);const G=q>1e-4?U/q:1,K=q>1e-4?V/q:0;this.pos.x=T.x+G*Y,this.pos.z=T.z+K*Y,s+=G*2.5,o+=K*2.5}const j=T.arms===4?2:1;let O=!1;for(let G=0;G<j;G++){const K=N.angle+G*Math.PI/2,st=Math.cos(K),lt=Math.sin(K),tt=T.x-st*T.len,W=T.z-lt*T.len,nt=T.x+st*T.len,ut=T.z+lt*T.len;if(a){const ht=nt-tt,at=ut-W,P=ht*ht+at*at,Ot=P>1e-6?Math.max(0,Math.min(1,((this.pos.x-tt)*ht+(this.pos.z-W)*at)/P)):0,dt=tt+ht*Ot,Ct=W+at*Ot;if(Math.hypot(this.pos.x-dt,this.pos.z-Ct)<wt+T.thick*.5){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(x=(m=this.cb).onCannonSmash)==null||x.call(m,"turnstile",M,new L(dt,T.y+.35,Ct)),O=!0;break}continue}const it=this.pos.x-T.x,xt=this.pos.z-T.z,kt=-N.omega*xt,St=N.omega*it,jt=this.collideSegment2D(tt,W,nt,ut,wt+T.thick*.5,.85,kt,St);jt&&(e++,s+=kt,o+=St,jt.penetration>wt*.55&&(n=!0),jt.impactSpeed>.05&&(this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(p=(f=this.cb).onWallHit)==null||p.call(f,jt.impactSpeed,!1,this.pos.clone())))}if(O)continue}else if(T.kind==="windmill"){const U=T.z+.35;if(Math.abs(this.pos.z-U)>wt+.18)continue;const V=T.y+T.hubHeight;for(let q=0;q<4;q++){const Y=N.angle+q*Math.PI/2,j=Math.cos(Y)*T.bladeLen,O=Math.sin(Y)*T.bladeLen,G=this.pos.x-T.x,K=this.pos.y-V,st=j*j+O*O,lt=Math.max(.18,Math.min(1,(G*j+K*O)/st)),tt=T.x+j*lt,W=V+O*lt,nt=Math.hypot(this.pos.x-tt,this.pos.y-W),ut=wt+T.bladeWidth*.55;if(nt<ut){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(v=(_=this.cb).onCannonSmash)==null||v.call(_,"windmill",M,new L(tt,W,U));break}e++,nt<ut-wt*.55&&(n=!0);const it=this.pos.z>=U?1:-1;this.pos.z=U+it*(wt+.19);const xt=Math.max(3.2,Math.abs(this.vel.z)*.85+2);this.vel.z=it*xt,this.vel.x+=-Math.sin(Y)*N.omega*1.4,s+=-Math.sin(Y)*N.omega*1.4,o+=it*xt,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(A=(y=this.cb).onWallHit)==null||A.call(y,xt,!1,this.pos.clone());break}}}else if(T.kind==="pendulum"){const U=T.bobRadius??.42,V=this.pos.x-N.bobX,q=this.pos.y-N.bobY,Y=this.pos.z-N.bobZ,j=Math.hypot(V,q,Y),O=wt+U;if(j<O&&j>1e-4){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(R=(C=this.cb).onCannonSmash)==null||R.call(C,"pendulum",M,new L(N.bobX,N.bobY,N.bobZ));continue}e++,j<O-wt*.55&&(n=!0);let G=V,K=Y;const st=Math.hypot(G,K);st>1e-4?(G/=st,K/=st):(G=N.bobVx>=0?1:-1,K=0);const lt=Math.sqrt(Math.max(.01,O*O-q*q*.5));this.pos.x=N.bobX+G*lt,this.pos.z=N.bobZ+K*lt;const tt=(this.vel.x-N.bobVx)*G+(this.vel.z-N.bobVz)*K;if(s+=N.bobVx+G*2,o+=N.bobVz+K*2,tt<0){const W=Math.max(-tt*1.85,3.6);this.vel.x+=W*G,this.vel.z+=W*K,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(S=(z=this.cb).onWallHit)==null||S.call(z,Math.abs(tt),!1,this.pos.clone())}}}}return{hitCount:e,deepPenetration:n,pushX:s,pushZ:o}}collideSegment2D(t,e,n,s,o,r,a=0,c=0){const l=n-t,h=s-e,d=l*l+h*h;if(d<1e-6)return null;const u=Math.max(0,Math.min(1,((this.pos.x-t)*l+(this.pos.z-e)*h)/d)),g=t+l*u,m=e+h*u,x=this.pos.x-g,f=this.pos.z-m,p=Math.hypot(x,f);if(p<o&&p>1e-5){const _=o-p,v=x/p,y=f/p;this.pos.x=g+v*o,this.pos.z=m+y*o;const A=this.vel.x-a,C=this.vel.z-c,R=A*v+C*y;if(R<0){const S=a===0&&c===0&&r<=1&&-R<.35?0:r;return this.vel.x-=(1+S)*R*v,this.vel.z-=(1+S)*R*y,this.spinY*=.72,{impactSpeed:Math.abs(R),penetration:_}}return{impactSpeed:0,penetration:_}}return null}findFarOnCoursePoint(){const t=this.course.cup,e=this.course.tee;let n=null,s=-1;for(const o of this.course.surfaces){if(o.type==="water")continue;const r=.65,a=o.w*.5-r,c=o.d*.5-r;if(a<=0||c<=0)continue;const l=.85;for(let h=o.x-a;h<=o.x+a;h+=l)for(let d=o.z-c;d<=o.z+c;d+=l){const u=_n(this.course,h,(o.y0+o.y1)*.5+wt,d,this.openGates);if(!u||u.surf.type==="water")continue;const g=.42,m=_n(this.course,h+g,u.y+wt,d,this.openGates),x=_n(this.course,h-g,u.y+wt,d,this.openGates),f=_n(this.course,h,u.y+wt,d+g,this.openGates),p=_n(this.course,h,u.y+wt,d-g,this.openGates);if(!m||m.surf.type==="water"||!x||x.surf.type==="water"||!f||f.surf.type==="water"||!p||p.surf.type==="water")continue;let _=!1;for(const C of this.course.bumpers||[])if(Math.hypot(h-C.x,d-C.z)<C.r+.5){_=!0;break}if(_)continue;const v=Math.hypot(h-t.x,d-t.z);if(Math.hypot(h-this.pos.x,d-this.pos.z)<2.2)continue;const A=v+Math.random()*1.1;A>s&&(s=A,n=new L(h,u.y+wt,d))}}return n||new L(e.x,e.y+wt,e.z)}updatePirates(t){var s,o,r,a,c,l,h;if(!this.pirates||this.pirates.length===0)return;const e=Math.hypot(this.vel.x,this.vel.z),n=this.course.cup;for(let d=0;d<this.pirates.length;d++){const u=this.pirates[d];if(u.state==="knocked")continue;u.throwCooldown>0&&(u.throwCooldown=Math.max(0,u.throwCooldown-t)),u.throwAnim>0&&(u.throwAnim=Math.max(0,u.throwAnim-t));const g=this.pos.x-u.x,m=this.pos.z-u.z,x=Math.hypot(g,m),f=Math.abs(this.pos.y-(u.y+wt)),p=u.r+wt;if(this.state==="moving"&&(e>.65||this.activeBallType==="cannon")&&x<p&&f<.78){if(u.state="knocked",u.curSpeed=0,this.activeBallType!=="cannon"&&x>1e-4&&this.bounceOffCircle(u.x,u.z,p,.55),(o=(s=this.cb).onPirateKnocked)==null||o.call(s,d,new L(u.x,u.y+.35,u.z)),this.hiddenChests.size>0&&this.pirates.every(S=>S.state==="knocked")){const S=Array.from(this.hiddenChests);for(const M of S){this.hiddenChests.delete(M);const T=(r=this.course.chests)==null?void 0:r[M];T&&((c=(a=this.cb).onChestDropped)==null||c.call(a,M,T))}}continue}if(u.throwCooldown<=0&&!this.throwState&&(this.state==="ready"||this.state==="moving"&&e<=.65)&&x<p+.1&&f<.68){const S=this.course.tee,M=new L(S.x,S.y+wt,S.z),T=this.pos.distanceTo(M);this.state="thrown",this.vel.set(0,0,0),this.spinY=0,this.throwState={start:this.pos.clone(),end:M.clone(),elapsed:0,duration:Math.min(1.25,Math.max(.75,.55+T*.032)),arcHeight:Math.min(5,2.2+T*.14)},u.throwCooldown=2.8,u.throwAnim=.55,u.curSpeed=0,u.chasing=!1,u.yaw=Math.atan2(M.x-u.x,M.z-u.z),(h=(l=this.cb).onPirateThrow)==null||h.call(l,d,this.pos.clone(),M.clone());continue}const _=(this.state==="ready"||this.state==="moving")&&u.throwCooldown<=0&&x<u.aggroRadius&&f<1.1;u.chasing=_;let v,y,A;_?(v=this.pos.x,y=this.pos.z,A=u.speed):(u.patrolPhase+=t*.9,v=u.homeX+Math.cos(u.patrolPhase)*.65,y=u.homeZ+Math.sin(u.patrolPhase)*.65,A=.42);const C=v-u.x,R=y-u.z,z=Math.hypot(C,R);if(z>.06){const S=Math.min(z,A*t),M=C/z*S,T=R/z*S,N=(V,q)=>{var st,lt;if(Math.hypot(V-n.x,q-n.z)<.56)return null;const Y=u.baseY??u.homeY,j=_n(this.course,V,Y+.3,q,this.openGates);if(!j||j.surf.type==="water"||Math.abs(j.y-Y)>.28)return null;const O=u.r*.65;for(const[tt,W]of[[O,0],[-O,0],[0,O],[0,-O]]){const nt=_n(this.course,V+tt,j.y+.3,q+W,this.openGates);if(!nt||nt.surf.type==="water"||Math.abs(nt.y-j.y)>.3)return null}const G=u.r+.08;for(const tt of this.course.walls||[]){const W=tt.y??0,nt=tt.h??.55;if(j.y+.55<W||j.y>W+nt+.1)continue;const ut=tt.x2-tt.x1,it=tt.z2-tt.z1,xt=ut*ut+it*it;if(xt<1e-6)continue;const kt=Math.max(0,Math.min(1,((V-tt.x1)*ut+(q-tt.z1)*it)/xt)),St=tt.x1+ut*kt,jt=tt.z1+it*kt;if(Math.hypot(V-St,q-jt)<G)return null}let K=j.y;for(let tt=0;tt<(((st=this.course.bumpers)==null?void 0:st.length)||0);tt++){if(this.destroyedBumpers.has(tt))continue;const W=this.course.bumpers[tt];Math.abs((W.y??0)-j.y)<.4&&Math.hypot(V-W.x,q-W.z)<W.r+u.r*.65&&(K=Math.max(K,j.y+.52))}for(const tt of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(tt))continue;const W=(lt=this.course.fallingObstacles)==null?void 0:lt[tt];!W||Math.abs((W.y??0)-j.y)>.4||(W.kind==="crate"?Math.abs(V-W.x)<W.w*.5+u.r*.5&&Math.abs(q-W.z)<W.d*.5+u.r*.5&&(K=Math.max(K,j.y+(W.h??.65))):W.r&&Math.hypot(V-W.x,q-W.z)<W.r+u.r*.5&&(K=Math.max(K,j.y+.52)))}return{groundY:j.y,displayY:K}};let U=N(u.x+M,u.z+T);U!==null?(u.x+=M,u.z+=T,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A,u.yaw=Math.atan2(M,T)):(U=N(u.x+M,u.z))!==null?(u.x+=M,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A*.7,u.yaw=Math.atan2(M,0)):(U=N(u.x,u.z+T))!==null?(u.z+=T,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A*.7,u.yaw=Math.atan2(0,T)):u.curSpeed=0}else u.curSpeed=0}}}function Iy(i,t="#ffd166",e="#1e293b"){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(8,8,112,112),s.fillStyle=t,s.font="bold 64px Georgia, serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,64,68);const o=new mn(n);return o.colorSpace=ze,o}function Dy(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.56,n=new D(new Vt(e*1.08,e*1.15,.06,8),new ct({color:"#64748b",roughness:.85,flatShading:!0}));n.position.y=.03,n.receiveShadow=!0,t.add(n);const s=new ct({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.85,roughness:.35}),o=new D(new Vt(e*.86,e*.9,.09,8),s);o.position.y=.075,t.add(o);const r=new D(new Se(e*.52,.035,6,18),new ct({color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:.7}));return r.rotation.x=Math.PI/2,r.position.y=.125,t.add(r),{group:t,plate:o,plateMat:s,ring:r,activated:!1}}function Uy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=i.r??.48,s=new ct({color:"#e03131",emissive:"#991b1b",emissiveIntensity:.55,roughness:.42}),o=new D(new Vt(n*.88,n*.96,.58,16),s);o.position.y=.29,o.castShadow=!0,e.add(o);for(const c of[.16,.44]){const l=new D(new Se(n*.94,.045,7,18),t.gold);l.rotation.x=Math.PI/2,l.position.y=c,e.add(l)}const r=new D(new Vt(.025,.03,.22,6),new ct({color:"#d4a373",roughness:.9}));r.position.set(0,.68,0),r.rotation.z=.25,e.add(r);const a=new D(new Sn(.11,0),new Qt({color:"#ffd43b"}));return a.position.set(.05,.8,0),e.add(a),{group:e,spark:a,kegMat:s,activated:!1}}function Ny(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.28,.36,.34,8),new ct({color:"#475569",roughness:.8,flatShading:!0}));n.position.y=.17,n.castShadow=!0,e.add(n);const s=new D(new Se(.32,.035,6,16),t.gold);s.rotation.x=Math.PI/2,s.position.y=.34,e.add(s);const o=new ct({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:1.15,roughness:.12,metalness:.25,flatShading:!0}),r=new D(new Sn(.28,0),o);return r.scale.set(.85,1.45,.85),r.position.y=.72,r.castShadow=!0,e.add(r),{group:e,crystal:r,crystalMat:o,pulse:0}}function Fy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.24,.34,.38,8),new ct({color:"#475569",roughness:.85,flatShading:!0}));n.position.y=.19,n.castShadow=!0,e.add(n);const s=new D(new Vt(.38,.24,.2,8),t.iron);s.position.y=.44,s.castShadow=!0,e.add(s);const o=new D(new Vt(.3,.26,.08,8),new ct({color:"#1e1b18",roughness:.95}));o.position.y=.52,e.add(o);const r=new Mt;r.position.y=.56;const a=new D(new sn(.24,.62,7),new Qt({color:"#ff6b1a",transparent:!0,opacity:.92}));a.position.y=.3,r.add(a);const c=new D(new sn(.13,.42,6),new Qt({color:"#fff3bf"}));c.position.y=.22,r.add(c);const l=new Qt({color:i.lit?"#ff922b":"#94a3b8",transparent:!0,opacity:i.lit?.55:.35,side:de,depthWrite:!1}),h=new D(new on(.46,.54,24),l);return h.rotation.x=-Math.PI/2,h.position.y=.015,e.add(h),r.visible=!!i.lit,e.add(r),{group:e,flameGroup:r,outerFlame:a,innerFlame:c,ringMat:l,activated:!!i.lit}}function Oy(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.68,n=new ct({color:"#2b1208",emissive:"#ff4d00",emissiveIntensity:.9,roughness:.9}),s=new D(new Vt(e*.72,e*.82,.04,14),n);s.position.y=.02,t.add(s);const o=new ct({color:"#475569",roughness:.9,flatShading:!0});for(let g=0;g<8;g++){const m=g/8*Math.PI*2,x=new D(new Es(.09,0),o);x.position.set(Math.cos(m)*e*.82,.05,Math.sin(m)*e*.82),x.scale.set(1.1,.65,1),t.add(x)}const r=[],a=new Qt({color:"#ff6b1a",transparent:!0,opacity:.88}),c=new Qt({color:"#fff3bf",transparent:!0,opacity:.95}),l=[{x:0,z:0,rad:.24,h:.72,inner:!1,phase:0},{x:0,z:0,rad:.13,h:.48,inner:!0,phase:.6},{x:.2,z:.14,rad:.15,h:.46,inner:!1,phase:1.4},{x:-.22,z:.1,rad:.14,h:.42,inner:!1,phase:2.5},{x:.05,z:-.2,rad:.16,h:.5,inner:!1,phase:3.7}];for(const g of l){const m=new D(new sn(g.rad,g.h,7),g.inner?c:a);m.position.set(g.x,.04+g.h*.5,g.z),t.add(m),r.push({mesh:m,baseY:.04+g.h*.5,phase:g.phase})}const h=new Qt({color:"#ff922b",transparent:!0,opacity:.62,side:de,depthWrite:!1}),d=new D(new on(e*.88,e*1.02,28),h);d.rotation.x=-Math.PI/2,d.position.y=.015,t.add(d);const u=new Nc("#ff6b1a",2.4,7.5,1.5);return u.position.set(0,.65,0),t.add(u),{group:t,flames:r,ringMat:h,light:u,activated:!0}}function By(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Lt(.56,.88,.56),new ct({color:"#cbd5e1",roughness:.78,flatShading:!0}));n.position.y=.44,n.castShadow=!0,e.add(n);const s=new D(new Lt(.64,.1,.64),t.gold);s.position.y=.9,e.add(s);const o=new ct({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:1,roughness:.2}),r=new D(new Me(.24,14,12),o);r.position.y=.56,e.add(r);const a=new D(new Lt(.08,.26,.52),new Qt({color:"#0f172a"}));a.position.y=.56,e.add(a);const c=new Qt({color:"#fbbf24",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new on(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,eyeBall:r,irisMat:o,ringMat:c,activated:!1}}function ky(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.11,.16,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new D(new Vt(.32,.38,.16,8),new ct({color:"#64748b",roughness:.8}));s.position.y=.08,e.add(s);const o=new Mt;o.position.y=1.18;const r=new ct({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.9,roughness:.25}),a=new D(new Lt(.08,.08,.95),t.gold);o.add(a);const c=new D(new sn(.18,.34,4),r);c.rotation.x=-Math.PI/2,c.position.z=-.52,o.add(c);const l=new D(new Lt(.04,.28,.26),r);l.position.z=.42,o.add(l),e.add(o);const h=new Qt({color:"#38bdf8",transparent:!0,opacity:.5,side:de,depthWrite:!1}),d=new D(new on(.4,.48,22),h);return d.rotation.x=-Math.PI/2,d.position.y=.015,e.add(d),{group:e,spinner:o,arrowMat:r,ringMat:h,activated:!1}}function Gy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.08,.11,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new Mt;s.position.y=.98;const o=new ct({color:"#f59e0b",emissive:"#78350f",emissiveIntensity:.35,metalness:.72,roughness:.28}),r=new D(new Vt(.12,.28,.36,14),o);r.position.y=-.2,r.castShadow=!0,s.add(r);const a=new D(new Me(.075,8,8),t.iron);a.position.y=-.38,s.add(a),e.add(s);const c=i.order===1?"I":i.order===2?"II":"III",l=Iy(c,"#fde047","#1e293b"),h=new D(new Lt(.36,.36,.06),new Qt({map:l}));h.position.y=1.32,e.add(h);const d=new Qt({color:"#fbbf24",transparent:!0,opacity:.45,side:de,depthWrite:!1}),u=new D(new on(.38,.46,20),d);return u.rotation.x=-Math.PI/2,u.position.y=.015,e.add(u),{group:e,bellPivot:s,bellMat:o,ringMat:d,swing:0,activated:!1}}function Vy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.32,.4,.22,8),new ct({color:"#334155",roughness:.8}));n.position.y=.11,e.add(n);const s=new ct({color:"#d97706",metalness:.78,roughness:.26}),o=new D(new Vt(.07,.11,1.35,8),s);o.position.y=.82,o.castShadow=!0,e.add(o);const r=new ct({color:"#74c0fc",emissive:"#3b82f6",emissiveIntensity:.9,roughness:.2});for(const h of[.55,.85,1.15]){const d=new D(new Se(.18,.032,6,16),r);d.rotation.x=Math.PI/2,d.position.y=h,e.add(d)}const a=new D(new Sn(.2,0),r);a.position.y=1.56,e.add(a);const c=new Qt({color:"#74c0fc",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new on(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,orb:a,coilMat:r,ringMat:c,activated:!1}}function Hy(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=new ct({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.35,roughness:.15,flatShading:!0}),n=new D(new Sn(.32,0),e);n.scale.set(.9,1.35,.9),n.position.y=.55,t.add(n);const s=new D(new Se(.44,.035,6,20),new Qt({color:"#5eead4",transparent:!0,opacity:.75}));s.rotation.x=Math.PI/2,s.position.y=.55,t.add(s);const o=new D(new on(.38,.48,22),new Qt({color:"#2dd4bf",transparent:!0,opacity:.55,side:de,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.016,t.add(o),{group:t,crystal:n,halo:s,activated:!1}}function Wy(i,t){if(i.kind==="bridge"){const x=new Mt,f=new ct({color:"#eab308",emissive:"#ca8a04",emissiveIntensity:.55,roughness:.4,transparent:!0,opacity:.92}),p=new D(new Lt(i.w,.2,i.d),f);p.position.set(i.x,(i.y0??0)-.1,i.z),p.receiveShadow=!0,x.add(p);const _=!!i.openInitially;return x.visible=_,{def:i,group:x,open:_,anim:_?1:0}}const e=new Mt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.68,c=i.thick??.28,l=i.kind==="crackedWall",h=new ct({color:l?"#57534e":i.color||"#334155",emissive:l?"#7c2d12":"#0ea5e9",emissiveIntensity:l?.35:.28,roughness:.78,flatShading:!0}),d=new D(new Lt(c,a,o),h);d.position.set(0,a*.5,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new Qt({color:l?"#fb923c":"#38bdf8"}),g=new D(new Lt(c+.04,.09,o*.94),u);if(g.position.set(0,a*.52,0),e.add(g),l)for(const x of[-o*.24,0,o*.24]){const f=new D(new Lt(c+.05,a*.7,.07),u);f.position.set(0,a*.5,x),f.rotation.x=.45,e.add(f)}else{const x=new D(new Lt(c+.06,.08,o+.06),t.gold);x.position.set(0,a+.02,0),e.add(x)}e.position.set((i.x1+i.x2)*.5,i.y??0,(i.z1+i.z2)*.5),e.rotation.y=r;const m=!!i.openInitially;return m&&(e.position.y=(i.y??0)-a-.15,e.visible=!1),{def:i,group:e,h:a,baseY:i.y??0,open:m,anim:m?1:0,isCracked:l}}function Xy(i){const t=new Mt;t.position.set(i.x,i.y+.03,i.z);const e=new ct({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.25,roughness:.2}),n=new D(new Vt(i.radius+.08,i.radius+.12,.07,16),new ct({color:"#0f172a",emissive:"#134e4a",emissiveIntensity:.65,roughness:.5}));t.add(n);const s=new D(new Se(i.radius+.1,.045,8,24),e);s.rotation.x=Math.PI/2,s.position.y=.05,t.add(s);for(const o of[Math.PI/4,-Math.PI/4]){const r=new D(new Lt(i.radius*2.1,.06,.08),e);r.position.y=.08,r.rotation.y=o,t.add(r)}return{group:t,outerRing:s,ringMat:e,sealed:!0}}function qy(i){const t=i.points||[];if(t.length<2)return null;const e=new Mt,n=new Qt({color:i.color||"#38bdf8",transparent:!0,opacity:.52,depthWrite:!1});for(let s=0;s<t.length-1;s++){const[o,r,a]=t[s],[c,l,h]=t[s+1],d=c-o,u=l-r,g=h-a,m=Math.hypot(d,u,g);if(m<.01)continue;const x=new D(new Lt(.11,.014,m),n);x.position.set((o+c)*.5,(r+l)*.5+.016,(a+h)*.5),x.lookAt(c,l+.016,h),e.add(x)}return{group:e,mat:n,solved:!1,id:i.id}}function Yy(i,t){const e=new Mt,n=[],s=new Map,o=[];let r=null;if(i.runeLines)for(const m of i.runeLines){const x=qy(m);x&&(e.add(x.group),o.push(x))}if(i.puzzleGates)for(const m of i.puzzleGates){const x=Wy(m,t);e.add(x.group),s.set(m.id,x)}if(i.puzzleNodes)for(const m of i.puzzleNodes){let x=null;m.kind==="floorSwitch"?x=Dy(m):m.kind==="fuseKeg"?x=Uy(m,t):m.kind==="crystalSwitch"?x=Ny(m,t):m.kind==="brazier"?x=Fy(m,t):m.kind==="firePit"?x=Oy(m):m.kind==="eyeSwitch"?x=By(m,t):m.kind==="windVane"?x=ky(m,t):m.kind==="bell"?x=Gy(m,t):m.kind==="stormConduit"?x=Vy(m):m.kind==="cursedSeal"&&(x=Hy(m)),x?(x.kind=m.kind,x.def=m,e.add(x.group),n.push(x)):n.push(null)}return i.cupSealed&&(r=Xy(i.cup),e.add(r.group)),{root:e,update:(m,x=.016)=>{for(let f=0;f<n.length;f++){const p=n[f];if(p)if(p.kind==="fuseKeg"&&!p.activated){const _=.8+Math.sin(m*22+f)*.25;p.spark.scale.setScalar(_),p.spark.rotation.y=m*8}else if(p.kind==="crystalSwitch")p.crystal.rotation.y=m*2.2,p.crystal.position.y=.72+Math.sin(m*3.4+f)*.05,p.pulse>.01&&(p.pulse*=.86,p.crystal.scale.set(.85+p.pulse*.3,1.45+p.pulse*.3,.85+p.pulse*.3));else if(p.kind==="brazier"&&p.activated){const _=.88+Math.sin(m*15+f*2)*.16;p.outerFlame.scale.set(1,_,1),p.innerFlame.scale.set(1,.9+_*.15,1)}else if(p.kind==="firePit"){for(const _ of p.flames){const v=.84+Math.sin(m*16+_.phase)*.22,y=.92+Math.cos(m*11+_.phase)*.1;_.mesh.scale.set(y,v,y)}p.ringMat.opacity=.45+Math.sin(m*5+f)*.2,p.light.intensity=2.1+Math.sin(m*14+f)*.45}else if(p.kind==="eyeSwitch")p.eyeBall.position.y=.56+Math.sin(m*2.8)*.04;else if(p.kind==="windVane"){const _=p.activated?4.2:1.3;p.spinner.rotation.y+=x*_}else p.kind==="bell"?p.swing>.005?(p.swing*=Math.exp(-3.2*x),p.bellPivot.rotation.z=Math.sin(m*20)*p.swing*.45):p.bellPivot.rotation.z=Math.sin(m*2+f)*.04:p.kind==="stormConduit"?(p.orb.rotation.y=m*(p.activated?6.5:2),p.orb.position.y=1.56+Math.sin(m*4)*.05):p.kind==="cursedSeal"&&!p.activated&&(p.crystal.rotation.y=m*2.4+f,p.crystal.position.y=.55+Math.sin(m*3.2+f)*.08,p.halo.rotation.z=m*1.8)}for(const f of s.values())f.open&&!f.isCracked&&f.def.kind!=="bridge"&&f.anim<1&&(f.anim=Math.min(1,f.anim+x*2.4),f.group.position.y=f.baseY-f.anim*(f.h+.15),f.anim>=1&&(f.group.visible=!1));r&&r.sealed&&(r.outerRing.rotation.z=m*1.4,r.ringMat.emissiveIntensity=1+Math.sin(m*4)*.35);for(const f of o)f.solved||(f.mat.opacity=.35+Math.sin(m*3.2)*.18)},activateNode:(m,x={})=>{const f=n[m];f&&(f.activated=!0,f.kind==="floorSwitch"?(f.plate.position.y=.032,f.plateMat.color.set("#facc15"),f.plateMat.emissive.set("#ca8a04"),f.plateMat.emissiveIntensity=1.25):f.kind==="fuseKeg"?f.group.visible=!1:f.kind==="brazier"?(f.flameGroup.visible=!0,f.ringMat.color.set("#ff922b"),f.ringMat.opacity=.6):f.kind==="eyeSwitch"?(f.irisMat.color.set("#34d399"),f.irisMat.emissive.set("#059669"),f.ringMat.color.set("#34d399")):f.kind==="windVane"?(f.arrowMat.color.set("#34d399"),f.arrowMat.emissive.set("#10b981"),f.ringMat.color.set("#34d399")):f.kind==="bell"?(f.swing=1,f.bellMat.color.set("#34d399"),f.bellMat.emissive.set("#059669"),f.bellMat.emissiveIntensity=.8,f.ringMat.color.set("#34d399")):f.kind==="stormConduit"?(f.coilMat.color.set("#fde047"),f.coilMat.emissive.set("#eab308"),f.coilMat.emissiveIntensity=1.6,f.ringMat.color.set("#fde047")):f.kind==="cursedSeal"&&(f.group.visible=!1))},resetBells:m=>{for(const x of n)x&&x.kind==="bell"&&x.def.group===m&&(x.activated=!1,x.swing=.6,x.bellMat.color.set("#f59e0b"),x.bellMat.emissive.set("#78350f"),x.bellMat.emissiveIntensity=.35,x.ringMat.color.set("#fbbf24"))},setCrystalState:m=>{const x=m==="red";for(const f of n)f&&f.kind==="crystalSwitch"&&(f.pulse=1,f.crystalMat.color.set(x?"#f43f5e":"#38bdf8"),f.crystalMat.emissive.set(x?"#e11d48":"#0284c7"))},openGate:m=>{const x=s.get(m);x&&(x.open=!0,x.isCracked?x.group.visible=!1:x.def.kind==="bridge"&&(x.group.visible=!0))},unsealCup:()=>{r&&(r.sealed=!1,r.group.visible=!1)},markSolved:()=>{for(const m of o)m.solved=!0,m.mat.color.set("#fde047"),m.mat.opacity=.85}}}function Zy(i,t,e){const n=i.w*.5,s=i.d*.5,o=i.type==="green"&&i.y0===i.y1&&Math.abs(t.y-i.y0)<.05&&t.x>i.x-n+t.radius+.1&&t.x<i.x+n-t.radius-.1&&t.z>i.z-s+t.radius+.1&&t.z<i.z+s-t.radius-.1,r=.34,a=i.type==="fast"?e.fastGreen:i.type==="sand"?e.sand:i.type==="wood"?e.wood:i.type==="boost"?e.boost:e.green;if(i.slopeAxis&&i.y0!==i.y1){const m=new Lt(i.w,r,i.d,1,1,1),x=m.attributes.position;for(let p=0;p<x.count;p++){const _=x.getX(p),v=x.getY(p),y=x.getZ(p);let A=i.y0;if(i.slopeAxis==="z"){const C=(y+s)/i.d;A=i.y0+(i.y1-i.y0)*C}else{const C=(_+n)/i.w;A=i.y0+(i.y1-i.y0)*C}x.setY(p,v>0?A:Math.min(i.y0,i.y1)-r)}m.computeVertexNormals();const f=new D(m,a.clone());if(f.material.map)if(f.material.map=f.material.map.clone(),f.material.map.needsUpdate=!0,i.type==="boost"){f.material.map.repeat.set(1,Math.max(1,i.d/1.5));const[p,_]=i.boostDir||[0,-1];f.material.map.center.set(.5,.5),f.material.map.rotation=Math.atan2(p,-_)}else f.material.map.repeat.set(i.w/3.2,i.d/3.2);return f.position.set(i.x,i.type==="boost"?.018:0,i.z),f.receiveShadow=!0,f.castShadow=!0,f}if(o||i.poly){const m=new As;if(i.poly&&i.poly.length>=3){m.moveTo(i.poly[0][0]-i.x,-(i.poly[0][1]-i.z));for(let y=1;y<i.poly.length;y++)m.lineTo(i.poly[y][0]-i.x,-(i.poly[y][1]-i.z));m.closePath()}else m.moveTo(-n,-s),m.lineTo(n,-s),m.lineTo(n,s),m.lineTo(-n,s),m.closePath();if(o){const y=t.x-i.x,A=-(t.z-i.z),C=new dr;C.absarc(y,A,t.radius,0,Math.PI*2,!0),m.holes.push(C)}const x=new fo(m,{depth:r,bevelEnabled:!1,curveSegments:28});x.rotateX(-Math.PI/2),x.translate(0,-r,0);const f=x.attributes.uv,p=x.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,(p.getX(y)+n)/3.4,(p.getZ(y)+s)/3.4);f.needsUpdate=!0;const _=a.clone();_.map&&(_.map=_.map.clone(),_.map.needsUpdate=!0);const v=new D(x,_);return v.position.set(i.x,i.y0,i.z),v.receiveShadow=!0,v.castShadow=!0,v}const c=i.type==="sand"||i.type==="fast"||i.type==="boost",l=c?.035:r,h=new Lt(i.w,l,i.d),d=a.clone();if(d.map)if(d.map=d.map.clone(),d.map.needsUpdate=!0,i.type==="boost"){const[m,x]=i.boostDir||[0,-1],f=Math.abs(m)>Math.abs(x);d.map.repeat.set(1,Math.max(1,(f?i.w:i.d)/1.5)),d.map.center.set(.5,.5),d.map.rotation=Math.atan2(m,-x)}else d.map.repeat.set(i.w/3.4,i.d/3.4);const u=new D(h,d),g=c?i.y0+.004:i.y0-l*.5;if(u.position.set(i.x,g,i.z),u.receiveShadow=!0,u.castShadow=!c,i.type==="wood"){const m=new Mt;if(m.add(u),i.w>i.d*1.35){const f=Math.max(3,Math.floor(i.w/.55));for(let p=0;p<f;p++){const _=new D(new Lt(.045,.02,i.d+.04),e.darkWood),v=i.x-n+(p+.5)/f*i.w;_.position.set(v,i.y0+.004,i.z),_.receiveShadow=!0,m.add(_)}}else{const f=Math.max(3,Math.floor(i.d/.55));for(let p=0;p<f;p++){const _=new D(new Lt(i.w+.04,.02,.045),e.darkWood),v=i.z-s+(p+.5)/f*i.d;_.position.set(i.x,i.y0+.004,v),_.receiveShadow=!0,m.add(_)}}return m}return u}function Ky(i,t,e,n){const s=Dn(n*97+13),o=new Mt,r=new As;if(r.absellipse(0,0,i.rx*1.03,i.rz*1.03,0,Math.PI*2,!1,0),t&&t.y<i.baseY+.45){const x=new dr;x.absarc(t.x-i.cx,-(t.z-i.cz),t.radius+.03,0,Math.PI*2,!0),r.holes.push(x)}const a=new fo(r,{depth:.42,bevelEnabled:!1,curveSegments:24});a.rotateX(-Math.PI/2),a.translate(0,-.42,0);const c=new D(a,e.roughBorder);c.position.set(i.cx,i.baseY+.07,i.cz),c.receiveShadow=!0,c.castShadow=!0,o.add(c);const l=new Vt(.96,.72,1.38,14);l.scale(i.rx,1,i.rz);const h=l.attributes.position;for(let x=0;x<h.count;x++)if(h.getY(x)<0){const f=.88+s()*.24;h.setX(x,h.getX(x)*f),h.setZ(x,h.getZ(x)*f)}l.computeVertexNormals();const d=new D(l,e.islandSoil);d.position.set(i.cx,i.baseY-.96,i.cz),d.castShadow=!0,o.add(d);const u=new sn(.74,2.8,11);u.rotateX(Math.PI),u.scale(i.rx,1,i.rz);const g=u.attributes.position;for(let x=0;x<g.count;x++){const f=.85+s()*.3;g.setX(x,g.getX(x)*f),g.setZ(x,g.getZ(x)*f)}u.computeVertexNormals();const m=new D(u,e.islandRock);return m.position.set(i.cx,i.baseY-2.9,i.cz),o.add(m),o}function $y(i,t){const e=new Mt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.48,c=i.thick??.22,l=i.bouncy?t.bumperBase:t.wall,h=i.bouncy?t.bumperRing:t.wallCap,d=new D(new Lt(c,a,o),l);d.position.set((i.x1+i.x2)*.5,i.y+a*.5,(i.z1+i.z2)*.5),d.rotation.y=r,d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new D(new Lt(c+.05,.075,o+.04),h);u.position.set((i.x1+i.x2)*.5,i.y+a+.02,(i.z1+i.z2)*.5),u.rotation.y=r,u.castShadow=!0,u.receiveShadow=!0,e.add(u);const g=new Vt(c*.56,c*.6,a+.08,10),m=i.bouncy?t.bumperRing:t.darkWood;for(const[x,f]of[[i.x1,i.z1],[i.x2,i.z2]]){const p=new D(g,m);p.position.set(x,i.y+(a+.06)*.5,f),p.castShadow=!0,p.receiveShadow=!0,e.add(p)}return e}function Su(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=new D(new Vt(i.r*.9,i.r*.98,.46,18),t.bumperBase);n.position.y=.23,n.castShadow=!0,n.receiveShadow=!0,e.add(n);for(const o of[.14,.36]){const r=new D(new Se(i.r*.94,.055,8,22),t.bumperRing);r.rotation.x=Math.PI/2,r.position.y=o,r.castShadow=!0,e.add(r)}const s=new D(new Me(i.r*.72,16,10,0,Math.PI*2,0,Math.PI*.5),t.bumperRing);return s.position.y=.44,s.castShadow=!0,e.add(s),e.userData.pulse=0,e}function Jy(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=new ct({color:"#d8cbb3",roughness:.8,flatShading:!0}),s=new ct({color:"#282c34",roughness:.62,flatShading:!0}),o=new ct({color:"#f7ebd2",roughness:.58,side:de}),r=new ct({color:"#c92a2a",roughness:.55});for(const x of[-1.18,1.18]){const f=new D(new Lt(.58,1.38,1.08),n);f.position.set(x,.69,0),f.castShadow=!0,f.receiveShadow=!0,e.add(f);const p=new D(new Lt(.62,.16,1.12),t.darkWood);p.position.set(x,.25,0),e.add(p)}const a=new D(new Lt(2.96,.46,1.12),t.darkWood);a.position.set(0,1.5,0),a.castShadow=!0,e.add(a);const c=new D(new Vt(.9,1.24,1.88,8),n);c.position.set(0,2.38,0),c.castShadow=!0,c.receiveShadow=!0,e.add(c);const l=new D(new Vt(.98,1.06,.34,8),r);l.position.set(0,2.9,0),e.add(l);const h=new D(new sn(1.24,1.18,8),s);h.position.set(0,3.82,0),h.castShadow=!0,e.add(h);const d=new D(new Me(.16,10,10),t.gold);d.position.set(0,4.46,0),e.add(d);const u=new Mt;u.position.set(0,i.hubHeight,.35);const g=new D(new Vt(.2,.2,.44,12),t.gold);g.rotation.x=Math.PI/2,u.add(g);const m=new D(new Se(.45,.055,8,18),t.darkWood);m.position.z=.06,u.add(m);for(let x=0;x<4;x++){const f=new Mt;f.rotation.z=x*Math.PI/2;const p=new D(new Lt(i.bladeLen,.095,.085),t.darkWood);p.position.x=i.bladeLen*.5,p.castShadow=!0,f.add(p);const _=new D(new Lt(i.bladeLen*.76,i.bladeWidth,.03),o);_.position.set(i.bladeLen*.58,.08,.03),_.castShadow=!0,f.add(_);const v=new D(new Lt(i.bladeLen*.76,.08,.04),r);v.position.set(i.bladeLen*.58,-.06,.035),f.add(v),u.add(f)}return e.add(u),{root:e,hub:u}}function jy(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=i.pivotHeight??2.65,s=i.armLen??2.4,o=i.bobRadius??.42,r=i.axis||"x",a=i.frameSpan??2.35,c=new Mt;r==="z"&&(c.rotation.y=Math.PI/2);for(const p of[-a,a]){const _=new D(new Lt(.24,n+.25,.24),t.darkWood);_.position.set(p,(n+.25)*.5,0),_.castShadow=!0,_.receiveShadow=!0,c.add(_);const v=new D(new Lt(.28,.14,.28),t.iron);v.position.set(p,n-.12,0),c.add(v)}const l=new D(new Lt(a*2+.6,.24,.28),t.darkWood);l.position.set(0,n+.08,0),l.castShadow=!0,c.add(l);const h=new D(new Vt(.14,.14,.36,12),t.gold);h.rotation.x=Math.PI/2,h.position.set(0,n,0),c.add(h);const d=new Mt;d.position.set(0,n,0);const u=new D(new Vt(.045,.045,s,8),t.iron);u.position.y=-s*.5,u.castShadow=!0,d.add(u);const g=new Mt;g.position.y=-s;const m=new D(new Me(o*.88,16,14),t.iron);m.castShadow=!0,g.add(m);const x=new D(new Se(o*.86,.055,8,20),t.gold);x.rotation.x=Math.PI/2,g.add(x);const f=new D(new Se(o*.92,.065,7,14,Math.PI),t.iron);return f.rotation.z=Math.PI,f.position.y=.08,f.castShadow=!0,g.add(f),d.add(g),c.add(d),e.add(c),{root:e,swingGroup:d,axis:r}}function Qy(i){const t=new Mt,e=new ct({color:"#2b1d16",roughness:.86,flatShading:!0}),n=new ct({color:"#3f2a1e",roughness:.82,flatShading:!0}),s=new ct({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:1.2,roughness:.2}),o=new As;o.moveTo(-4.35,-19),o.lineTo(4.35,-19),o.lineTo(4.75,-5),o.lineTo(4.75,12.8),o.lineTo(4.1,18.2),o.lineTo(0,22),o.lineTo(-4.1,18.2),o.lineTo(-4.75,12.8),o.lineTo(-4.75,-5),o.closePath();const r=new fo(o,{depth:1.55,bevelEnabled:!0,bevelThickness:.16,bevelSize:.14,bevelSegments:2});r.rotateX(-Math.PI/2),r.translate(0,-1.78,0);const a=new D(r,e);a.receiveShadow=!0,a.castShadow=!0,t.add(a);const c=new D(new Lt(1.15,1.4,38.5),e);c.position.set(0,-2.35,-.8),c.castShadow=!0,t.add(c);const l=new D(new Vt(.11,.24,5.8,8),n);l.rotation.x=Math.PI/2-.26,l.position.set(0,2.25,-22.8),l.castShadow=!0,t.add(l);const h=new D(new Lt(8,1.75,.45),n);h.position.set(0,.7,18.6),h.castShadow=!0,t.add(h);for(const m of[-2.4,-.8,.8,2.4]){const x=new D(new Lt(.76,.64,.52),s);x.position.set(m,.8,18.6),t.add(x)}const d=[16.2,12.2,8,3.8,-.4,-4.8,-8.8,-12.6,-16.6],u=[];let g=0;for(let m=0;m<d.length;m++){const x=d[m],f=x<-14?1.5:x<-5.8?.9:0,p=x<-16?3.55:Math.abs(x-.5)<4.5?4.12:3.92;for(const _ of[-1,1]){const v=new Mt;v.position.set(_*p,f,x);const y=new D(new Lt(.32,1.9,.34),n);y.position.set(0,.88,0),y.rotation.z=-_*.14,y.castShadow=!0,v.add(y);const A=new D(new Lt(.28,1.35,.3),e);A.position.set(-_*.38,2.22,0),A.rotation.z=_*.56,A.castShadow=!0,v.add(A);const C=new D(new Lt(.38,.16,.38),i.iron);if(C.position.set(-_*.08,1.68,0),v.add(C),m%2===0){const R=new Mt;R.position.set(-_*.65,2.48,0);const z=new D(new Vt(.02,.02,.45,5),i.iron);z.position.y=-.22,R.add(z);const S=new D(new Vt(.14,.11,.32,6),s);S.position.y=-.54,R.add(S);const M=new D(new sn(.18,.14,6),i.iron);if(M.position.y=-.35,R.add(M),g<2&&_===(m===0?-1:1)){const T=new Nc("#2dd4bf",2.6,13,1.5);T.position.set(0,-.6,0),R.add(T),g++}v.add(R),u.push({pivot:R,phase:m*1.4+_})}t.add(v)}}return{group:t,lanterns:u}}function t1(i,t){const e=new Mt,n=i.y??0;if(i.kind==="barrel"){const l=vu(1.12,Math.round(Math.abs(i.x*17+i.z*31)));e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="keg"){const l=Su({x:0,y:0,z:0,r:i.r??.48},t);e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="crate"){const l=i.w??1.25,h=i.d??1.05,d=i.h??.72,u=new D(new Lt(l,d,h),t.darkWood);u.position.y=d*.5,u.castShadow=!0,u.receiveShadow=!0,e.add(u);const g=new D(new Lt(l+.04,.11,h+.04),t.wallCap);g.position.y=d*.5,e.add(g);const m=new D(new Lt(l+.05,.09,h+.05),t.iron);m.position.y=d-.07,e.add(m);const x=new D(new Sn(.1,0),new ct({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:.9,roughness:.2}));x.position.y=d+.08,e.add(x),e.position.set(i.x,n,i.z)}else if(i.kind==="beam"){const l=i.x2-i.x1,h=i.z2-i.z1,d=Math.hypot(l,h),u=i.thick??.34,g=i.h??.52,m=new D(new Lt(d,g,u),t.darkWood);m.position.y=g*.5,m.castShadow=!0,m.receiveShadow=!0,e.add(m);for(const x of[-.36,.36]){const f=new D(new Lt(.14,g+.04,u+.05),t.iron);f.position.set(d*x,g*.5,0),e.add(f)}e.position.set((i.x1+i.x2)*.5,n,(i.z1+i.z2)*.5),e.rotation.y=-Math.atan2(h,l)}const s=i.kind==="beam"?.95:i.kind==="crate"?.82:.62,o=new Qt({color:"#070b12",transparent:!0,opacity:.55,depthWrite:!1}),r=new D(new On(s,20),o);r.rotation.x=-Math.PI/2;const a=i.kind==="beam"?(i.x1+i.x2)*.5:i.x,c=i.kind==="beam"?(i.z1+i.z2)*.5:i.z;return r.position.set(a,n+.025,c),r.visible=!1,e.visible=!1,{def:i,mesh:e,shadowDisc:r,shadowMat:o,baseY:n,state:"hidden",dropElapsed:0,squash:0,onLanded:null}}function e1(i,t,e=new Set){var Ct,yt,Wt;const n=new Mt,s=[],o=[],r=[],a=[],c=[],l=[],h=[],d=[];let u=[],g=null;if(i.hauntedShip){const I=Qy(t);n.add(I.group),u=I.lanterns}else n.add(Ky(i.island,i.cup,t,i.id));for(const I of i.surfaces)if(I.type==="water"){const b=new In(I.w,I.d,28,28),w=new D(b,t.water);w.rotation.x=-Math.PI/2,w.position.set(I.x,I.y0,I.z),n.add(w);const k=new D(new In(I.w+.1,I.d+.1),new ct({color:"#073c54",roughness:.9}));k.rotation.x=-Math.PI/2,k.position.set(I.x,I.y0-.3,I.z),n.add(k)}else{const b=Zy(I,i.cup,t);n.add(b),I.type==="green"&&I.y0===I.y1&&Math.abs(i.cup.y-I.y0)<.05&&i.cup.x>I.x-I.w*.5+i.cup.radius+.1&&i.cup.x<I.x+I.w*.5-i.cup.radius-.1&&i.cup.z>I.z-I.d*.5+i.cup.radius+.1&&i.cup.z<I.z+I.d*.5-i.cup.radius-.1&&(g=I),I.type==="boost"&&((Ct=b.material)!=null&&Ct.map)&&s.push(b)}const m=i.cup;let x=!i.hiddenCup,f=x?1:0;const p=new Mt;p.visible=x,n.add(p);const _=new D(new Vt(m.radius,m.radius*.96,.36,28,1,!0),t.cupInner);_.position.set(m.x,m.y-.18,m.z),p.add(_);const v=new D(new On(m.radius,24),t.cupInner);v.rotation.x=-Math.PI/2,v.position.set(m.x,m.y-.34,m.z),p.add(v);const y=new D(new Se(m.radius,.028,10,28),t.cupRim);y.rotation.x=Math.PI/2,y.position.set(m.x,m.y+.006,m.z),p.add(y);const A=new Mt;A.position.set(m.x,m.y,m.z);const C=Ay(t.jollyRogerTex);A.add(C),p.add(A);let R=null;if(i.hiddenCup){const I=new On(m.radius+.025,32);I.rotateX(-Math.PI/2);const b=I.attributes.uv,w=I.attributes.position,k=g||{x:m.x,z:m.z,w:5.6,d:4.6},Q=k.w*.5,Z=k.d*.5;for(let vt=0;vt<b.count;vt++){const ft=m.x-k.x+w.getX(vt),gt=m.z-k.z+w.getZ(vt);b.setXY(vt,(ft+Q)/3.4,(gt+Z)/3.4)}b.needsUpdate=!0;const F=t.green.clone();F.map&&(F.map=F.map.clone(),F.map.needsUpdate=!0),R=new D(I,F),R.position.set(m.x,m.y+.001,m.z),R.receiveShadow=!0,n.add(R)}const z=new Mt,S=new D(new Lt(1.18,.022,.62),t.wood);S.position.y=.011,S.receiveShadow=!0,z.add(S);const M=new ct({color:"#2eb872",roughness:.85,metalness:.02}),T=new D(new Lt(1.04,.026,.48),M);T.position.y=.013,T.receiveShadow=!0,z.add(T);const N=new ct({color:"#f8fafc",roughness:.5,metalness:.05}),U=new D(new Lt(.76,.006,.045),N);U.position.y=.028,z.add(U);const V=new Lt(.16,.006,.036),q=new D(V,N);q.position.set(-.05,.028,-.15),q.rotation.y=Math.PI/4,z.add(q);const Y=new D(V,N);Y.position.set(.05,.028,-.15),Y.rotation.y=-Math.PI/4,z.add(Y);const j=new ct({color:"#ef4444",roughness:.35,metalness:.1});for(const I of[-1,1]){const b=new D(new Vt(.065,.08,.03,12),t.gold);b.position.set(I*.5,.035,0),z.add(b);const w=new D(new Me(.078,14,12),j);w.position.set(I*.5,.095,0),w.castShadow=!0,z.add(w)}z.position.set(i.tee.x,i.tee.y+.002,i.tee.z),n.add(z);for(const I of i.walls)n.add($y(I,t));for(const I of i.bumpers){const b=Su(I,t);n.add(b),o.push(b)}i.chests&&i.chests.length>0&&i.chests.forEach((I,b)=>{if(e.has(b)){a.push(null);return}const w=_y(I.item,I.rot??0);w.position.set(I.x,I.y,I.z),I.dropOnAllPiratesKnocked&&w.userData.setHidden(!0),n.add(w),a.push(w)}),i.gems&&i.gems.length>0&&i.gems.forEach((I,b)=>{const w=Cy(I.color,b*1.05);w.position.set(I.x,I.y,I.z),n.add(w),c.push(w)}),i.pirates&&i.pirates.length>0&&i.pirates.forEach((I,b)=>{const w=Ry(b);w.position.set(I.x,I.y??0,I.z),n.add(w),l.push(w)}),i.fallingObstacles&&i.fallingObstacles.length>0&&i.fallingObstacles.forEach(I=>{const b=t1(I,t);n.add(b.mesh),n.add(b.shadowDisc),h.push(b)});const O=Yy(i,t);n.add(O.root);let G="blue";const K=new Set;for(const I of i.movers)if(I.kind==="gate"){const b=new Mt,w=new D(new Lt(I.w,I.h,I.d),t.movingGate);w.position.y=I.h*.5,w.castShadow=!0,w.receiveShadow=!0,b.add(w);const k=new D(new Lt(I.w+.03,.1,I.d+.03),t.gold);k.position.y=I.h*.76,b.add(k);const Q=Math.max(2,Math.round(I.w/.45));for(let ft=0;ft<Q;ft++){const gt=-I.w*.36+(Q>1?ft/(Q-1)*(I.w*.72):0),Yt=new D(new Lt(.07,I.h+.04,I.d+.04),t.iron);Yt.position.set(gt,I.h*.5,0),b.add(Yt)}const Z=Math.hypot(I.x2-I.x1,I.z2-I.z1)+Math.max(I.w,I.d),F=Math.atan2(I.x2-I.x1,I.z2-I.z1),vt=new D(new Lt(.14,.02,Z),t.iron);vt.rotation.y=F,vt.position.set((I.x1+I.x2)*.5,I.y+.01,(I.z1+I.z2)*.5),n.add(vt),b.position.set(I.x1,I.y,I.z1),n.add(b),r.push({def:I,mesh:b})}else if(I.kind==="turnstile"){const b=new Mt;b.position.set(I.x,I.y,I.z);const w=new D(new Vt(.24,.3,I.h+.24,14),t.darkWood);w.position.y=(I.h+.24)*.5,w.castShadow=!0,b.add(w);const k=new D(new Vt(.28,.28,.1,14),t.gold);k.position.y=I.h+.24,b.add(k);const Q=I.arms===4?2:1;for(let Z=0;Z<Q;Z++){const F=new Mt;F.rotation.y=Z*Math.PI/2;const vt=new D(new Lt(I.len*2,I.h*.72,I.thick),t.movingGate);vt.position.y=I.h*.45,vt.castShadow=!0,vt.receiveShadow=!0,F.add(vt);for(const ft of[-1,1]){const gt=new D(new Lt(.16,I.h*.78,I.thick+.04),t.gold);gt.position.set(ft*(I.len-.08),I.h*.45,0),F.add(gt)}b.add(F)}n.add(b),r.push({def:I,mesh:b})}else if(I.kind==="windmill"){const b=Jy(I,t);n.add(b.root),r.push({def:I,mesh:b.hub})}else if(I.kind==="pendulum"){const b=jy(I,t);n.add(b.root),r.push({def:I,mesh:b.swingGroup,axis:b.axis})}const st=((yt=i.weather)==null?void 0:yt.timeOfDay)==="moonlit"||((Wt=i.weather)==null?void 0:Wt.timeOfDay)==="tempest";let lt=0,tt=i.id*100;for(const I of i.scenery){tt++;let b;if(I.type==="tree"||I.type==="palm")b=xy(I.scale??1,I.variant??tt);else if(I.type==="bush")b=yy(I.scale??1,tt);else if(I.type==="cannon")b=My(I.scale??1,I.rot??0);else if(I.type==="barrel")b=vu(I.scale??1,tt);else if(I.type==="skullRock")b=wy(I.scale??1,I.rot??0);else if(I.type==="shipwreck")b=Sy(I.scale??1,I.rot??0);else if(I.type==="torch"){if(b=by(I.scale??1),st&&lt<2){const w=new Nc("#ff8c38",2.4,10.5,1.6);w.position.set(0,1.65,0),b.add(w),b.userData.light=w,lt++}d.push({prop:b,phase:tt*1.3})}else I.type==="anchor"?b=Ty(I.scale??1,I.rot??0):b=vy(I.scale??1,tt);b.position.set(I.x,I.y,I.z),n.add(b)}return{root:n,update:(I,b,w,k=.016)=>{var Q;t.water.uniforms.uTime.value=b;for(const Z of s)Z.material.map.offset.y=-(b*1.45)%1;for(const Z of u)Z.pivot.rotation.z=Math.sin(b*1.9+Z.phase)*.12,Z.pivot.rotation.x=Math.cos(b*1.5+Z.phase)*.08;for(let Z=0;Z<h.length;Z++){const F=h[Z];if(F.state==="falling"){F.dropElapsed+=k;const ft=Math.min(1,F.dropElapsed/.42),gt=(1-ft*ft)*9.5;if(F.mesh.position.y=F.baseY+gt,F.shadowDisc.visible=!0,F.shadowDisc.scale.setScalar(.35+ft*.7),F.shadowMat.opacity=.18+ft*.48,ft>=1){F.state="landed",F.mesh.position.y=F.baseY,F.shadowDisc.visible=!1,F.squash=1;const Yt=F.onLanded;F.onLanded=null,Yt==null||Yt(Z)}}else if(F.state==="landed"&&F.squash>.001){F.squash*=.82;const vt=F.squash;F.mesh.scale.set(1+vt*.22,1-vt*.18,1+vt*.22),F.squash<=.002&&(F.squash=0,F.mesh.scale.set(1,1,1))}}for(let Z=0;Z<r.length;Z++){const F=r[Z];if(F.smashed)continue;const vt=K.has(Z),ft=!!(F.def.crystalColor&&G===F.def.crystalColor);if(F.def.kind==="gate"){const gt=vt?{cx:F.mesh.position.x,cz:F.mesh.position.z}:Ws(F.def,I),Yt=ft||vt?F.def.y-F.def.h-.12:F.def.y,pt=F.mesh.position.y+(Yt-F.mesh.position.y)*Math.min(1,k*10);F.mesh.position.set(gt.cx,pt,gt.cz)}else if(F.def.kind==="turnstile"){if(!vt){const gt=Ws(F.def,I);F.mesh.rotation.y=-gt.angle}}else if(F.def.kind==="windmill"){if(!vt){const gt=Ws(F.def,I);F.mesh.rotation.z=gt.angle}}else if(F.def.kind==="pendulum")if(vt){const gt=(F.def.maxAngle??.84)*1.08,Yt=F.axis==="z"?-gt:gt;F.mesh.rotation.z+=(Yt-F.mesh.rotation.z)*Math.min(1,k*6)}else{const gt=Ws(F.def,I);F.mesh.rotation.z=F.axis==="z"?-gt.theta:gt.theta}}O.update(b,k);for(const Z of a)Z&&Z.userData.update(b,k);for(const Z of c)Z.userData.update(b,k);if(x&&f<1){f=Math.min(1,f+k/.65);const Z=f,F=1.70158,ft=1+(F+1)*Math.pow(Z-1,3)+F*Math.pow(Z-1,2);y.scale.setScalar(Math.max(.01,ft)),A.position.y=m.y-(1-Math.min(1,ft))*2.5,A.scale.setScalar(Math.max(.01,Math.min(1,Z*1.4)))}for(const Z of d){const F=.9+Math.sin(b*13+Z.phase)*.14+Math.cos(b*21+Z.phase)*.08;Z.prop.userData.flame&&Z.prop.userData.flame.scale.set(1,F,1),Z.prop.userData.core&&Z.prop.userData.core.scale.set(1,.85+F*.2,1),Z.prop.userData.light&&(Z.prop.userData.light.intensity=2+F*.9)}for(const Z of o)if(Z.userData.pulse>.001){Z.userData.pulse*=.86;const F=Z.userData.pulse;Z.scale.set(1+F*.28,1-F*.22,1+F*.28)}else Z.scale.set(1,1,1);if(x){const Z=Math.hypot(w.x-m.x,w.z-m.z);C.userData.update(b,Z,(Q=i.weather)==null?void 0:Q.wind)}},pulseBumper:I=>{o[I]&&o[I].visible&&(o[I].userData.pulse=1)},openChest:I=>{a[I]&&a[I].userData.setOpened(!0,!1)},dropChest:I=>{a[I]&&a[I].userData.dropIn()},collectGem:I=>{c[I]&&c[I].userData.collect()},revealCup:()=>{x||(x=!0,f=0,R&&(R.visible=!1),p.visible=!0,y.scale.setScalar(.01),A.position.y=m.y-2.5,A.scale.setScalar(.01))},smashBumper:I=>{o[I]&&(o[I].visible=!1)},smashMover:I=>{r[I]&&(r[I].smashed=!0,r[I].mesh.visible=!1)},dropFallingObstacle:(I,b)=>{const w=h[I];return!w||w.state!=="hidden"?!1:(w.state="falling",w.dropElapsed=0,w.onLanded=b,w.mesh.visible=!0,w.mesh.position.y=w.baseY+9.5,w.shadowDisc.visible=!0,!0)},smashFallingObstacle:I=>{const b=h[I];b&&(b.state="smashed",b.mesh.visible=!1,b.shadowDisc.visible=!1)},freezeMover:I=>{K.add(I)},setCrystalState:I=>{G=I,O.setCrystalState(I)},syncPirates:(I,b,w=.016)=>{if(I)for(let k=0;k<l.length;k++){const Q=l[k],Z=I[k];Q&&Z&&Q.userData.sync(Z,b,w)}},puzzleVis:O}}const ma=18,n1=195,ga=18,i1=8.5;class s1{constructor(t,e,n,s={}){this.canvas=t,this.camera=e,this.scene=n,this.cb=s,this.enabled=!1,this.lookMode=!1,this.ballPos=new L,this.ballReady=!0,this.ballMode="standard",this.curveSpinNormalized=0,this.pointers=new Map,this.mode="none",this.aimPointerId=null,this.aimStart={x:0,y:0},this.aimCurrent={x:0,y:0},this.isAiming=!1,this.aimPower=0,this.aimDir=new _t(0,-1),this.lastTickBucket=0,this.prevOrbit={x:0,y:0},this.prevPinchDist=0,this.prevPinchCenter={x:0,y:0},this.showTutorialGhost=!1,this.buildVisuals(),this.bindEvents()}getMaxPullPx(){const t=Math.min(window.innerWidth,window.innerHeight);return cc.clamp(t*.34,130,n1)}buildVisuals(){const t=new on(.42,.56,32);t.rotateX(-Math.PI/2),this.haloMat=new Qt({color:"#a8ffcf",transparent:!0,opacity:.55,side:de,depthWrite:!1}),this.readyHalo=new D(t,this.haloMat),this.scene.add(this.readyHalo),this.aimGroup=new Mt,this.aimGroup.visible=!1,this.scene.add(this.aimGroup),this.aimDots=[];const e=new Me(.095,12,10);for(let a=0;a<ga;a++){const c=new ct({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.92}),l=new D(e,c);l.castShadow=!1,this.aimGroup.add(l),this.aimDots.push(l)}this.arrowMat=new ct({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25});const n=new sn(.22,.52,14);n.rotateX(Math.PI/2),this.arrowHead=new D(n,this.arrowMat),this.aimGroup.add(this.arrowHead),this.tetherMat=new ct({color:"#ffd166",emissive:"#ff922b",emissiveIntensity:.45,roughness:.3,transparent:!0,opacity:.85});const s=new Vt(.05,.07,1,10);s.rotateX(Math.PI/2),this.tetherMesh=new D(s,this.tetherMat),this.aimGroup.add(this.tetherMesh),this.handleKnob=new D(new Se(.22,.055,10,22),this.tetherMat),this.handleKnob.rotation.x=Math.PI/2,this.aimGroup.add(this.handleKnob),this.ghostGroup=new Mt;const o=new D(new Me(.14,12,12),new Qt({color:"#ffffff",transparent:!0,opacity:.85})),r=new D(new on(.22,.32,20),new Qt({color:"#ffe066",transparent:!0,opacity:.85,side:de}));r.rotation.x=-Math.PI/2,this.ghostGroup.add(o,r),this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup)}getCameraBasisXZ(){const t=new L;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-5?t.set(0,0,-1):t.normalize();const e=new L(-t.z,0,t.x).normalize();return{forward:t,right:e}}getActiveSpinY(){if(this.ballMode!=="curve")return 0;const t=this.curveSpinNormalized;return Math.sign(t)*Math.pow(Math.abs(t),1.35)*i1}buildAimCurvePoints(t,e,n,s,o,r,a){const c=[{x:t,z:e,dist:0,tx:n,tz:s}];let l=t,h=e,d=n*o,u=s*o,g=r,m=0;const x=.015;for(let f=0;f<180&&m<a;f++){const p=Math.hypot(d,u);if(p<.35)break;if(Math.abs(g)>.05){const C=Math.min(p,Mu),R=g*C*_u/p*x,z=Math.cos(R),S=Math.sin(R),M=d*z-u*S,T=d*S+u*z;d=M,u=T,g*=Math.exp(-wu*x)}const _=Math.hypot(d,u);if(_>.001){const R=Math.max(0,_*Math.exp(-1.08*x)-.42*x)/_;d*=R,u*=R}const v=d*x,y=u*x,A=Math.hypot(v,y);if(A<1e-4)break;l+=v,h+=y,m+=A,c.push({x:l,z:h,dist:m,tx:v/A,tz:y/A})}return c}samplePolyline(t,e){if(t.length===1)return t[0];const n=t[t.length-1];if(e>=n.dist)return n;for(let s=1;s<t.length;s++)if(t[s].dist>=e){const o=t[s-1],r=t[s],a=Math.max(1e-5,r.dist-o.dist),c=(e-o.dist)/a;return{x:o.x+(r.x-o.x)*c,z:o.z+(r.z-o.z)*c,tx:r.tx,tz:r.tz}}return n}computeAimFromDrag(){var x,f,p,_,v,y;const t=this.aimCurrent.x-this.aimStart.x,e=this.aimCurrent.y-this.aimStart.y,n=Math.hypot(t,e);if(n<ma){this.aimPower=0,this.lastTickBucket=0,(f=(x=this.cb).onAimUpdate)==null||f.call(x,{active:!0,cancelled:!0,power01:0,mph:0,spinY:this.getActiveSpinY(),ballMode:this.ballMode});return}const s=this.getMaxPullPx(),o=Math.min(1,(n-ma)/(s-ma)),r=Math.pow(o,1.08);this.aimPower=r;const{forward:a,right:c}=this.getCameraBasisXZ(),l=a.x*e-c.x*t,h=a.z*e-c.z*t,d=Math.hypot(l,h)||1;this.aimDir.set(l/d,h/d);const u=Math.floor(r*4);u!==this.lastTickBucket&&u>0&&(this.lastTickBucket=u,(_=(p=this.cb).onPowerTick)==null||_.call(p,r));const g=this.powerToBallSpeed(r),m=Math.max(3,Math.round(g*2.1));(y=(v=this.cb).onAimUpdate)==null||y.call(v,{active:!0,cancelled:!1,power01:r,mph:m,spinY:this.getActiveSpinY(),ballMode:this.ballMode})}powerToBallSpeed(t){return 1.35+Math.pow(t,1.12)*20.2}bindEvents(){this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{var n,s,o,r;if(this.enabled){if(this.canvas.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.pointers.size===2){this.cancelAim(),this.mode="pinch";const a=Array.from(this.pointers.values());this.prevPinchDist=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y),this.prevPinchCenter={x:(a[0].x+a[1].x)*.5,y:(a[0].y+a[1].y)*.5};return}if(!(this.pointers.size>2)){if(e.button===2||e.button===1||this.lookMode||!this.ballReady){this.mode="orbit",this.prevOrbit={x:e.clientX,y:e.clientY};return}this.mode="aim",this.aimPointerId=e.pointerId,this.isAiming=!0,this.aimPower=0,this.lastTickBucket=0,this.aimStart={x:e.clientX,y:e.clientY},this.aimCurrent={x:e.clientX,y:e.clientY},(s=(n=this.cb).onSwingStart)==null||s.call(n),(r=(o=this.cb).onAimUpdate)==null||r.call(o,{active:!0,cancelled:!0,power01:0,mph:0})}}}),this.canvas.addEventListener("pointermove",e=>{var n,s,o,r,a,c;if(this.pointers.has(e.pointerId)){if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.mode==="pinch"&&this.pointers.size===2){const l=Array.from(this.pointers.values()),h=Math.hypot(l[1].x-l[0].x,l[1].y-l[0].y),d=(l[0].x+l[1].x)*.5,u=(l[0].y+l[1].y)*.5,g=h-this.prevPinchDist,m=d-this.prevPinchCenter.x,x=u-this.prevPinchCenter.y;(s=(n=this.cb).onOrbit)==null||s.call(n,m*.0085,x*.006),(r=(o=this.cb).onZoom)==null||r.call(o,-g*.045),this.prevPinchDist=h,this.prevPinchCenter={x:d,y:u};return}if(this.mode==="orbit"&&this.pointers.size===1){const l=e.clientX-this.prevOrbit.x,h=e.clientY-this.prevOrbit.y;this.prevOrbit={x:e.clientX,y:e.clientY},(c=(a=this.cb).onOrbit)==null||c.call(a,l*.0085,h*.0065);return}this.mode==="aim"&&e.pointerId===this.aimPointerId&&(this.aimCurrent={x:e.clientX,y:e.clientY},this.computeAimFromDrag())}});const t=e=>{var n,s;if(this.pointers.delete(e.pointerId),this.mode==="aim"&&e.pointerId===this.aimPointerId){const o=this.isAiming&&this.aimPower>0&&this.ballReady,r=this.aimPower,a=this.aimDir.x,c=this.aimDir.y;if(this.cancelAim(),this.mode="none",o){const l=this.powerToBallSpeed(r),h=r>.85?(r-.85)*2.8:0,d=this.getActiveSpinY(),u=this.ballMode;(s=(n=this.cb).onStrike)==null||s.call(n,{vx:a*l,vz:c*l,speed:l,power01:r,spinY:d,hopVy:h,ballType:u})}return}if(this.pointers.size===0)this.mode="none";else if(this.pointers.size===1){const o=Array.from(this.pointers.values())[0];this.prevOrbit={x:o.x,y:o.y},this.mode="orbit"}};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",e=>{this.pointers.delete(e.pointerId),e.pointerId===this.aimPointerId&&this.cancelAim(),this.pointers.size===0&&(this.mode="none")}),this.canvas.addEventListener("wheel",e=>{var n,s;this.enabled&&(e.preventDefault(),(s=(n=this.cb).onZoom)==null||s.call(n,e.deltaY*.012))},{passive:!1})}cancelAim(){var t,e;this.isAiming=!1,this.aimPower=0,this.aimPointerId=null,this.lastTickBucket=0,this.aimGroup.visible=!1,(e=(t=this.cb).onAimUpdate)==null||e.call(t,{active:!1,cancelled:!0,power01:0,mph:0})}update(t,e,n,s){if(this.ballPos.copy(e),this.ballReady=n,!n&&this.isAiming&&this.cancelAim(),this.readyHalo.visible=this.enabled&&n&&!this.lookMode&&!this.isAiming,this.readyHalo.visible){this.readyHalo.position.set(e.x,e.y-.16,e.z);const o=1+Math.sin(t*4.2)*.11;this.readyHalo.scale.setScalar(o),this.haloMat.opacity=.38+Math.sin(t*4.2)*.16,this.ballMode==="curve"?this.haloMat.color.set(this.curveSpinNormalized<-.05?"#4cc9f0":"#c77dff"):this.ballMode==="cannon"?this.haloMat.color.set("#ff6b35"):this.ballMode==="magic"?this.haloMat.color.set("#34d399"):this.haloMat.color.set("#a8ffcf")}if(this.enabled&&this.isAiming&&this.aimPower>0&&n){this.aimGroup.visible=!0;const o=this.aimPower,r=this.aimDir.x,a=this.aimDir.y,c=Math.atan2(r,a),l=this.getActiveSpinY(),h=this.ballMode==="curve"&&Math.abs(l)>.08;let d;this.ballMode==="curve"?d=new Gt(l<-.08?"#4cc9f0":l>.08?"#c77dff":"#b197fc"):this.ballMode==="cannon"?d=new Gt().setHSL(.06-o*.05,.96,.54):this.ballMode==="magic"?d=new Gt("#34d399").lerp(new Gt("#fde047"),o*.55):d=new Gt().setHSL(.43-o*.42,.92,.58),this.arrowMat.color.copy(d),this.arrowMat.emissive.copy(d),this.tetherMat.color.copy(d),this.tetherMat.emissive.copy(d);const u=1+o*(h?8.8:5.8),g=Math.max(3,Math.ceil(o*ga)),m=e.y+.04,x=this.ballMode==="cannon"?1.18:1;let f=null,p=u;if(h){const y=this.powerToBallSpeed(o);f=this.buildAimCurvePoints(e.x,e.z,r,a,y,l,u+.35),p=Math.max(.8,Math.min(u,f[f.length-1].dist-.15))}for(let y=0;y<ga;y++){const A=this.aimDots[y];if(y>=g){A.visible=!1;continue}A.visible=!0;const C=(y+.5+t*2.4%1*.5)/(g+.5),R=.42+C*Math.max(.35,p-.42);if(f){const S=this.samplePolyline(f,R);A.position.set(S.x,m,S.z)}else A.position.set(e.x+r*R,m,e.z+a*R);const z=(1.05-C*.45)*(.78+o*.38)*x;A.scale.setScalar(z),A.material.color.copy(d),A.material.emissive.copy(d),A.material.opacity=.95-C*.35}if(f){const y=this.samplePolyline(f,p+.2);this.arrowHead.position.set(y.x,m,y.z),this.arrowHead.rotation.y=Math.atan2(y.tx,y.tz)}else{const y=u+.25;this.arrowHead.position.set(e.x+r*y,m,e.z+a*y),this.arrowHead.rotation.y=c}const _=(.72+o*.55)*x;this.arrowHead.scale.setScalar(_);const v=.45+o*1.95;this.tetherMesh.position.set(e.x-r*(v*.5),m-.02,e.z-a*(v*.5)),this.tetherMesh.rotation.y=c,this.tetherMesh.scale.set(.8+o*.4,.8+o*.4,v),this.handleKnob.position.set(e.x-r*(v+.14),m-.02,e.z-a*(v+.14)),this.handleKnob.scale.setScalar(.85+o*.35)}else this.aimGroup.visible=!1;if(this.showTutorialGhost&&this.enabled&&n&&!this.lookMode&&!this.isAiming&&s){this.ghostGroup.visible=!0;const o=t*.65%1,r=s.x-e.x,a=s.z-e.z,c=Math.hypot(r,a)||1,l=r/c,h=a/c,u=-.35-(o<.72?Math.pow(o/.72,1.35):1)*1.85;this.ghostGroup.position.set(e.x+l*u,e.y+.08,e.z+h*u);const g=o<.15?o/.15:o>.72?Math.max(0,1-(o-.72)/.25):1;this.ghostGroup.scale.setScalar(.85+g*.25),this.ghostGroup.children.forEach(m=>{m.material&&(m.material.opacity=g*.82)})}else this.ghostGroup.visible=!1}}function Yo(i){return 440*Math.pow(2,(i-69)/12)}const bu=[{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,60,55]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,69,65]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,61,64,61]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[53,60],pad:[57,60,65],arp:[53,57,60,65,60,57]},{bass:[55,62],pad:[59,62,67],arp:[55,59,62,67,62,59]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,64,61,57]},{bass:[46,53],pad:[58,62,65],arp:[46,53,58,62,65,62]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,67,64]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,69,65]},{bass:[53,60],pad:[57,60,65],arp:[53,57,60,65,69,65]},{bass:[43,50],pad:[55,58,62],arp:[43,50,55,58,62,58]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,60,55]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,61,64,61]}],o1=[[0,69,2,.9],[2,72,1,.78],[3,74,3,1],[6,72,2,.88],[8,69,1,.75],[9,67,3,.85],[12,69,2,.92],[14,72,1,.82],[15,74,2,.96],[17,76,1,.86],[18,73,4,.9],[22,69,2,.72],[24,74,2,.95],[26,76,1,.86],[27,77,3,1],[30,76,2,.88],[32,74,1,.82],[33,72,3,.9],[36,71,2,.9],[38,74,1,.84],[39,76,2,.94],[41,74,1,.82],[42,73,5,.9],[48,77,3,1],[51,74,2,.88],[53,77,1,.84],[54,76,3,.94],[57,72,2,.85],[59,76,1,.82],[60,74,2,.95],[62,76,1,.86],[63,77,2,.96],[65,79,1,.92],[66,81,4,1],[70,77,2,.8],[72,79,2,.94],[74,77,1,.86],[75,74,2,.9],[77,70,1,.78],[78,74,3,.92],[81,69,3,.82],[84,72,2,.88],[86,74,1,.84],[87,76,3,.92],[90,73,4,.88],[94,69,2,.74]],r1=new Map(o1.map(([i,t,e,n])=>[i,{midi:t,dur:e,vel:n}])),is=.215,a1=bu.length*6;class xh{constructor(t,e){this.ctx=t,this.noiseBuffer=e,this.playing=!1,this.muted=!1,this.ducked=!1,this.baseVolume=.24,this.stepIndex=0,this.nextStepTime=0,this.timerId=null,this.masterGain=t.createGain(),this.masterGain.gain.value=1e-4,this.masterFilter=t.createBiquadFilter(),this.masterFilter.type="lowpass",this.masterFilter.frequency.value=3400,this.masterFilter.Q.value=.5,this.echoInput=t.createGain(),this.echoInput.gain.value=.24,this.echoDelay=t.createDelay(1),this.echoDelay.delayTime.value=is*1.5,this.echoFilter=t.createBiquadFilter(),this.echoFilter.type="lowpass",this.echoFilter.frequency.value=1750,this.echoFeedback=t.createGain(),this.echoFeedback.gain.value=.28,this.echoInput.connect(this.echoDelay),this.echoDelay.connect(this.echoFilter),this.echoFilter.connect(this.echoFeedback),this.echoFeedback.connect(this.echoDelay),this.echoFilter.connect(this.masterFilter),this.masterFilter.connect(this.masterGain),this.masterGain.connect(t.destination),this._onVisibilityChange=()=>{this.playing&&(document.hidden?this._stopTimer():(this.nextStepTime=this.ctx.currentTime+.08,this._startTimer()))},typeof document<"u"&&document.addEventListener("visibilitychange",this._onVisibilityChange)}_updateMasterGain(t=.35){const e=this.ctx.currentTime,n=!this.playing||this.muted?1e-4:this.baseVolume*(this.ducked?.38:1);this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(n,e,t*.35)}start(){if(this.playing){this._updateMasterGain(.35);return}this.playing=!0,this.stepIndex=0,this.nextStepTime=this.ctx.currentTime+.08,this._updateMasterGain(.6),(typeof document>"u"||!document.hidden)&&this._startTimer()}stop(){this.playing&&(this.playing=!1,this._stopTimer(),this._updateMasterGain(.3))}setMuted(t){this.muted=t,this._updateMasterGain(.15)}setDucked(t){this.ducked!==t&&(this.ducked=t,this._updateMasterGain(.28))}_startTimer(){this.timerId===null&&(this.timerId=window.setInterval(()=>this._schedule(),75),this._schedule())}_stopTimer(){this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}_schedule(){if(!this.playing||this.ctx.state!=="running")return;const t=.24;for(this.nextStepTime<this.ctx.currentTime-.5&&(this.nextStepTime=this.ctx.currentTime+.06);this.nextStepTime<this.ctx.currentTime+t;)this._scheduleStep(this.stepIndex,this.nextStepTime),this.stepIndex=(this.stepIndex+1)%a1,this.nextStepTime+=is}_scheduleStep(t,e){const n=Math.floor(t/6),s=t%6,o=bu[n];s===0&&this._playPad(o.pad,e,is*6.05),s===0?this._playBass(o.bass[0],e,is*2.8,.34):s===3&&this._playBass(o.bass[1],e,is*2.4,.24);const r=o.arp[s];if(r!==void 0){const c=s===0?.16:s===3?.13:.095;this._playLute(r,e,c)}s===0?this._playBodhran(e,.16,108):s===3?this._playBodhran(e,.09,132):(s===2||s===5)&&this._playShaker(e,.032);const a=r1.get(t);a&&this._playFlute(a.midi,e,a.dur*is*.94,a.vel)}_playPad(t,e,n){const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(760,e),s.frequency.linearRampToValueAtTime(1020,e+n*.45),s.frequency.linearRampToValueAtTime(720,e+n);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.095,e+.26),o.gain.setValueAtTime(.085,e+n-.3),o.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(o),o.connect(this.masterFilter);for(const r of t){const a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(Yo(r),e),a.connect(s),a.start(e),a.stop(e+n+.04)}}_playBass(t,e,n,s){const o=Yo(t-12),r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(o,e);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(320,e);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+.025),c.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(c),c.connect(this.masterFilter),r.start(e),r.stop(e+n+.03)}_playLute(t,e,n){const s=Yo(t),o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(s,e);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2200,e),r.frequency.exponentialRampToValueAtTime(620,e+.24);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+.008),a.gain.exponentialRampToValueAtTime(1e-4,e+.34),o.connect(r),r.connect(a),a.connect(this.masterFilter),a.connect(this.echoInput),o.start(e),o.stop(e+.36)}_playFlute(t,e,n,s){const o=Yo(t),r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(o,e);const a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(o*2,e);const c=this.ctx.createGain();if(c.gain.value=.14,n>.32){const u=this.ctx.createOscillator();u.type="sine",u.frequency.value=5.1;const g=this.ctx.createGain();g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(o*.007,e+.18),u.connect(g),g.connect(r.frequency),u.start(e),u.stop(e+n+.04)}const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2400,e);const h=this.ctx.createGain(),d=.15*s;h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(d,e+.045),h.gain.setValueAtTime(d*.88,e+Math.max(.06,n-.09)),h.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(l),a.connect(c),c.connect(l),l.connect(h),h.connect(this.masterFilter),h.connect(this.echoInput),r.start(e),a.start(e),r.stop(e+n+.05),a.stop(e+n+.05)}_playBodhran(t,e,n){const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*.52,t+.11);const o=this.ctx.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.14),s.connect(o),o.connect(this.masterFilter),s.start(t),s.stop(t+.16)}_playShaker(t,e){if(!this.noiseBuffer)return;const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=3200,s.Q.value=1.8;const o=this.ctx.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(s),s.connect(o),o.connect(this.masterFilter),n.start(t),n.stop(t+.05)}}class c1{constructor(){this.ctx=null,this.muted=!1,this.noiseBuffer=null,this.music=null,this._musicWanted=!1,this._musicDucked=!1,this._slowMoActive=!1,this.rollGain=null,this.rollFilter=null,this.slowMoGain=null,this.slowMoOsc=null,this.rainGain=null,this.windGain=null,this.windFilter=null,this.ambientWeather={rain:0,windMph:0},this._iosHapticLabel=null,this._lastIosHapticMs=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.sampleRate,n=e*2;this.noiseBuffer=this.ctx.createBuffer(1,n,e);const s=this.noiseBuffer.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.rollFilter=this.ctx.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=520,this.rollFilter.Q.value=1.6,this.rollGain=this.ctx.createGain(),this.rollGain.gain.value=0,o.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.ctx.destination),o.start(),this.slowMoOsc=this.ctx.createOscillator(),this.slowMoOsc.type="sine",this.slowMoOsc.frequency.value=293.66,this.slowMoGain=this.ctx.createGain(),this.slowMoGain.gain.value=0,this.slowMoOsc.connect(this.slowMoGain),this.slowMoGain.connect(this.ctx.destination),this.slowMoOsc.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1850,a.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(a),a.connect(this.rainGain),this.rainGain.connect(this.ctx.destination),r.start();const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=2.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,c.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ctx.destination),c.start(),this.music=new xh(this.ctx,this.noiseBuffer),this.music.setMuted(this.muted),this.music.setDucked(this._musicDucked||this._slowMoActive),this._musicWanted&&this.music.start(),this.applyAmbientWeather()}_ensureIosHapticSwitch(){if(this._iosHapticLabel||typeof document>"u"||!document.body)return this._iosHapticLabel;const t=document.createElement("label");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0.001;pointer-events:none;overflow:hidden;";const e=document.createElement("input");return e.type="checkbox",e.setAttribute("switch",""),e.tabIndex=-1,t.appendChild(e),document.body.appendChild(t),this._iosHapticLabel=t,t}vibrate(t){if(this.muted)return;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t);return}catch{}const e=performance.now();if(e-this._lastIosHapticMs<45)return;const n=this._ensureIosHapticSwitch();if(n){this._lastIosHapticMs=e;try{n.click()}catch{}}}setMuted(t){var e,n,s,o,r;this.muted=t,(e=this.music)==null||e.setMuted(t),t&&this.ctx?((n=this.rollGain)==null||n.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(s=this.slowMoGain)==null||s.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(o=this.rainGain)==null||o.gain.setTargetAtTime(0,this.ctx.currentTime,.06),(r=this.windGain)==null||r.gain.setTargetAtTime(0,this.ctx.currentTime,.06)):t||this.applyAmbientWeather()}startMusic(){this._musicWanted=!0,this.unlock(),this.music&&(this.music.setMuted(this.muted),this.music.setDucked(this._musicDucked||this._slowMoActive),this.music.start())}stopMusic(){var t;this._musicWanted=!1,(t=this.music)==null||t.stop()}setMusicDucked(t){var e;this._musicDucked=t,(e=this.music)==null||e.setDucked(this._musicDucked||this._slowMoActive)}setWeatherAmbience(t=0,e=0){this.ambientWeather={rain:t,windMph:e},this.music=new xh(this.ctx,this.noiseBuffer),this.music.setMuted(this.muted),this.music.setDucked(this._musicDucked||this._slowMoActive),this._musicWanted&&this.music.start(),this.applyAmbientWeather()}applyAmbientWeather(){var r,a;if(!this.ctx)return;const t=this.ctx.currentTime,{rain:e,windMph:n}=this.ambientWeather,s=this.muted?0:Math.min(1,e)*.042,o=this.muted?0:Math.min(1,n/16)*.036;(r=this.rainGain)==null||r.gain.setTargetAtTime(s,t,.25),(a=this.windGain)==null||a.gain.setTargetAtTime(o,t,.3),this.windFilter&&this.windFilter.frequency.setTargetAtTime(240+Math.min(16,n)*26,t,.3)}playStrike(t,e){if(this.vibrate(Math.round(10+t*24)),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1800+t*1800,o.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.18+t*.28,n),r.gain.exponentialRampToValueAtTime(.001,n+.045),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.05);const a=this.ctx.createOscillator();a.type="triangle";const c=190+t*150;a.frequency.setValueAtTime(c*1.45,n),a.frequency.exponentialRampToValueAtTime(c*.58,n+.09);const l=this.ctx.createGain();if(l.gain.setValueAtTime(.16+t*.25,n),l.gain.exponentialRampToValueAtTime(.001,n+.11),a.connect(l),l.connect(this.ctx.destination),a.start(n),a.stop(n+.12),e){const h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(520,n),h.frequency.exponentialRampToValueAtTime(980,n+.22);const d=this.ctx.createGain();d.gain.setValueAtTime(.09,n),d.gain.exponentialRampToValueAtTime(.001,n+.24),h.connect(d),d.connect(this.ctx.destination),h.start(n),h.stop(n+.25)}}updateRolling(t,e){if(!this.ctx||!this.rollGain||this.muted)return;const n=this.ctx.currentTime,s=Math.min(1,t/14),o=t>.2?s*(e==="sand"?.11:.045):0,r=e==="sand"?1100+s*600:380+s*480;this.rollGain.gain.setTargetAtTime(o,n,.05),this.rollFilter.frequency.setTargetAtTime(r,n,.05)}setSlowMo(t){var n;if(this._slowMoActive=t,(n=this.music)==null||n.setDucked(this._musicDucked||this._slowMoActive),!this.ctx||!this.slowMoGain||this.muted)return;const e=this.ctx.currentTime;this.slowMoGain.gain.setTargetAtTime(t?.055:0,e,.14),this.slowMoOsc.frequency.setTargetAtTime(t?440:293.66,e,.35)}playWallBounce(t,e=!1){const n=Math.min(1,t/12);if(n<.06||(n>.25&&this.vibrate(8),this.muted||!this.ctx))return;const s=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=e?"sine":"triangle";const r=e?340+n*220:260+n*180;o.frequency.setValueAtTime(r,s),o.frequency.exponentialRampToValueAtTime(e?r*1.4:r*.65,s+.08);const a=this.ctx.createGain();a.gain.setValueAtTime(.06+n*.18,s),a.gain.exponentialRampToValueAtTime(.001,s+.095),o.connect(a),a.connect(this.ctx.destination),o.start(s),o.stop(s+.1)}playBumper(t){if(this.vibrate(18),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(240,e),n.frequency.exponentialRampToValueAtTime(580+t*180,e+.08),n.frequency.exponentialRampToValueAtTime(320,e+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.25)}playCupRim(t){if(this.vibrate(10),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(1150+t*320,e),n.frequency.exponentialRampToValueAtTime(760,e+.06);const s=this.ctx.createGain();s.gain.setValueAtTime(.12+t*.1,e),s.gain.exponentialRampToValueAtTime(.001,e+.075),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.08)}playSplash(){if(this.vibrate([15,25,20]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(320,t+.35);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.4);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.2),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.22)}playMechanismReset(){if(this.vibrate([12,20,12]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[440,330,523.25].forEach((n,s)=>{const o=t+s*.065,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.012),a.gain.exponentialRampToValueAtTime(.001,o+.22),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.24)})}playHoleSunk(t=!1,e=!1){if(this.vibrate(t?[20,40,25,40,60]:[18,35,45]),this.muted||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(380,n),s.frequency.exponentialRampToValueAtTime(185,n+.11);const o=this.ctx.createGain();o.gain.setValueAtTime(.26,n),o.gain.exponentialRampToValueAtTime(.001,n+.13),s.connect(o),o.connect(this.ctx.destination),s.start(n),s.stop(n+.14),(t?[523.25,659.25,783.99,1046.5,1318.5]:e?[523.25,659.25,783.99,1046.5]:[440,554.37,659.25]).forEach((a,c)=>{const l=n+.12+c*.075,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(a,l);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(.16,l+.015),d.gain.exponentialRampToValueAtTime(.001,l+.55),h.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.58)})}playTreasureOpen(){if(this.vibrate([18,28,22,32]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(280,t),e.frequency.exponentialRampToValueAtTime(620,t+.07);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.1),[587.33,739.99,880,1174.66,1479.98].forEach((o,r)=>{const a=t+.06+r*.055,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(o,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.16,a+.014),l.gain.exponentialRampToValueAtTime(.001,a+.42),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.45)})}playCannonStrike(t){if(this.vibrate([30,20,40]),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(145+t*45,e),n.frequency.exponentialRampToValueAtTime(34,e+.34);const s=this.ctx.createGain();s.gain.setValueAtTime(.36+t*.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.38),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.4);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1600,e),r.frequency.exponentialRampToValueAtTime(220,e+.28);const a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.3),o.connect(r),r.connect(a),a.connect(this.ctx.destination),o.start(e),o.stop(e+.32)}playCannonSmash(){if(this.vibrate([25,18,35]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(840,t),n.frequency.exponentialRampToValueAtTime(190,t+.32),n.Q.value=.9;const s=this.ctx.createGain();s.gain.setValueAtTime(.34,t),s.gain.exponentialRampToValueAtTime(.001,t+.35),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.36);const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(130,t),o.frequency.exponentialRampToValueAtTime(42,t+.2);const r=this.ctx.createGain();r.gain.setValueAtTime(.22,t),r.gain.exponentialRampToValueAtTime(.001,t+.22),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.24)}playBallEquip(t){if(this.vibrate(10),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cannon"?"triangle":"sine",t==="curve"?(n.frequency.setValueAtTime(440,e),n.frequency.exponentialRampToValueAtTime(880,e+.14)):t==="cannon"?(n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(95,e+.12)):t==="magic"?(n.frequency.setValueAtTime(523.25,e),n.frequency.exponentialRampToValueAtTime(1046.5,e+.18)):(n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(360,e+.08));const s=this.ctx.createGain();s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.17)}playLightningCharge(){if(this.vibrate(10),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(160,t),e.frequency.exponentialRampToValueAtTime(740,t+1.35);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(2600,t+1.35),n.Q.value=3;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.065,t+1.25),s.gain.exponentialRampToValueAtTime(.001,t+1.45),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+1.48)}playThunder(t=!1){if(t&&this.vibrate([45,25,55]),this.muted||!this.ctx)return;const e=this.ctx.currentTime;if(t){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=950;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.24),r.connect(a),a.connect(c),c.connect(this.ctx.destination),r.start(e),r.stop(e+.26)}const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(t?260:165,e),s.frequency.exponentialRampToValueAtTime(68,e+(t?1.7:1.35));const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(t?.34:.14,e+.08),o.gain.exponentialRampToValueAtTime(.001,e+(t?1.85:1.45)),n.connect(s),s.connect(o),o.connect(this.ctx.destination),n.start(e),n.stop(e+(t?1.9:1.5))}playLightningZap(){if(this.vibrate([50,20,60,20,70]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.setValueAtTime(1450,t),e.frequency.exponentialRampToValueAtTime(110,t+.28);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.32),this.playThunder(!0)}playEmptyChest(){if(this.vibrate([12,30,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[330,277.18,220].forEach((n,s)=>{const o=t+s*.11,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.88,o+.12);const a=this.ctx.createGain();a.gain.setValueAtTime(.14,o),a.gain.exponentialRampToValueAtTime(.001,o+.16),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.18)})}playMagicShimmer(){if(this.vibrate([14,18,22]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[659.25,880,1174.66,1567.98].forEach((n,s)=>{const o=t+s*.045,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.12,o+.015),a.gain.exponentialRampToValueAtTime(.001,o+.36),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.38)})}playWreckageCrash(){if(this.vibrate([22,18,30]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(44,t+.22);const n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.26);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(720,t),o.frequency.exponentialRampToValueAtTime(240,t+.22),o.Q.value=1.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.26)}playGemCollect(t=1,e=6){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=[523.25,587.33,659.25,783.99,880,1046.5],o=Math.max(0,Math.min(s.length-1,t-1)),r=s[o];[r,r*1.5,r*2].forEach((a,c)=>{const l=n+c*.032,h=this.ctx.createOscillator();h.type=c===0?"sine":"triangle",h.frequency.setValueAtTime(a,l);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(c===0?.16:.08,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+.36),h.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.38)})}playCupReveal(){if(this.vibrate([18,25,22,30,45]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[392,493.88,587.33,783.99,987.77,1174.66].forEach((n,s)=>{const o=t+s*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.025),a.gain.exponentialRampToValueAtTime(.001,o+.72),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.75)})}playZeldaSecret(){if(this.vibrate([15,22,15,22,40]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=[783.99,739.99,622.25,440,415.3,659.25,830.61,1046.5];e.forEach((n,s)=>{const o=t+s*.088,r=s===e.length-1,a=r?.65:.22,c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(n,o);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(n*2,o);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(r?.2:.14,o+.012),h.gain.exponentialRampToValueAtTime(.001,o+a);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,o),d.gain.linearRampToValueAtTime(r?.08:.045,o+.012),d.gain.exponentialRampToValueAtTime(.001,o+a*.85),c.connect(h),l.connect(d),h.connect(this.ctx.destination),d.connect(this.ctx.destination),c.start(o),l.start(o),c.stop(o+a+.04),l.stop(o+a+.04)})}playSwitchClick(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(95,t+.09);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(659.25,t+.03);const o=this.ctx.createGain();o.gain.setValueAtTime(.14,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.03),s.stop(t+.34)}playCrystalToggle(t=!1){if(this.vibrate(12),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;(t?[587.33,880]:[659.25,987.77]).forEach((s,o)=>{const r=e+o*.045,a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(s,r);const c=this.ctx.createGain();c.gain.setValueAtTime(.15,r),c.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(c),c.connect(this.ctx.destination),a.start(r),a.stop(r+.32)})}playBrazierLight(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(1400,t+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.3);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(523.25,t),o.frequency.exponentialRampToValueAtTime(783.99,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.12,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.36)}playBellNote(t=1){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,s=[523.25,659.25,783.99][Math.max(0,Math.min(2,t-1))];[s,s*2.02,s*3.01].forEach((o,r)=>{const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(o,e);const c=this.ctx.createGain();c.gain.setValueAtTime(r===0?.18:.06,e),c.gain.exponentialRampToValueAtTime(.001,e+(r===0?.65:.32)),a.connect(c),c.connect(this.ctx.destination),a.start(e),a.stop(e+.68)})}playBellWrong(){if(this.vibrate([18,25,18]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[220,207.65].forEach(e=>{const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*.82,t+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.14,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.3)})}playWindShift(){if(this.vibrate([12,20,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[440,587.33,659.25,880].forEach((n,s)=>{const o=t+s*.075,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.13,o+.02),a.gain.exponentialRampToValueAtTime(.001,o+.42),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.44)})}playSealBreak(){if(this.vibrate([18,16,24]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[987.77,1318.5,1567.98].forEach((e,n)=>{const s=t+n*.035,o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(e,s),o.frequency.exponentialRampToValueAtTime(e*.72,s+.28);const r=this.ctx.createGain();r.gain.setValueAtTime(.15,s),r.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(r),r.connect(this.ctx.destination),o.start(s),o.stop(s+.32)})}playPirateBonk(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(340,t),e.frequency.exponentialRampToValueAtTime(110,t+.14);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.18);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,t+.05),s.frequency.exponentialRampToValueAtTime(240,t+.3);const o=this.ctx.createGain();o.gain.setValueAtTime(.11,t+.05),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.05),s.stop(t+.34)}playPirateThrow(){if(this.vibrate([16,20,16]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(880,t+.24);const n=this.ctx.createGain();n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3)}}class l1{constructor(t){this.group=new Mt,t.add(this.group),this.particles=[],this.geos={box:new Lt(.11,.11,.11),confetti:new Lt(.15,.025,.09),sphere:new po(.08,0)}}spawnBurst(t,{count:e=12,colors:n=["#ffffff"],speed:s=4,up:o=3,life:r=.65,shape:a="sphere",gravity:c=12,scale:l=1}){for(let h=0;h<e;h++){const d=n[h%n.length],u=new ct({color:d,roughness:.45,emissive:d,emissiveIntensity:.25,flatShading:!0}),g=new D(this.geos[a]||this.geos.sphere,u);g.position.copy(t);const m=Math.random()*Math.PI*2,x=(.35+Math.random()*.85)*s,f=new L(Math.cos(m)*x,(.45+Math.random()*.75)*o,Math.sin(m)*x),p=l*(.65+Math.random()*.75);g.scale.setScalar(p),this.group.add(g),this.particles.push({mesh:g,vel:f,rotVel:new L((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:r,maxLife:r,gravity:c,baseScale:p})}}emitStrike(t,e,n){const s=n?["#c77dff","#ffd166","#ffffff"]:e>.65?["#ff7b54","#ffd166","#ffffff"]:["#8ce99a","#d8f5a2","#ffffff"];this.spawnBurst(t,{count:Math.round(7+e*12),colors:s,speed:2.2+e*4.5,up:2+e*3,life:.48,shape:"sphere",gravity:11,scale:.75+e*.5})}emitSpinSparkle(t,e){this.spawnBurst(t,{count:1,colors:[e>0?"#c77dff":"#4cc9f0","#ffe066"],speed:.8,up:1,life:.38,shape:"sphere",gravity:1.5,scale:.65})}emitBumper(t){this.spawnBurst(t,{count:14,colors:["#ffd166","#ff6f52","#fff3bf"],speed:4.8,up:3.4,life:.55,shape:"box",gravity:12,scale:.9})}emitSand(t){this.spawnBurst(t,{count:7,colors:["#f0d399","#e2bc78","#fff0c8"],speed:2,up:2.4,life:.45,shape:"sphere",gravity:10,scale:.7})}emitSplash(t){this.spawnBurst(t,{count:22,colors:["#ffffff","#90f1ef","#48cae4"],speed:3.8,up:5.5,life:.78,shape:"sphere",gravity:14,scale:1.1})}emitReset(t){this.spawnBurst(t,{count:16,colors:["#ffd166","#4de0c8","#ffffff"],speed:3.4,up:3.8,life:.6,shape:"sphere",gravity:9,scale:.9})}emitConfetti(t,e=!1){this.spawnBurst(t,{count:e?65:36,colors:["#ff595e","#ffca3a","#8ac926","#1982c4","#c77dff","#ffffff"],speed:e?6.2:4.5,up:e?8.8:6.8,life:1.85,shape:"confetti",gravity:6.5,scale:e?1.35:1.05})}emitTreasureOpen(t,e="curve"){if(e==="empty"){this.spawnBurst(t,{count:16,colors:["#868e96","#adb5bd","#495057"],speed:2.2,up:2.8,life:.72,shape:"sphere",gravity:4.5,scale:.95});return}const n=e==="curve"?["#ffd859","#c77dff","#4cc9f0","#fff3bf"]:e==="magic"?["#34d399","#fde047","#6ee7b7","#ffffff"]:["#ffd859","#ff6b35","#ff922b","#fff3bf"];this.spawnBurst(t,{count:34,colors:n,speed:4.8,up:6.4,life:1.05,shape:"box",gravity:11,scale:1.05})}emitMagicSparkle(t){this.spawnBurst(t,{count:2,colors:["#34d399","#fde047","#ffffff"],speed:1,up:1.4,life:.48,shape:"sphere",gravity:1.2,scale:.65})}emitGemCollect(t,e="#4cc9f0"){this.spawnBurst(t,{count:18,colors:[e,"#ffffff","#fff3bf"],speed:3.6,up:4.4,life:.68,shape:"box",gravity:9.5,scale:.85})}emitCupReveal(t){this.spawnBurst(t,{count:38,colors:["#ffd166","#34d399","#4cc9f0","#ffffff","#c77dff"],speed:4.8,up:6.8,life:1.15,shape:"box",gravity:9,scale:1.05})}emitWreckageCrash(t){this.spawnBurst(t,{count:20,colors:["#5c361d","#3b2416","#8c6239"],speed:4.4,up:4.8,life:.78,shape:"box",gravity:13,scale:1.05}),this.spawnBurst(t,{count:10,colors:["#5eead4","#94a3b8","#cbd5e1"],speed:2.6,up:2.4,life:.65,shape:"sphere",gravity:3.5,scale:.9})}emitCannonSmoke(t){this.spawnBurst(t,{count:2,colors:["#343a40","#5c636a","#ff7b29"],speed:1.1,up:1.6,life:.42,shape:"sphere",gravity:1.8,scale:.82})}emitCannonSmash(t){this.spawnBurst(t,{count:24,colors:["#ff5e3a","#ff922b","#ffd166","#495057"],speed:6.4,up:5.8,life:.85,shape:"box",gravity:13,scale:1.2}),this.spawnBurst(t,{count:14,colors:["#704022","#4d2c18","#2f343a"],speed:5.2,up:6.6,life:.95,shape:"confetti",gravity:15,scale:1.35})}emitRainRipple(t){this.spawnBurst(t,{count:2,colors:["#d0ebff","#ffffff"],speed:.7,up:1.15,life:.24,shape:"sphere",gravity:9.5,scale:.36})}emitLightningStrike(t,e=!1){this.spawnBurst(t,{count:e?42:24,colors:["#ffffff","#74c0fc","#a5f3fc","#ffd43b"],speed:e?7.2:5.4,up:e?7.5:5.2,life:.85,shape:"box",gravity:12,scale:e?1.15:.9}),e&&this.spawnBurst(t,{count:16,colors:["#212529","#495057","#74c0fc"],speed:3.4,up:4.5,life:.95,shape:"sphere",gravity:3.5,scale:1.15})}emitFireTrail(t){this.spawnBurst(t,{count:2,colors:["#ff6b1a","#ff922b","#fff3bf"],speed:1.1,up:2,life:.38,shape:"sphere",gravity:-2,scale:.72})}emitElectricTrail(t){this.spawnBurst(t,{count:2,colors:["#74c0fc","#e7f5ff","#fde047"],speed:1.6,up:1.8,life:.3,shape:"box",gravity:2,scale:.62})}emitPuzzleBurst(t,e="#fde047"){this.spawnBurst(t,{count:22,colors:[e,"#ffffff","#fde047"],speed:4.2,up:5.2,life:.78,shape:"box",gravity:9.5,scale:.95})}emitWallShatter(t){this.spawnBurst(t,{count:28,colors:["#78716c","#57534e","#fb923c","#fde047"],speed:6.2,up:6.4,life:.95,shape:"box",gravity:14,scale:1.2})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.group.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const s=n.life/n.maxLife;n.mesh.scale.setScalar(n.baseScale*Math.min(1,s*1.4))}}clear(){for(const t of this.particles)this.group.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0}}const Zo=320,h1=28,yh=.85,vh=1.85;class u1{constructor(t,e={}){this.scene=t,this.cb=e,this.course=null,this.weather={timeOfDay:"morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},this.center=new L(0,0,0),this.spanX=12,this.spanZ=14,this.flashIntensity=0,this.rainSplashAcc=0,this.craterSparkAcc=0,this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.boltTimer=0,this.distantFlashTimer=6.5,this.root=new Mt,this.scene.add(this.root),this.buildRain(),this.buildWindStreaks(),this.buildLightningVisuals()}buildRain(){this.rainDrops=[];const t=new Float32Array(Zo*2*3);for(let e=0;e<Zo;e++)this.rainDrops.push({x:(Math.random()-.5)*24,y:Math.random()*14,z:(Math.random()-.5)*28,speed:14.5+Math.random()*5.5});this.rainGeo=new Ve,this.rainGeo.setAttribute("position",new wn(t,3)),this.rainMat=new Pc({color:"#cfe9ff",transparent:!0,opacity:.42,depthWrite:!1}),this.rainLines=new Df(this.rainGeo,this.rainMat),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.root.add(this.rainLines)}buildWindStreaks(){this.windGroup=new Mt,this.windStreaks=[];const t=new In(.11,1.85);t.rotateX(-Math.PI/2);for(let e=0;e<h1;e++){const n=new Qt({color:"#e8fbff",transparent:!0,opacity:0,side:de,depthWrite:!1}),s=new D(t,n);this.windGroup.add(s),this.windStreaks.push({mesh:s,mat:n,progress:Math.random(),lateral:(Math.random()-.5)*16,height:.65+Math.random()*3.1,speedMul:.78+Math.random()*.45,lenMul:.75+Math.random()*.65,wavePhase:Math.random()*Math.PI*2})}this.windGroup.visible=!1,this.root.add(this.windGroup)}buildLightningVisuals(){this.craterGroup=new Mt,this.craterGroup.visible=!1,this.scorchMat=new Qt({color:"#11161f",transparent:!0,opacity:.72,side:de,depthWrite:!1}),this.scorchDisc=new D(new On(.86,28),this.scorchMat),this.scorchDisc.rotation.x=-Math.PI/2,this.craterGroup.add(this.scorchDisc),this.craterGlowMat=new Qt({color:"#4dabf7",transparent:!0,opacity:.24,side:de,depthWrite:!1}),this.craterGlow=new D(new On(1,32),this.craterGlowMat),this.craterGlow.rotation.x=-Math.PI/2,this.craterGlow.position.y=.008,this.craterGroup.add(this.craterGlow),this.craterOuterMat=new Qt({color:"#74c0fc",transparent:!0,opacity:.9,side:de,depthWrite:!1}),this.craterOuter=new D(new on(.9,1,36),this.craterOuterMat),this.craterOuter.rotation.x=-Math.PI/2,this.craterOuter.position.y=.015,this.craterGroup.add(this.craterOuter),this.craterPulseMat=new Qt({color:"#e7f5ff",transparent:!0,opacity:.75,side:de,depthWrite:!1}),this.craterPulse=new D(new on(.24,.31,24),this.craterPulseMat),this.craterPulse.rotation.x=-Math.PI/2,this.craterPulse.position.y=.022,this.craterGroup.add(this.craterPulse),this.root.add(this.craterGroup),this.boltGroup=new Mt,this.boltGroup.visible=!1,this.boltCoreMat=new Qt({color:"#e7f5ff",transparent:!0,opacity:.96,depthWrite:!1}),this.boltHaloMat=new Qt({color:"#4dabf7",transparent:!0,opacity:.5,depthWrite:!1}),this.boltSegments=[],this.boltBranches=[];const t=new Vt(.085,.085,1,6),e=new Vt(.24,.24,1,6),n=new Vt(.045,.025,1,5);for(let s=0;s<12;s++){const o=new D(t,this.boltCoreMat),r=new D(e,this.boltHaloMat);this.boltGroup.add(o,r),this.boltSegments.push({core:o,halo:r})}for(let s=0;s<6;s++){const o=new D(n,this.boltCoreMat);this.boltGroup.add(o),this.boltBranches.push(o)}this.impactDisc=new D(new On(1.35,24),this.boltHaloMat),this.impactDisc.rotation.x=-Math.PI/2,this.impactDisc.position.y=.04,this.boltGroup.add(this.impactDisc),this.root.add(this.boltGroup)}loadCourse(t){var a;this.course=t,this.weather=t.weather||{timeOfDay:"morning",condition:"clear",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}};const e=t.island||{cx:0,cz:0,rx:7,rz:9};this.center.set(e.cx,0,e.cz),this.spanX=Math.max(10,e.rx*1.75),this.spanZ=Math.max(12,e.rz*1.75),this.boltGroup.visible=!1,this.boltTimer=0,this.flashIntensity=0,this.distantFlashTimer=5.5+Math.random()*5;const n=this.weather.lightningSpot;if(n){this.introStrikePending=!0,this.introChargeActive=!0,this.introStrikeTimer=vh,this.craterActive=!1,this.craterGroup.visible=!0,this.scorchDisc.visible=!1,this.craterGroup.position.set(n.x,n.y+.025,n.z);const c=n.r??1.2;this.craterGroup.scale.set(c,1,c)}else this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.craterGroup.visible=!1;const s=this.weather.rain||0;this.rainLines.visible=s>.01,this.rainMat.opacity=.22+s*.36;const o=this.weather.timeOfDay==="moonlit"||this.weather.timeOfDay==="tempest";this.rainMat.color.set(o?"#a5d8ff":"#e3f2fd");const r=((a=this.weather.wind)==null?void 0:a.mph)||0;this.windGroup.visible=r>.5;for(const c of this.windStreaks)c.mat.color.set(this.weather.timeOfDay==="sunset"?"#ffe8cc":o?"#a5f3fc":"#ffffff")}setWindOverride(t){t&&(this.weather={...this.weather,wind:{...t}},this.windGroup.visible=(t.mph||0)>.5)}clearLightningCrater(){this.craterActive=!1,this.introStrikePending=!1,this.introChargeActive=!1,this.craterGroup.visible=!1}completeIntroStrikeImmediately(){var t;!this.introStrikePending||!((t=this.weather)!=null&&t.lightningSpot)||(this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0)}orientSegment(t,e,n){const s=new L().addVectors(e,n).multiplyScalar(.5),o=new L().subVectors(n,e),r=o.length();t.position.copy(s),t.scale.set(1,Math.max(.01,r),1),r>1e-4&&t.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize())}buildBoltGeometry(t){const e=t.y+21,n=this.boltSegments.length,s=[];for(let a=0;a<=n;a++){const c=a/n,l=e+(t.y-e)*c,h=c===1?0:(1-c*.55)*1.45;s.push(new L(t.x+(Math.random()-.5)*2*h,l,t.z+(Math.random()-.5)*2*h))}for(let a=0;a<n;a++)this.orientSegment(this.boltSegments[a].core,s[a],s[a+1]),this.orientSegment(this.boltSegments[a].halo,s[a],s[a+1]);const o=[3,6];let r=0;for(const a of o){let c=s[a].clone();const l=(Math.random()>.5?1:-1)*(1.1+Math.random()*1.2),h=(Math.random()-.5)*2;for(let d=0;d<3&&r<this.boltBranches.length;d++){const u=c.clone().add(new L(l*.75+(Math.random()-.5)*.6,-(1.6+Math.random()*1.1),h*.75+(Math.random()-.5)*.6));this.orientSegment(this.boltBranches[r],c,u),c=u,r++}}this.impactDisc.position.set(t.x,t.y+.05,t.z)}fireBoltAt(t){this.buildBoltGeometry(t),this.boltGroup.visible=!0,this.boltTimer=yh,this.flashIntensity=1}isBallInLightningZone(t){var o;const e=(o=this.weather)==null?void 0:o.lightningSpot;if(!e||!this.craterActive)return!1;const n=Math.hypot(t.x-e.x,t.z-e.z),s=Math.abs(t.y-(e.y+.19));return n<=(e.r??1.2)&&s<.75}strikeBall(t){var n,s;const e=new L(t.x,Math.max(0,t.y-.19),t.z);this.fireBoltAt(e),(s=(n=this.cb).onLightningBallZap)==null||s.call(n,e.clone())}update(t,e,{isPlaying:n=!1}={}){var r,a,c,l,h,d,u,g;const s=this.weather.rain||0,o=this.weather.wind||{x:0,z:0,mph:0};if(this.flashIntensity>.001&&(this.flashIntensity=Math.max(0,this.flashIntensity-t*3.1)),this.boltTimer>0){this.boltTimer-=t;const m=Math.max(0,this.boltTimer/yh);this.boltCoreMat.opacity=m,this.boltHaloMat.opacity=m*.52,this.boltTimer<=0&&(this.boltGroup.visible=!1)}if(s>.01){const m=this.rainGeo.attributes.position,x=m.array,f=Math.floor(Zo*(.35+s*.65)),p=o.x*o.mph*.22,_=o.z*o.mph*.22,v=.55+s*.35;for(let y=0;y<Zo;y++){const A=this.rainDrops[y];if(y>=f){x[y*6+1]=-999,x[y*6+4]=-999;continue}A.y-=A.speed*t,A.x+=p*t,A.z+=_*t,A.y<-.6&&(A.y=11.5+Math.random()*4,A.x=this.center.x+(Math.random()-.5)*this.spanX*2,A.z=this.center.z+(Math.random()-.5)*this.spanZ*2);const C=y*6;x[C]=A.x,x[C+1]=A.y,x[C+2]=A.z,x[C+3]=A.x-p*.04,x[C+4]=A.y+v,x[C+5]=A.z-_*.04}if(m.needsUpdate=!0,this.rainSplashAcc+=t*s,this.rainSplashAcc>.22&&this.course){this.rainSplashAcc=0;const y=this.center.x+(Math.random()-.5)*this.spanX*.9,A=this.center.z+(Math.random()-.5)*this.spanZ*.9,C=_n(this.course,y,2.5,A);C&&((a=(r=this.cb).onRainDrop)==null||a.call(r,new L(y,C.y+.02,A)))}}if(o.mph>.5){const m=Math.atan2(o.x,o.z),x=-o.z,f=o.x,p=Math.max(this.spanX,this.spanZ)*1.65,_=.16+o.mph/15*.42,v=Math.min(.52,.16+o.mph/15*.34);for(const y of this.windStreaks){y.progress+=t*_*y.speedMul,y.progress>1&&(y.progress-=1,y.lateral=(Math.random()-.5)*Math.min(this.spanX,this.spanZ)*1.4,y.height=.55+Math.random()*2.9);const A=(y.progress-.5)*p,C=Math.sin(e*3.2+y.wavePhase)*.22,R=this.center.x+o.x*A+x*(y.lateral+C),z=this.center.z+o.z*A+f*(y.lateral+C),S=y.height+Math.sin(e*2.4+y.wavePhase)*.18;y.mesh.position.set(R,S,z),y.mesh.rotation.y=m;const M=(.65+o.mph/15*.95)*y.lenMul;y.mesh.scale.set(1,1,M),y.mat.opacity=Math.sin(y.progress*Math.PI)*v}}if(this.introStrikePending&&n&&this.weather.lightningSpot){this.introStrikeTimer-=t;const m=1-Math.max(0,this.introStrikeTimer)/vh,x=.55+.45*Math.sin(e*(12+m*20));this.craterOuterMat.opacity=.35+x*.55,this.craterOuterMat.color.set(m>.7?"#ffffff":"#74c0fc"),this.craterGlowMat.opacity=.1+m*.32;const f=1-e*2.4%1;if(this.craterPulse.scale.setScalar(Math.max(.15,f*3.2)),this.craterPulseMat.opacity=f*.9,this.introStrikeTimer<=0){this.introStrikePending=!1,this.introChargeActive=!1,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0;const p=this.weather.lightningSpot,_=new L(p.x,p.y,p.z);this.fireBoltAt(_),(l=(c=this.cb).onIntroLightningStrike)==null||l.call(c,_)}}if(this.craterActive&&this.weather.lightningSpot){const m=.55+.45*Math.sin(e*7.5);this.craterOuterMat.opacity=.55+m*.4,this.craterOuterMat.color.set(m>.8?"#e7f5ff":"#74c0fc"),this.craterGlowMat.opacity=.14+m*.18;const x=e*.95%1;if(this.craterPulse.scale.setScalar(.25+x*2.85),this.craterPulseMat.opacity=(1-x)*.75,this.craterSparkAcc+=t,this.craterSparkAcc>.48){this.craterSparkAcc=0;const f=this.weather.lightningSpot,p=Math.random()*Math.PI*2,_=Math.random()*(f.r??1.2)*.7;(d=(h=this.cb).onCraterSpark)==null||d.call(h,new L(f.x+Math.cos(p)*_,f.y+.08,f.z+Math.sin(p)*_))}}this.weather.lightning&&n&&(this.distantFlashTimer-=t,this.distantFlashTimer<=0&&this.boltTimer<=0&&(this.distantFlashTimer=6.5+Math.random()*6.5,this.flashIntensity=Math.max(this.flashIntensity,.44),(g=(u=this.cb).onDistantThunder)==null||g.call(u)))}getState(){return{timeOfDay:this.weather.timeOfDay,condition:this.weather.condition,label:this.weather.label,rain:this.weather.rain,lightning:this.weather.lightning,lightningSpot:this.weather.lightningSpot?{...this.weather.lightningSpot}:null,craterActive:this.craterActive,wind:{...this.weather.wind}}}}const Tu="finger_golf_pirate_18_v1";function d1(){try{const i=localStorage.getItem(Tu);if(i)return JSON.parse(i)}catch{}return{bestRound:null,bestHoles:{}}}function ws(i){try{localStorage.setItem(Tu,JSON.stringify(i))}catch{}}function mo(i){return i===0?"E":i>0?`+${i}`:`${i}`}function f1(i,t){if(i===1)return"HOLE IN ONE!";const e=i-t;return e<=-3?"ALBATROSS!":e===-2?"EAGLE!":e===-1?"BIRDIE!":e===0?"PAR":e===1?"BOGEY":e===2?"DOUBLE BOGEY":`+${e} FINISH`}const Oc=document.getElementById("game-canvas"),Eu=document.getElementById("hud"),fc=document.getElementById("slowmo-vignette"),p1=document.getElementById("lightning-flash"),Bs=document.getElementById("weather-pill"),m1=document.getElementById("wp-icon"),g1=document.getElementById("wp-label"),Ko=document.getElementById("wp-tags"),x1=document.getElementById("wp-wind-box"),Au=document.getElementById("wind-arrow"),y1=document.getElementById("wp-wind-mph"),v1=document.getElementById("hud-hole-num"),_1=document.getElementById("hud-hole-name"),M1=document.getElementById("hud-par"),w1=document.getElementById("hud-total"),S1=document.getElementById("hud-strokes"),ss=document.getElementById("toast"),_h=document.getElementById("power-meter"),$o=document.getElementById("power-tier"),Mh=document.getElementById("power-pct"),wh=document.getElementById("power-fill"),Xs=document.getElementById("bottom-hint"),Sh=document.getElementById("hint-text"),Cu=document.getElementById("title-screen"),or=document.getElementById("btn-continue"),qs=document.getElementById("btn-play"),xa=document.getElementById("best-score-banner"),Tr=document.getElementById("hole-complete"),b1=document.getElementById("complete-kicker"),T1=document.getElementById("complete-verdict"),E1=document.getElementById("complete-strokes"),A1=document.getElementById("complete-par"),C1=document.getElementById("complete-total"),Ru=document.getElementById("btn-next-hole"),bn=document.getElementById("holes-modal"),bh=document.getElementById("hole-grid"),R1=document.getElementById("sc-par"),z1=document.getElementById("sc-total"),Bc=document.getElementById("round-complete"),P1=document.getElementById("round-title"),L1=document.getElementById("round-strokes"),I1=document.getElementById("round-vspar"),D1=document.getElementById("round-best"),U1=document.getElementById("round-breakdown"),N1=document.getElementById("icon-sound-on"),F1=document.getElementById("icon-sound-off"),kc=document.getElementById("curve-dock"),Th=document.getElementById("curve-controls"),Gn=document.getElementById("curve-slider"),os=document.getElementById("curve-readout"),O1=document.getElementById("btn-spin-left"),B1=document.getElementById("btn-spin-right"),Gc=document.getElementById("ball-inventory"),k1=document.getElementById("ball-inventory-drawer"),Ys=document.getElementById("btn-ball-inventory"),G1=document.getElementById("btn-close-inventory"),ks=document.getElementById("inv-toggle-orb"),Gs=document.getElementById("inv-toggle-label"),Vs=document.getElementById("inv-toggle-sub"),Eh=document.getElementById("inv-count-badge"),V1=document.getElementById("inv-empty-state"),zu=document.getElementById("btn-ball-curve"),H1=document.getElementById("status-ball-curve"),Pu=document.getElementById("btn-ball-cannon"),W1=document.getElementById("status-ball-cannon"),Lu=document.getElementById("btn-ball-magic"),X1=document.getElementById("status-ball-magic"),Iu=document.getElementById("btn-ball-wing"),q1=document.getElementById("status-ball-wing"),Er=document.getElementById("instructions-modal"),Y1=document.getElementById("btn-instructions-ok"),go=document.getElementById("unlock-modal"),Ar=document.getElementById("pause-modal"),Z1=document.getElementById("unlock-orb"),Jo=document.getElementById("unlock-title"),jo=document.getElementById("unlock-summary"),pc=document.getElementById("btn-unlock-equip"),mc=document.getElementById("btn-unlock-save"),si=new ny({canvas:Oc,antialias:!0,powerPreference:"high-performance"});si.setPixelRatio(Math.min(window.devicePixelRatio,2));si.setSize(window.innerWidth,window.innerHeight);si.shadowMap.enabled=!0;si.shadowMap.type=zh;si.toneMapping=Lh;si.toneMappingExposure=1.08;const Ne=new Pf;Ne.fog=new Rc("#b2e0e8",52,145);const fs=new fn(42,window.innerWidth/window.innerHeight,.1,240),Zs=my(Ne),fr=hy();Ne.add(fr);const Vc=Ey();Ne.add(Vc);const $n=dy(),qt=new l1(Ne),Tt=new c1,an=new D(new Me(wt,32,24),$n.ball);an.castShadow=!0;an.receiveShadow=!0;Ne.add(an);const xi=new Mt,Hc=new D(new Vt(.024,.03,.17,7),new ct({color:"#c49d68",roughness:.9}));Hc.position.set(.02,wt+.06,0);Hc.rotation.z=-.28;xi.add(Hc);const oo=new D(new Sn(.068,0),new Qt({color:"#ff922b"}));oo.position.set(.055,wt+.16,0);xi.add(oo);const Wc=new D(new Sn(.038,0),new Qt({color:"#fff3b0"}));Wc.position.copy(oo.position);xi.add(Wc);xi.visible=!1;Ne.add(xi);const Du=new Qt({color:"#4cc9f0",transparent:!0,opacity:.85}),Ii=new D(new Se(wt*1.48,.024,8,28),Du);Ii.visible=!1;Ne.add(Ii);const ps=new Mt,gc=new D(new Se(wt*1.52,.022,8,28),new Qt({color:"#34d399",transparent:!0,opacity:.88})),pr=new D(new Se(wt*1.32,.018,8,24),new Qt({color:"#fde047",transparent:!0,opacity:.85}));pr.rotation.x=Math.PI*.5;ps.add(gc,pr);ps.visible=!1;Ne.add(ps);const Jn=new Mt,Uu=new ct({color:"#f8fafc",emissive:"#7dd3fc",emissiveIntensity:.45,roughness:.25,side:de}),xo=new As;xo.moveTo(0,0);xo.quadraticCurveTo(.14,.16,.3,.1);xo.quadraticCurveTo(.24,-.02,.12,-.06);xo.closePath();const Nu=new Dc(xo),Cr=new Mt;Cr.position.set(-wt*.85,.03,0);const Fu=new D(Nu,Uu);Fu.scale.x=-1;Cr.add(Fu);Jn.add(Cr);const Rr=new Mt;Rr.position.set(wt*.85,.03,0);const K1=new D(Nu,Uu);Rr.add(K1);Jn.add(Rr);Jn.visible=!1;Ne.add(Jn);const Di=new D(new Se(wt*1.44,.032,8,24),new Qt({color:"#ff7b29",transparent:!0,opacity:.9}));Di.visible=!1;Ne.add(Di);const Ui=new D(new Se(wt*1.46,.028,8,24),new Qt({color:"#74c0fc",transparent:!0,opacity:.92}));Ui.visible=!1;Ne.add(Ui);const Ni=new D(new In(wt*2.7,wt*2.7),new Qt({map:$n.shadowTex,transparent:!0,opacity:.72,depthWrite:!1}));Ni.rotation.x=-Math.PI/2;Ne.add(Ni);const xc=26,cn=[],Xc=new Ve,rr=new Float32Array(xc*3);Xc.setAttribute("position",new wn(rr,3));const Ks=new Pc({color:"#fff6cc",transparent:!0,opacity:.65}),mr=new nu(Xc,Ks);mr.frustumCulled=!1;Ne.add(mr);let Te=d1(),ae="title",Le=0,Ft=Pe[0],Bt=null,Ke=0,nn=new Array(Pe.length).fill(null),yo=!1,Ah=null,ya=0,va=0,_a=0,Ma=0,rs=0,re=0,$e={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},yi={},xe=null,pn=!1,Fn=null,Xe=!1,Fe=!1,We=!1,Ss=!1,gr=null;const yc=4.6,wa=1.15;let Mn=!1,xr=null,Ue=0,ro=!1,vc=new Set;const It={yaw:.25,pitch:.72,distance:14,targetYaw:.25,targetPitch:.72,targetDistance:14,targetLook:new L,currentLook:new L};function yr(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.85?1+(.85-i)*.95:1}function qc(i,t=!1){const e=yr();It.targetYaw=i.camera.yaw,It.targetPitch=i.camera.pitch,It.targetDistance=i.camera.distance*e,It.targetLook.set(i.camera.target[0],i.camera.target[1],i.camera.target[2]),t&&(It.yaw=It.targetYaw,It.pitch=It.targetPitch,It.distance=It.targetDistance,It.currentLook.copy(It.targetLook))}function $1(i,t=1500,e="danger"){ss.textContent=i,ss.classList.toggle("toast-info",e==="info"),ss.classList.toggle("toast-gold",e==="gold"),ss.classList.toggle("toast-lightning",e==="lightning"),ss.classList.remove("hidden"),clearTimeout(Ah),Ah=setTimeout(()=>ss.classList.add("hidden"),t)}function gn(){if(ae!=="playing"||We||Fe||ne.isAiming){Xs.classList.add("hidden");return}if(Ue>0){Sh.textContent="Tap anywhere to skip",Xs.classList.remove("hidden");return}if(!yo){Sh.textContent="Pull back to shoot • 2 fingers to pan & zoom",Xs.classList.remove("hidden");return}Xs.classList.add("hidden")}function Ou(){Ue<=0||(ti.completeIntroStrikeImmediately(),Ue=0,ro=!0,qc(Ft,!1),gn(),Ee(),requestAnimationFrame(()=>{ae==="playing"&&!We&&!Fe&&!Xe&&!Mn&&Ue<=0&&bn.classList.contains("hidden")&&(ne.enabled=!0)}))}function zr(){var s,o;const i=Ft==null?void 0:Ft.weather,t=!!i&&(i.rain>0||((s=i.wind)==null?void 0:s.mph)>0||i.lightning||i.lightningSpot||i.sheltered);if(ae!=="playing"||!t){Bs.classList.add("hidden");return}Bs.classList.remove("hidden"),Bs.classList.toggle("is-storm",!!(i.lightning||i.lightningSpot)),Bs.classList.toggle("is-rain",!i.lightning&&!i.lightningSpot&&i.rain>0),Bs.classList.toggle("is-moonlit",i.timeOfDay==="moonlit"||i.timeOfDay==="tempest"),m1.textContent=i.icon||"☀️",g1.textContent=i.label||"Sunlit Cove";const e=[];i.sheltered?e.push("FALLING DEBRIS"):(i.rain>0&&e.push("SLIPPERY"),i.lightningSpot?e.push("⚡ STRIKE ZONE"):i.lightning&&e.push("STORM")),Ko.textContent=e.join(" · "),Ko.classList.toggle("hidden",e.length===0),Ko.classList.toggle("danger",!!(i.lightningSpot||i.sheltered)),Ko.classList.toggle("warn",!i.lightningSpot&&!i.sheltered&&(i.rain>0||i.lightning));const n=((o=i.wind)==null?void 0:o.mph)||0;x1.classList.toggle("hidden",n<=0),n>0&&(y1.textContent=`${n} MPH`,Au.style.opacity="1")}function Bu(){var h;const i=(ot==null?void 0:ot.windOverride)||((h=Ft==null?void 0:Ft.weather)==null?void 0:h.wind);if(!i||!i.mph)return;const t=Math.sin(It.yaw),e=Math.cos(It.yaw),n=-t,s=-e,o=e,r=-t,a=i.x*o+i.z*r,c=i.x*n+i.z*s,l=Math.atan2(a,c)*180/Math.PI;Au.style.transform=`rotate(${l.toFixed(1)}deg)`}const ti=new u1(Ne,{onRainDrop(i){qt.emitRainRipple(i)},onCraterSpark(i){qt.emitSpinSparkle(i,-1)},onDistantThunder(){ae==="playing"&&Tt.playThunder(!1)},onIntroLightningStrike(i){qt.emitLightningStrike(i,!1),ae==="playing"&&(Tt.playThunder(!0),re=.34)},onLightningBallZap(i){qt.emitLightningStrike(i,!0),ae==="playing"&&ot.state!=="sunk"&&!Mn&&(Mn=!0,ne.cancelAim(),ne.enabled=!1,Tt.playLightningZap(),re=.44,cn.length=0,clearTimeout(xr),xr=setTimeout(()=>{Mn=!1,ae==="playing"&&(Pr(Le,!1),ne.enabled=!0)},1150))}});function Yc(i){return yi[i]||(yi[i]=new Set),yi[i]}function Zc(){$e={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},yi={},xe=null,pn=!1,Fn=null,Xe=!1,Ss=!1,gr=null,ne.ballMode="standard",ne.curveSpinNormalized=.6,Gn.value="60",Rs(),go.classList.add("hidden"),Ee()}function Rs(){const i=Number(Gn.value),t=Math.abs(i),e=t>=80;ne.curveSpinNormalized=i/100,Th.classList.toggle("extreme-hook",e&&i<0),Th.classList.toggle("extreme-slice",e&&i>0),i===0?(os.textContent="STRAIGHT · 0%",os.style.color="#e2e8f0"):i<0?(os.textContent=e?`⚡ MAX HOOK ${t}%`:`↺ HOOK ${t}%`,os.style.color=e?"#72efdd":"#4cc9f0"):(os.textContent=e?`MAX SLICE ${i}% ⚡`:`SLICE ↻ ${i}%`,os.style.color=e?"#f0abfc":"#e0aaff")}function zs(i){return $e[i]==="ready"||$e[i]==="active"}function ku(){for(const i of["curve","cannon","magic","wing"])$e[i]==="active"&&($e[i]="used",xe===i&&(xe=null,ne.ballMode="standard"))}function Ps(i,{silent:t=!1}={}){i!==null&&!zs(i)||(xe=i,pn=!1,ne.ballMode=xe||"standard",xe==="curve"&&(Math.abs(Number(Gn.value))<10&&(Gn.value="60"),Rs()),t||Tt.playBallEquip(xe||"standard"),Ee(),gn())}function Ee(){const i=ae==="playing"&&!We&&!Fe&&!Xe&&!ne.isAiming;Gc.classList.toggle("hidden",!i),i||(pn=!1),k1.classList.toggle("hidden",!i||!pn);const t=Object.values($e).filter(r=>r==="ready"||r==="active").length;Eh.textContent=String(t),Eh.classList.toggle("hidden",t===0),Ys.classList.toggle("armed-curve",xe==="curve"),Ys.classList.toggle("armed-cannon",xe==="cannon"),Ys.classList.toggle("armed-magic",xe==="magic"),Ys.classList.toggle("armed-wing",xe==="wing");const e=xe&&$e[xe]==="active"?"THIS HOLE":"ARMED";xe==="curve"?(ks.className="sp-orb sp-orb-curve",Gs.textContent="CURVE",Vs.textContent=e):xe==="cannon"?(ks.className="sp-orb sp-orb-cannon",Gs.textContent="CANNON",Vs.textContent=e):xe==="magic"?(ks.className="sp-orb sp-orb-magic",Gs.textContent="MAGIC",Vs.textContent=e):xe==="wing"?(ks.className="sp-orb sp-orb-wing",Gs.textContent="WING",Vs.textContent=e):(ks.className="sp-orb sp-orb-bag",Gs.textContent="BALLS",Vs.textContent=t>0?`${t} READY`:"INVENTORY");const n=[{key:"curve",btn:zu,badge:H1},{key:"cannon",btn:Pu,badge:W1},{key:"magic",btn:Lu,badge:X1},{key:"wing",btn:Iu,badge:q1}];let s=0;for(const{key:r,btn:a,badge:c}of n){const l=$e[r],h=l==="locked",d=l==="used",u=l==="active",g=l==="ready"||u,m=xe===r&&g;a.classList.toggle("hidden",h),h||s++,a.classList.toggle("used",d),a.classList.toggle("ready",g&&!m),a.classList.toggle("armed",m),a.disabled=!g,c.textContent=d?"USED":m?u?"THIS HOLE":"ARMED":u?"THIS HOLE":"1 HOLE"}V1.classList.toggle("hidden",s>0);const o=i&&!pn&&xe==="curve"&&ot.state==="ready";kc.classList.toggle("hidden",!o)}function Gu(i,t=!1){Xe=!0,pn=!1,gr=i,ne.cancelAim(),ne.enabled=!1,Z1.className=`unlock-orb ${i}`,i==="curve"?(Jo.textContent="CURVE BALL",jo.textContent="Slide the Hook / Slice bar to bend your shot around corners, bumpers, and hazards."):i==="magic"?(Jo.textContent="MAGIC BALL",jo.textContent="Defies wind, rain, and lightning while auto-triggering nearby braziers, switches, and seals."):i==="wing"?(Jo.textContent="WING BALL",jo.textContent="Flies over water and gaps without falling in — and still drops cleanly into the cup."):(Jo.textContent="CANNON BALL",jo.textContent="Blasts straight through bumpers, cracked walls, windmills, gates, anchors, and sand."),t?(pc.textContent="CONTINUE",mc.classList.add("hidden")):(pc.textContent="EQUIP",mc.classList.remove("hidden")),Ee(),go.classList.remove("hidden")}function Vu(i){const t=gr;if(Xe=!1,gr=null,go.classList.add("hidden"),Ss){Ss=!1,qu();return}ae==="playing"&&(ne.enabled=!0,i&&t&&$e[t]==="ready"?Ps(t):Ee())}function Sa(){if(Fn&&ae==="playing"){const i=Fn;return Fn=null,Gu(i,!1),!0}return!1}function J1(){const i=Ft==null?void 0:Ft.fallingObstacles;if(!i||i.length===0)return;let t=-1;for(let r=0;r<i.length;r++){if(vc.has(r))continue;const a=i[r],c=a.kind==="beam"?(a.x1+a.x2)*.5:a.x,l=a.kind==="beam"?(a.z1+a.z2)*.5:a.z,h=a.kind==="beam"?1.8:1.45;if(Math.hypot(ot.pos.x-c,ot.pos.z-l)>=h){t=r;break}}if(t===-1)return;vc.add(t);const e=i[t],n=e.kind==="beam"?(e.x1+e.x2)*.5:e.x,s=e.kind==="beam"?(e.z1+e.z2)*.5:e.z,o=new L(n,(e.y??0)+.25,s);Bt==null||Bt.dropFallingObstacle(t,()=>{ot.activateFallingObstacle(t),Tt.playWreckageCrash(),qt.emitWreckageCrash(o),re=Math.max(re,.24)})}const ot=new Ly({onWallHit(i,t,e){Tt.playWallBounce(i,t),i>4.5&&(re=Math.min(.18,i*.012)),t&&qt.emitBumper(e)},onBumperHit(i,t,e){Bt==null||Bt.pulseBumper(i),Tt.playBumper(t),qt.emitBumper(e),re=Math.min(.24,.08+t*.14)},onChestHit(i,t,e){if(Yc(Ft.id).add(i),Bt==null||Bt.openChest(i),qt.emitTreasureOpen(e,t.item),t.item==="empty"){Tt.playEmptyChest();return}Tt.playTreasureOpen(),re=.16,$e[t.item]==="locked"&&($e[t.item]="ready",Fn=t.item),Ee(),co(Le)},onChestDropped(i,t){Bt==null||Bt.dropChest(i),Tt.playZeldaSecret(),qt.emitPuzzleBurst(new L(t.x,(t.y??0)+.35,t.z),"#fde047"),re=Math.max(re,.16)},onGemCollect(i,t,e,n,s){Bt==null||Bt.collectGem(i),qt.emitGemCollect(e,t.color),Tt.playGemCollect(n,s)},onCupRevealed(i){Bt==null||Bt.revealCup(),qt.emitCupReveal(i),Tt.playCupReveal(),Tt.playZeldaSecret(),re=Math.max(re,.22)},onPuzzleNode(i,t,e,n){var s;(s=Bt==null?void 0:Bt.puzzleVis)==null||s.activateNode(i,n),n.type==="floorSwitch"?(Tt.playSwitchClick(),qt.emitPuzzleBurst(e,"#fde047")):n.type==="fuseKeg"?(Tt.playCannonSmash(),qt.emitCannonSmash(e),re=Math.max(re,.34)):n.type==="brazier"?(Tt.playBrazierLight(),qt.emitPuzzleBurst(e,"#ff922b")):n.type==="eyeSwitch"?(Tt.playSwitchClick(),qt.emitPuzzleBurst(e,"#34d399")):n.type==="windVane"?(Tt.playWindShift(),qt.emitPuzzleBurst(e,"#38bdf8"),n.newWind&&(ti.setWindOverride(n.newWind),Bu())):n.type==="stormConduit"?(Tt.playLightningZap(),qt.emitLightningStrike(e,!1),re=Math.max(re,.28)):n.type==="cursedSeal"&&(Tt.playSealBreak(),qt.emitPuzzleBurst(e,"#2dd4bf"),re=Math.max(re,.2))},onCrystalToggle(i,t,e){Bt==null||Bt.setCrystalState(i),Tt.playCrystalToggle(i==="red"),qt.emitPuzzleBurst(e,i==="red"?"#f43f5e":"#38bdf8")},onBellRing(i,t,e,n,s){var o,r;e?((o=Bt==null?void 0:Bt.puzzleVis)==null||o.activateNode(i),Tt.playBellNote(t.order),qt.emitPuzzleBurst(s,"#fde047")):((r=Bt==null?void 0:Bt.puzzleVis)==null||r.resetBells(t.group),Tt.playBellWrong())},onBallElement(i,t){i==="fire"?(Tt.playBrazierLight(),qt.emitFireTrail(t)):i==="electric"&&(Tt.playLightningCharge(),qt.emitElectricTrail(t))},onPuzzleSolved(i,t){var e,n,s;if(Tt.playZeldaSecret(),(e=Bt==null?void 0:Bt.puzzleVis)==null||e.markSolved(),i.openGateIds){for(const o of i.openGateIds)(n=Bt==null?void 0:Bt.puzzleVis)==null||n.openGate(o);i.wallShatter?(Tt.playCannonSmash(),qt.emitWallShatter(t),re=Math.max(re,.36)):(qt.emitPuzzleBurst(t,"#fde047"),re=Math.max(re,.18))}if(i.freezeMoverIndices)for(const o of i.freezeMoverIndices)Bt==null||Bt.freezeMover(o);if(i.unsealCup){(s=Bt==null?void 0:Bt.puzzleVis)==null||s.unsealCup();const o=Ft.cup;qt.emitCupReveal(new L(o.x,o.y+.2,o.z)),re=Math.max(re,.25)}i.clearLightning&&ti.clearLightningCrater()},onCannonSmash(i,t,e){i==="bumper"?Bt==null||Bt.smashBumper(t):i==="falling"?Bt==null||Bt.smashFallingObstacle(t):Bt==null||Bt.smashMover(t),Tt.playCannonSmash(),qt.emitCannonSmash(e),re=.34},onGroundBounce(i,t,e){t==="sand"&&qt.emitSand(e),Tt.playWallBounce(i*5.5,!1)},onCupRim(i){Tt.playCupRim(i)},onSlowMoChange(i){fc.classList.toggle("hidden",!i),Tt.setSlowMo(i)},onPirateKnocked(i,t){Tt.playPirateBonk(),qt.emitBumper(t),re=Math.max(re,.1)},onPirateThrow(i,t){Tt.playPirateThrow(),qt.emitBumper(t),ne.cancelAim(),cn.length=0,re=Math.max(re,.12)},onHazard(i,t){Ke+=1,ao(),Tt.playSplash(),i==="water"&&qt.emitSplash(t)},onMechanismStuck(i,t){Tt.playMechanismReset(),qt.emitReset(i),qt.emitReset(t),cn.length=0,ne.cancelAim(),Sa()||Ee()},onRecovered(){cn.length=0,Sa()||Ee()},onBallStopped(i="standard"){var t;if(cn.length=0,ti.isBallInLightningZone(ot.pos)&&ae==="playing"&&!Mn)if(i==="magic")Tt.playMagicShimmer(),qt.emitTreasureOpen(ot.pos,"magic");else{ti.strikeBall(ot.pos);return}ae==="playing"&&((t=Ft.fallingObstacles)==null?void 0:t.length)>0&&J1(),Sa()||Ee()},onHoleSunk(){ku();const i=Ke===1,t=Ke<Ft.par;Tt.playHoleSunk(i,t),Tt.setSlowMo(!1),fc.classList.add("hidden"),qt.emitConfetti(new L(Ft.cup.x,Ft.cup.y+.35,Ft.cup.z),i),nn[Le]=Ke;const e=Te.bestHoles[Ft.id];(!e||Ke<e)&&(Te.bestHoles[Ft.id]=Ke,ws(Te)),ao();const n=Le<Pe.length-1?Le+1:Le;co(n),setTimeout(()=>{if(ae==="playing")if(Fn){const s=Fn;Fn=null,Ss=!0,Gu(s,!0)}else qu()},950)}}),ne=new s1(Oc,fs,Ne,{onSwingStart(){Tt.unlock(),pn&&(pn=!1,Ee())},onPowerTick(){Tt.vibrate(6)},onAimUpdate({active:i,cancelled:t,power01:e,mph:n,spinY:s=0,ballMode:o="standard"}){if(!i){_h.classList.add("hidden"),gn(),Ee();return}if(Xs.classList.add("hidden"),Gc.classList.add("hidden"),kc.classList.add("hidden"),_h.classList.remove("hidden"),t){$o.textContent="PULL BACK · RELEASE TO CANCEL",$o.style.color="#cbd5e1",Mh.textContent="0%",wh.style.width="0%";return}const r=Math.round(e*100);let a="SOFT PUTT",c="#63e6be";if(o==="cannon")a="CANNON BLAST",c="#ff6b35";else if(o==="magic")a="✨ MAGIC SHOT",c="#34d399";else if(o==="wing")a="🪽 WING SHOT",c="#7dd3fc";else if(o==="curve"){const l=Math.abs(s)>=5.5;a=s<-.1?l?"⚡ EXTREME HOOK":"↺ HOOK CURVE":s>.1?l?"⚡ EXTREME SLICE":"↻ SLICE CURVE":"CURVE BALL",c=s<-.1?l?"#72efdd":"#4cc9f0":l?"#f0abfc":"#c77dff"}else e>.8?(a="MAX POWER!",c="#ff7b54"):e>.5?(a="CRISP DRIVE",c="#ffd43b"):e>.25&&(a="SMOOTH APPROACH",c="#a9e34b");$o.textContent=`${a} · ${n} MPH`,$o.style.color=c,Mh.textContent=`${r}%`,wh.style.width=`${r}%`},onOrbit(i,t){It.targetYaw-=i,It.targetPitch=cc.clamp(It.targetPitch+t,.28,1.38)},onZoom(i){It.targetDistance=cc.clamp(It.targetDistance+i,6.5,28)},onStrike({vx:i,vz:t,speed:e,power01:n,spinY:s,hopVy:o,ballType:r="standard"}){if(ae!=="playing"||!ot.strike(i,t,s,o,Ke+1,r))return;Ke+=1,yo=!0,ne.showTutorialGhost=!1,(r==="curve"||r==="cannon"||r==="magic"||r==="wing")&&($e[r]="active",pn=!1),ao(),co(Le),Ee(),gn();const a=Math.abs(s)>.25;r==="cannon"?(Tt.playCannonStrike(n),qt.emitCannonSmash(ot.pos),re=Math.min(.28,.14+n*.14),Ks.color.set("#ff6b35")):r==="magic"?(Tt.playStrike(n,!1),Tt.playMagicShimmer(),qt.emitTreasureOpen(ot.pos,"magic"),re=Math.min(.16,n*.12),Ks.color.set("#34d399")):r==="wing"?(Tt.playStrike(n,!1),Tt.playMagicShimmer(),qt.emitSpinSparkle(ot.pos,-1),re=Math.min(.14,n*.1),Ks.color.set("#7dd3fc")):(Tt.playStrike(n,a),qt.emitStrike(ot.pos,n,a),re=Math.min(.16,n*.14),Ks.color.set(r==="curve"?s<-.1?"#4cc9f0":"#d094ff":n>.65?"#ff9f68":"#fff7d6")),cn.length=0}});function Kc(){let i=0,t=0;for(let e=0;e<Pe.length;e++)nn[e]!==null&&(i+=nn[e],t+=Pe[e].par);return{playedStrokes:i,playedPar:t,diff:i-t}}function ao(){v1.textContent=`${Ft.id}/${Pe.length}`,_1.textContent=Ft.name,M1.textContent=Ft.par,S1.textContent=Ke;const{diff:i}=Kc();w1.textContent=mo(i)}function j1(){const i={};for(const[t,e]of Object.entries(yi))e&&e.size>0&&(i[t]=Array.from(e));return i}function co(i=null){if(nn.every(o=>o!==null)){Te.inProgress=null,ws(Te),vr();return}const e=i!==null?i:Le,n=nn.some(o=>o!==null),s=Object.values(yi).some(o=>o&&o.size>0);!n&&e===0&&!s&&Ke===0||(Te.inProgress={currentHoleIdx:Math.max(0,Math.min(Pe.length-1,e)),roundScores:[...nn],specialBalls:{...$e},armedBall:xe,openedChestsByHole:j1(),hasStartedPlaying:yo},ws(Te),vr())}function $c(){Te.inProgress=null,ws(Te),vr()}function Q1(){var t,e,n,s;const i=Te.inProgress;if(!i||!Array.isArray(i.roundScores)||i.roundScores.length!==Pe.length)return!1;if(nn=i.roundScores.map(o=>typeof o=="number"?o:null),$e={curve:((t=i.specialBalls)==null?void 0:t.curve)||"locked",cannon:((e=i.specialBalls)==null?void 0:e.cannon)||"locked",magic:((n=i.specialBalls)==null?void 0:n.magic)||"locked",wing:((s=i.specialBalls)==null?void 0:s.wing)||"locked"},yi={},i.openedChestsByHole&&typeof i.openedChestsByHole=="object")for(const[o,r]of Object.entries(i.openedChestsByHole))Array.isArray(r)&&(yi[o]=new Set(r));return xe=i.armedBall&&zs(i.armedBall)?i.armedBall:null,ne.ballMode=xe||"standard",yo=!!i.hasStartedPlaying,Le=Math.max(0,Math.min(Pe.length-1,Number(i.currentHoleIdx)||0)),!0}function vr(){const i=Te.inProgress;if(i&&Array.isArray(i.roundScores)){const t=Math.max(1,Math.min(Pe.length,(Number(i.currentHoleIdx)||0)+1));or.textContent=`CONTINUE · HOLE ${t}`,or.classList.remove("hidden"),qs.textContent="NEW ROUND",qs.className="secondary-btn"}else or.classList.add("hidden"),qs.textContent="PLAY 18 HOLES",qs.className="primary-btn"}function Hu(){if(Te.bestRound!==null){const i=Te.bestRound-br;xa.textContent=`Personal Best 18-Hole Voyage: ${Te.bestRound} (${mo(i)})`,xa.classList.remove("hidden")}else xa.classList.add("hidden")}function Pr(i,t=!1){var n,s,o,r;i!==Le&&ku(),Le=i,Ft=Pe[i],Ke=0,Fn=null,Ss=!1,Mn=!1,Ue=0,ro=!1,vc=new Set,clearTimeout(xr),ne.cancelAim(),gy(Ne,si,Zs,fr,Vc,$n,Ft.weather),ti.loadCourse(Ft),Tt.setWeatherAmbience(((n=Ft.weather)==null?void 0:n.rain)||0,((o=(s=Ft.weather)==null?void 0:s.wind)==null?void 0:o.mph)||0),Bt&&Ne.remove(Bt.root),qt.clear();const e=Yc(Ft.id);Bt=e1(Ft,$n,e),Ne.add(Bt.root),ot.loadCourse(Ft,e),cn.length=0,qc(Ft,t),ae==="playing"&&((r=Ft.weather)!=null&&r.lightningSpot)&&(It.currentLook.set(Ft.tee.x,Ft.tee.y+.2,Ft.tee.z),It.targetLook.copy(It.currentLook),It.yaw=Ft.camera.yaw,It.targetYaw=Ft.camera.yaw,It.pitch=.58,It.targetPitch=.58,It.distance=15.5*yr(),It.targetDistance=It.distance,Ue=yc,ro=!1,ne.enabled=!1,Tt.playLightningCharge()),ne.showTutorialGhost=!yo&&i===0,ao(),Ee(),zr(),gn()}function tv(){Fe=!0,ne.cancelAim(),ne.enabled=!1,Er.classList.remove("hidden"),Ee(),gn()}function Wu(){Fe&&(Fe=!1,Te.hasSeenInstructions=!0,ws(Te),Er.classList.add("hidden"),ae==="playing"&&!We&&!Xe&&!Mn&&Ue<=0&&bn.classList.contains("hidden")&&(ne.enabled=!0),Ee(),gn())}function ii(i=0){Tt.unlock(),Tt.setMusicDucked(!1),Tt.startMusic(),Cu.classList.add("hidden"),Ar.classList.add("hidden"),Tr.classList.add("hidden"),bn.classList.add("hidden"),Bc.classList.add("hidden"),go.classList.add("hidden"),Er.classList.add("hidden"),Xe=!1,Fe=!1,We=!1,Eu.classList.remove("hidden"),ae="playing",ne.enabled=!0,Pr(i,!1),co(i),Te.hasSeenInstructions||tv()}function Xu(){ae!=="playing"||We||Fe||(We=!0,ne.cancelAim(),ne.enabled=!1,Tt.updateRolling(0,"green"),Tt.setMusicDucked(!0),Ar.classList.remove("hidden"),Ee(),gn())}function Jc(){We&&(We=!1,Tt.setMusicDucked(!1),Ar.classList.add("hidden"),ae==="playing"&&!Fe&&!Xe&&Ue<=0&&bn.classList.contains("hidden")&&(ne.enabled=!0),Ee(),gn())}function ev(){co(Le),We=!1,Fe=!1,Xe=!1,Fn=null,Ss=!1,Mn=!1,Ue=0,clearTimeout(xr),ae="title",ne.cancelAim(),ne.enabled=!1,Tt.updateRolling(0,"green"),Tt.setWeatherAmbience(0,0),Tt.stopMusic(),Ar.classList.add("hidden"),Eu.classList.add("hidden"),Tr.classList.add("hidden"),bn.classList.add("hidden"),Bc.classList.add("hidden"),go.classList.add("hidden"),Er.classList.add("hidden"),fc.classList.add("hidden"),Cu.classList.remove("hidden"),Ee(),zr(),gn()}function qu(){ae="holeComplete",ne.enabled=!1,Tt.setMusicDucked(!0),Ee(),zr(),gn();const i=Le===Pe.length-1,t=nn.every(n=>n!==null);b1.textContent=`HOLE ${Ft.id} COMPLETE`,T1.textContent=f1(Ke,Ft.par),E1.textContent=Ke,A1.textContent=Ft.par;const{diff:e}=Kc();C1.textContent=mo(e),Ru.textContent=i&&t?"VIEW SCORECARD →":i?"FINISH ROUND →":"NEXT HOLE →",Tr.classList.remove("hidden")}function nv(){ae="roundComplete",ne.enabled=!1,Tr.classList.add("hidden"),Ee(),zr(),gn();const i=nn.reduce((n,s)=>n+(s??0),0),t=i-br;nn.every(n=>n!==null)&&(Te.bestRound===null||i<Te.bestRound)&&(Te.bestRound=i,ws(Te),Hu()),P1.textContent=t<=-4?"PIRATE KING!":t<=0?"CAPTAIN UNDER PAR!":"VOYAGE COMPLETE!",L1.textContent=i,I1.textContent=mo(t),D1.textContent=Te.bestRound??i,U1.innerHTML=Pe.map((n,s)=>{const o=nn[s],r=o===null?"—":`${o} (Par ${n.par})`;return`<div class="rb-item"><div>Hole ${n.id}</div><strong>${r}</strong></div>`}).join(""),Bc.classList.remove("hidden")}function Yu(){R1.textContent=br;const{diff:i}=Kc();z1.textContent=mo(i);const t=(e,n)=>{var d;const s=nn[n],o=Te.bestHoles[e.id],r=s!==null?`Scored <strong>${s}</strong>`:o?`Best <strong>${o}</strong> · Par ${e.par}`:`Par <strong>${e.par}</strong>`,a=Yc(e.id),l=e.chests&&e.chests.some((u,g)=>!a.has(g))?'<span class="ht-loot">★ TREASURE CHEST</span>':"",h=((d=e.weather)==null?void 0:d.icon)||"☀️";return`
      <button class="hole-tile ${n===Le?"current":""}" data-hole="${n}">
        <span class="ht-num">HOLE ${e.id} · ${h}</span>
        <span class="ht-name">${e.name}</span>
        <span class="ht-score">${r}</span>
        ${l}
      </button>
    `};bh.innerHTML=`<div class="hole-section-label">FRONT 9 · BUCCANEER'S HARBOR</div>`+Pe.slice(0,9).map((e,n)=>t(e,n)).join("")+'<div class="hole-section-label">BACK 9 · SKULL REEF &amp; FORTRESS</div>'+Pe.slice(9).map((e,n)=>t(e,n+9)).join(""),bh.querySelectorAll(".hole-tile").forEach(e=>{e.addEventListener("click",()=>{const n=Number(e.dataset.hole);ii(n)})}),ne.cancelAim(),ne.enabled=!1,bn.classList.remove("hidden")}or.addEventListener("click",()=>{var t;const i=((t=Te.inProgress)==null?void 0:t.currentHoleIdx)??Le;ii(i)});qs.addEventListener("click",()=>{nn=new Array(Pe.length).fill(null),Zc(),$c(),ii(0)});document.getElementById("btn-title-holes").addEventListener("click",()=>{Tt.unlock(),Yu()});document.getElementById("btn-holes").addEventListener("click",()=>{Yu()});document.getElementById("btn-close-holes").addEventListener("click",()=>{bn.classList.add("hidden"),ae==="playing"&&!Fe&&!Xe&&Ue<=0&&(ne.enabled=!0)});document.getElementById("btn-reset-round").addEventListener("click",()=>{nn=new Array(Pe.length).fill(null),Zc(),$c(),ii(0)});Ru.addEventListener("click",()=>{Le<Pe.length-1?ii(Le+1):nv()});document.getElementById("btn-replay-hole").addEventListener("click",()=>{ii(Le)});document.getElementById("btn-play-again").addEventListener("click",()=>{nn=new Array(Pe.length).fill(null),Zc(),$c(),ii(0)});Ys.addEventListener("click",()=>{ae!=="playing"||Fe||Xe||(Tt.unlock(),pn=!pn,Ee())});G1.addEventListener("click",()=>{pn=!1,Ee()});zu.addEventListener("click",()=>{ot.state!=="ready"||!zs("curve")||Ps(xe==="curve"?null:"curve")});Pu.addEventListener("click",()=>{ot.state!=="ready"||!zs("cannon")||Ps(xe==="cannon"?null:"cannon")});Lu.addEventListener("click",()=>{ot.state!=="ready"||!zs("magic")||Ps(xe==="magic"?null:"magic")});Iu.addEventListener("click",()=>{ot.state!=="ready"||!zs("wing")||Ps(xe==="wing"?null:"wing")});Gn.addEventListener("input",()=>{Rs()});O1.addEventListener("click",()=>{const i=Number(Gn.value);Gn.value=String(Math.max(-100,i>0?-65:i-25)),Rs(),Tt.vibrate(6)});B1.addEventListener("click",()=>{const i=Number(Gn.value);Gn.value=String(Math.min(100,i<0?65:i+25)),Rs(),Tt.vibrate(6)});Gc.addEventListener("pointerdown",i=>i.stopPropagation());kc.addEventListener("pointerdown",i=>i.stopPropagation());Y1.addEventListener("click",()=>{Tt.vibrate(6),Wu()});pc.addEventListener("click",()=>{Vu(!0)});mc.addEventListener("click",()=>{Vu(!1)});document.getElementById("btn-restart").addEventListener("click",()=>{ae==="playing"&&(Tt.vibrate(8),Pr(Le,!1))});document.getElementById("btn-sound").addEventListener("click",()=>{Tt.setMuted(!Tt.muted),Tt.muted||Tt.vibrate(6),N1.classList.toggle("hidden",Tt.muted),F1.classList.toggle("hidden",!Tt.muted)});document.getElementById("btn-pause").addEventListener("click",()=>{Tt.vibrate(6),Xu()});document.getElementById("btn-resume").addEventListener("click",()=>{Tt.vibrate(6),Jc()});document.getElementById("btn-reset-ball").addEventListener("click",()=>{if(ae!=="playing")return;const i=ot.resetBallManually();i&&(Tt.playMechanismReset(),qt.emitReset(i.fromPos),qt.emitReset(i.toPos),cn.length=0,ne.cancelAim(),$1("Ball Reset")),Jc()});document.getElementById("btn-main-menu").addEventListener("click",()=>{ev()});Oc.addEventListener("pointerdown",()=>{Ue>0&&ae==="playing"&&!We&&!Fe&&!Xe&&bn.classList.contains("hidden")&&Ou()});window.addEventListener("keydown",i=>{if(Fe&&(i.key==="Escape"||i.key==="Enter"||i.key===" ")){i.preventDefault(),Wu();return}if((i.key===" "||i.key==="Enter")&&Ue>0&&ae==="playing"&&!We&&!Fe&&!Xe&&bn.classList.contains("hidden")){i.preventDefault(),Ou();return}i.key==="Escape"&&ae==="playing"&&(We?Jc():!Fe&&!Xe&&bn.classList.contains("hidden")&&Xu())});window.addEventListener("resize",()=>{fs.aspect=window.innerWidth/window.innerHeight,fs.updateProjectionMatrix(),si.setSize(window.innerWidth,window.innerHeight)});const iv=Q1();Pr(iv?Le:0,!0);Hu();vr();let Ch=performance.now();function Zu(i){var x;requestAnimationFrame(Zu);const t=Math.min(.05,(i-Ch)/1e3);Ch=i;const e=i/1e3,n=ae==="playing"&&!We&&!Mn?ot.update(t):1;an.position.copy(ot.pos),an.quaternion.copy(ot.quat),an.visible=ot.state!=="hazard"&&!Mn;const s=ot.state==="moving"?ot.activeBallType:xe||"standard",o=s==="curve"?$n.curveBall:s==="cannon"?$n.cannonBall:s==="magic"?$n.magicBall:s==="wing"?$n.wingBall:$n.ball;if(an.material!==o&&(an.material=o),xi.visible=an.visible&&s==="cannon",xi.visible){xi.position.copy(ot.pos);const f=.8+Math.sin(e*28)*.28+Math.cos(e*41)*.16;oo.scale.setScalar(f),oo.rotation.y=e*9,Wc.scale.setScalar(f*.85)}if(Ii.visible=an.visible&&s==="curve",Ii.visible){Ii.position.copy(ot.pos),Ii.rotation.x=Math.PI*.36+Math.sin(e*2.4)*.18;const f=ot.state==="moving"?Math.min(1,Math.abs(ot.spinY)/8.5):Math.abs(ne.curveSpinNormalized);Ii.rotation.y+=t*(2.6+f*9.5);const p=ot.state==="moving"?ot.spinY<-.05:ne.curveSpinNormalized<-.05;Du.color.set(p?"#4cc9f0":"#c77dff")}if(ps.visible=an.visible&&s==="magic",ps.visible&&(ps.position.copy(ot.pos),gc.rotation.x=Math.PI*.38+Math.sin(e*2.6)*.2,gc.rotation.y=e*2.8,pr.rotation.y=-e*3.6,pr.rotation.z=e*1.9),Jn.visible=an.visible&&s==="wing",Jn.visible){Jn.position.copy(ot.pos);const f=ot.state==="moving"?18:6.5,p=ot.state==="moving"?.58:.22,_=Math.sin(e*f)*p;Cr.rotation.z=-_,Rr.rotation.z=_,ot.state==="moving"&&Math.hypot(ot.vel.x,ot.vel.z)>.2?Jn.rotation.y=Math.atan2(ot.vel.x,ot.vel.z):Jn.rotation.y=It.yaw}Di.visible=an.visible&&ot.ballElement==="fire",Di.visible&&(Di.position.copy(ot.pos),Di.rotation.x=Math.PI*.4+Math.sin(e*8)*.3,Di.rotation.y=e*6.5),Ui.visible=an.visible&&ot.ballElement==="electric",Ui.visible&&(Ui.position.copy(ot.pos),Ui.rotation.x=Math.PI*.35+Math.cos(e*12)*.35,Ui.rotation.y=-e*8);const r=_n(Ft,ot.pos.x,ot.pos.y-wt,ot.pos.z,ot.openGates);if(r&&r.surf.type!=="water"&&ot.state!=="hazard"&&ot.state!=="sunk"){const f=Math.max(0,ot.pos.y-wt-r.y);Ni.visible=!0,Ni.position.set(ot.pos.x,r.y+.012,ot.pos.z);const p=Math.max(.45,1-f*.25);Ni.scale.setScalar(p),Ni.material.opacity=Math.max(.15,.72-f*.22)}else Ni.visible=!1;if(Tt.updateRolling(We?0:ot.rollSoundSpeed,ot.surfaceType),ot.state==="moving"?(cn.push(ot.pos.clone()),cn.length>xc&&cn.shift(),Math.abs(ot.spinY)>.25&&(ya+=t*n,ya>.035&&(ya=0,qt.emitSpinSparkle(ot.pos,Math.sign(ot.spinY)))),ot.activeBallType==="cannon"&&(_a+=t*n,_a>.045&&(_a=0,qt.emitCannonSmoke(ot.pos))),ot.activeBallType==="magic"&&(Ma+=t*n,Ma>.04&&(Ma=0,qt.emitMagicSparkle(ot.pos))),(ot.ballElement==="fire"||ot.ballElement==="electric")&&(rs+=t*n,rs>.035&&(rs=0,ot.ballElement==="fire"?qt.emitFireTrail(ot.pos):qt.emitElectricTrail(ot.pos))),ot.grounded&&ot.surfaceType==="sand"&&ot.rollSoundSpeed>.8&&(va+=t*n,va>.06&&(va=0,qt.emitSand(ot.pos)))):ot.state==="ready"&&ot.ballElement==="fire"&&(rs+=t,rs>.09&&(rs=0,qt.emitFireTrail(ot.pos))),cn.length>=2){mr.visible=!0;for(let f=0;f<xc;f++){const p=cn[Math.min(f,cn.length-1)];rr[f*3]=p.x,rr[f*3+1]=p.y,rr[f*3+2]=p.z}Xc.attributes.position.needsUpdate=!0}else mr.visible=!1;Bt==null||Bt.update(ot.courseTime,e,ot.pos,t),Bt==null||Bt.syncPirates(ot.pirates,e,t),Vc.userData.update(e),fr.material.uniforms.uTime.value=e;const a=ae==="playing"&&!We&&!Fe&&!Xe&&bn.classList.contains("hidden");ti.update(t,e,{isPlaying:a});const c=ti.flashIntensity;if(fr.material.uniforms.uFlash.value=c,Zs.sun.intensity=Zs.baseSunIntensity+c*2.4,Zs.hemi.intensity=Zs.baseHemiIntensity+c*1.3,p1.style.opacity=(c*.42).toFixed(3),Ue>0&&ae==="playing"&&!We&&!Fe&&bn.classList.contains("hidden")&&(Ue=Math.max(0,Ue-t),Ue<=wa&&!ro&&(ro=!0,qc(Ft,!1)),Ue<=0&&(!Fe&&!Xe&&!Mn&&(ne.enabled=!0),gn(),Ee())),qt.update(t*n),ne.update(e,ot.pos,ot.state==="ready"&&!Mn&&Ue<=0,Ft.cup),Bu(),ae==="title")It.targetYaw=e*.22,It.targetPitch=.62,It.targetDistance=14.5*yr(),It.targetLook.set(0,.2,0);else if(Ue>wa&&((x=Ft.weather)!=null&&x.lightningSpot)){const f=Ft.weather.lightningSpot,p=yc-Ue,_=Math.min(1,p/1.7),v=_*_*(3-2*_),y=Math.max(0,Math.min(1,(p-1.7)/(yc-wa-1.7))),A=Ft.camera.yaw,C=1.18,R=.52;It.targetYaw=p<=1.7?A+(C-A)*v:C+(R-C)*y,It.targetPitch=.58+(.4-.58)*v,It.targetDistance=(15.5+(11.6-15.5)*v)*yr(),It.targetLook.set(Ft.tee.x+(f.x-Ft.tee.x)*v,Ft.tee.y+.2+(f.y+.85-(Ft.tee.y+.2))*v,Ft.tee.z+(f.z-Ft.tee.z)*v)}else if(ot.isSlowMo)It.targetLook.set((ot.pos.x+Ft.cup.x)*.5,Ft.cup.y+.15,(ot.pos.z+Ft.cup.z)*.5);else if(ot.state==="moving"||ot.state==="thrown")It.targetLook.lerp(new L(ot.pos.x,Math.max(0,ot.pos.y),ot.pos.z),Math.min(1,t*4.5));else if(ot.state==="ready"){const f=ot.pos.x*.72+Ft.cup.x*.28,p=ot.pos.z*.72+Ft.cup.z*.28;It.targetLook.lerp(new L(f,Math.max(0,ot.pos.y)+.1,p),Math.min(1,t*3.5))}const l=1-Math.exp(-7.5*t);It.yaw+=(It.targetYaw-It.yaw)*l;const h=ot.isSlowMo?Math.min(It.targetPitch,.48):It.targetPitch,d=ot.isSlowMo?Math.min(It.targetDistance,7.6):It.targetDistance;It.pitch+=(h-It.pitch)*l,It.distance+=(d-It.distance)*l,It.currentLook.lerp(It.targetLook,l);let u=0,g=0;re>.002&&(u=(Math.random()-.5)*re,g=(Math.random()-.5)*re,re*=Math.exp(-14*t));const m=Math.cos(It.pitch)*It.distance;fs.position.set(It.currentLook.x+Math.sin(It.yaw)*m+u,It.currentLook.y+Math.sin(It.pitch)*It.distance+g,It.currentLook.z+Math.cos(It.yaw)*m),fs.lookAt(It.currentLook),si.render(Ne,fs)}requestAnimationFrame(Zu);window.__fingerGolf={getState:()=>{var i;return{mode:ae,totalHoles:Pe.length,totalPar:br,holeId:Ft.id,holeName:Ft.name,par:Ft.par,strokes:Ke,ballState:ot.state,ballPos:{x:ot.pos.x,y:ot.pos.y,z:ot.pos.z},teePos:Ft.tee,cupPos:Ft.cup,cupRevealed:ot.cupRevealed,cupSealed:ot.cupSealed,ballElement:ot.ballElement,openGates:Array.from(ot.openGates),activatedNodes:Array.from(ot.activatedNodes),frozenMovers:Array.from(ot.frozenMovers),crystalState:ot.crystalState,bellProgress:ot.bellProgress,collectedGems:Array.from(ot.collectedGems),totalGems:((i=Ft.gems)==null?void 0:i.length)||0,slowMo:ot.isSlowMo,specialBalls:{...$e},armedBall:xe,activeBallType:ot.activeBallType,isUnlockModalOpen:Xe,destroyedBumpers:Array.from(ot.destroyedBumpers),destroyedMovers:Array.from(ot.destroyedMovers),weather:ti.getState()}},loadHole:i=>ii(i),armBall:i=>Ps(i),setCurveSpin:i=>{Gn.value=String(i),Rs()},strikeDirect:(i,t,e=null,n=null)=>{ae!=="playing"&&ii(Le);const s=n||xe||"standard",o=e!==null?e:s==="curve"?ne.getActiveSpinY():0;ot.strike(i,t,o,0,Ke+1,s)&&((s==="curve"||s==="cannon"||s==="magic")&&($e[s]="active",pn=!1),Ke+=1,ao(),Ee())}};
