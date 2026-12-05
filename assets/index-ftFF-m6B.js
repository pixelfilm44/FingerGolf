(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="174",Sd=0,wl=1,bd=2,Zh=1,Kh=2,Jn=3,wi=0,en=1,de=2,mi=0,xs=1,Sl=2,bl=3,Tl=4,Td=5,Ui=100,Ed=101,Ad=102,Cd=103,Rd=104,zd=200,Pd=201,Ld=202,Id=203,ka=204,Ga=205,Dd=206,Ud=207,Nd=208,Fd=209,Od=210,Bd=211,kd=212,Gd=213,Vd=214,Va=0,Ha=1,Wa=2,ws=3,Xa=4,qa=5,Ya=6,Za=7,$h=0,Hd=1,Wd=2,gi=0,Xd=1,qd=2,Yd=3,Jh=4,Zd=5,Kd=6,$d=7,jh=300,Ss=301,bs=302,Ka=303,$a=304,Cr=306,un=1e3,pi=1001,Ja=1002,Dn=1003,Jd=1004,Co=1005,On=1006,Wr=1007,Gi=1008,si=1009,Qh=1010,tu=1011,ao=1012,Fc=1013,Hi=1014,ti=1015,go=1016,Oc=1017,Bc=1018,Ts=1020,eu=35902,nu=1021,iu=1022,Ln=1023,su=1024,ou=1025,ys=1026,Es=1027,ru=1028,kc=1029,au=1030,Gc=1031,Vc=1033,rr=33776,ar=33777,cr=33778,lr=33779,ja=35840,Qa=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,oc=37808,rc=37809,ac=37810,cc=37811,lc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,yc=37821,hr=36492,vc=36494,_c=36495,cu=36283,Mc=36284,wc=36285,Sc=36286,jd=3200,Qd=3201,lu=0,tf=1,fi="",Pe="srgb",As="srgb-linear",mr="linear",_e="srgb",Ki=7680,El=519,ef=512,nf=513,sf=514,hu=515,of=516,rf=517,af=518,cf=519,Al=35044,Cl="300 es",ei=2e3,gr=2001;class zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const io=Math.PI/180,co=180/Math.PI;function Yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Hc(i,t){return(i%t+t)%t}function lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hf(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function uf(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function df(i,t=1){return t-Math.abs(Hc(i,t*2)-t)}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gf(i,t){return i+Math.random()*(t-i)}function xf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(Rl=i);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(i){return i*io}function _f(i){return i*co}function Mf(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),p=r((t-n)/2),g=o((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*g,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bc={DEG2RAD:io,RAD2DEG:co,generateUUID:Yi,clamp:oe,euclideanModulo:Hc,mapLinear:lf,inverseLerp:hf,lerp:so,damp:uf,pingpong:df,smoothstep:ff,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:xf,seededRandom:yf,degToRad:vf,radToDeg:_f,isPowerOfTwo:Mf,ceilPowerOfTwo:wf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:bf,normalize:Qe,denormalize:fs};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,s,o,r,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],g=n[5],m=n[8],x=s[0],f=s[3],d=s[6],_=s[1],v=s[4],y=s[7],T=s[2],A=s[5],C=s[8];return o[0]=r*x+a*_+c*T,o[3]=r*f+a*v+c*A,o[6]=r*d+a*y+c*C,o[1]=l*x+u*_+h*T,o[4]=l*f+u*v+h*A,o[7]=l*d+u*y+h*C,o[2]=p*x+g*_+m*T,o[5]=p*f+g*v+m*A,o[8]=p*d+g*y+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,p=a*c-u*o,g=l*o-r*c,m=e*h+n*p+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=p*x,t[4]=(u*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new ne;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){const i=xr("canvas");return i.style.display="block",i}const zl={};function Li(i){i in zl||(zl[i]=!0,console.warn(i))}function Ef(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===_e&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}const ue=Rf();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=xr("canvas")),$i.width=t.width,$i.height=t.height;const n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ii(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pf=0;class Wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(qr(s[r].image)):o.push(qr(s[r]))}else o=qr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lf=0;class nn extends zs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=pi,s=pi,o=On,r=Gi,a=Ln,c=si,l=nn.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Yi(),this.name="",this.source=new Wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=jh;nn.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],p=c[1],g=c[5],m=c[9],x=c[2],f=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(m+f)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(g+1)/2,T=(d+1)/2,A=(u+p)/4,C=(h+x)/4,R=(m+f)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=A/n,o=C/n):y>T?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=A/s,o=R/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=C/o,s=R/o),this.set(n,s,o,e),this}let _=Math.sqrt((f-m)*(f-m)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(h-x)/_,this.z=(p-u)/_,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class If extends zs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends If{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class du extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const p=o[r+0],g=o[r+1],m=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=g,t[e+2]=m,t[e+3]=x;return}if(h!==x||c!==p||l!==g||u!==m){let f=1-a;const d=c*p+l*g+u*m+h*x,_=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const T=Math.sqrt(v),A=Math.atan2(T,d*_);f=Math.sin(f*A)/T,a=Math.sin(a*A)/T}const y=a*_;if(c=c*f+p*y,l=l*f+g*y,u=u*f+m*y,h=h*f+x*y,f===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],p=o[r+1],g=o[r+2],m=o[r+3];return t[e]=a*m+u*h+c*g-l*p,t[e+1]=c*m+u*p+l*h-a*g,t[e+2]=l*m+u*g+a*p-c*h,t[e+3]=u*m-a*h-c*p-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),p=c(n/2),g=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=p*u*h+l*g*m,this._y=l*g*h-p*u*m,this._z=l*u*m+p*g*h,this._w=l*u*h-p*g*m;break;case"YXZ":this._x=p*u*h+l*g*m,this._y=l*g*h-p*u*m,this._z=l*u*m-p*g*h,this._w=l*u*h+p*g*m;break;case"ZXY":this._x=p*u*h-l*g*m,this._y=l*g*h+p*u*m,this._z=l*u*m+p*g*h,this._w=l*u*h-p*g*m;break;case"ZYX":this._x=p*u*h-l*g*m,this._y=l*g*h+p*u*m,this._z=l*u*m-p*g*h,this._w=l*u*h+p*g*m;break;case"YZX":this._x=p*u*h+l*g*m,this._y=l*g*h+p*u*m,this._z=l*u*m-p*g*h,this._w=l*u*h-p*g*m;break;case"XZY":this._x=p*u*h-l*g*m,this._y=l*g*h-p*u*m,this._z=l*u*m+p*g*h,this._w=l*u*h+p*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-c)*g,this._y=(o-l)*g,this._z=(r-s)*g}else if(n>a&&n>h){const g=2*Math.sqrt(1+n-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(o+l)/g}else if(a>h){const g=2*Math.sqrt(1+a-n-h);this._w=(o-l)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+h-n-a);this._w=(r-s)/g,this._x=(o+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const g=1-e;return this._w=g*r+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=o*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new L,Il=new xi;class xo{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Cn):Cn.fromBufferAttribute(o,r),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),zo.subVectors(this.max,Bs),Ji.subVectors(t.a,Bs),ji.subVectors(t.b,Bs),Qi.subVectors(t.c,Bs),ai.subVectors(ji,Ji),ci.subVectors(Qi,ji),Ti.subVectors(Ji,Qi);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ti.y,Ti.x,0];return!Zr(e,Ji,ji,Qi,zo)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,Ji,ji,Qi,zo))?!1:(Po.crossVectors(ai,ci),e=[Po.x,Po.y,Po.z],Zr(e,Ji,ji,Qi,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new L,new L,new L,new L,new L,new L,new L,new L],Cn=new L,Ro=new xo,Ji=new L,ji=new L,Qi=new L,ai=new L,ci=new L,Ti=new L,Bs=new L,zo=new L,Po=new L,Ei=new L;function Zr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ei.fromArray(i,o);const a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Uf=new xo,ks=new L,Kr=new L;class Rr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Kr)),this.expandByPoint(ks.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new L,$r=new L,Lo=new L,li=new L,Jr=new L,Io=new L,jr=new L;class fu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$r.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),li.copy(this.origin).sub($r);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Lo),a=li.dot(this.direction),c=-li.dot(Lo),l=li.lengthSq(),u=Math.abs(1-r*r);let h,p,g,m;if(u>0)if(h=r*c-a,p=r*a-c,m=o*u,h>=0)if(p>=-m)if(p<=m){const x=1/u;h*=x,p*=x,g=h*(h+r*p+2*a)+p*(r*h+p+2*c)+l}else p=o,h=Math.max(0,-(r*p+a)),g=-h*h+p*(p+2*c)+l;else p=-o,h=Math.max(0,-(r*p+a)),g=-h*h+p*(p+2*c)+l;else p<=-m?(h=Math.max(0,-(-r*o+a)),p=h>0?-o:Math.min(Math.max(-o,-c),o),g=-h*h+p*(p+2*c)+l):p<=m?(h=0,p=Math.min(Math.max(-o,-c),o),g=p*(p+2*c)+l):(h=Math.max(0,-(r*o+a)),p=h>0?o:Math.min(Math.max(-o,-c),o),g=-h*h+p*(p+2*c)+l);else p=r>0?-o:o,h=Math.max(0,-(r*p+a)),g=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($r).addScaledVector(Lo,p),g}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-p.z)*h,c=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,c=(t.min.z-p.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,o){Jr.subVectors(e,t),Io.subVectors(n,t),jr.crossVectors(Jr,Io);let r=this.direction.dot(jr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;li.subVectors(this.origin,t);const c=a*this.direction.dot(Io.crossVectors(li,Io));if(c<0)return null;const l=a*this.direction.dot(Jr.cross(li));if(l<0||c+l>r)return null;const u=-a*li.dot(jr);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(t,e,n,s,o,r,a,c,l,u,h,p,g,m,x,f){Te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,h,p,g,m,x,f)}set(t,e,n,s,o,r,a,c,l,u,h,p,g,m,x,f){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=g,d[7]=m,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),o=1/ts.setFromMatrixColumn(t,1).length(),r=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const p=r*u,g=r*h,m=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=g+m*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=m+g*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*u,g=c*h,m=l*u,x=l*h;e[0]=p+x*a,e[4]=m*a-g,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=g*a-m,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*u,g=c*h,m=l*u,x=l*h;e[0]=p-x*a,e[4]=-r*h,e[8]=m+g*a,e[1]=g+m*a,e[5]=r*u,e[9]=x-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*u,g=r*h,m=a*u,x=a*h;e[0]=c*u,e[4]=m*l-g,e[8]=p*l+x,e[1]=c*h,e[5]=x*l+p,e[9]=g*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*u,e[4]=x-p*h,e[8]=m*h+g,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*h+m,e[10]=p-x*h}else if(t.order==="XZY"){const p=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=p*h+x,e[5]=r*u,e[9]=g*h-m,e[2]=m*h-g,e[6]=a*u,e[10]=x*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Ff)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),hi.crossVectors(n,fn),hi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),hi.crossVectors(n,fn)),hi.normalize(),Do.crossVectors(fn,hi),s[0]=hi.x,s[4]=Do.x,s[8]=fn.x,s[1]=hi.y,s[5]=Do.y,s[9]=fn.y,s[2]=hi.z,s[6]=Do.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],g=n[13],m=n[2],x=n[6],f=n[10],d=n[14],_=n[3],v=n[7],y=n[11],T=n[15],A=s[0],C=s[4],R=s[8],b=s[12],S=s[1],z=s[5],N=s[9],I=s[13],W=s[2],B=s[6],q=s[10],Q=s[14],F=s[3],G=s[7],$=s[11],et=s[15];return o[0]=r*A+a*S+c*W+l*F,o[4]=r*C+a*z+c*B+l*G,o[8]=r*R+a*N+c*q+l*$,o[12]=r*b+a*I+c*Q+l*et,o[1]=u*A+h*S+p*W+g*F,o[5]=u*C+h*z+p*B+g*G,o[9]=u*R+h*N+p*q+g*$,o[13]=u*b+h*I+p*Q+g*et,o[2]=m*A+x*S+f*W+d*F,o[6]=m*C+x*z+f*B+d*G,o[10]=m*R+x*N+f*q+d*$,o[14]=m*b+x*I+f*Q+d*et,o[3]=_*A+v*S+y*W+T*F,o[7]=_*C+v*z+y*B+T*G,o[11]=_*R+v*N+y*q+T*$,o[15]=_*b+v*I+y*Q+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],p=t[10],g=t[14],m=t[3],x=t[7],f=t[11],d=t[15];return m*(+o*c*h-s*l*h-o*a*p+n*l*p+s*a*g-n*c*g)+x*(+e*c*g-e*l*p+o*r*p-s*r*g+s*l*u-o*c*u)+f*(+e*l*h-e*a*g-o*r*h+n*r*g+o*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*p+s*r*h-n*r*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],p=t[10],g=t[11],m=t[12],x=t[13],f=t[14],d=t[15],_=h*f*l-x*p*l+x*c*g-a*f*g-h*c*d+a*p*d,v=m*p*l-u*f*l-m*c*g+r*f*g+u*c*d-r*p*d,y=u*x*l-m*h*l+m*a*g-r*x*g-u*a*d+r*h*d,T=m*h*c-u*x*c-m*a*p+r*x*p+u*a*f-r*h*f,A=e*_+n*v+s*y+o*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=_*C,t[1]=(x*p*o-h*f*o-x*s*g+n*f*g+h*s*d-n*p*d)*C,t[2]=(a*f*o-x*c*o+x*s*l-n*f*l-a*s*d+n*c*d)*C,t[3]=(h*c*o-a*p*o-h*s*l+n*p*l+a*s*g-n*c*g)*C,t[4]=v*C,t[5]=(u*f*o-m*p*o+m*s*g-e*f*g-u*s*d+e*p*d)*C,t[6]=(m*c*o-r*f*o-m*s*l+e*f*l+r*s*d-e*c*d)*C,t[7]=(r*p*o-u*c*o+u*s*l-e*p*l-r*s*g+e*c*g)*C,t[8]=y*C,t[9]=(m*h*o-u*x*o-m*n*g+e*x*g+u*n*d-e*h*d)*C,t[10]=(r*x*o-m*a*o+m*n*l-e*x*l-r*n*d+e*a*d)*C,t[11]=(u*a*o-r*h*o-u*n*l+e*h*l+r*n*g-e*a*g)*C,t[12]=T*C,t[13]=(u*x*s-m*h*s+m*n*p-e*x*p-u*n*f+e*h*f)*C,t[14]=(m*a*s-r*x*s-m*n*c+e*x*c+r*n*f-e*a*f)*C,t[15]=(r*h*s-u*a*s+u*n*c-e*h*c-r*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,p=o*l,g=o*u,m=o*h,x=r*u,f=r*h,d=a*h,_=c*l,v=c*u,y=c*h,T=n.x,A=n.y,C=n.z;return s[0]=(1-(x+d))*T,s[1]=(g+y)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(g-y)*A,s[5]=(1-(p+d))*A,s[6]=(f+_)*A,s[7]=0,s[8]=(m+v)*C,s[9]=(f-_)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ts.set(s[0],s[1],s[2]).length();const r=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const l=1/o,u=1/r,h=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ei){const c=this.elements,l=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s);let g,m;if(a===ei)g=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===gr)g=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ei){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(r-o),p=(e+t)*l,g=(n+s)*u;let m,x;if(a===ei)m=(r+o)*h,x=-2*h;else if(a===gr)m=o*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ts=new L,Rn=new Te,Nf=new L(0,0,0),Ff=new L(1,1,1),hi=new L,Do=new L,fn=new L,Dl=new Te,Ul=new xi;class Gn{constructor(t=0,e=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class pu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Of=0;const Nl=new L,es=new xi,Zn=new Te,Uo=new L,Gs=new L,Bf=new L,kf=new xi,Fl=new L(1,0,0),Ol=new L(0,1,0),Bl=new L(0,0,1),kl={type:"added"},Gf={type:"removed"},ns={type:"childadded",child:null},Qr={type:"childremoved",child:null};class We extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new L,e=new Gn,n=new xi,s=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ne}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Gs,Uo,this.up):Zn.lookAt(Uo,Gs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Zn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),g=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new L,Kn=new L,ta=new L,$n=new L,is=new L,ss=new L,Gl=new L,ea=new L,na=new L,ia=new L,sa=new Me,oa=new Me,ra=new Me;class Pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){zn.subVectors(s,e),Kn.subVectors(n,e),ta.subVectors(t,e);const r=zn.dot(zn),a=zn.dot(Kn),c=zn.dot(ta),l=Kn.dot(Kn),u=Kn.dot(ta),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const p=1/h,g=(l*c-a*u)*p,m=(r*u-a*c)*p;return o.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,$n.x),c.addScaledVector(r,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return sa.setScalar(0),oa.setScalar(0),ra.setScalar(0),sa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),ra.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(sa,o.x),r.addScaledVector(oa,o.y),r.addScaledVector(ra,o.z),r}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),Kn.subVectors(t,e),zn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),zn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;is.subVectors(s,n),ss.subVectors(o,n),ea.subVectors(t,n);const c=is.dot(ea),l=ss.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const u=is.dot(na),h=ss.dot(na);if(u>=0&&h<=u)return e.copy(s);const p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(is,r);ia.subVectors(t,o);const g=is.dot(ia),m=ss.dot(ia);if(m>=0&&g<=m)return e.copy(o);const x=g*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ss,a);const f=u*m-g*h;if(f<=0&&h-u>=0&&g-m>=0)return Gl.subVectors(o,s),a=(h-u)/(h-u+(g-m)),e.copy(s).addScaledVector(Gl,a);const d=1/(f+x+p);return r=x*d,a=p*d,e.copy(n).addScaledVector(is,r).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},No={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Hc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=aa(r,o,t+1/3),this.g=aa(r,o,t),this.b=aa(r,o,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ue.fromWorkingColorSpace($e.copy(this),t),Math.round(oe($e.r*255,0,255))*65536+Math.round(oe($e.g*255,0,255))*256+Math.round(oe($e.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,o=$e.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Pe){ue.fromWorkingColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(No);const n=so(ui.h,No.h,e),s=so(ui.s,No.s,e),o=so(ui.l,No.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Vt;Vt.NAMES=mu;let Vf=0;class Ps extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=xs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Ga,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class te extends Ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new L,Fo=new yt;let Hf=0;class bn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),o=Qe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}}class gu extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xu extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wf=0;const wn=new Te,ca=new We,os=new L,pn=new xo,Vs=new xo,Ve=new L;class qe extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?xu:gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ne().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];pn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(pn.min,Vs.min),pn.expandByPoint(Ve),Ve.addVectors(pn.max,Vs.max),pn.expandByPoint(Ve)):(pn.expandByPoint(Vs.min),pn.expandByPoint(Vs.max))}pn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ve.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ve.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),Ve.add(os)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,u=new L,h=new L,p=new yt,g=new yt,m=new yt,x=new L,f=new L;function d(R,b,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),p.fromBufferAttribute(o,R),g.fromBufferAttribute(o,b),m.fromBufferAttribute(o,S),u.sub(l),h.sub(l),g.sub(p),m.sub(p);const z=1/(g.x*m.y-m.x*g.y);isFinite(z)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-g.y).multiplyScalar(z),f.copy(h).multiplyScalar(g.x).addScaledVector(u,-m.x).multiplyScalar(z),a[R].add(x),a[b].add(x),a[S].add(x),c[R].add(f),c[b].add(f),c[S].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){const S=_[R],z=S.start,N=S.count;for(let I=z,W=z+N;I<W;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const v=new L,y=new L,T=new L,A=new L;function C(R){T.fromBufferAttribute(s,R),A.copy(T);const b=a[R];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);const z=y.dot(c[R])<0?-1:1;r.setXYZW(R,v.x,v.y,v.z,z)}for(let R=0,b=_.length;R<b;++R){const S=_[R],z=S.start,N=S.count;for(let I=z,W=z+N;I<W;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let p=0,g=t.count;p<g;p+=3){const m=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u);let g=0,m=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*u;for(let d=0;d<u;d++)p[m++]=l[g++]}return new bn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const p=l[u],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){const g=l[h];u.push(g.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let p=0,g=h.length;p<g;p++)u.push(h[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new Te,Ai=new fu,Oo=new Rr,Hl=new L,Bo=new L,ko=new L,Go=new L,la=new L,Vo=new L,Wl=new L,Ho=new L;class D extends We{constructor(t=new qe,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Vo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(la.fromBufferAttribute(h,t),r?Vo.addScaledVector(la,u):Vo.addScaledVector(la.sub(e),u))}e.add(Vo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(o),Ai.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Oo,Hl)===null||Ai.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Vl.copy(o).invert(),Ai.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,p=o.groups,g=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){const f=p[m],d=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,T=v;y<T;y+=3){const A=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);s=Wo(this,d,t,n,l,u,h,A,C,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let f=m,d=x;f<d;f+=3){const _=a.getX(f),v=a.getX(f+1),y=a.getX(f+2);s=Wo(this,r,t,n,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){const f=p[m],d=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,T=v;y<T;y+=3){const A=y,C=y+1,R=y+2;s=Wo(this,d,t,n,l,u,h,A,C,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let f=m,d=x;f<d;f+=3){const _=f,v=f+1,y=f+2;s=Wo(this,r,t,n,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Xf(i,t,e,n,s,o,r,a){let c;if(t.side===en?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===wi,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:i}}function Wo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Bo),i.getVertexPosition(c,ko),i.getVertexPosition(l,Go);const u=Xf(i,t,e,n,Bo,ko,Go,Wl);if(u){const h=new L;Pn.getBarycoord(Wl,Bo,ko,Go,h),s&&(u.uv=Pn.getInterpolatedAttribute(s,a,c,l,h,new yt)),o&&(u.uv1=Pn.getInterpolatedAttribute(o,a,c,l,h,new yt)),r&&(u.normal=Pn.getInterpolatedAttribute(r,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new L,materialIndex:0};Pn.getNormal(Bo,ko,Go,p.normal),u.face=p,u.barycoord=h}return u}class Dt extends qe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let p=0,g=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function m(x,f,d,_,v,y,T,A,C,R,b){const S=y/C,z=T/R,N=y/2,I=T/2,W=A/2,B=C+1,q=R+1;let Q=0,F=0;const G=new L;for(let $=0;$<q;$++){const et=$*z-I;for(let rt=0;rt<B;rt++){const st=rt*S-N;G[x]=st*_,G[f]=et*v,G[d]=W,l.push(G.x,G.y,G.z),G[x]=0,G[f]=0,G[d]=A>0?1:-1,u.push(G.x,G.y,G.z),h.push(rt/C),h.push(1-$/R),Q+=1}}for(let $=0;$<R;$++)for(let et=0;et<C;et++){const rt=p+et+B*$,st=p+et+B*($+1),X=p+(et+1)+B*($+1),tt=p+(et+1)+B*$;c.push(rt,st,tt),c.push(st,X,tt),F+=6}a.addGroup(g,F,b),g+=F,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function qf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Yf={clone:Cs,merge:tn};var Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vu extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new L,Xl=new yt,ql=new yt;class mn extends vu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,ql),e.subVectors(ql,Xl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,as=1;class $f extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(rs,as,t,e);s.layers=this.layers,this.add(s);const o=new mn(rs,as,t,e);o.layers=this.layers,this.add(o);const r=new mn(rs,as,t,e);r.layers=this.layers,this.add(r);const a=new mn(rs,as,t,e);a.layers=this.layers,this.add(a);const c=new mn(rs,as,t,e);c.layers=this.layers,this.add(c);const l=new mn(rs,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class _u extends nn{constructor(t,e,n,s,o,r,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jf extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _u(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),o=new Vn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:mi});o.uniforms.tEquirect.value=e;const r=new D(s,o),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=On),new $f(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class wt extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jf={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),d=this._getHandJoint(l,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),g=.02,m=.005;l.inputState.pinching&&p>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new Xc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qf extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ua=new L,tp=new L,ep=new ne;class Ii{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ua.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ep.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Rr,Xo=new L;class qc{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,o=new Ii,r=new Ii){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],p=s[7],g=s[8],m=s[9],x=s[10],f=s[11],d=s[12],_=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-o,p-l,f-g,y-d).normalize(),n[1].setComponents(c+o,p+l,f+g,y+d).normalize(),n[2].setComponents(c+r,p+u,f+m,y+_).normalize(),n[3].setComponents(c-r,p-u,f-m,y-_).normalize(),n[4].setComponents(c-a,p-h,f-x,y-v).normalize(),e===ei)n[5].setComponents(c+a,p+h,f+x,y+v).normalize();else if(e===gr)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yc extends Ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yr=new L,vr=new L,Yl=new Te,Hs=new fu,qo=new Rr,da=new L,Zl=new L;class Mu extends We{constructor(t=new qe,e=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)yr.fromBufferAttribute(e,s-1),vr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yr.distanceTo(vr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=o,t.ray.intersectsSphere(qo)===!1)return;Yl.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(Yl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const g=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const d=u.getX(x),_=u.getX(x+1),v=Yo(this,t,Hs,c,d,_,x);v&&e.push(v)}if(this.isLineLoop){const x=u.getX(m-1),f=u.getX(g),d=Yo(this,t,Hs,c,x,f,m-1);d&&e.push(d)}}else{const g=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const d=Yo(this,t,Hs,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){const x=Yo(this,t,Hs,c,m-1,g,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Yo(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,s),vr.fromBufferAttribute(a,o),e.distanceSqToSegment(yr,vr,da,Zl)>n)return;da.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(da);if(!(l<t.near||l>t.far))return{distance:l,point:Zl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Kl=new L,$l=new L;class np extends Mu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Kl.fromBufferAttribute(e,s),$l.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kl.distanceTo($l);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yn extends nn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends nn{constructor(t,e,n,s,o,r,a,c,l,u=ys){if(u!==ys&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ys&&(n=Hi),n===void 0&&u===Es&&(n=Ts),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],p=n[s+1]-u,g=(r-u)/p;return(s+g)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new yt:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],o=[],r=[],a=new L,c=new Te;for(let g=0;g<=t;g++){const m=g/t;s[g]=this.getTangentAt(m,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let g=1;g<=t;g++){if(o[g]=o[g-1].clone(),r[g]=r[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(oe(s[g-1].dot(s[g]),-1,1));o[g].applyMatrix4(c.makeRotationAxis(a,m))}r[g].crossVectors(s[g],o[g])}if(e===!0){let g=Math.acos(oe(o[0].dot(o[t]),-1,1));g/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(g=-g);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],g*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zc extends Wn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*u-g*h+this.aX,l=p*h+g*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends Zc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Kc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let p=(r-o)/l-(a-o)/(l+u)+(a-r)/u,g=(a-r)/u-(c-r)/(u+h)+(c-a)/h;p*=u,g*=u,s(r,a,p,g)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Zo=new L,fa=new Kc,pa=new Kc,ma=new Kc;class sp extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(Zo.subVectors(s[0],s[1]).add(s[0]),l=Zo);const h=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Zo.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),g),x=Math.pow(h.distanceToSquared(p),g),f=Math.pow(p.distanceToSquared(u),g);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),fa.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,m,x,f),pa.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,m,x,f),ma.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,m,x,f)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),pa.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),ma.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(fa.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function op(i,t){const e=1-i;return e*e*t}function rp(i,t){return 2*(1-i)*i*t}function ap(i,t){return i*i*t}function oo(i,t,e,n){return op(i,t)+rp(i,e)+ap(i,n)}function cp(i,t){const e=1-i;return e*e*e*t}function lp(i,t){const e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function up(i,t){return i*i*i*t}function ro(i,t,e,n,s){return cp(i,t)+lp(i,e)+hp(i,n)+up(i,s)}class Su extends Wn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ro(t,s.x,o.x,r.x,a.x),ro(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dp extends Wn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ro(t,s.x,o.x,r.x,a.x),ro(t,s.y,o.y,r.y,a.y),ro(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bu extends Wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fp extends Wn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends Wn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(oo(t,s.x,o.x,r.x),oo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends Wn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(oo(t,s.x,o.x,r.x),oo(t,s.y,o.y,r.y),oo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eu extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Jl(a,c.x,l.x,u.x,h.x),Jl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var Tc=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:sp,CubicBezierCurve:Su,CubicBezierCurve3:dp,EllipseCurve:Zc,LineCurve:bu,LineCurve3:fp,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:pp,SplineCurve:Eu});class mp extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}}class _r extends mp{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bu(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Tu(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Su(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Eu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Zc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class kn extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new L,u=new yt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){const g=n+h/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends qe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],p=[],g=[];let m=0;const x=[],f=n/2;let d=0;_(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(p,3)),this.setAttribute("uv",new fe(g,2));function _(){const y=new L,T=new L;let A=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const b=[],S=R/o,z=S*(e-t)+t;for(let N=0;N<=s;N++){const I=N/s,W=I*c+a,B=Math.sin(W),q=Math.cos(W);T.x=z*B,T.y=-S*n+f,T.z=z*q,h.push(T.x,T.y,T.z),y.set(B,C,q).normalize(),p.push(y.x,y.y,y.z),g.push(I,1-S),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<o;b++){const S=x[b][R],z=x[b+1][R],N=x[b+1][R+1],I=x[b][R+1];(t>0||b!==0)&&(u.push(S,z,I),A+=3),(e>0||b!==o-1)&&(u.push(z,N,I),A+=3)}l.addGroup(d,A,0),d+=A}function v(y){const T=m,A=new yt,C=new L;let R=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,f*S,0),p.push(0,S,0),g.push(.5,.5),m++;const z=m;for(let N=0;N<=s;N++){const W=N/s*c+a,B=Math.cos(W),q=Math.sin(W);C.x=b*q,C.y=f*S,C.z=b*B,h.push(C.x,C.y,C.z),p.push(0,S,0),A.x=B*.5+.5,A.y=q*.5*S+.5,g.push(A.x,A.y),m++}for(let N=0;N<s;N++){const I=T+N,W=z+N;y===!0?u.push(W,W+1,I):u.push(W+1,W,I),R+=3}l.addGroup(d,R,y===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class on extends Wt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new on(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(o.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new L,y=new L,T=new L;for(let A=0;A<e.length;A+=3)g(e[A+0],v),g(e[A+1],y),g(e[A+2],T),c(v,y,T,_)}function c(_,v,y,T){const A=T+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const b=_.clone().lerp(y,R/A),S=v.clone().lerp(y,R/A),z=A-R;for(let N=0;N<=z;N++)N===0&&R===A?C[R][N]=b:C[R][N]=b.clone().lerp(S,N/z)}for(let R=0;R<A;R++)for(let b=0;b<2*(A-R)-1;b++){const S=Math.floor(b/2);b%2===0?(p(C[R][S+1]),p(C[R+1][S]),p(C[R][S])):(p(C[R][S+1]),p(C[R+1][S+1]),p(C[R+1][S]))}}function l(_){const v=new L;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(_),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function u(){const _=new L;for(let v=0;v<o.length;v+=3){_.x=o[v+0],_.y=o[v+1],_.z=o[v+2];const y=f(_)/2/Math.PI+.5,T=d(_)/Math.PI+.5;r.push(y,1-T)}m(),h()}function h(){for(let _=0;_<r.length;_+=6){const v=r[_+0],y=r[_+2],T=r[_+4],A=Math.max(v,y,T),C=Math.min(v,y,T);A>.9&&C<.1&&(v<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function p(_){o.push(_.x,_.y,_.z)}function g(_,v){const y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){const _=new L,v=new L,y=new L,T=new L,A=new yt,C=new yt,R=new yt;for(let b=0,S=0;b<o.length;b+=9,S+=6){_.set(o[b+0],o[b+1],o[b+2]),v.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),A.set(r[S+0],r[S+1]),C.set(r[S+2],r[S+3]),R.set(r[S+4],r[S+5]),T.copy(_).add(v).add(y).divideScalar(3);const z=f(T);x(A,S+0,_,z),x(C,S+2,v,z),x(R,S+4,y,z)}}function x(_,v,y,T){T<0&&_.x===1&&(r[v]=_.x-1),y.x===0&&y.z===0&&(r[v]=T/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.vertices,t.indices,t.radius,t.details)}}class Ls extends yo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ls(t.radius,t.detail)}}class Is extends _r{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new _r().fromJSON(s))}return this}}class gp{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=Au(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,u,h,p,g,m;if(s&&(r=Mp(t,e,r,n)),t.length>80*n){c=u=t[0],l=h=t[1];for(let x=n;x<o;x+=n)p=t[x],g=t[x+1],p<c&&(c=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g);m=Math.max(u-c,h-l),m=m!==0?32767/m:0}return lo(r,a,n,c,l,m,0),a}}function Au(i,t,e,n,s){let o,r;if(s===Lp(i,t,e,n)>0)for(o=t;o<e;o+=n)r=jl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=jl(o,i[o],i[o+1],r);return r&&zr(r,r.next)&&(uo(r),r=r.next),r}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Ep(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?yp(i,n,s,o):xp(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=vp(Xi(i),t,e),lo(i,t,e,n,s,o,2)):r===2&&_p(i,t,e,n,s,o):lo(Xi(i),t,e,n,s,o,1);break}}}function xp(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,g=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=p&&m.y>=h&&m.y<=g&&ps(s,a,o,c,r,l,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yp(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ce(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,p=r.y,g=a<c?a<l?a:l:c<l?c:l,m=u<h?u<p?u:p:h<p?h:p,x=a>c?a>l?a:l:c>l?c:l,f=u>h?u>p?u:p:h>p?h:p,d=Ec(g,m,t,e,n),_=Ec(x,f,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=d&&y&&y.z<=_;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&ps(a,u,c,h,l,p,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&ps(a,u,c,h,l,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=d;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&ps(a,u,c,h,l,p,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&ps(a,u,c,h,l,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vp(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!zr(s,o)&&Cu(s,n,n.next,o)&&ho(s,o)&&ho(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),uo(n),uo(n.next),n=i=o),n=n.next}while(n!==i);return Xi(n)}function _p(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Rp(r,a)){let c=Ru(r,a);r=Xi(r,r.next),c=Xi(c,c.next),lo(r,t,e,n,s,o,0),lo(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Mp(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Au(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Cp(l));for(s.sort(wp),o=0;o<s.length;o++)e=Sp(s[o],e);return e}function wp(i,t){return i.x-t.x}function Sp(i,t){const e=bp(i,t);if(!e)return t;const n=Ru(e,i);return Xi(n,n.next),Xi(e,e.next)}function bp(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&ps(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ho(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Tp(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Tp(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Ep(i,t,e,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Ec(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ps(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zp(i,t)&&(ho(i,t)&&ho(t,i)&&Pp(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||zr(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Cu(i,t,e,n){const s=$o(Ce(i,t,e)),o=$o(Ce(i,t,n)),r=$o(Ce(e,n,i)),a=$o(Ce(e,n,t));return!!(s!==o&&r!==a||s===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||r===0&&Ko(e,i,n)||a===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Pp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ru(i,t){const e=new Ac(i.i,i.x,i.y),n=new Ac(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function jl(i,t,e,n){const s=new Ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lp(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class yi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return yi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Ql(t),th(n,t);let r=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,th(n,e[c]);const a=gp.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vo extends qe{constructor(t=new Is([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:g-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ip;let v,y=!1,T,A,C,R;d&&(v=d.getSpacedPoints(u),y=!0,p=!1,T=d.computeFrenetFrames(u,!1),A=new L,C=new L,R=new L),p||(f=0,g=0,m=0,x=0);const b=a.extractPoints(l);let S=b.shape;const z=b.holes;if(!yi.isClockWise(S)){S=S.reverse();for(let lt=0,ht=z.length;lt<ht;lt++){const P=z[lt];yi.isClockWise(P)&&(z[lt]=P.reverse())}}const I=yi.triangulateShape(S,z),W=S;for(let lt=0,ht=z.length;lt<ht;lt++){const P=z[lt];S=S.concat(P)}function B(lt,ht,P){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ht,P)}const q=S.length,Q=I.length;function F(lt,ht,P){let Nt,pt,zt;const xt=lt.x-ht.x,Ht=lt.y-ht.y,bt=P.x-lt.x,M=P.y-lt.y,w=xt*xt+Ht*Ht,U=xt*M-Ht*bt;if(Math.abs(U)>Number.EPSILON){const Y=Math.sqrt(w),ot=Math.sqrt(bt*bt+M*M),H=ht.x-Ht/Y,J=ht.y+xt/Y,dt=P.x-M/ot,vt=P.y+bt/ot,Gt=((dt-H)*M-(vt-J)*bt)/(xt*M-Ht*bt);Nt=H+xt*Gt-lt.x,pt=J+Ht*Gt-lt.y;const ft=Nt*Nt+pt*pt;if(ft<=2)return new yt(Nt,pt);zt=Math.sqrt(ft/2)}else{let Y=!1;xt>Number.EPSILON?bt>Number.EPSILON&&(Y=!0):xt<-Number.EPSILON?bt<-Number.EPSILON&&(Y=!0):Math.sign(Ht)===Math.sign(M)&&(Y=!0),Y?(Nt=-Ht,pt=xt,zt=Math.sqrt(w)):(Nt=xt,pt=Ht,zt=Math.sqrt(w/2))}return new yt(Nt/zt,pt/zt)}const G=[];for(let lt=0,ht=W.length,P=ht-1,Nt=lt+1;lt<ht;lt++,P++,Nt++)P===ht&&(P=0),Nt===ht&&(Nt=0),G[lt]=F(W[lt],W[P],W[Nt]);const $=[];let et,rt=G.concat();for(let lt=0,ht=z.length;lt<ht;lt++){const P=z[lt];et=[];for(let Nt=0,pt=P.length,zt=pt-1,xt=Nt+1;Nt<pt;Nt++,zt++,xt++)zt===pt&&(zt=0),xt===pt&&(xt=0),et[Nt]=F(P[Nt],P[zt],P[xt]);$.push(et),rt=rt.concat(et)}for(let lt=0;lt<f;lt++){const ht=lt/f,P=g*Math.cos(ht*Math.PI/2),Nt=m*Math.sin(ht*Math.PI/2)+x;for(let pt=0,zt=W.length;pt<zt;pt++){const xt=B(W[pt],G[pt],Nt);j(xt.x,xt.y,-P)}for(let pt=0,zt=z.length;pt<zt;pt++){const xt=z[pt];et=$[pt];for(let Ht=0,bt=xt.length;Ht<bt;Ht++){const M=B(xt[Ht],et[Ht],Nt);j(M.x,M.y,-P)}}}const st=m+x;for(let lt=0;lt<q;lt++){const ht=p?B(S[lt],rt[lt],st):S[lt];y?(C.copy(T.normals[0]).multiplyScalar(ht.x),A.copy(T.binormals[0]).multiplyScalar(ht.y),R.copy(v[0]).add(C).add(A),j(R.x,R.y,R.z)):j(ht.x,ht.y,0)}for(let lt=1;lt<=u;lt++)for(let ht=0;ht<q;ht++){const P=p?B(S[ht],rt[ht],st):S[ht];y?(C.copy(T.normals[lt]).multiplyScalar(P.x),A.copy(T.binormals[lt]).multiplyScalar(P.y),R.copy(v[lt]).add(C).add(A),j(R.x,R.y,R.z)):j(P.x,P.y,h/u*lt)}for(let lt=f-1;lt>=0;lt--){const ht=lt/f,P=g*Math.cos(ht*Math.PI/2),Nt=m*Math.sin(ht*Math.PI/2)+x;for(let pt=0,zt=W.length;pt<zt;pt++){const xt=B(W[pt],G[pt],Nt);j(xt.x,xt.y,h+P)}for(let pt=0,zt=z.length;pt<zt;pt++){const xt=z[pt];et=$[pt];for(let Ht=0,bt=xt.length;Ht<bt;Ht++){const M=B(xt[Ht],et[Ht],Nt);y?j(M.x,M.y+v[u-1].y,v[u-1].x+P):j(M.x,M.y,h+P)}}}X(),tt();function X(){const lt=s.length/3;if(p){let ht=0,P=q*ht;for(let Nt=0;Nt<Q;Nt++){const pt=I[Nt];gt(pt[2]+P,pt[1]+P,pt[0]+P)}ht=u+f*2,P=q*ht;for(let Nt=0;Nt<Q;Nt++){const pt=I[Nt];gt(pt[0]+P,pt[1]+P,pt[2]+P)}}else{for(let ht=0;ht<Q;ht++){const P=I[ht];gt(P[2],P[1],P[0])}for(let ht=0;ht<Q;ht++){const P=I[ht];gt(P[0]+q*u,P[1]+q*u,P[2]+q*u)}}n.addGroup(lt,s.length/3-lt,0)}function tt(){const lt=s.length/3;let ht=0;at(W,ht),ht+=W.length;for(let P=0,Nt=z.length;P<Nt;P++){const pt=z[P];at(pt,ht),ht+=pt.length}n.addGroup(lt,s.length/3-lt,1)}function at(lt,ht){let P=lt.length;for(;--P>=0;){const Nt=P;let pt=P-1;pt<0&&(pt=lt.length-1);for(let zt=0,xt=u+f*2;zt<xt;zt++){const Ht=q*zt,bt=q*(zt+1),M=ht+Nt+Ht,w=ht+pt+Ht,U=ht+pt+bt,Y=ht+Nt+bt;Bt(M,w,U,Y)}}}function j(lt,ht,P){c.push(lt),c.push(ht),c.push(P)}function gt(lt,ht,P){St(lt),St(ht),St(P);const Nt=s.length/3,pt=_.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);Kt(pt[0]),Kt(pt[1]),Kt(pt[2])}function Bt(lt,ht,P,Nt){St(lt),St(ht),St(Nt),St(ht),St(P),St(Nt);const pt=s.length/3,zt=_.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Kt(zt[0]),Kt(zt[1]),Kt(zt[3]),Kt(zt[1]),Kt(zt[2]),Kt(zt[3])}function St(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function Kt(lt){o.push(lt.x),o.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dp(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new vo(n,t.options)}}const Ip={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new yt(o,r),new yt(a,c),new yt(l,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[s*3],g=t[s*3+1],m=t[s*3+2],x=t[o*3],f=t[o*3+1],d=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new yt(r,1-c),new yt(l,1-h),new yt(p,1-m),new yt(x,1-d)]:[new yt(a,1-c),new yt(u,1-h),new yt(g,1-m),new yt(f,1-d)]}};function Dp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class _o extends yo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _o(t.radius,t.detail)}}class Tn extends yo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tn(t.radius,t.detail)}}class Un extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,p=e/c,g=[],m=[],x=[],f=[];for(let d=0;d<u;d++){const _=d*p-r;for(let v=0;v<l;v++){const y=v*h-o;m.push(y,-_,0),x.push(0,0,1),f.push(v/a),f.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const v=_+l*d,y=_+l*(d+1),T=_+1+l*(d+1),A=_+1+l*d;g.push(v,y,A),g.push(y,T,A)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class rn extends qe{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const p=(e-t)/s,g=new L,m=new yt;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){const d=o+f/n*r;g.x=h*Math.cos(d),g.y=h*Math.sin(d),c.push(g.x,g.y,g.z),l.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,u.push(m.x,m.y)}h+=p}for(let x=0;x<s;x++){const f=x*(n+1);for(let d=0;d<n;d++){const _=d+f,v=_,y=_+n+1,T=_+n+2,A=_+1;a.push(v,y,A),a.push(y,T,A)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $c extends qe{constructor(t=new Is([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(r,2));function l(u){const h=s.length/3,p=u.extractPoints(e);let g=p.shape;const m=p.holes;yi.isClockWise(g)===!1&&(g=g.reverse());for(let f=0,d=m.length;f<d;f++){const _=m[f];yi.isClockWise(_)===!0&&(m[f]=_.reverse())}const x=yi.triangulateShape(g,m);for(let f=0,d=m.length;f<d;f++){const _=m[f];g=g.concat(_)}for(let f=0,d=g.length;f<d;f++){const _=g[f];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let f=0,d=x.length;f<d;f++){const _=x[f],v=_[0]+h,y=_[1]+h,T=_[2]+h;n.push(v,y,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Up(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new $c(n,t.curveSegments)}}function Up(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Se extends qe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new L,p=new L,g=[],m=[],x=[],f=[];for(let d=0;d<=n;d++){const _=[],v=d/n;let y=0;d===0&&r===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(s+A*o)*Math.sin(r+v*a),h.y=t*Math.cos(r+v*a),h.z=t*Math.sin(s+A*o)*Math.sin(r+v*a),m.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),f.push(A+y,1-v),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const v=u[d][_+1],y=u[d][_],T=u[d+1][_],A=u[d+1][_+1];(d!==0||r>0)&&g.push(v,y,A),(d!==n-1||c<Math.PI)&&g.push(y,T,A)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ee extends qe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new L,h=new L,p=new L;for(let g=0;g<=n;g++)for(let m=0;m<=s;m++){const x=m/s*o,f=g/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(x),h.y=(t+e*Math.cos(f))*Math.sin(x),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,f=(s+1)*(g-1)+m-1,d=(s+1)*(g-1)+m,_=(s+1)*g+m;r.push(x,f,_),r.push(f,d,_)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ut extends Ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Np extends Ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fp extends Ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Jc extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Op extends Jc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new Te,eh=new L,nh=new L;class zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ih=new Te,Ws=new L,xa=new L;class Bp extends zu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih)}}class jc extends Jc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pu extends vu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class kp extends zu{constructor(){super(new Pu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends Jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gp extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function oh(i,t,e,n){const s=Vp(n);switch(e){case nu:return i*t;case su:return i*t;case ou:return i*t*2;case ru:return i*t/s.components*s.byteLength;case kc:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(i,16)*Math.max(t,8)/4;case ja:case tc:return Math.max(i,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hr:case vc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case si:case Qh:return{byteLength:1,components:1};case ao:case tu:case go:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case Hi:case Fc:case ti:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Hp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((g,m)=>g.start-m.start);let p=0;for(let g=1;g<h.length;g++){const m=h[p],x=h[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,h[p]=x)}h.length=p+1;for(let g=0,m=h.length;g<m;g++){const x=h[g];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,V0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:Kp,aomap_fragment:$p,aomap_pars_fragment:Jp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:t0,beginnormal_vertex:e0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:c0,color_fragment:l0,color_pars_fragment:h0,color_pars_vertex:u0,color_vertex:d0,common:f0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:y0,emissivemap_pars_fragment:v0,colorspace_fragment:_0,colorspace_pars_fragment:M0,envmap_fragment:w0,envmap_common_pars_fragment:S0,envmap_pars_fragment:b0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:N0,envmap_vertex:E0,fog_vertex:A0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:z0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:L0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:F0,lights_toon_pars_fragment:O0,lights_phong_fragment:B0,lights_phong_pars_fragment:k0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:K0,map_fragment:$0,map_pars_fragment:J0,map_particle_fragment:j0,map_particle_pars_fragment:Q0,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:om,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:_m,dithering_fragment:Mm,dithering_pars_fragment:wm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Em,shadowmap_vertex:Am,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:zm,skinning_vertex:Pm,skinnormal_vertex:Lm,specularmap_fragment:Im,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:km,uv_vertex:Gm,worldpos_vertex:Vm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:Km,depth_frag:$m,distanceRGBA_vert:Jm,distanceRGBA_frag:jm,equirect_vert:Qm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:og,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:yg,shadow_vert:vg,shadow_frag:_g,sprite_vert:Mg,sprite_frag:wg},Tt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Fn={basic:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:tn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:tn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:tn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:tn([Tt.lights,Tt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Fn.physical={uniforms:tn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Jo={r:0,b:0,g:0},Ri=new Gn,Sg=new Te;function bg(i,t,e,n,s,o,r){const a=new Vt(0);let c=o===!0?0:1,l,u,h=null,p=0,g=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const T=m(v);T===null?d(a,c):T&&T.isColor&&(d(T,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,y){const T=m(y);T&&(T.isCubeTexture||T.mapping===Cr)?(u===void 0&&(u=new D(new Dt(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Cs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ri.copy(y.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Ri)),u.material.toneMapped=ue.getTransfer(T.colorSpace)!==_e,(h!==T||p!==T.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,g=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new D(new Un(2,2),new Vn({name:"BackgroundMaterial",uniforms:Cs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(T.colorSpace)!==_e,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,g=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,y){v.getRGB(Jo,yu(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,y,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:x,addToRenderList:f,dispose:_}}function Tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(S,z,N,I,W){let B=!1;const q=h(I,N,z);o!==q&&(o=q,l(o.object)),B=g(S,I,N,W),B&&m(S,I,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(S,z,N,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,z,N){const I=N.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let B=W[z.id];B===void 0&&(B={},W[z.id]=B);let q=B[I];return q===void 0&&(q=p(c()),B[I]=q),q}function p(S){const z=[],N=[],I=[];for(let W=0;W<e;W++)z[W]=0,N[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:I,object:S,attributes:{},index:null}}function g(S,z,N,I){const W=o.attributes,B=z.attributes;let q=0;const Q=N.getAttributes();for(const F in Q)if(Q[F].location>=0){const $=W[F];let et=B[F];if(et===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;q++}return o.attributesNum!==q||o.index!==I}function m(S,z,N,I){const W={},B=z.attributes;let q=0;const Q=N.getAttributes();for(const F in Q)if(Q[F].location>=0){let $=B[F];$===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const et={};et.attribute=$,$&&$.data&&(et.data=$.data),W[F]=et,q++}o.attributes=W,o.attributesNum=q,o.index=I}function x(){const S=o.newAttributes;for(let z=0,N=S.length;z<N;z++)S[z]=0}function f(S){d(S,0)}function d(S,z){const N=o.newAttributes,I=o.enabledAttributes,W=o.attributeDivisors;N[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),W[S]!==z&&(i.vertexAttribDivisor(S,z),W[S]=z)}function _(){const S=o.newAttributes,z=o.enabledAttributes;for(let N=0,I=z.length;N<I;N++)z[N]!==S[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function v(S,z,N,I,W,B,q){q===!0?i.vertexAttribIPointer(S,z,N,W,B):i.vertexAttribPointer(S,z,N,I,W,B)}function y(S,z,N,I){x();const W=I.attributes,B=N.getAttributes(),q=z.defaultAttributeValues;for(const Q in B){const F=B[Q];if(F.location>=0){let G=W[Q];if(G===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const $=G.normalized,et=G.itemSize,rt=t.get(G);if(rt===void 0)continue;const st=rt.buffer,X=rt.type,tt=rt.bytesPerElement,at=X===i.INT||X===i.UNSIGNED_INT||G.gpuType===Fc;if(G.isInterleavedBufferAttribute){const j=G.data,gt=j.stride,Bt=G.offset;if(j.isInstancedInterleavedBuffer){for(let St=0;St<F.locationSize;St++)d(F.location+St,j.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<F.locationSize;St++)f(F.location+St);i.bindBuffer(i.ARRAY_BUFFER,st);for(let St=0;St<F.locationSize;St++)v(F.location+St,et/F.locationSize,X,$,gt*tt,(Bt+et/F.locationSize*St)*tt,at)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)d(F.location+j,G.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<F.locationSize;j++)f(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,st);for(let j=0;j<F.locationSize;j++)v(F.location+j,et/F.locationSize,X,$,et*tt,et/F.locationSize*j*tt,at)}}else if(q!==void 0){const $=q[Q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}_()}function T(){R();for(const S in n){const z=n[S];for(const N in z){const I=z[N];for(const W in I)u(I[W].object),delete I[W];delete z[N]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const z=n[S.id];for(const N in z){const I=z[N];for(const W in I)u(I[W].object),delete I[W];delete z[N]}delete n[S.id]}function C(S){for(const z in n){const N=n[z];if(N[S.id]===void 0)continue;const I=N[S.id];for(const W in I)u(I[W].object),delete I[W];delete N[S.id]}}function R(){b(),r=!0,o!==s&&(o=s,l(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function Eg(i,t,e){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let g=0;for(let m=0;m<h;m++)g+=u[m];e.update(g,n,1)}function c(l,u,h,p){if(h===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)r(l[m],u[m],p[m]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*p[x];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ag(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ti&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function Cg(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ii,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const g=h.length!==0||p||n!==0||s;return s=p,n=h.length,g},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,g){const m=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||o&&!f)o?u(null):l();else{const _=o?0:n,v=_*4;let y=d.clippingState||null;c.value=y,y=u(m,p,v,g);for(let T=0;T!==v;++T)y[T]=e[T];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,g,m){const x=h!==null?h.length:0;let f=null;if(x!==0){if(f=c.value,m!==!0||f===null){const d=g+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<d)&&(f=new Float32Array(d));for(let v=0,y=g;v!==x;++v,y+=4)r.copy(h[v]).applyMatrix4(_,a),r.normal.toArray(f,y),f[y+3]=r.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function Rg(i){let t=new WeakMap;function e(r,a){return a===Ka?r.mapping=Ss:a===$a&&(r.mapping=bs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ka||a===$a)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Jf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ms=4,rh=[.125,.215,.35,.446,.526,.582],Ni=20,ya=new Pu,ah=new Vt;let va=null,_a=0,Ma=0,wa=!1;const Di=(1+Math.sqrt(5))/2,cs=1/Di,ch=[new L(-Di,cs,0),new L(Di,cs,0),new L(-cs,0,Di),new L(cs,0,Di),new L(0,Di,-cs),new L(0,Di,cs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],zg=new L;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=zg}=o;va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,_a,Ma),this._renderer.xr.enabled=wa,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:go,format:Ln,colorSpace:As,depthBuffer:!1},s=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(o)),this._blurMaterial=Lg(o,t,e)}return s}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,s,o){const c=new mn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,g=h.toneMapping;h.getClearColor(ah),h.toneMapping=gi,h.autoClear=!1;const m=new te({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new D(new Dt,m);let f=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,f=!0):(m.color.copy(ah),f=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[_],o.y,o.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[_]));const y=this._cubeSize;jo(s,v*y,_>2?y:0,y,y),h.setRenderTarget(s),f&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=g,h.autoClear=p,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;jo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ch[(s-o-1)%ch.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new D(this._lodPlanes[s],l),p=l.uniforms,g=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Ni-1),x=o/m,f=isFinite(o)?1+Math.floor(u*x):Ni;f>Ni&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ni}`);const d=[];let _=0;for(let C=0;C<Ni;++C){const R=C/x,b=Math.exp(-R*R/2);d.push(b),C===0?_+=b:C<f&&(_+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:v}=this;p.dTheta.value=m,p.mipInt.value=v-n;const y=this._sizeLods[s],T=3*y*(s>v-ms?s-v+ms:0),A=4*(this._cubeSize-y);jo(e,T,A,3*y,2*y),c.setRenderTarget(e),c.render(h,ya)}}function Pg(i){const t=[],e=[],n=[];let s=i;const o=i-ms+1+rh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ms?c=rh[r-i+ms-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,m=6,x=3,f=2,d=1,_=new Float32Array(x*m*g),v=new Float32Array(f*m*g),y=new Float32Array(d*m*g);for(let A=0;A<g;A++){const C=A%3*2/3-1,R=A>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];_.set(b,x*m*A),v.set(p,f*m*A);const S=[A,A,A,A,A,A];y.set(S,d*m*A)}const T=new qe;T.setAttribute("position",new bn(_,x)),T.setAttribute("uv",new bn(v,f)),T.setAttribute("faceIndex",new bn(y,d)),t.push(T),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(i,t,e){const n=new Wi(i,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lg(i,t,e){const n=new Float32Array(Ni),s=new L(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function uh(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function dh(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ka||c===$a,u=c===Ss||c===bs;if(l||u){let h=t.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new lh(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const g=a.image;return l&&g&&g.height>0||u&&g&&s(g)?(e===null&&(e=new lh(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Dg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,t,e,n){const s={},o=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete s[p.id];const g=o.get(p);g&&(t.remove(g),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(h){const p=h.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER)}function l(h){const p=[],g=h.index,m=h.attributes.position;let x=0;if(g!==null){const _=g.array;x=g.version;for(let v=0,y=_.length;v<y;v+=3){const T=_[v+0],A=_[v+1],C=_[v+2];p.push(T,A,A,C,C,T)}}else if(m!==void 0){const _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const T=v+0,A=v+1,C=v+2;p.push(T,A,A,C,C,T)}}else return;const f=new(uu(p)?xu:gu)(p,1);f.version=x;const d=o.get(h);d&&t.remove(d),o.set(h,f)}function u(h){const p=o.get(h);if(p){const g=h.index;g!==null&&p.version<g.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ng(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,g){i.drawElements(n,g,o,p*r),e.update(g,n,1)}function l(p,g,m){m!==0&&(i.drawElementsInstanced(n,g,o,p*r,m),e.update(g,n,m))}function u(p,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,p,0,m);let f=0;for(let d=0;d<m;d++)f+=g[d];e.update(f,n,1)}function h(p,g,m,x){if(m===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)l(p[d]/r,g[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,o,p,0,x,0,m);let d=0;for(let _=0;_<m;_++)d+=g[_]*x[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Fg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,t,e){const n=new WeakMap,s=new Me;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var g=S;p!==void 0&&p.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),f===!0&&(y=3);let T=a.attributes.position.count*y,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*h),R=new du(C,T,A,h);R.type=ti,R.needsUpdate=!0;const b=y*4;for(let z=0;z<h;z++){const N=d[z],I=_[z],W=v[z],B=T*A*4*z;for(let q=0;q<N.count;q++){const Q=q*b;m===!0&&(s.fromBufferAttribute(N,q),C[B+Q+0]=s.x,C[B+Q+1]=s.y,C[B+Q+2]=s.z,C[B+Q+3]=0),x===!0&&(s.fromBufferAttribute(I,q),C[B+Q+4]=s.x,C[B+Q+5]=s.y,C[B+Q+6]=s.z,C[B+Q+7]=0),f===!0&&(s.fromBufferAttribute(W,q),C[B+Q+8]=s.x,C[B+Q+9]=s.y,C[B+Q+10]=s.z,C[B+Q+11]=W.itemSize===4?s.w:1)}}p={count:h,texture:R,size:new yt(T,A)},n.set(a,p),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let f=0;f<l.length;f++)m+=l[f];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function Bg(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Iu=new nn,fh=new wu(1,1),Du=new du,Uu=new Df,Nu=new _u,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),yh=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=ph[s];if(o===void 0&&(o=new Float32Array(s),ph[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pr(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Ge(e,n)}}function Xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Ge(e,n)}}function qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),Ge(e,n)}}function Yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(fh.compareFunction=hu,o=fh):o=Iu,e.setTexture2D(t||o,s)}function nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uu,s)}function ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nu,s)}function sx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Du,s)}function ox(i){switch(i){case 5126:return kg;case 35664:return Gg;case 35665:return Vg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Kg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return jg;case 36295:return Qg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function rx(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function cx(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function lx(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function hx(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ux(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function px(i,t){i.uniform2iv(this.addr,t)}function mx(i,t){i.uniform3iv(this.addr,t)}function gx(i,t){i.uniform4iv(this.addr,t)}function xx(i,t){i.uniform1uiv(this.addr,t)}function yx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function Mx(i,t,e){const n=this.cache,s=t.length,o=Pr(e,s);ke(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Iu,o[r])}function wx(i,t,e){const n=this.cache,s=t.length,o=Pr(e,s);ke(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Uu,o[r])}function Sx(i,t,e){const n=this.cache,s=t.length,o=Pr(e,s);ke(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Nu,o[r])}function bx(i,t,e){const n=this.cache,s=t.length,o=Pr(e,s);ke(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Du,o[r])}function Tx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}class Ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}}class Ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}}class Cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function Rx(i,t,e){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const o=Sa.exec(n),r=Sa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){vh(e,l===void 0?new Ex(a,i,t):new Ax(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Cx(a),vh(e,h)),e=h}}}class ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Rx(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function _h(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zx=37297;let Px=0;function Lx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Mh=new ne;function Ix(i){ue._getMatrix(Mh,ue.workingColorSpace,i);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Lx(i.getShaderSource(t),r)}else return s}function Dx(i,t){const e=Ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ux(i,t){let e;switch(t){case Xd:e="Linear";break;case qd:e="Reinhard";break;case Yd:e="Cineon";break;case Jh:e="ACESFilmic";break;case Kd:e="AgX";break;case $d:e="Neutral";break;case Zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qo=new L;function Nx(){ue.getLuminanceCoefficients(Qo);const i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Ox(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ks(i){return i!==""}function Sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(kx,Vx)}const Gx=new Map;function Vx(i,t){let e=se[t];if(e===void 0){const n=Gx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}const Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(i){return i.replace(Hx,Wx)}function Wx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Eh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function qx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Zx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Wd:t="ENVMAP_BLENDING_ADD";break}return t}function Kx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $x(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Xx(e),l=qx(e),u=Yx(e),h=Zx(e),p=Kx(e),g=Fx(e),m=Ox(o),x=s.createProgram();let f,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ks).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ks).join(`
`),d.length>0&&(d+=`
`)):(f=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),d=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?se.tonemapping_pars_fragment:"",e.toneMapping!==gi?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),r=Cc(r),r=Sh(r,e),r=bh(r,e),a=Cc(a),a=Sh(a,e),a=bh(a,e),r=Th(r),a=Th(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=_+f+r,y=_+d+a,T=_h(s,s.VERTEX_SHADER,v),A=_h(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(z){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),I=s.getShaderInfoLog(T).trim(),W=s.getShaderInfoLog(A).trim();let B=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{const Q=wh(s,T,"vertex"),F=wh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+Q+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||W==="")&&(q=!1);q&&(z.diagnostics={runnable:B,programLog:N,vertexShader:{log:I,prefix:f},fragmentShader:{log:W,prefix:d}})}s.deleteShader(T),s.deleteShader(A),R=new ur(s,x),b=Bx(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,zx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let Jx=0;class jx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qx(t),e.set(t,n)),n}}class Qx{constructor(t){this.id=Jx++,this.code=t,this.usedTimes=0}}function ty(i,t,e,n,s,o,r){const a=new pu,c=new jx,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let g=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,S,z,N,I){const W=N.fog,B=I.geometry,q=b.isMeshStandardMaterial?N.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),F=Q&&Q.mapping===Cr?Q.image.height:null,G=m[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=$!==void 0?$.length:0;let rt=0;B.morphAttributes.position!==void 0&&(rt=1),B.morphAttributes.normal!==void 0&&(rt=2),B.morphAttributes.color!==void 0&&(rt=3);let st,X,tt,at;if(G){const ye=Fn[G];st=ye.vertexShader,X=ye.fragmentShader}else st=b.vertexShader,X=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),at=c.getFragmentShaderID(b);const j=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Kt=!!b.map,lt=!!b.matcap,ht=!!Q,P=!!b.aoMap,Nt=!!b.lightMap,pt=!!b.bumpMap,zt=!!b.normalMap,xt=!!b.displacementMap,Ht=!!b.emissiveMap,bt=!!b.metalnessMap,M=!!b.roughnessMap,w=b.anisotropy>0,U=b.clearcoat>0,Y=b.dispersion>0,ot=b.iridescence>0,H=b.sheen>0,J=b.transmission>0,dt=w&&!!b.anisotropyMap,vt=U&&!!b.clearcoatMap,Gt=U&&!!b.clearcoatNormalMap,ft=U&&!!b.clearcoatRoughnessMap,Lt=ot&&!!b.iridescenceMap,Zt=ot&&!!b.iridescenceThicknessMap,$t=H&&!!b.sheenColorMap,Ft=H&&!!b.sheenRoughnessMap,ce=!!b.specularMap,ie=!!b.specularColorMap,we=!!b.specularIntensityMap,O=J&&!!b.transmissionMap,At=J&&!!b.thicknessMap,nt=!!b.gradientMap,ct=!!b.alphaMap,Pt=b.alphaTest>0,Rt=!!b.alphaHash,ee=!!b.extensions;let Re=gi;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Re=i.toneMapping);const Ze={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:X,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:As,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:lt,envMap:ht,envMapMode:ht&&Q.mapping,envMapCubeUVHeight:F,aoMap:P,lightMap:Nt,bumpMap:pt,normalMap:zt,displacementMap:p&&xt,emissiveMap:Ht,normalMapObjectSpace:zt&&b.normalMapType===tf,normalMapTangentSpace:zt&&b.normalMapType===lu,metalnessMap:bt,roughnessMap:M,anisotropy:w,anisotropyMap:dt,clearcoat:U,clearcoatMap:vt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:ft,dispersion:Y,iridescence:ot,iridescenceMap:Lt,iridescenceThicknessMap:Zt,sheen:H,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:ce,specularColorMap:ie,specularIntensityMap:we,transmission:J,transmissionMap:O,thicknessMap:At,gradientMap:nt,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:ct,alphaTest:Pt,alphaHash:Rt,combine:b.combine,mapUv:Kt&&x(b.map.channel),aoMapUv:P&&x(b.aoMap.channel),lightMapUv:Nt&&x(b.lightMap.channel),bumpMapUv:pt&&x(b.bumpMap.channel),normalMapUv:zt&&x(b.normalMap.channel),displacementMapUv:xt&&x(b.displacementMap.channel),emissiveMapUv:Ht&&x(b.emissiveMap.channel),metalnessMapUv:bt&&x(b.metalnessMap.channel),roughnessMapUv:M&&x(b.roughnessMap.channel),anisotropyMapUv:dt&&x(b.anisotropyMap.channel),clearcoatMapUv:vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(b.sheenRoughnessMap.channel),specularMapUv:ce&&x(b.specularMap.channel),specularColorMapUv:ie&&x(b.specularColorMap.channel),specularIntensityMapUv:we&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:At&&x(b.thicknessMap.channel),alphaMapUv:ct&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(zt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Kt||ct),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&ue.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&ue.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===de,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)S.push(z),S.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(_(S,b),v(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=m[b.type];let z;if(S){const N=Fn[S];z=Yf.clone(N.uniforms)}else z=b.uniforms;return z}function T(b,S){let z;for(let N=0,I=u.length;N<I;N++){const W=u[N];if(W.cacheKey===S){z=W,++z.usedTimes;break}}return z===void 0&&(z=new $x(i,S,b,o),u.push(z)),z}function A(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){c.remove(b)}function R(){c.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:R}}function ey(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ch(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,p,g,m,x,f){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:g,groupOrder:m,renderOrder:h.renderOrder,z:x,group:f},i[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=g,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=x,d.group=f),t++,d}function a(h,p,g,m,x,f){const d=r(h,p,g,m,x,f);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(h,p,g,m,x,f){const d=r(h,p,g,m,x,f);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,p){e.length>1&&e.sort(h||ny),n.length>1&&n.sort(p||Ah),s.length>1&&s.sort(p||Ah)}function u(){for(let h=t,p=i.length;h<p;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function iy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ch,i.set(n,[r])):s>=o.length?(r=new Ch,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function sy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Vt};break;case"SpotLight":e={position:new L,direction:new L,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function oy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ry=0;function ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cy(i){const t=new sy,e=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new Te,r=new Te;function a(l){let u=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let g=0,m=0,x=0,f=0,d=0,_=0,v=0,y=0,T=0,A=0,C=0;l.sort(ay);for(let b=0,S=l.length;b<S;b++){const z=l[b],N=z.color,I=z.intensity,W=z.distance,B=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*I,h+=N.g*I,p+=N.b*I;else if(z.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(z.sh.coefficients[q],I);C++}else if(z.isDirectionalLight){const q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Q=z.shadow,F=e.get(z);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,n.directionalShadow[g]=F,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=z.shadow.matrix,_++}n.directional[g]=q,g++}else if(z.isSpotLight){const q=t.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(N).multiplyScalar(I),q.distance=W,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,n.spot[x]=q;const Q=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,Q.updateMatrices(z),z.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,z.castShadow){const F=e.get(z);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=B,y++}x++}else if(z.isRectAreaLight){const q=t.get(z);q.color.copy(N).multiplyScalar(I),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),n.rectArea[f]=q,f++}else if(z.isPointLight){const q=t.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){const Q=z.shadow,F=e.get(z);F.shadowIntensity=Q.intensity,F.shadowBias=Q.bias,F.shadowNormalBias=Q.normalBias,F.shadowRadius=Q.radius,F.shadowMapSize=Q.mapSize,F.shadowCameraNear=Q.camera.near,F.shadowCameraFar=Q.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=z.shadow.matrix,v++}n.point[m]=q,m++}else if(z.isHemisphereLight){const q=t.get(z);q.skyColor.copy(z.color).multiplyScalar(I),q.groundColor.copy(z.groundColor).multiplyScalar(I),n.hemi[d]=q,d++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==f||R.hemiLength!==d||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=f,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=f,R.hemiLength=d,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=C,n.version=ry++)}function c(l,u){let h=0,p=0,g=0,m=0,x=0;const f=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){const v=l[d];if(v.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),h++}else if(v.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),g++}else if(v.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),r.identity(),o.copy(v.matrixWorld),o.premultiply(f),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function Rh(i){const t=new cy(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function ly(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Rh(i),t.set(s,[a])):o>=r.length?(a=new Rh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function dy(i,t,e){let n=new qc;const s=new yt,o=new yt,r=new Me,a=new Np({depthPacking:Qd}),c=new Fp,l={},u=e.maxTextureSize,h={[wi]:en,[en]:wi,[de]:de},p=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const m=new qe;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new D(m,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let d=this.type;this.render=function(A,C,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),N=i.state;N.setBlending(mi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=d!==Jn&&this.type===Jn,W=d===Jn&&this.type!==Jn;for(let B=0,q=A.length;B<q;B++){const Q=A[B],F=Q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const G=F.getFrameExtents();if(s.multiply(G),o.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/G.x),s.x=o.x*G.x,F.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/G.y),s.y=o.y*G.y,F.mapSize.y=o.y)),F.map===null||I===!0||W===!0){const et=this.type!==Jn?{minFilter:Dn,magFilter:Dn}:{};F.map!==null&&F.map.dispose(),F.map=new Wi(s.x,s.y,et),F.map.texture.name=Q.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const $=F.getViewportCount();for(let et=0;et<$;et++){const rt=F.getViewport(et);r.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),N.viewport(r),F.updateMatrices(Q,et),n=F.getFrustum(),y(C,R,F.camera,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Jn&&_(F,R),F.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(b,S,z)};function _(A,C){const R=t.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wi(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,p,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,g,x,null)}function v(A,C,R,b){let S=null;const z=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)S=z;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=S.uuid,I=C.uuid;let W=l[N];W===void 0&&(W={},l[N]=W);let B=W[I];B===void 0&&(B=S.clone(),W[I]=B,C.addEventListener("dispose",T)),S=B}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Jn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=i.properties.get(S);N.light=R}return S}function y(A,C,R,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const I=t.update(A),W=A.material;if(Array.isArray(W)){const B=I.groups;for(let q=0,Q=B.length;q<Q;q++){const F=B[q],G=W[F.materialIndex];if(G&&G.visible){const $=v(A,G,b,S);A.onBeforeShadow(i,A,C,R,I,$,F),i.renderBufferDirect(R,null,I,$,A,F),A.onAfterShadow(i,A,C,R,I,$,F)}}}else if(W.visible){const B=v(A,W,b,S);A.onBeforeShadow(i,A,C,R,I,B,null),i.renderBufferDirect(R,null,I,B,A,null),A.onAfterShadow(i,A,C,R,I,B,null)}}const N=A.children;for(let I=0,W=N.length;I<W;I++)y(N[I],C,R,b,S)}function T(A){A.target.removeEventListener("dispose",T);for(const R in l){const b=l[R],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const fy={[Va]:Ha,[Wa]:Ya,[Xa]:Za,[ws]:qa,[Ha]:Va,[Ya]:Wa,[Za]:Xa,[qa]:ws};function py(i,t){function e(){let O=!1;const At=new Me;let nt=null;const ct=new Me(0,0,0,0);return{setMask:function(Pt){nt!==Pt&&!O&&(i.colorMask(Pt,Pt,Pt,Pt),nt=Pt)},setLocked:function(Pt){O=Pt},setClear:function(Pt,Rt,ee,Re,Ze){Ze===!0&&(Pt*=Re,Rt*=Re,ee*=Re),At.set(Pt,Rt,ee,Re),ct.equals(At)===!1&&(i.clearColor(Pt,Rt,ee,Re),ct.copy(At))},reset:function(){O=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let O=!1,At=!1,nt=null,ct=null,Pt=null;return{setReversed:function(Rt){if(At!==Rt){const ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Re=Pt;Pt=null,this.setClear(Re)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?j(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Rt){nt!==Rt&&!O&&(i.depthMask(Rt),nt=Rt)},setFunc:function(Rt){if(At&&(Rt=fy[Rt]),ct!==Rt){switch(Rt){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Pt!==Rt&&(At&&(Rt=1-Rt),i.clearDepth(Rt),Pt=Rt)},reset:function(){O=!1,nt=null,ct=null,Pt=null,At=!1}}}function s(){let O=!1,At=null,nt=null,ct=null,Pt=null,Rt=null,ee=null,Re=null,Ze=null;return{setTest:function(ye){O||(ye?j(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ye){At!==ye&&!O&&(i.stencilMask(ye),At=ye)},setFunc:function(ye,En,Xn){(nt!==ye||ct!==En||Pt!==Xn)&&(i.stencilFunc(ye,En,Xn),nt=ye,ct=En,Pt=Xn)},setOp:function(ye,En,Xn){(Rt!==ye||ee!==En||Re!==Xn)&&(i.stencilOp(ye,En,Xn),Rt=ye,ee=En,Re=Xn)},setLocked:function(ye){O=ye},setClear:function(ye){Ze!==ye&&(i.clearStencil(ye),Ze=ye)},reset:function(){O=!1,At=null,nt=null,ct=null,Pt=null,Rt=null,ee=null,Re=null,Ze=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},p=new WeakMap,g=[],m=null,x=!1,f=null,d=null,_=null,v=null,y=null,T=null,A=null,C=new Vt(0,0,0),R=0,b=!1,S=null,z=null,N=null,I=null,W=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=Q>=1):F.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=Q>=2);let G=null,$={};const et=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),st=new Me().fromArray(et),X=new Me().fromArray(rt);function tt(O,At,nt,ct){const Pt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(O,Rt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<nt;ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(At+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Rt}const at={};at[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(i.DEPTH_TEST),r.setFunc(ws),pt(!1),zt(wl),j(i.CULL_FACE),P(mi);function j(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function gt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Bt(O,At){return h[O]!==At?(i.bindFramebuffer(O,At),h[O]=At,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function St(O,At){let nt=g,ct=!1;if(O){nt=p.get(At),nt===void 0&&(nt=[],p.set(At,nt));const Pt=O.textures;if(nt.length!==Pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ee=Pt.length;Rt<ee;Rt++)nt[Rt]=i.COLOR_ATTACHMENT0+Rt;nt.length=Pt.length,ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(nt)}function Kt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const lt={[Ui]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};lt[Cd]=i.MIN,lt[Rd]=i.MAX;const ht={[zd]:i.ZERO,[Pd]:i.ONE,[Ld]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,At,nt,ct,Pt,Rt,ee,Re,Ze,ye){if(O===mi){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),O!==Td){if(O!==f||ye!==b){if((d!==Ui||y!==Ui)&&(i.blendEquation(i.FUNC_ADD),d=Ui,y=Ui),ye)switch(O){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,v=null,T=null,A=null,C.set(0,0,0),R=0,f=O,b=ye}return}Pt=Pt||At,Rt=Rt||nt,ee=ee||ct,(At!==d||Pt!==y)&&(i.blendEquationSeparate(lt[At],lt[Pt]),d=At,y=Pt),(nt!==_||ct!==v||Rt!==T||ee!==A)&&(i.blendFuncSeparate(ht[nt],ht[ct],ht[Rt],ht[ee]),_=nt,v=ct,T=Rt,A=ee),(Re.equals(C)===!1||Ze!==R)&&(i.blendColor(Re.r,Re.g,Re.b,Ze),C.copy(Re),R=Ze),f=O,b=!1}function Nt(O,At){O.side===de?gt(i.CULL_FACE):j(i.CULL_FACE);let nt=O.side===en;At&&(nt=!nt),pt(nt),O.blending===xs&&O.transparent===!1?P(mi):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const ct=O.stencilWrite;a.setTest(ct),ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function zt(O){O!==Sd?(j(i.CULL_FACE),O!==z&&(O===wl?i.cullFace(i.BACK):O===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),z=O}function xt(O){O!==N&&(q&&i.lineWidth(O),N=O)}function Ht(O,At,nt){O?(j(i.POLYGON_OFFSET_FILL),(I!==At||W!==nt)&&(i.polygonOffset(At,nt),I=At,W=nt)):gt(i.POLYGON_OFFSET_FILL)}function bt(O){O?j(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function M(O){O===void 0&&(O=i.TEXTURE0+B-1),G!==O&&(i.activeTexture(O),G=O)}function w(O,At,nt){nt===void 0&&(G===null?nt=i.TEXTURE0+B-1:nt=G);let ct=$[nt];ct===void 0&&(ct={type:void 0,texture:void 0},$[nt]=ct),(ct.type!==O||ct.texture!==At)&&(G!==nt&&(i.activeTexture(nt),G=nt),i.bindTexture(O,At||at[O]),ct.type=O,ct.texture=At)}function U(){const O=$[G];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(O){st.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),st.copy(O))}function Ft(O){X.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function ce(O,At){let nt=l.get(At);nt===void 0&&(nt=new WeakMap,l.set(At,nt));let ct=nt.get(O);ct===void 0&&(ct=i.getUniformBlockIndex(At,O.name),nt.set(O,ct))}function ie(O,At){const ct=l.get(At).get(O);c.get(At)!==ct&&(i.uniformBlockBinding(At,ct,O.__bindingPointIndex),c.set(At,ct))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,$={},h={},p=new WeakMap,g=[],m=null,x=!1,f=null,d=null,_=null,v=null,y=null,T=null,A=null,C=new Vt(0,0,0),R=0,b=!1,S=null,z=null,N=null,I=null,W=null,st.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:j,disable:gt,bindFramebuffer:Bt,drawBuffers:St,useProgram:Kt,setBlending:P,setMaterial:Nt,setFlipSided:pt,setCullFace:zt,setLineWidth:xt,setPolygonOffset:Ht,setScissorTest:bt,activeTexture:M,bindTexture:w,unbindTexture:U,compressedTexImage2D:Y,compressedTexImage3D:ot,texImage2D:Lt,texImage3D:Zt,updateUBOMapping:ce,uniformBlockBinding:ie,texStorage2D:Gt,texStorage3D:ft,texSubImage2D:H,texSubImage3D:J,compressedTexSubImage2D:dt,compressedTexSubImage3D:vt,scissor:$t,viewport:Ft,reset:we}}function my(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap;let h;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,w){return g?new OffscreenCanvas(M,w):xr("canvas")}function x(M,w,U){let Y=1;const ot=bt(M);if((ot.width>U||ot.height>U)&&(Y=U/Math.max(ot.width,ot.height)),Y<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const H=Math.floor(Y*ot.width),J=Math.floor(Y*ot.height);h===void 0&&(h=m(H,J));const dt=w?m(H,J):h;return dt.width=H,dt.height=J,dt.getContext("2d").drawImage(M,0,0,H,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+H+"x"+J+")."),dt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),M;return M}function f(M){return M.generateMipmaps}function d(M){i.generateMipmap(M)}function _(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(M,w,U,Y,ot=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let H=w;if(w===i.RED&&(U===i.FLOAT&&(H=i.R32F),U===i.HALF_FLOAT&&(H=i.R16F),U===i.UNSIGNED_BYTE&&(H=i.R8)),w===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.R8UI),U===i.UNSIGNED_SHORT&&(H=i.R16UI),U===i.UNSIGNED_INT&&(H=i.R32UI),U===i.BYTE&&(H=i.R8I),U===i.SHORT&&(H=i.R16I),U===i.INT&&(H=i.R32I)),w===i.RG&&(U===i.FLOAT&&(H=i.RG32F),U===i.HALF_FLOAT&&(H=i.RG16F),U===i.UNSIGNED_BYTE&&(H=i.RG8)),w===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RG8UI),U===i.UNSIGNED_SHORT&&(H=i.RG16UI),U===i.UNSIGNED_INT&&(H=i.RG32UI),U===i.BYTE&&(H=i.RG8I),U===i.SHORT&&(H=i.RG16I),U===i.INT&&(H=i.RG32I)),w===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGB8UI),U===i.UNSIGNED_SHORT&&(H=i.RGB16UI),U===i.UNSIGNED_INT&&(H=i.RGB32UI),U===i.BYTE&&(H=i.RGB8I),U===i.SHORT&&(H=i.RGB16I),U===i.INT&&(H=i.RGB32I)),w===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),U===i.UNSIGNED_INT&&(H=i.RGBA32UI),U===i.BYTE&&(H=i.RGBA8I),U===i.SHORT&&(H=i.RGBA16I),U===i.INT&&(H=i.RGBA32I)),w===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),w===i.RGBA){const J=ot?mr:ue.getTransfer(Y);U===i.FLOAT&&(H=i.RGBA32F),U===i.HALF_FLOAT&&(H=i.RGBA16F),U===i.UNSIGNED_BYTE&&(H=J===_e?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function y(M,w){let U;return M?w===null||w===Hi||w===Ts?U=i.DEPTH24_STENCIL8:w===ti?U=i.DEPTH32F_STENCIL8:w===ao&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hi||w===Ts?U=i.DEPTH_COMPONENT24:w===ti?U=i.DEPTH_COMPONENT32F:w===ao&&(U=i.DEPTH_COMPONENT16),U}function T(M,w){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==Dn&&M.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?w.mipmaps.length:1}function A(M){const w=M.target;w.removeEventListener("dispose",A),R(w),w.isVideoTexture&&u.delete(w)}function C(M){const w=M.target;w.removeEventListener("dispose",C),S(w)}function R(M){const w=n.get(M);if(w.__webglInit===void 0)return;const U=M.source,Y=p.get(U);if(Y){const ot=Y[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(M),Object.keys(Y).length===0&&p.delete(U)}n.remove(M)}function b(M){const w=n.get(M);i.deleteTexture(w.__webglTexture);const U=M.source,Y=p.get(U);delete Y[w.__cacheKey],r.memory.textures--}function S(M){const w=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ot=0;ot<w.__webglFramebuffer[Y].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[Y][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const U=M.textures;for(let Y=0,ot=U.length;Y<ot;Y++){const H=n.get(U[Y]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(U[Y])}n.remove(M)}let z=0;function N(){z=0}function I(){const M=z;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),z+=1,M}function W(M){const w=[];return w.push(M.wrapS),w.push(M.wrapT),w.push(M.wrapR||0),w.push(M.magFilter),w.push(M.minFilter),w.push(M.anisotropy),w.push(M.internalFormat),w.push(M.format),w.push(M.type),w.push(M.generateMipmaps),w.push(M.premultiplyAlpha),w.push(M.flipY),w.push(M.unpackAlignment),w.push(M.colorSpace),w.join()}function B(M,w){const U=n.get(M);if(M.isVideoTexture&&xt(M),M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){const Y=M.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,M,w);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+w)}function q(M,w){const U=n.get(M);if(M.version>0&&U.__version!==M.version){X(U,M,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+w)}function Q(M,w){const U=n.get(M);if(M.version>0&&U.__version!==M.version){X(U,M,w);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+w)}function F(M,w){const U=n.get(M);if(M.version>0&&U.__version!==M.version){tt(U,M,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+w)}const G={[un]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},$={[Dn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},et={[ef]:i.NEVER,[cf]:i.ALWAYS,[nf]:i.LESS,[hu]:i.LEQUAL,[sf]:i.EQUAL,[af]:i.GEQUAL,[of]:i.GREATER,[rf]:i.NOTEQUAL};function rt(M,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===On||w.magFilter===Wr||w.magFilter===Co||w.magFilter===Gi||w.minFilter===On||w.minFilter===Wr||w.minFilter===Co||w.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,G[w.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,G[w.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,G[w.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Co&&w.minFilter!==Gi||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(M,w){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,w.addEventListener("dispose",A));const Y=w.source;let ot=p.get(Y);ot===void 0&&(ot={},p.set(Y,ot));const H=W(w);if(H!==M.__cacheKey){ot[H]===void 0&&(ot[H]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,U=!0),ot[H].usedTimes++;const J=ot[M.__cacheKey];J!==void 0&&(ot[M.__cacheKey].usedTimes--,J.usedTimes===0&&b(w)),M.__cacheKey=H,M.__webglTexture=ot[H].texture}return U}function X(M,w,U){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);const ot=st(M,w),H=w.source;e.bindTexture(Y,M.__webglTexture,i.TEXTURE0+U);const J=n.get(H);if(H.version!==J.__version||ot===!0){e.activeTexture(i.TEXTURE0+U);const dt=ue.getPrimaries(ue.workingColorSpace),vt=w.colorSpace===fi?null:ue.getPrimaries(w.colorSpace),Gt=w.colorSpace===fi||dt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ft=x(w.image,!1,s.maxTextureSize);ft=Ht(w,ft);const Lt=o.convert(w.format,w.colorSpace),Zt=o.convert(w.type);let $t=v(w.internalFormat,Lt,Zt,w.colorSpace,w.isVideoTexture);rt(Y,w);let Ft;const ce=w.mipmaps,ie=w.isVideoTexture!==!0,we=J.__version===void 0||ot===!0,O=H.dataReady,At=T(w,ft);if(w.isDepthTexture)$t=y(w.format===Es,w.type),we&&(ie?e.texStorage2D(i.TEXTURE_2D,1,$t,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,$t,ft.width,ft.height,0,Lt,Zt,null));else if(w.isDataTexture)if(ce.length>0){ie&&we&&e.texStorage2D(i.TEXTURE_2D,At,$t,ce[0].width,ce[0].height);for(let nt=0,ct=ce.length;nt<ct;nt++)Ft=ce[nt],ie?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Lt,Zt,Ft.data):e.texImage2D(i.TEXTURE_2D,nt,$t,Ft.width,Ft.height,0,Lt,Zt,Ft.data);w.generateMipmaps=!1}else ie?(we&&e.texStorage2D(i.TEXTURE_2D,At,$t,ft.width,ft.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Zt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,$t,ft.width,ft.height,0,Lt,Zt,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,$t,ce[0].width,ce[0].height,ft.depth);for(let nt=0,ct=ce.length;nt<ct;nt++)if(Ft=ce[nt],w.format!==Ln)if(Lt!==null)if(ie){if(O)if(w.layerUpdates.size>0){const Pt=oh(Ft.width,Ft.height,w.format,w.type);for(const Rt of w.layerUpdates){const ee=Ft.data.subarray(Rt*Pt/Ft.data.BYTES_PER_ELEMENT,(Rt+1)*Pt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Rt,Ft.width,Ft.height,1,Lt,ee)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ft.width,Ft.height,ft.depth,Lt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,$t,Ft.width,Ft.height,ft.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ft.width,Ft.height,ft.depth,Lt,Zt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,$t,Ft.width,Ft.height,ft.depth,0,Lt,Zt,Ft.data)}else{ie&&we&&e.texStorage2D(i.TEXTURE_2D,At,$t,ce[0].width,ce[0].height);for(let nt=0,ct=ce.length;nt<ct;nt++)Ft=ce[nt],w.format!==Ln?Lt!==null?ie?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Lt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Lt,Zt,Ft.data):e.texImage2D(i.TEXTURE_2D,nt,$t,Ft.width,Ft.height,0,Lt,Zt,Ft.data)}else if(w.isDataArrayTexture)if(ie){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,$t,ft.width,ft.height,ft.depth),O)if(w.layerUpdates.size>0){const nt=oh(ft.width,ft.height,w.format,w.type);for(const ct of w.layerUpdates){const Pt=ft.data.subarray(ct*nt/ft.data.BYTES_PER_ELEMENT,(ct+1)*nt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ft.width,ft.height,1,Lt,Zt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,ft.width,ft.height,ft.depth,0,Lt,Zt,ft.data);else if(w.isData3DTexture)ie?(we&&e.texStorage3D(i.TEXTURE_3D,At,$t,ft.width,ft.height,ft.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,$t,ft.width,ft.height,ft.depth,0,Lt,Zt,ft.data);else if(w.isFramebufferTexture){if(we)if(ie)e.texStorage2D(i.TEXTURE_2D,At,$t,ft.width,ft.height);else{let nt=ft.width,ct=ft.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,$t,nt,ct,0,Lt,Zt,null),nt>>=1,ct>>=1}}else if(ce.length>0){if(ie&&we){const nt=bt(ce[0]);e.texStorage2D(i.TEXTURE_2D,At,$t,nt.width,nt.height)}for(let nt=0,ct=ce.length;nt<ct;nt++)Ft=ce[nt],ie?O&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt,Zt,Ft):e.texImage2D(i.TEXTURE_2D,nt,$t,Lt,Zt,Ft);w.generateMipmaps=!1}else if(ie){if(we){const nt=bt(ft);e.texStorage2D(i.TEXTURE_2D,At,$t,nt.width,nt.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,$t,Lt,Zt,ft);f(w)&&d(Y),J.__version=H.version,w.onUpdate&&w.onUpdate(w)}M.__version=w.version}function tt(M,w,U){if(w.image.length!==6)return;const Y=st(M,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+U);const H=n.get(ot);if(ot.version!==H.__version||Y===!0){e.activeTexture(i.TEXTURE0+U);const J=ue.getPrimaries(ue.workingColorSpace),dt=w.colorSpace===fi?null:ue.getPrimaries(w.colorSpace),vt=w.colorSpace===fi||J===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Gt=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let ct=0;ct<6;ct++)!Gt&&!ft?Lt[ct]=x(w.image[ct],!0,s.maxCubemapSize):Lt[ct]=ft?w.image[ct].image:w.image[ct],Lt[ct]=Ht(w,Lt[ct]);const Zt=Lt[0],$t=o.convert(w.format,w.colorSpace),Ft=o.convert(w.type),ce=v(w.internalFormat,$t,Ft,w.colorSpace),ie=w.isVideoTexture!==!0,we=H.__version===void 0||Y===!0,O=ot.dataReady;let At=T(w,Zt);rt(i.TEXTURE_CUBE_MAP,w);let nt;if(Gt){ie&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,Zt.width,Zt.height);for(let ct=0;ct<6;ct++){nt=Lt[ct].mipmaps;for(let Pt=0;Pt<nt.length;Pt++){const Rt=nt[Pt];w.format!==Ln?$t!==null?ie?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Rt.width,Rt.height,$t,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,ce,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Rt.width,Rt.height,$t,Ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,ce,Rt.width,Rt.height,0,$t,Ft,Rt.data)}}}else{if(nt=w.mipmaps,ie&&we){nt.length>0&&At++;const ct=bt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ft){ie?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Lt[ct].width,Lt[ct].height,$t,Ft,Lt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ce,Lt[ct].width,Lt[ct].height,0,$t,Ft,Lt[ct].data);for(let Pt=0;Pt<nt.length;Pt++){const ee=nt[Pt].image[ct].image;ie?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,ee.width,ee.height,$t,Ft,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,ce,ee.width,ee.height,0,$t,Ft,ee.data)}}else{ie?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,$t,Ft,Lt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ce,$t,Ft,Lt[ct]);for(let Pt=0;Pt<nt.length;Pt++){const Rt=nt[Pt];ie?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,$t,Ft,Rt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,ce,$t,Ft,Rt.image[ct])}}}f(w)&&d(i.TEXTURE_CUBE_MAP),H.__version=ot.version,w.onUpdate&&w.onUpdate(w)}M.__version=w.version}function at(M,w,U,Y,ot,H){const J=o.convert(U.format,U.colorSpace),dt=o.convert(U.type),vt=v(U.internalFormat,J,dt,U.colorSpace),Gt=n.get(w),ft=n.get(U);if(ft.__renderTarget=w,!Gt.__hasExternalTextures){const Lt=Math.max(1,w.width>>H),Zt=Math.max(1,w.height>>H);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,H,vt,Lt,Zt,w.depth,0,J,dt,null):e.texImage2D(ot,H,vt,Lt,Zt,0,J,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ot,ft.__webglTexture,0,pt(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ot,ft.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(M,w,U){if(i.bindRenderbuffer(i.RENDERBUFFER,M),w.depthBuffer){const Y=w.depthTexture,ot=Y&&Y.isDepthTexture?Y.type:null,H=y(w.stencilBuffer,ot),J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=pt(w);zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,H,w.width,w.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,H,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,H,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,M)}else{const Y=w.textures;for(let ot=0;ot<Y.length;ot++){const H=Y[ot],J=o.convert(H.format,H.colorSpace),dt=o.convert(H.type),vt=v(H.internalFormat,J,dt,H.colorSpace),Gt=pt(w);U&&zt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,vt,w.width,w.height):zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(M,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const ot=Y.__webglTexture,H=pt(w);if(w.depthTexture.format===ys)zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Es)zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Bt(M){const w=n.get(M),U=M.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==M.depthTexture){const Y=M.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ot)};Y.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=Y}if(M.depthTexture&&!w.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");gt(w.__webglFramebuffer,M)}else if(U){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),j(w.__webglDepthbuffer[Y],M,!1);else{const ot=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,H)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),j(w.__webglDepthbuffer,M,!1);else{const Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(M,w,U){const Y=n.get(M);w!==void 0&&at(Y.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Bt(M)}function Kt(M){const w=M.texture,U=n.get(M),Y=n.get(w);M.addEventListener("dispose",C);const ot=M.textures,H=M.isWebGLCubeRenderTarget===!0,J=ot.length>1;if(J||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,r.memory.textures++),H){U.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer[dt]=[];for(let vt=0;vt<w.mipmaps.length;vt++)U.__webglFramebuffer[dt][vt]=i.createFramebuffer()}else U.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)U.__webglFramebuffer[dt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(J)for(let dt=0,vt=ot.length;dt<vt;dt++){const Gt=n.get(ot[dt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),r.memory.textures++)}if(M.samples>0&&zt(M)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){const vt=ot[dt];U.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[dt]);const Gt=o.convert(vt.format,vt.colorSpace),ft=o.convert(vt.type),Lt=v(vt.internalFormat,Gt,ft,vt.colorSpace,M.isXRRenderTarget===!0),Zt=pt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,U.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),j(U.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),rt(i.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)at(U.__webglFramebuffer[dt][vt],M,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,vt);else at(U.__webglFramebuffer[dt],M,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);f(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){for(let dt=0,vt=ot.length;dt<vt;dt++){const Gt=ot[dt],ft=n.get(Gt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),rt(i.TEXTURE_2D,Gt),at(U.__webglFramebuffer,M,Gt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),f(Gt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(dt=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),rt(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)at(U.__webglFramebuffer[vt],M,w,i.COLOR_ATTACHMENT0,dt,vt);else at(U.__webglFramebuffer,M,w,i.COLOR_ATTACHMENT0,dt,0);f(w)&&d(dt),e.unbindTexture()}M.depthBuffer&&Bt(M)}function lt(M){const w=M.textures;for(let U=0,Y=w.length;U<Y;U++){const ot=w[U];if(f(ot)){const H=_(M),J=n.get(ot).__webglTexture;e.bindTexture(H,J),d(H),e.unbindTexture()}}}const ht=[],P=[];function Nt(M){if(M.samples>0){if(zt(M)===!1){const w=M.textures,U=M.width,Y=M.height;let ot=i.COLOR_BUFFER_BIT;const H=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(M),dt=w.length>1;if(dt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[vt]);const Gt=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,U,Y,0,0,U,Y,ot,i.NEAREST),c===!0&&(ht.length=0,P.length=0,ht.push(i.COLOR_ATTACHMENT0+vt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ht.push(H),P.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,J.__webglColorRenderbuffer[vt]);const Gt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){const w=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pt(M){return Math.min(s.maxSamples,M.samples)}function zt(M){const w=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(M){const w=r.render.frame;u.get(M)!==w&&(u.set(M,w),M.update())}function Ht(M,w){const U=M.colorSpace,Y=M.format,ot=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||U!==As&&U!==fi&&(ue.getTransfer(U)===_e?(Y!==Ln||ot!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),w}function bt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=F,this.rebindTextures=St,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=zt}function gy(i,t){function e(n,s=fi){let o;const r=ue.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===go)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Ln)return i.RGBA;if(n===su)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===ru)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===rr||n===ar||n===cr||n===lr)if(r===_e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===rr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===rr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===tc||n===ec)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ja)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===nc||n===ic)return r===_e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===sc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===rc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===oc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return r===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===vc||n===_c)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===hr)return r===_e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===Mc||n===wc||n===Sc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===hr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`;class vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new nn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Vn({vertexShader:xy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _y extends zs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,g=null,m=null;const x=new vy,f=e.getContextAttributes();let d=null,_=null;const v=[],y=[],T=new yt;let A=null;const C=new mn;C.viewport=new Me;const R=new mn;R.viewport=new Me;const b=[C,R],S=new Gp;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=v[X];return tt===void 0&&(tt=new ha,v[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=v[X];return tt===void 0&&(tt=new ha,v[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=v[X];return tt===void 0&&(tt=new ha,v[X]=tt),tt.getHandSpace()};function I(X){const tt=y.indexOf(X.inputSource);if(tt===-1)return;const at=v[tt];at!==void 0&&(at.update(X.inputSource,X.frame,l||r),at.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",B);for(let X=0;X<v.length;X++){const tt=y[X];tt!==null&&(y[X]=null,v[X].disconnect(tt))}z=null,N=null,x.reset(),t.setRenderTarget(d),g=null,p=null,h=null,s=null,_=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",W),s.addEventListener("inputsourceschange",B),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,j=null,gt=null;f.depth&&(gt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=f.stencil?Es:ys,j=f.stencil?Ts:Hi);const Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:o};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(Bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Wi(p.textureWidth,p.textureHeight,{format:Ln,type:si,depthTexture:new wu(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const at={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Wi(g.framebufferWidth,g.framebufferHeight,{format:Ln,type:si,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(X){for(let tt=0;tt<X.removed.length;tt++){const at=X.removed[tt],j=y.indexOf(at);j>=0&&(y[j]=null,v[j].disconnect(at))}for(let tt=0;tt<X.added.length;tt++){const at=X.added[tt];let j=y.indexOf(at);if(j===-1){for(let Bt=0;Bt<v.length;Bt++)if(Bt>=y.length){y.push(at),j=Bt;break}else if(y[Bt]===null){y[Bt]=at,j=Bt;break}if(j===-1)break}const gt=v[j];gt&&gt.connect(at)}}const q=new L,Q=new L;function F(X,tt,at){q.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(at.matrixWorld);const j=q.distanceTo(Q),gt=tt.projectionMatrix.elements,Bt=at.projectionMatrix.elements,St=gt[14]/(gt[10]-1),Kt=gt[14]/(gt[10]+1),lt=(gt[9]+1)/gt[5],ht=(gt[9]-1)/gt[5],P=(gt[8]-1)/gt[0],Nt=(Bt[8]+1)/Bt[0],pt=St*P,zt=St*Nt,xt=j/(-P+Nt),Ht=xt*-P;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ(xt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const bt=St+xt,M=Kt+xt,w=pt-Ht,U=zt+(j-Ht),Y=lt*Kt/M*bt,ot=ht*Kt/M*bt;X.projectionMatrix.makePerspective(w,U,Y,ot,bt,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function G(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,at=X.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(at=x.depthFar)),S.near=R.near=C.near=tt,S.far=R.far=C.far=at,(z!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),z=S.near,N=S.far),C.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,S.layers.mask=C.layers.mask|R.layers.mask;const j=X.parent,gt=S.cameras;G(S,j);for(let Bt=0;Bt<gt.length;Bt++)G(gt[Bt],j);gt.length===2?F(S,C,R):S.projectionMatrix.copy(C.projectionMatrix),$(X,S,j)};function $(X,tt,at){at===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=co*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let et=null;function rt(X,tt){if(u=tt.getViewerPose(l||r),m=tt,u!==null){const at=u.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let j=!1;at.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let St=0;St<at.length;St++){const Kt=at[St];let lt=null;if(g!==null)lt=g.getViewport(Kt);else{const P=h.getViewSubImage(p,Kt);lt=P.viewport,St===0&&(t.setRenderTargetTextures(_,P.colorTexture,p.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(_))}let ht=b[St];ht===void 0&&(ht=new mn,ht.layers.enable(St),ht.viewport=new Me,b[St]=ht),ht.matrix.fromArray(Kt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Kt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(lt.x,lt.y,lt.width,lt.height),St===0&&(S.matrix.copy(ht.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push(ht)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const St=h.getDepthInformation(at[0]);St&&St.isValid&&St.texture&&x.init(t,St,s.renderState)}}for(let at=0;at<v.length;at++){const j=y[at],gt=v[at];j!==null&&gt!==void 0&&gt.update(j,tt,l||r)}et&&et(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const st=new Lu;st.setAnimationLoop(rt),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}}const zi=new Gn,My=new Te;function wy(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,yu(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,_,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(f,d):d.isMeshToonMaterial?(o(f,d),h(f,d)):d.isMeshPhongMaterial?(o(f,d),u(f,d)):d.isMeshStandardMaterial?(o(f,d),p(f,d),d.isMeshPhysicalMaterial&&g(f,d,y)):d.isMeshMatcapMaterial?(o(f,d),m(f,d)):d.isMeshDepthMaterial?o(f,d):d.isMeshDistanceMaterial?(o(f,d),x(f,d)):d.isMeshNormalMaterial?o(f,d):d.isLineBasicMaterial?(r(f,d),d.isLineDashedMaterial&&a(f,d)):d.isPointsMaterial?c(f,d,_,v):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===en&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===en&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);const _=t.get(d),v=_.envMap,y=_.envMapRotation;v&&(f.envMap.value=v,zi.copy(y),zi.x*=-1,zi.y*=-1,zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),f.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(zi)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function r(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function a(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function c(f,d,_,v){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*_,f.scale.value=v*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function g(f,d,_){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){const _=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",f));const T=v.program;n.updateUBOMapping(_,T);const A=t.render.frame;o[_.id]!==A&&(p(_),o[_.id]=A)}function u(_){const v=h();_.__bindingPointIndex=v;const y=i.createBuffer(),T=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const v=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,C=y.length;A<C;A++){const R=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,S=R.length;b<S;b++){const z=R[b];if(g(z,A,b,T)===!0){const N=z.__offset,I=Array.isArray(z.value)?z.value:[z.value];let W=0;for(let B=0;B<I.length;B++){const q=I[B],Q=x(q);typeof q=="number"||typeof q=="boolean"?(z.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,N+W,z.__data)):q.isMatrix3?(z.__data[0]=q.elements[0],z.__data[1]=q.elements[1],z.__data[2]=q.elements[2],z.__data[3]=0,z.__data[4]=q.elements[3],z.__data[5]=q.elements[4],z.__data[6]=q.elements[5],z.__data[7]=0,z.__data[8]=q.elements[6],z.__data[9]=q.elements[7],z.__data[10]=q.elements[8],z.__data[11]=0):(q.toArray(z.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(_,v,y,T){const A=_.value,C=v+"_"+y;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const R=T[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(_){const v=_.uniforms;let y=0;const T=16;for(let C=0,R=v.length;C<R;C++){const b=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,z=b.length;S<z;S++){const N=b[S],I=Array.isArray(N.value)?N.value:[N.value];for(let W=0,B=I.length;W<B;W++){const q=I[W],Q=x(q),F=y%T,G=F%Q.boundary,$=F+G;y+=G,$!==0&&T-$<Q.storage&&(y+=T-$),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Q.storage}}}const A=y%T;return A>0&&(y+=T-A),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function f(_){const v=_.target;v.removeEventListener("dispose",f);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class by{constructor(t={}){const{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const m=new Uint32Array(4),x=new Int32Array(4);let f=null,d=null;const _=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=gi,this.toneMappingExposure=1;const y=this;let T=!1,A=0,C=0,R=null,b=-1,S=null;const z=new Me,N=new Me;let I=null;const W=new Vt(0);let B=0,q=e.width,Q=e.height,F=1,G=null,$=null;const et=new Me(0,0,q,Q),rt=new Me(0,0,q,Q);let st=!1;const X=new qc;let tt=!1,at=!1;this.transmissionResolutionScale=1;const j=new Te,gt=new Te,Bt=new L,St=new Me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ht(){return R===null?F:1}let P=n;function Nt(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){const k="webgl2";if(P=Nt(k,E),P===null)throw Nt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let pt,zt,xt,Ht,bt,M,w,U,Y,ot,H,J,dt,vt,Gt,ft,Lt,Zt,$t,Ft,ce,ie,we,O;function At(){pt=new Dg(P),pt.init(),ie=new gy(P,pt),zt=new Ag(P,pt,t,ie),xt=new py(P,pt),zt.reverseDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),Ht=new Fg(P),bt=new ey,M=new my(P,pt,xt,bt,zt,ie,Ht),w=new Rg(y),U=new Ig(y),Y=new Hp(P),we=new Tg(P,Y),ot=new Ug(P,Y,Ht,we),H=new Bg(P,ot,Y,Ht),$t=new Og(P,zt,M),ft=new Cg(bt),J=new ty(y,w,U,pt,zt,we,ft),dt=new wy(y,bt),vt=new iy,Gt=new ly(pt),Zt=new bg(y,w,U,xt,H,g,c),Lt=new dy(y,H,zt),O=new Sy(P,Ht,zt,xt),Ft=new Eg(P,pt,Ht),ce=new Ng(P,pt,Ht),Ht.programs=J.programs,y.capabilities=zt,y.extensions=pt,y.properties=bt,y.renderLists=vt,y.shadowMap=Lt,y.state=xt,y.info=Ht}At();const nt=new _y(y,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(q,Q,!1))},this.getSize=function(E){return E.set(q,Q)},this.setSize=function(E,k,Z=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,Q=k,e.width=Math.floor(E*F),e.height=Math.floor(k*F),Z===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(q*F,Q*F).floor()},this.setDrawingBufferSize=function(E,k,Z){q=E,Q=k,F=Z,e.width=Math.floor(E*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,k,Z,K){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,k,Z,K),xt.viewport(z.copy(et).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,k,Z,K){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,k,Z,K),xt.scissor(N.copy(rt).multiplyScalar(F).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(E){xt.setScissorTest(st=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Z=!0){let K=0;if(E){let V=!1;if(R!==null){const mt=R.texture.format;V=mt===Vc||mt===Gc||mt===kc}if(V){const mt=R.texture.type,Ct=mt===si||mt===Hi||mt===ao||mt===Ts||mt===Oc||mt===Bc,It=Zt.getClearColor(),Ot=Zt.getClearAlpha(),Jt=It.r,jt=It.g,Xt=It.b;Ct?(m[0]=Jt,m[1]=jt,m[2]=Xt,m[3]=Ot,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Jt,x[1]=jt,x[2]=Xt,x[3]=Ot,P.clearBufferiv(P.COLOR,0,x))}else K|=P.COLOR_BUFFER_BIT}k&&(K|=P.DEPTH_BUFFER_BIT),Z&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Zt.dispose(),vt.dispose(),Gt.dispose(),bt.dispose(),w.dispose(),U.dispose(),H.dispose(),we.dispose(),O.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ml),nt.removeEventListener("sessionend",gl),Si.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Ht.autoReset,k=Lt.enabled,Z=Lt.autoUpdate,K=Lt.needsUpdate,V=Lt.type;At(),Ht.autoReset=E,Lt.enabled=k,Lt.autoUpdate=Z,Lt.needsUpdate=K,Lt.type=V}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){const k=E.target;k.removeEventListener("dispose",ee),Re(k)}function Re(E){Ze(E),bt.remove(E)}function Ze(E){const k=bt.get(E).programs;k!==void 0&&(k.forEach(function(Z){J.releaseProgram(Z)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Z,K,V,mt){k===null&&(k=Kt);const Ct=V.isMesh&&V.matrixWorld.determinant()<0,It=xd(E,k,Z,K,V);xt.setMaterial(K,Ct);let Ot=Z.index,Jt=1;if(K.wireframe===!0){if(Ot=ot.getWireframeAttribute(Z),Ot===void 0)return;Jt=2}const jt=Z.drawRange,Xt=Z.attributes.position;let le=jt.start*Jt,me=(jt.start+jt.count)*Jt;mt!==null&&(le=Math.max(le,mt.start*Jt),me=Math.min(me,(mt.start+mt.count)*Jt)),Ot!==null?(le=Math.max(le,0),me=Math.min(me,Ot.count)):Xt!=null&&(le=Math.max(le,0),me=Math.min(me,Xt.count));const Fe=me-le;if(Fe<0||Fe===1/0)return;we.setup(V,K,It,Z,Ot);let ze,he=Ft;if(Ot!==null&&(ze=Y.get(Ot),he=ce,he.setIndex(ze)),V.isMesh)K.wireframe===!0?(xt.setLineWidth(K.wireframeLinewidth*ht()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(V.isLine){let qt=K.linewidth;qt===void 0&&(qt=1),xt.setLineWidth(qt*ht()),V.isLineSegments?he.setMode(P.LINES):V.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else V.isPoints?he.setMode(P.POINTS):V.isSprite&&he.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))he.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,Ye=V._multiDrawCounts,ge=V._multiDrawCount,An=Ot?Y.get(Ot).bytesPerElement:1,Zi=bt.get(K).currentProgram.getUniforms();for(let dn=0;dn<ge;dn++)Zi.setValue(P,"_gl_DrawID",dn),he.render(qt[dn]/An,Ye[dn])}else if(V.isInstancedMesh)he.renderInstances(le,Fe,V.count);else if(Z.isInstancedBufferGeometry){const qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ye=Math.min(Z.instanceCount,qt);he.renderInstances(le,Fe,Ye)}else he.render(le,Fe)};function ye(E,k,Z){E.transparent===!0&&E.side===de&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Ao(E,k,Z),E.side=wi,E.needsUpdate=!0,Ao(E,k,Z),E.side=de):Ao(E,k,Z)}this.compile=function(E,k,Z=null){Z===null&&(Z=E),d=Gt.get(Z),d.init(k),v.push(d),Z.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),E!==Z&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const K=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const mt=V.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){const It=mt[Ct];ye(It,Z,V),K.add(It)}else ye(mt,Z,V),K.add(mt)}),d=v.pop(),K},this.compileAsync=function(E,k,Z=null){const K=this.compile(E,k,Z);return new Promise(V=>{function mt(){if(K.forEach(function(Ct){bt.get(Ct).currentProgram.isReady()&&K.delete(Ct)}),K.size===0){V(E);return}setTimeout(mt,10)}pt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let En=null;function Xn(E){En&&En(E)}function ml(){Si.stop()}function gl(){Si.start()}const Si=new Lu;Si.setAnimationLoop(Xn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(E){En=E,nt.setAnimationLoop(E),E===null?Si.stop():Si.start()},nt.addEventListener("sessionstart",ml),nt.addEventListener("sessionend",gl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(k),k=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,k,R),d=Gt.get(E,v.length),d.init(k),v.push(d),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(gt),at=this.localClippingEnabled,tt=ft.init(this.clippingPlanes,at),f=vt.get(E,_.length),f.init(),_.push(f),nt.enabled===!0&&nt.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Vr(mt,k,-1/0,y.sortObjects)}Vr(E,k,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(G,$),lt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,lt&&Zt.addToRenderList(f,E),this.info.render.frame++,tt===!0&&ft.beginShadows();const Z=d.state.shadowsArray;Lt.render(Z,E,k),tt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=f.opaque,V=f.transmissive;if(d.setupLights(),k.isArrayCamera){const mt=k.cameras;if(V.length>0)for(let Ct=0,It=mt.length;Ct<It;Ct++){const Ot=mt[Ct];yl(K,V,E,Ot)}lt&&Zt.render(E);for(let Ct=0,It=mt.length;Ct<It;Ct++){const Ot=mt[Ct];xl(f,E,Ot,Ot.viewport)}}else V.length>0&&yl(K,V,E,k),lt&&Zt.render(E),xl(f,E,k);R!==null&&C===0&&(M.updateMultisampleRenderTarget(R),M.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,k),we.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],tt===!0&&ft.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?f=_[_.length-1]:f=null};function Vr(E,k,Z,K){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){K&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);const Ct=H.update(E),It=E.material;It.visible&&f.push(E,Ct,It,Z,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const Ct=H.update(E),It=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),St.copy(Ct.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(It)){const Ot=Ct.groups;for(let Jt=0,jt=Ot.length;Jt<jt;Jt++){const Xt=Ot[Jt],le=It[Xt.materialIndex];le&&le.visible&&f.push(E,Ct,le,Z,St.z,Xt)}}else It.visible&&f.push(E,Ct,It,Z,St.z,null)}}const mt=E.children;for(let Ct=0,It=mt.length;Ct<It;Ct++)Vr(mt[Ct],k,Z,K)}function xl(E,k,Z,K){const V=E.opaque,mt=E.transmissive,Ct=E.transparent;d.setupLightsView(Z),tt===!0&&ft.setGlobalState(y.clippingPlanes,Z),K&&xt.viewport(z.copy(K)),V.length>0&&Eo(V,k,Z),mt.length>0&&Eo(mt,k,Z),Ct.length>0&&Eo(Ct,k,Z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function yl(E,k,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Wi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?go:si,minFilter:Gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const mt=d.state.transmissionRenderTarget[K.id],Ct=K.viewport||z;mt.setSize(Ct.z*y.transmissionResolutionScale,Ct.w*y.transmissionResolutionScale);const It=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(W),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Zt.render(Z);const Ot=y.toneMapping;y.toneMapping=gi;const Jt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),tt===!0&&ft.setGlobalState(y.clippingPlanes,K),Eo(E,Z,K),M.updateMultisampleRenderTarget(mt),M.updateRenderTargetMipmap(mt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Xt=0,le=k.length;Xt<le;Xt++){const me=k[Xt],Fe=me.object,ze=me.geometry,he=me.material,qt=me.group;if(he.side===de&&Fe.layers.test(K.layers)){const Ye=he.side;he.side=en,he.needsUpdate=!0,vl(Fe,Z,K,ze,he,qt),he.side=Ye,he.needsUpdate=!0,jt=!0}}jt===!0&&(M.updateMultisampleRenderTarget(mt),M.updateRenderTargetMipmap(mt))}y.setRenderTarget(It),y.setClearColor(W,B),Jt!==void 0&&(K.viewport=Jt),y.toneMapping=Ot}function Eo(E,k,Z){const K=k.isScene===!0?k.overrideMaterial:null;for(let V=0,mt=E.length;V<mt;V++){const Ct=E[V],It=Ct.object,Ot=Ct.geometry,Jt=K===null?Ct.material:K,jt=Ct.group;It.layers.test(Z.layers)&&vl(It,k,Z,Ot,Jt,jt)}}function vl(E,k,Z,K,V,mt){E.onBeforeRender(y,k,Z,K,V,mt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,k,Z,K,E,mt),V.transparent===!0&&V.side===de&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,y.renderBufferDirect(Z,k,K,V,E,mt),V.side=wi,V.needsUpdate=!0,y.renderBufferDirect(Z,k,K,V,E,mt),V.side=de):y.renderBufferDirect(Z,k,K,V,E,mt),E.onAfterRender(y,k,Z,K,V,mt)}function Ao(E,k,Z){k.isScene!==!0&&(k=Kt);const K=bt.get(E),V=d.state.lights,mt=d.state.shadowsArray,Ct=V.state.version,It=J.getParameters(E,V.state,mt,k,Z),Ot=J.getProgramCacheKey(It);let Jt=K.programs;K.environment=E.isMeshStandardMaterial?k.environment:null,K.fog=k.fog,K.envMap=(E.isMeshStandardMaterial?U:w).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Jt===void 0&&(E.addEventListener("dispose",ee),Jt=new Map,K.programs=Jt);let jt=Jt.get(Ot);if(jt!==void 0){if(K.currentProgram===jt&&K.lightsStateVersion===Ct)return Ml(E,It),jt}else It.uniforms=J.getUniforms(E),E.onBeforeCompile(It,y),jt=J.acquireProgram(It,Ot),Jt.set(Ot,jt),K.uniforms=It.uniforms;const Xt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=ft.uniform),Ml(E,It),K.needsLights=vd(E),K.lightsStateVersion=Ct,K.needsLights&&(Xt.ambientLightColor.value=V.state.ambient,Xt.lightProbe.value=V.state.probe,Xt.directionalLights.value=V.state.directional,Xt.directionalLightShadows.value=V.state.directionalShadow,Xt.spotLights.value=V.state.spot,Xt.spotLightShadows.value=V.state.spotShadow,Xt.rectAreaLights.value=V.state.rectArea,Xt.ltc_1.value=V.state.rectAreaLTC1,Xt.ltc_2.value=V.state.rectAreaLTC2,Xt.pointLights.value=V.state.point,Xt.pointLightShadows.value=V.state.pointShadow,Xt.hemisphereLights.value=V.state.hemi,Xt.directionalShadowMap.value=V.state.directionalShadowMap,Xt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xt.spotShadowMap.value=V.state.spotShadowMap,Xt.spotLightMatrix.value=V.state.spotLightMatrix,Xt.spotLightMap.value=V.state.spotLightMap,Xt.pointShadowMap.value=V.state.pointShadowMap,Xt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=jt,K.uniformsList=null,jt}function _l(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ml(E,k){const Z=bt.get(E);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function xd(E,k,Z,K,V){k.isScene!==!0&&(k=Kt),M.resetTextureUnits();const mt=k.fog,Ct=K.isMeshStandardMaterial?k.environment:null,It=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:As,Ot=(K.isMeshStandardMaterial?U:w).get(K.envMap||Ct),Jt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xt=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,me=!!Z.morphAttributes.color;let Fe=gi;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Fe=y.toneMapping);const ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=ze!==void 0?ze.length:0,qt=bt.get(K),Ye=d.state.lights;if(tt===!0&&(at===!0||E!==S)){const je=E===S&&K.id===b;ft.setState(K,E,je)}let ge=!1;K.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ye.state.version||qt.outputColorSpace!==It||V.isBatchedMesh&&qt.batching===!1||!V.isBatchedMesh&&qt.batching===!0||V.isBatchedMesh&&qt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qt.instancing===!1||!V.isInstancedMesh&&qt.instancing===!0||V.isSkinnedMesh&&qt.skinning===!1||!V.isSkinnedMesh&&qt.skinning===!0||V.isInstancedMesh&&qt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qt.instancingMorph===!1&&V.morphTexture!==null||qt.envMap!==Ot||K.fog===!0&&qt.fog!==mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ft.numPlanes||qt.numIntersection!==ft.numIntersection)||qt.vertexAlphas!==Jt||qt.vertexTangents!==jt||qt.morphTargets!==Xt||qt.morphNormals!==le||qt.morphColors!==me||qt.toneMapping!==Fe||qt.morphTargetsCount!==he)&&(ge=!0):(ge=!0,qt.__version=K.version);let An=qt.currentProgram;ge===!0&&(An=Ao(K,k,V));let Zi=!1,dn=!1,Os=!1;const Ae=An.getUniforms(),_n=qt.uniforms;if(xt.useProgram(An.program)&&(Zi=!0,dn=!0,Os=!0),K.id!==b&&(b=K.id,dn=!0),Zi||S!==E){xt.buffers.depth.getReversed()?(j.copy(E.projectionMatrix),Af(j),Cf(j),Ae.setValue(P,"projectionMatrix",j)):Ae.setValue(P,"projectionMatrix",E.projectionMatrix),Ae.setValue(P,"viewMatrix",E.matrixWorldInverse);const cn=Ae.map.cameraPosition;cn!==void 0&&cn.setValue(P,Bt.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&Ae.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ae.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,dn=!0,Os=!0)}if(V.isSkinnedMesh){Ae.setOptional(P,V,"bindMatrix"),Ae.setOptional(P,V,"bindMatrixInverse");const je=V.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ae.setValue(P,"boneTexture",je.boneTexture,M))}V.isBatchedMesh&&(Ae.setOptional(P,V,"batchingTexture"),Ae.setValue(P,"batchingTexture",V._matricesTexture,M),Ae.setOptional(P,V,"batchingIdTexture"),Ae.setValue(P,"batchingIdTexture",V._indirectTexture,M),Ae.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Ae.setValue(P,"batchingColorTexture",V._colorsTexture,M));const Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&$t.update(V,Z,An),(dn||qt.receiveShadow!==V.receiveShadow)&&(qt.receiveShadow=V.receiveShadow,Ae.setValue(P,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(_n.envMap.value=Ot,_n.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&k.environment!==null&&(_n.envMapIntensity.value=k.environmentIntensity),dn&&(Ae.setValue(P,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&yd(_n,Os),mt&&K.fog===!0&&dt.refreshFogUniforms(_n,mt),dt.refreshMaterialUniforms(_n,K,F,Q,d.state.transmissionRenderTarget[E.id]),ur.upload(P,_l(qt),_n,M)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ur.upload(P,_l(qt),_n,M),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ae.setValue(P,"center",V.center),Ae.setValue(P,"modelViewMatrix",V.modelViewMatrix),Ae.setValue(P,"normalMatrix",V.normalMatrix),Ae.setValue(P,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const je=K.uniformsGroups;for(let cn=0,Hr=je.length;cn<Hr;cn++){const bi=je[cn];O.update(bi,An),O.bind(bi,An)}}return An}function yd(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function vd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,Z){bt.get(E.texture).__webglTexture=k,bt.get(E.depthTexture).__webglTexture=Z;const K=bt.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const Z=bt.get(E);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};const _d=P.createFramebuffer();this.setRenderTarget=function(E,k=0,Z=0){R=E,A=k,C=Z;let K=!0,V=null,mt=!1,Ct=!1;if(E){const Ot=bt.get(E);if(Ot.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Ot.__webglFramebuffer===void 0)M.setupRenderTarget(E);else if(Ot.__hasExternalTextures)M.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xt=E.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&bt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(E)}}const Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ct=!0);const jt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[k])?V=jt[k][Z]:V=jt[k],mt=!0):E.samples>0&&M.useMultisampledRTT(E)===!1?V=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?V=jt[Z]:V=jt,z.copy(E.viewport),N.copy(E.scissor),I=E.scissorTest}else z.copy(et).multiplyScalar(F).floor(),N.copy(rt).multiplyScalar(F).floor(),I=st;if(Z!==0&&(V=_d),xt.bindFramebuffer(P.FRAMEBUFFER,V)&&K&&xt.drawBuffers(E,V),xt.viewport(z),xt.scissor(N),xt.setScissorTest(I),mt){const Ot=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,Z)}else if(Ct){const Ot=bt.get(E.texture),Jt=k;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,Z,Jt)}else if(E!==null&&Z!==0){const Ot=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ot.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(E,k,Z,K,V,mt,Ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){xt.bindFramebuffer(P.FRAMEBUFFER,It);try{const Ot=E.texture,Jt=Ot.format,jt=Ot.type;if(!zt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-K&&Z>=0&&Z<=E.height-V&&P.readPixels(k,Z,K,V,ie.convert(Jt),ie.convert(jt),mt)}finally{const Ot=R!==null?bt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,k,Z,K,V,mt,Ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){const Ot=E.texture,Jt=Ot.format,jt=Ot.type;if(!zt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-K&&Z>=0&&Z<=E.height-V){xt.bindFramebuffer(P.FRAMEBUFFER,It);const Xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(k,Z,K,V,ie.convert(Jt),ie.convert(jt),0);const le=R!==null?bt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,le);const me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ef(P,me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.deleteBuffer(Xt),P.deleteSync(me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,Z=0){E.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const K=Math.pow(2,-Z),V=Math.floor(E.image.width*K),mt=Math.floor(E.image.height*K),Ct=k!==null?k.x:0,It=k!==null?k.y:0;M.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Ct,It,V,mt),xt.unbindTexture()};const Md=P.createFramebuffer(),wd=P.createFramebuffer();this.copyTextureToTexture=function(E,k,Z=null,K=null,V=0,mt=null){E.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1],k=arguments[2],mt=arguments[3]||0,Z=null),mt===null&&(V!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=V,V=0):mt=0);let Ct,It,Ot,Jt,jt,Xt,le,me,Fe;const ze=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(Z!==null)Ct=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Ot=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,jt=Z.min.y,Xt=Z.isBox3?Z.min.z:0;else{const Mn=Math.pow(2,-V);Ct=Math.floor(ze.width*Mn),It=Math.floor(ze.height*Mn),E.isDataArrayTexture?Ot=ze.depth:E.isData3DTexture?Ot=Math.floor(ze.depth*Mn):Ot=1,Jt=0,jt=0,Xt=0}K!==null?(le=K.x,me=K.y,Fe=K.z):(le=0,me=0,Fe=0);const he=ie.convert(k.format),qt=ie.convert(k.type);let Ye;k.isData3DTexture?(M.setTexture3D(k,0),Ye=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(M.setTexture2DArray(k,0),Ye=P.TEXTURE_2D_ARRAY):(M.setTexture2D(k,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const ge=P.getParameter(P.UNPACK_ROW_LENGTH),An=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zi=P.getParameter(P.UNPACK_SKIP_PIXELS),dn=P.getParameter(P.UNPACK_SKIP_ROWS),Os=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ze.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Jt),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);const Ae=E.isDataArrayTexture||E.isData3DTexture,_n=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const Mn=bt.get(E),je=bt.get(k),cn=bt.get(Mn.__renderTarget),Hr=bt.get(je.__renderTarget);xt.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let bi=0;bi<Ot;bi++)Ae&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,V,Xt+bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(k).__webglTexture,mt,Fe+bi)),P.blitFramebuffer(Jt,jt,Ct,It,le,me,Ct,It,P.DEPTH_BUFFER_BIT,P.NEAREST);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||bt.has(E)){const Mn=bt.get(E),je=bt.get(k);xt.bindFramebuffer(P.READ_FRAMEBUFFER,Md),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,wd);for(let cn=0;cn<Ot;cn++)Ae?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,V,Xt+cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,V),_n?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,mt,Fe+cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,mt),V!==0?P.blitFramebuffer(Jt,jt,Ct,It,le,me,Ct,It,P.COLOR_BUFFER_BIT,P.NEAREST):_n?P.copyTexSubImage3D(Ye,mt,le,me,Fe+cn,Jt,jt,Ct,It):P.copyTexSubImage2D(Ye,mt,le,me,Jt,jt,Ct,It);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _n?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ye,mt,le,me,Fe,Ct,It,Ot,he,qt,ze.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,mt,le,me,Fe,Ct,It,Ot,he,ze.data):P.texSubImage3D(Ye,mt,le,me,Fe,Ct,It,Ot,he,qt,ze):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,le,me,Ct,It,he,qt,ze.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,le,me,ze.width,ze.height,he,ze.data):P.texSubImage2D(P.TEXTURE_2D,mt,le,me,Ct,It,he,qt,ze);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,An),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zi),P.pixelStorei(P.UNPACK_SKIP_ROWS,dn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Os),mt===0&&k.generateMipmaps&&P.generateMipmap(Ye),xt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,Z=null,K=null,V=0){return E.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,E=arguments[2],k=arguments[3],V=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,Z,K,V)},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&M.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?M.setTextureCube(E,0):E.isData3DTexture?M.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?M.setTexture2DArray(E,0):M.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,xt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const pe=[{id:1,name:"Smuggler's Cove",par:2,hint:"Pull back to set power • Slide left/right to aim • Release to shoot",tee:{x:0,y:0,z:4.1},cup:{x:0,y:0,z:-4,radius:.36},camera:{yaw:.22,pitch:.72,distance:13.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:4.6,rz:7.5,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:4.4,d:11.2,y0:0,y1:0,poly:[[-2.2,5.6],[2.2,5.6],[2.2,-2.6],[1.35,-5.6],[-1.35,-5.6],[-2.2,-2.6]]}],walls:[{x1:-2.2,z1:5.6,x2:-2.2,z2:-2.6,y:0},{x1:2.2,z1:5.6,x2:2.2,z2:-2.6,y:0},{x1:-2.2,z1:5.6,x2:2.2,z2:5.6,y:0},{x1:-2.2,z1:-2.6,x2:-1.35,z2:-5.6,y:0},{x1:2.2,z1:-2.6,x2:1.35,z2:-5.6,y:0},{x1:-1.35,z1:-5.6,x2:1.35,z2:-5.6,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-3.5,y:-.1,z:-4.1,scale:1.15,variant:0},{type:"palm",x:3.4,y:-.1,z:-3.2,scale:1,variant:1},{type:"barrel",x:-3.1,y:-.12,z:3.4,scale:1.05},{type:"torch",x:-2.6,y:-.1,z:-4.9,scale:.95},{type:"torch",x:2.6,y:-.1,z:4.5,scale:.95},{type:"bush",x:3.3,y:-.1,z:2.4,scale:1.05},{type:"anchor",x:-3.2,y:-.12,z:-.4,scale:.95,rot:.8}]},{id:2,name:"Cutlass Bend",par:3,hint:"Hit the glowing chest for a Curve Ball — or bank off the powder wall!",tee:{x:-3.2,y:0,z:4.5},cup:{x:4.5,y:0,z:-2.6,radius:.36},camera:{yaw:.32,pitch:.74,distance:15.8,target:[.3,.2,.5]},island:{cx:.4,cz:.6,rx:7.5,rz:7.4,baseY:-.22},surfaces:[{type:"green",x:-3.2,z:2.2,w:3.6,d:7.6,y0:0,y1:0},{type:"green",x:.6,z:-2.6,w:11.2,d:3.6,y0:0,y1:0}],walls:[{x1:-5,z1:6,x2:-1.4,z2:6,y:0},{x1:-5,z1:6,x2:-5,z2:-2,y:0},{x1:-5,z1:-2,x2:-2.6,z2:-4.4,y:0,bouncy:!0},{x1:-2.6,z1:-4.4,x2:6.2,z2:-4.4,y:0},{x1:6.2,z1:-4.4,x2:6.2,z2:-.8,y:0},{x1:6.2,z1:-.8,x2:-1.4,z2:-.8,y:0},{x1:-1.4,z1:-.8,x2:-1.4,z2:6,y:0}],bumpers:[{x:-2.9,y:0,z:-2.6,r:.42,bounce:1.15}],chests:[{x:-4.05,y:0,z:.4,r:.52,item:"curve",rot:.5}],movers:[],scenery:[{type:"palm",x:1.8,y:-.1,z:2.6,scale:1.2,variant:1},{type:"cannon",x:3.6,y:-.12,z:2.2,scale:1.1,rot:-2.5},{type:"shipwreck",x:-6.2,y:-.2,z:-3.6,scale:.95,rot:.4},{type:"barrel",x:.5,y:-.12,z:1,scale:1},{type:"skullRock",x:-6,y:-.15,z:3.2,scale:.95,rot:.9},{type:"bush",x:2.6,y:-.1,z:4.2,scale:1}]},{id:3,name:"Twin Sandbars",par:4,hint:"Roll over both Sun Switches in the sandbars to lower the stone barrier!",tee:{x:0,y:0,z:4.7},cup:{x:0,y:.9,z:-4.9,radius:.36},camera:{yaw:.24,pitch:.72,distance:15.6,target:[0,.45,-.3]},island:{cx:0,cz:-.3,rx:5.6,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:5.2,d:3.2,y0:0,y1:0},{type:"green",x:0,z:1.4,w:5.2,d:2.8,y0:.9,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.2,w:6.4,d:6.4,y0:.9,y1:.9},{type:"sand",x:-2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"sand",x:2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"fast",x:0,z:-2.1,w:1.45,d:2.7,y0:.9,y1:.9}],walls:[{x1:-2.6,z1:6,x2:2.6,z2:6,y:0},{x1:-2.6,z1:6,x2:-2.6,z2:2.8,y:0},{x1:2.6,z1:6,x2:2.6,z2:2.8,y:0},{x1:-2.6,z1:2.8,x2:-2.6,z2:0,y:0,h:1.38},{x1:2.6,z1:2.8,x2:2.6,z2:0,y:0,h:1.38},{x1:-2.6,z1:0,x2:-3.2,z2:0,y:.9},{x1:2.6,z1:0,x2:3.2,z2:0,y:.9},{x1:-3.2,z1:0,x2:-3.2,z2:-6.4,y:.9},{x1:3.2,z1:0,x2:3.2,z2:-6.4,y:.9},{x1:-3.2,z1:-6.4,x2:3.2,z2:-6.4,y:.9}],puzzleGates:[{id:"h3_barrier",kind:"barrier",x1:-3.1,z1:-3.7,x2:3.1,z2:-3.7,y:.9,h:.65}],puzzleNodes:[{kind:"floorSwitch",x:-2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}},{kind:"floorSwitch",x:2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}}],runeLines:[{color:"#38bdf8",points:[[-2.05,.9,-2.1],[-2.05,.9,-3.7],[0,.9,-3.7]]},{color:"#38bdf8",points:[[2.05,.9,-2.1],[2.05,.9,-3.7],[0,.9,-3.7]]}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.4,z:-5.4,scale:1.2,variant:2},{type:"palm",x:4.3,y:.4,z:-4.5,scale:1.05,variant:0},{type:"palm",x:3.8,y:-.05,z:3.9,scale:.95,variant:1},{type:"skullRock",x:-4.2,y:.25,z:-1.4,scale:1,rot:.8},{type:"barrel",x:4.1,y:.25,z:-.8,scale:1},{type:"torch",x:-3.6,y:.45,z:-6.1,scale:.9},{type:"torch",x:3.6,y:.45,z:-6.1,scale:.9}]},{id:4,name:"Walk the Plank",par:4,hint:"Cross the ship plank and collect all 6 gems to reveal the hidden cup!",hiddenCup:!0,tee:{x:0,y:0,z:5.1},cup:{x:0,y:0,z:-5.2,radius:.36},gems:[{x:-1.7,y:0,z:-3.7,r:.34,color:"#ff4d6d"},{x:1.7,y:0,z:-3.7,r:.34,color:"#4cc9f0"},{x:-1.9,y:0,z:-5.1,r:.34,color:"#2ec4b6"},{x:1.9,y:0,z:-5.1,r:.34,color:"#ffd166"},{x:-1.4,y:0,z:-6.3,r:.34,color:"#c77dff"},{x:1.4,y:0,z:-6.3,r:.34,color:"#ff9f1c"}],camera:{yaw:.28,pitch:.72,distance:16.5,target:[0,.1,-.2]},island:{cx:0,cz:-.2,rx:6.3,rz:9.1,baseY:-.78},surfaces:[{type:"water",x:0,z:.2,w:9.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:0,z:4.8,w:4.8,d:3.4,y0:0,y1:0},{type:"wood",x:0,z:.2,w:2.2,d:6,y0:0,y1:0},{type:"boost",x:0,z:1.7,w:1.4,d:1.7,y0:0,y1:0,boostDir:[0,-1],boostForce:9.5},{type:"green",x:0,z:-4.9,w:5.6,d:4.6,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.5,x2:2.4,z2:6.5,y:0},{x1:-2.4,z1:6.5,x2:-2.4,z2:3.1,y:0},{x1:2.4,z1:6.5,x2:2.4,z2:3.1,y:0},{x1:-2.4,z1:3.1,x2:-1.1,z2:3.1,y:0},{x1:2.4,z1:3.1,x2:1.1,z2:3.1,y:0},{x1:-1.1,z1:3.1,x2:-1.1,z2:1.1,y:0,h:.34},{x1:1.1,z1:3.1,x2:1.1,z2:1.1,y:0,h:.34},{x1:-1.1,z1:-1,x2:-1.1,z2:-2.6,y:0,h:.34},{x1:1.1,z1:-1,x2:1.1,z2:-2.6,y:0,h:.34},{x1:-2.8,z1:-2.6,x2:-1.1,z2:-2.6,y:0},{x1:2.8,z1:-2.6,x2:1.1,z2:-2.6,y:0},{x1:-2.8,z1:-2.6,x2:-2.8,z2:-7.2,y:0},{x1:2.8,z1:-2.6,x2:2.8,z2:-7.2,y:0},{x1:-2.8,z1:-7.2,x2:2.8,z2:-7.2,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.1,y:-.1,z:-5.8,scale:1.15,variant:0},{type:"palm",x:4.1,y:-.1,z:-4.4,scale:1,variant:2},{type:"shipwreck",x:-3.7,y:-.55,z:.3,scale:1,rot:.6},{type:"skullRock",x:3.6,y:-.48,z:-.5,scale:1.1,rot:-.8},{type:"cannon",x:-3.7,y:-.12,z:4.9,scale:1,rot:.5},{type:"barrel",x:3.5,y:-.12,z:5.1,scale:1}]},{id:5,name:"Galleon Mill",par:3,hint:"Hit the glowing chest for a Cannon Ball — or time the spinning mill sails!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:.75,z:-4.6,radius:.36},camera:{yaw:.28,pitch:.68,distance:15.8,target:[0,.55,-.3]},island:{cx:0,cz:-.2,rx:5.4,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.2,w:4.8,d:4.4,y0:0,y1:0},{type:"green",x:0,z:.5,w:4.8,d:3,y0:.75,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.6,w:5.2,d:5.2,y0:.75,y1:.75}],walls:[{x1:-2.4,z1:6.4,x2:2.4,z2:6.4,y:0},{x1:-2.4,z1:6.4,x2:-2.4,z2:2,y:0},{x1:2.4,z1:6.4,x2:2.4,z2:2,y:0},{x1:-2.4,z1:2,x2:-2.4,z2:-1,y:0,h:1.25},{x1:2.4,z1:2,x2:2.4,z2:-1,y:0,h:1.25},{x1:-2.6,z1:-1,x2:-.95,z2:-1,y:.75,h:1.2},{x1:2.6,z1:-1,x2:.95,z2:-1,y:.75,h:1.2},{x1:-2.6,z1:-1,x2:-2.6,z2:-6.2,y:.75},{x1:2.6,z1:-1,x2:2.6,z2:-6.2,y:.75},{x1:-2.6,z1:-6.2,x2:2.6,z2:-6.2,y:.75}],bumpers:[],chests:[{x:1.55,y:0,z:3.1,r:.52,item:"cannon",rot:-.45}],movers:[{kind:"windmill",x:0,y:.75,z:-.85,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:1.15}],scenery:[{type:"palm",x:-4,y:.3,z:-4.2,scale:1.2,variant:1},{type:"palm",x:4,y:.3,z:-5,scale:1.1,variant:0},{type:"cannon",x:-3.6,y:-.05,z:3.8,scale:1,rot:.6},{type:"barrel",x:3.6,y:-.05,z:4.4,scale:1.05},{type:"torch",x:-3.2,y:.55,z:-1.3,scale:.95},{type:"torch",x:3.2,y:.55,z:-1.3,scale:.95}]},{id:6,name:"Powder Keg Alley",par:3,hint:"Hit a glowing Fuse Keg (or use a Cannon Ball) to blast open the Cracked Wall!",tee:{x:0,y:0,z:4.5},cup:{x:0,y:0,z:-4.4,radius:.36},camera:{yaw:.18,pitch:.76,distance:16,target:[0,.2,0]},island:{cx:0,cz:0,rx:5.9,rz:7.9,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:7.4,d:11.4,y0:0,y1:0,poly:[[-2.2,5.7],[2.2,5.7],[3.7,4],[3.7,-4],[2,-5.7],[-2,-5.7],[-3.7,-4],[-3.7,4]]},{type:"fast",x:0,z:-.2,w:4.6,d:5.2,y0:0,y1:0}],walls:[{x1:-2.2,z1:5.7,x2:2.2,z2:5.7,y:0},{x1:-3.7,z1:4,x2:-2.2,z2:5.7,y:0,bouncy:!0},{x1:3.7,z1:4,x2:2.2,z2:5.7,y:0,bouncy:!0},{x1:-3.7,z1:4,x2:-3.7,z2:-4,y:0},{x1:3.7,z1:4,x2:3.7,z2:-4,y:0},{x1:-3.7,z1:-4,x2:-2,z2:-5.7,y:0,bouncy:!0},{x1:3.7,z1:-4,x2:2,z2:-5.7,y:0,bouncy:!0},{x1:-2,z1:-5.7,x2:2,z2:-5.7,y:0}],bumpers:[{x:-1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:0,y:0,z:-.25,r:.54,bounce:1.38}],puzzleGates:[{id:"h6_cracked",kind:"crackedWall",x1:-3.55,z1:-3.3,x2:3.55,z2:-3.3,y:0,h:.72}],puzzleNodes:[{kind:"fuseKeg",x:-1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}},{kind:"fuseKeg",x:1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}}],runeLines:[{color:"#fb923c",points:[[-1.75,0,-2.2],[-1.75,0,-3.3],[0,0,-3.3]]},{color:"#fb923c",points:[[1.75,0,-2.2],[1.75,0,-3.3],[0,0,-3.3]]}],movers:[],scenery:[{type:"palm",x:-4.6,y:-.1,z:-4.6,scale:1.15,variant:0},{type:"palm",x:4.6,y:-.1,z:-4.4,scale:1.05,variant:2},{type:"cannon",x:-4.7,y:-.1,z:0,scale:1.05,rot:1.5},{type:"cannon",x:4.7,y:-.1,z:0,scale:1.05,rot:-1.5},{type:"barrel",x:-4.5,y:-.1,z:4.3,scale:1.05}]},{id:7,name:"Portcullis Passage",par:3,hint:"Strike the Crystal Switches to flip the Blue & Red Portcullis Gates!",tee:{x:-3,y:0,z:4.4},cup:{x:3,y:0,z:-4.4,radius:.36},camera:{yaw:.22,pitch:.76,distance:16.5,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.5,rz:8.1,baseY:-.22},surfaces:[{type:"green",x:-1.3,z:4.4,w:6,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:0,w:3.4,d:6,y0:0,y1:0},{type:"green",x:1.3,z:-4.4,w:6,d:3.2,y0:0,y1:0}],walls:[{x1:-4.3,z1:6,x2:1.7,z2:6,y:0},{x1:-4.3,z1:6,x2:-4.3,z2:2.8,y:0},{x1:-4.3,z1:2.8,x2:-1.7,z2:2.8,y:0},{x1:1.7,z1:6,x2:1.7,z2:-2.8,y:0},{x1:-1.7,z1:2.8,x2:-1.7,z2:-6,y:0},{x1:-1.7,z1:-6,x2:4.3,z2:-6,y:0},{x1:4.3,z1:-6,x2:4.3,z2:-2.8,y:0},{x1:4.3,z1:-2.8,x2:1.7,z2:-2.8,y:0}],bumpers:[{x:.9,y:0,z:5.1,r:.38,bounce:1.18},{x:-.9,y:0,z:-5.1,r:.38,bounce:1.18}],puzzleNodes:[{kind:"crystalSwitch",x:-1.1,y:0,z:3.45,r:.42},{kind:"crystalSwitch",x:1.15,y:0,z:0,r:.42}],runeLines:[{color:"#38bdf8",points:[[-1.1,0,3.45],[0,0,3.45],[0,0,1.25]]},{color:"#f43f5e",points:[[1.15,0,0],[0,0,0],[0,0,-1.25]]}],movers:[{kind:"gate",crystalColor:"blue",x1:-.85,z1:1.25,x2:.85,z2:1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:0},{kind:"gate",crystalColor:"red",x1:-.85,z1:-1.25,x2:.85,z2:-1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:Math.PI}],scenery:[{type:"palm",x:-3.7,y:-.1,z:-1.6,scale:1.2,variant:2},{type:"palm",x:3.7,y:-.1,z:1.8,scale:1.15,variant:0},{type:"skullRock",x:-3.6,y:-.15,z:-4.2,scale:1.1,rot:.6},{type:"torch",x:-2.4,y:-.05,z:0,scale:.95},{type:"torch",x:2.4,y:-.05,z:0,scale:.95},{type:"barrel",x:3.4,y:-.1,z:4.1,scale:1.05},{type:"anchor",x:-3.6,y:-.1,z:.8,scale:1,rot:-.5}]},{id:8,name:"Cannonball Leap",par:4,hint:"Blast up the cursed-gold ramp to leap the lagoon — or take the side plank!",tee:{x:0,y:0,z:5.2},cup:{x:-.3,y:.5,z:-5.1,radius:.36},camera:{yaw:.34,pitch:.68,distance:17.5,target:[.4,.3,-.3]},island:{cx:.4,cz:-.2,rx:6.9,rz:9.3,baseY:-.78},surfaces:[{type:"water",x:.2,z:-.3,w:10.2,d:6.6,y0:-.52,y1:-.52},{type:"green",x:.6,z:5,w:6.4,d:3.6,y0:0,y1:0},{type:"green",x:-.4,z:1.8,w:2.6,d:2.8,y0:1.12,y1:0,slopeAxis:"z"},{type:"boost",x:-.4,z:1.9,w:1.8,d:2,y0:1,y1:.2,slopeAxis:"z",boostDir:[0,-1],boostForce:17.5},{type:"wood",x:2.95,z:.7,w:1.7,d:5,y0:.5,y1:0,slopeAxis:"z"},{type:"green",x:.6,z:-4.4,w:6.4,d:5.2,y0:.5,y1:.5},{type:"sand",x:-1.7,z:-3.2,w:1.6,d:2,y0:.5,y1:.5}],walls:[{x1:-2.6,z1:6.8,x2:3.8,z2:6.8,y:0},{x1:-2.6,z1:6.8,x2:-2.6,z2:3.2,y:0},{x1:3.8,z1:6.8,x2:3.8,z2:3.2,y:0},{x1:-2.6,z1:3.2,x2:-1.7,z2:3.2,y:0},{x1:.9,z1:3.2,x2:2.1,z2:3.2,y:0},{x1:-1.7,z1:3.2,x2:-1.7,z2:.4,y:0,h:1.48},{x1:.9,z1:3.2,x2:.9,z2:.4,y:0,h:1.48},{x1:3.8,z1:3.2,x2:3.8,z2:-1.8,y:0,h:.85},{x1:-2.6,z1:-1.8,x2:-2.6,z2:-7,y:.5},{x1:3.8,z1:-1.8,x2:3.8,z2:-7,y:.5},{x1:-2.6,z1:-7,x2:3.8,z2:-7,y:.5}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.1,z:-5.8,scale:1.2,variant:1},{type:"palm",x:5,y:.1,z:-5.2,scale:1.1,variant:0},{type:"cannon",x:-3.7,y:-.05,z:4.8,scale:1.15,rot:2.9},{type:"shipwreck",x:-3.9,y:-.55,z:-.4,scale:1.05,rot:.9},{type:"torch",x:-3.2,y:.3,z:-2.2,scale:.95}]},{id:9,name:"Capstan Courtyard",par:5,hint:"Roll through the fire pit to ignite your ball, then light both unlit torches!",tee:{x:-3.2,y:0,z:5.4},cup:{x:2.3,y:.1,z:-7.6,radius:.36},camera:{yaw:.3,pitch:.72,distance:18.8,target:[-.3,.35,-1.2]},island:{cx:-.2,cz:-1.3,rx:7.5,rz:10.7,baseY:-.78},surfaces:[{type:"water",x:-1.8,z:-5.8,w:6,d:5.2,y0:-.52,y1:-.52},{type:"green",x:-3.2,z:5,w:3.8,d:3.4,y0:0,y1:0},{type:"green",x:-3.2,z:2.1,w:3.8,d:2.4,y0:.7,y1:0,slopeAxis:"z"},{type:"green",x:-.6,z:-1.5,w:9,d:4.8,y0:.7,y1:.7},{type:"sand",x:-.2,z:0,w:2.1,d:1.6,y0:.7,y1:.7},{type:"wood",x:2.3,z:-5,w:2.8,d:2.2,y0:.1,y1:.7,slopeAxis:"z"},{type:"green",x:2.3,z:-7.7,w:4.6,d:3.4,y0:.1,y1:.1}],walls:[{x1:-5.1,z1:6.7,x2:-1.3,z2:6.7,y:0},{x1:-5.1,z1:6.7,x2:-5.1,z2:3.3,y:0},{x1:-1.3,z1:6.7,x2:-1.3,z2:3.3,y:0},{x1:-5.1,z1:3.3,x2:-5.1,z2:.9,y:0,h:1.15},{x1:-1.3,z1:3.3,x2:-1.3,z2:.9,y:0,h:1.15},{x1:-5.1,z1:.9,x2:-5.1,z2:-2.3,y:.7},{x1:-5.1,z1:-2.3,x2:-3.5,z2:-3.9,y:.7,bouncy:!0},{x1:-3.5,z1:-3.9,x2:.9,z2:-3.9,y:.7},{x1:-1.3,z1:.9,x2:3.9,z2:.9,y:.7},{x1:3.9,z1:.9,x2:3.9,z2:-3.9,y:.7},{x1:3.9,z1:-3.9,x2:3.7,z2:-3.9,y:.7},{x1:.9,z1:-3.9,x2:.9,z2:-6.1,y:.1,h:.95},{x1:3.7,z1:-3.9,x2:3.7,z2:-6.1,y:.1,h:.95},{x1:0,z1:-6,x2:.9,z2:-6,y:.1},{x1:3.7,z1:-6,x2:4.6,z2:-6,y:.1},{x1:0,z1:-6,x2:0,z2:-9.4,y:.1},{x1:4.6,z1:-6,x2:4.6,z2:-9.4,y:.1},{x1:0,z1:-9.4,x2:4.6,z2:-9.4,y:.1}],bumpers:[{x:2.3,y:.7,z:-1.6,r:.44,bounce:1.22}],puzzleGates:[{id:"h9_barrier",kind:"barrier",x1:.95,z1:-6,x2:3.65,z2:-6,y:.1,h:.68}],puzzleNodes:[{kind:"firePit",x:-.2,y:.7,z:-2.55,r:.68},{kind:"brazier",x:2.85,y:.7,z:-.35,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}},{kind:"brazier",x:2.85,y:.7,z:-2.9,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}}],runeLines:[{color:"#ff922b",points:[[2.85,.7,-.35],[2.3,.7,-3.9],[2.3,.1,-6]]},{color:"#ff922b",points:[[2.85,.7,-2.9],[2.3,.7,-3.9]]}],movers:[{kind:"turnstile",x:-2.1,y:.7,z:-1.6,len:1.55,thick:.28,h:.55,omega:1.1}],scenery:[{type:"palm",x:1.4,y:-.05,z:3.8,scale:1.25,variant:0},{type:"palm",x:5.6,y:-.05,z:-8.2,scale:1.1,variant:1},{type:"skullRock",x:-3.2,y:-.42,z:-6.4,scale:1.25,rot:.5},{type:"cannon",x:-5.8,y:.2,z:-4.2,scale:1.1,rot:.8},{type:"barrel",x:5.1,y:.25,z:-1.4,scale:1.05},{type:"torch",x:-.5,y:.05,z:-9,scale:.95},{type:"torch",x:5.1,y:.05,z:-9,scale:.95}]},{id:10,name:"Anchor's Away",par:3,hint:"Time your drive under the swinging iron ship anchor!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:0,z:-4.8,radius:.36},camera:{yaw:.28,pitch:.7,distance:15.8,target:[0,.35,-.1]},island:{cx:0,cz:0,rx:5.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:4.8,d:3.6,y0:0,y1:0},{type:"wood",x:0,z:.4,w:4.4,d:4.4,y0:0,y1:0},{type:"green",x:0,z:-4,w:5.6,d:4.4,y0:0,y1:0},{type:"sand",x:-1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0},{type:"sand",x:1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.2,x2:2.4,z2:6.2,y:0},{x1:-2.4,z1:6.2,x2:-2.4,z2:2.6,y:0},{x1:2.4,z1:6.2,x2:2.4,z2:2.6,y:0},{x1:-2.4,z1:2.6,x2:-2.2,z2:2.6,y:0},{x1:2.4,z1:2.6,x2:2.2,z2:2.6,y:0},{x1:-2.2,z1:2.6,x2:-2.2,z2:-1.8,y:0},{x1:2.2,z1:2.6,x2:2.2,z2:-1.8,y:0},{x1:-2.2,z1:-1.8,x2:-2.8,z2:-1.8,y:0},{x1:2.2,z1:-1.8,x2:2.8,z2:-1.8,y:0},{x1:-2.8,z1:-1.8,x2:-2.8,z2:-6.2,y:0},{x1:2.8,z1:-1.8,x2:2.8,z2:-6.2,y:0},{x1:-2.8,z1:-6.2,x2:2.8,z2:-6.2,y:0}],bumpers:[],movers:[{kind:"pendulum",x:0,y:0,z:.4,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.85,freq:1.55,phase:0,frameSpan:2.35}],scenery:[{type:"palm",x:-3.9,y:-.1,z:-4.8,scale:1.2,variant:0},{type:"palm",x:3.9,y:-.1,z:-4.6,scale:1.1,variant:2},{type:"anchor",x:-3.4,y:-.1,z:3.8,scale:1.15,rot:.5},{type:"barrel",x:3.4,y:-.1,z:4.2,scale:1.05},{type:"torch",x:-3.2,y:-.05,z:-5.9,scale:.95}]},{id:11,name:"Ricochet Brig",par:4,hint:"Bank off the 45° crimson wall to strike the Golden Eye Switch and lower the brig gate!",tee:{x:2.8,y:0,z:4.8},cup:{x:-2.8,y:0,z:-4.8,radius:.36},camera:{yaw:-.22,pitch:.76,distance:16.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.8,rz:8.2,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:9,d:12.4,y0:0,y1:0,poly:[[1.1,6.2],[4.5,6.2],[4.5,.1],[2.7,-1.7],[-1.1,-1.7],[-1.1,-6.2],[-4.5,-6.2],[-4.5,-.1],[-2.7,1.7],[1.1,1.7]]},{type:"fast",x:0,z:0,w:5,d:2.6,y0:0,y1:0}],walls:[{x1:1.1,z1:6.2,x2:4.5,z2:6.2,y:0},{x1:4.5,z1:6.2,x2:4.5,z2:.1,y:0},{x1:4.5,z1:.1,x2:2.7,z2:-1.7,y:0,bouncy:!0},{x1:2.7,z1:-1.7,x2:-1.1,z2:-1.7,y:0},{x1:-1.1,z1:-1.7,x2:-1.1,z2:-6.2,y:0},{x1:-1.1,z1:-6.2,x2:-4.5,z2:-6.2,y:0},{x1:-4.5,z1:-6.2,x2:-4.5,z2:-.1,y:0},{x1:-4.5,z1:-.1,x2:-2.7,z2:1.7,y:0,bouncy:!0},{x1:-2.7,z1:1.7,x2:1.1,z2:1.7,y:0},{x1:1.1,z1:1.7,x2:1.1,z2:6.2,y:0}],bumpers:[{x:.7,y:0,z:-.55,r:.4,bounce:1.25},{x:-.7,y:0,z:.55,r:.4,bounce:1.25}],chests:[{x:3.6,y:0,z:2,r:.52,item:"magic",rot:-.5}],puzzleGates:[{id:"h11_eye_gate",kind:"barrier",x1:-4.45,z1:-2.8,x2:-1.15,z2:-2.8,y:0,h:.68}],puzzleNodes:[{kind:"eyeSwitch",x:2.35,y:0,z:-1.05,r:.48,action:{openGateIds:["h11_eye_gate"],message:"👁️ Golden Eye Struck! Brig Gate Lowered!"}}],runeLines:[{color:"#fbbf24",points:[[2.35,0,-1.05],[-2.8,0,-1.05],[-2.8,0,-2.8]]}],movers:[],scenery:[{type:"palm",x:-3.2,y:-.1,z:4.2,scale:1.2,variant:1},{type:"palm",x:3.3,y:-.1,z:-4.2,scale:1.15,variant:0},{type:"cannon",x:-1.6,y:-.1,z:3.8,scale:1.05,rot:.4},{type:"skullRock",x:4.9,y:-.15,z:-3,scale:1,rot:-1},{type:"barrel",x:-4.9,y:-.12,z:3.1,scale:1},{type:"torch",x:.3,y:-.1,z:4.6,scale:.9},{type:"torch",x:-.3,y:-.1,z:-4.6,scale:.9}]},{id:12,name:"Dead Man's Split",par:4,hint:"Risk the narrow left boost plank at the flag, or time the right gate!",tee:{x:0,y:0,z:5.2},cup:{x:-1.6,y:0,z:-5.4,radius:.36},camera:{yaw:.24,pitch:.72,distance:17.2,target:[0,.1,-.2]},island:{cx:0,cz:-.1,rx:6.8,rz:9.4,baseY:-.78},surfaces:[{type:"water",x:0,z:0,w:10.6,d:6.4,y0:-.52,y1:-.52},{type:"green",x:0,z:5,w:6.6,d:3.6,y0:0,y1:0},{type:"wood",x:-2.1,z:0,w:1.7,d:6.6,y0:0,y1:0},{type:"boost",x:-2.1,z:1.2,w:1.15,d:2.2,y0:0,y1:0,boostDir:[0,-1],boostForce:11.5},{type:"wood",x:2,z:0,w:2.4,d:6.6,y0:0,y1:0},{type:"green",x:0,z:-5.1,w:6.6,d:3.8,y0:0,y1:0}],walls:[{x1:-3.3,z1:6.8,x2:3.3,z2:6.8,y:0},{x1:-3.3,z1:6.8,x2:-3.3,z2:3.2,y:0},{x1:3.3,z1:6.8,x2:3.3,z2:3.2,y:0},{x1:-3.3,z1:3.2,x2:-2.95,z2:3.2,y:0},{x1:-1.25,z1:3.2,x2:.8,z2:3.2,y:0},{x1:3.2,z1:3.2,x2:3.3,z2:3.2,y:0},{x1:-2.95,z1:3.2,x2:-2.95,z2:1.2,y:0,h:.34},{x1:-2.95,z1:-1.2,x2:-2.95,z2:-3.2,y:0,h:.34},{x1:.8,z1:3.2,x2:.8,z2:-3.2,y:0,h:.36},{x1:3.2,z1:3.2,x2:3.2,z2:-3.2,y:0,h:.36},{x1:-3.3,z1:-3.2,x2:-2.95,z2:-3.2,y:0},{x1:-1.25,z1:-3.2,x2:.8,z2:-3.2,y:0},{x1:3.2,z1:-3.2,x2:3.3,z2:-3.2,y:0},{x1:-3.3,z1:-3.2,x2:-3.3,z2:-7,y:0},{x1:-3.3,z1:-7,x2:1.5,z2:-7,y:0},{x1:1.5,z1:-7,x2:3.3,z2:-5.2,y:0,bouncy:!0},{x1:3.3,z1:-5.2,x2:3.3,z2:-3.2,y:0}],bumpers:[],chests:[{x:2.1,y:0,z:-4.4,r:.52,item:"empty",rot:-.55}],movers:[{kind:"gate",x1:1.38,z1:0,x2:2.62,z2:0,y:0,w:.96,d:.36,h:.52,freq:1.4,phase:0}],scenery:[{type:"palm",x:-4.8,y:-.1,z:-5.8,scale:1.2,variant:2},{type:"palm",x:4.8,y:-.1,z:5.4,scale:1.1,variant:0},{type:"skullRock",x:-.25,y:-.45,z:0,scale:1.05,rot:.1},{type:"shipwreck",x:-4.7,y:-.55,z:.4,scale:1,rot:.7},{type:"barrel",x:-4.4,y:-.1,z:5.5,scale:1}]},{id:13,name:"Crosswind Ramparts",par:4,hint:"Strike the Wind Vane on the east bastion to shift the gale & halt the 4-arm capstan!",tee:{x:-3.6,y:0,z:4.5},cup:{x:-2.4,y:.75,z:-4.1,radius:.36},camera:{yaw:.28,pitch:.74,distance:17.6,target:[.4,.4,.2]},island:{cx:.4,cz:.2,rx:7.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:-3.6,z:4.5,w:3.4,d:3.6,y0:0,y1:0},{type:"wood",x:-.2,z:4.5,w:3.4,d:3.6,y0:0,y1:.75,slopeAxis:"x"},{type:"green",x:3.5,z:.2,w:4,d:12.2,y0:.75,y1:.75},{type:"sand",x:2.35,z:1.3,w:1.5,d:2.4,y0:.75,y1:.75},{type:"green",x:-1.2,z:-4.1,w:5.4,d:3.6,y0:.75,y1:.75}],walls:[{x1:-5.3,z1:6.3,x2:-5.3,z2:2.7,y:0},{x1:-5.3,z1:6.3,x2:-1.9,z2:6.3,y:0},{x1:-5.3,z1:2.7,x2:-1.9,z2:2.7,y:0},{x1:-1.9,z1:6.3,x2:1.5,z2:6.3,y:0,h:1.25},{x1:-1.9,z1:2.7,x2:1.5,z2:2.7,y:0,h:1.25},{x1:1.5,z1:6.3,x2:3.7,z2:6.3,y:.75},{x1:3.7,z1:6.3,x2:5.5,z2:4.5,y:.75,bouncy:!0},{x1:5.5,z1:4.5,x2:5.5,z2:-4.1,y:.75},{x1:5.5,z1:-4.1,x2:3.7,z2:-5.9,y:.75,bouncy:!0},{x1:3.7,z1:-5.9,x2:-3.9,z2:-5.9,y:.75},{x1:-3.9,z1:-5.9,x2:-3.9,z2:-2.3,y:.75},{x1:-3.9,z1:-2.3,x2:1.5,z2:-2.3,y:.75},{x1:1.5,z1:-2.3,x2:1.5,z2:2.7,y:.75}],bumpers:[],puzzleNodes:[{kind:"windVane",x:4.55,y:.75,z:3.6,r:.5,newWind:{x:-.92,z:-.38,mph:14},action:{freezeMoverIndices:[0],message:"🌬️ Wind Shifted! Tailwind & Capstan Halted!"}}],runeLines:[{color:"#38bdf8",points:[[4.55,.75,3.6],[4.55,.75,-1.6],[3.5,.75,-1.6]]}],movers:[{kind:"turnstile",x:3.5,y:.75,z:-1.6,len:1.55,thick:.24,h:.55,omega:1.05,arms:4}],scenery:[{type:"palm",x:-1.4,y:0,z:.2,scale:1.25,variant:1},{type:"cannon",x:-3.4,y:0,z:.3,scale:1.1,rot:1.6},{type:"palm",x:6.2,y:.25,z:-5.2,scale:1.1,variant:0},{type:"barrel",x:-4.8,y:.25,z:-4.8,scale:1.05},{type:"torch",x:6,y:.3,z:.2,scale:.95}]},{id:14,name:"Double-Deck Galleon",par:3,hint:"Climb to the upper ship deck, dodge the kegs & gate, then drop to the bow!",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.15,z:-7.5,radius:.36},camera:{yaw:.34,pitch:.68,distance:19.2,target:[0,.4,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.6,baseY:-.22},surfaces:[{type:"green",x:0,z:6.4,w:4.8,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:3.6,w:3.2,d:2.4,y0:.85,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-.2,w:5.6,d:5.2,y0:.85,y1:.85},{type:"wood",x:0,z:-3.9,w:3,d:2.2,y0:.15,y1:.85,slopeAxis:"z"},{type:"green",x:0,z:-7.1,w:5.2,d:4.2,y0:.15,y1:.15}],walls:[{x1:-2.4,z1:8,x2:2.4,z2:8,y:0},{x1:-2.4,z1:8,x2:-2.4,z2:4.8,y:0},{x1:2.4,z1:8,x2:2.4,z2:4.8,y:0},{x1:-2.4,z1:4.8,x2:-1.6,z2:4.8,y:0},{x1:2.4,z1:4.8,x2:1.6,z2:4.8,y:0},{x1:-1.6,z1:4.8,x2:-1.6,z2:2.4,y:0,h:1.32},{x1:1.6,z1:4.8,x2:1.6,z2:2.4,y:0,h:1.32},{x1:-2.8,z1:2.4,x2:-1.6,z2:2.4,y:.85},{x1:2.8,z1:2.4,x2:1.6,z2:2.4,y:.85},{x1:-2.8,z1:2.4,x2:-2.8,z2:-2.8,y:.85},{x1:2.8,z1:2.4,x2:2.8,z2:-2.8,y:.85},{x1:-2.8,z1:-2.8,x2:-1.5,z2:-2.8,y:.85},{x1:2.8,z1:-2.8,x2:1.5,z2:-2.8,y:.85},{x1:-1.5,z1:-2.8,x2:-1.5,z2:-5,y:.15,h:1.18},{x1:1.5,z1:-2.8,x2:1.5,z2:-5,y:.15,h:1.18},{x1:-2.6,z1:-5,x2:-1.5,z2:-5,y:.15},{x1:2.6,z1:-5,x2:1.5,z2:-5,y:.15},{x1:-2.6,z1:-5,x2:-2.6,z2:-9.2,y:.15},{x1:2.6,z1:-5,x2:2.6,z2:-9.2,y:.15},{x1:-2.6,z1:-9.2,x2:2.6,z2:-9.2,y:.15}],bumpers:[{x:-1.4,y:.85,z:.85,r:.44,bounce:1.25},{x:1.4,y:.85,z:.85,r:.44,bounce:1.25}],chests:[{x:1.55,y:0,z:5.5,r:.52,item:"empty",rot:-.5}],movers:[{kind:"gate",x1:-1.45,z1:-1.35,x2:1.45,z2:-1.35,y:.85,w:1.45,d:.36,h:.55,freq:1.4,phase:0}],scenery:[{type:"shipwreck",x:-4.2,y:.25,z:-.2,scale:1.15,rot:.2},{type:"cannon",x:4.1,y:.25,z:.4,scale:1.1,rot:-1.5},{type:"cannon",x:4.1,y:.25,z:-1.2,scale:1.1,rot:-1.5},{type:"palm",x:-3.9,y:-.1,z:-7.8,scale:1.15,variant:0},{type:"palm",x:3.9,y:-.1,z:6.4,scale:1.1,variant:2},{type:"barrel",x:-3.7,y:-.1,z:6.4,scale:1.05}]},{id:15,name:"Twin Anchors",par:4,cupSealed:!0,hint:"Ring the Brass Bells in order (I → II → III) to unseal the cup, then time the Twin Anchors!",tee:{x:0,y:0,z:6},cup:{x:0,y:0,z:-6.8,radius:.36},camera:{yaw:.26,pitch:.7,distance:18.6,target:[0,.35,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.8,w:5,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:.2,w:4.4,d:8,y0:0,y1:0},{type:"fast",x:0,z:.2,w:2,d:7.4,y0:0,y1:0},{type:"green",x:0,z:-6.2,w:6.4,d:4.8,y0:0,y1:0},{type:"sand",x:-2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0},{type:"sand",x:2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0}],walls:[{x1:-2.5,z1:7.4,x2:2.5,z2:7.4,y:0},{x1:-2.5,z1:7.4,x2:-2.5,z2:4.2,y:0},{x1:2.5,z1:7.4,x2:2.5,z2:4.2,y:0},{x1:-2.5,z1:4.2,x2:-2.2,z2:4.2,y:0},{x1:2.5,z1:4.2,x2:2.2,z2:4.2,y:0},{x1:-2.2,z1:4.2,x2:-2.2,z2:-3.8,y:0},{x1:2.2,z1:4.2,x2:2.2,z2:-3.8,y:0},{x1:-2.2,z1:-3.8,x2:-3.2,z2:-3.8,y:0},{x1:2.2,z1:-3.8,x2:3.2,z2:-3.8,y:0},{x1:-3.2,z1:-3.8,x2:-3.2,z2:-8.6,y:0},{x1:3.2,z1:-3.8,x2:3.2,z2:-8.6,y:0},{x1:-3.2,z1:-8.6,x2:3.2,z2:-8.6,y:0}],bumpers:[],puzzleNodes:[{kind:"bell",x:-1.65,y:0,z:4.95,r:.44,order:1,group:"h15_bells",action:{unsealCup:!0,message:"🔔 Melody Complete! Cup Unsealed!"}},{kind:"bell",x:1.65,y:0,z:4.95,r:.44,order:2,group:"h15_bells",action:{unsealCup:!0,message:"🔔 Melody Complete! Cup Unsealed!"}},{kind:"bell",x:-1.55,y:0,z:3.25,r:.44,order:3,group:"h15_bells",action:{unsealCup:!0,message:"🔔 Melody Complete! Cup Unsealed!"}}],runeLines:[{color:"#fbbf24",points:[[-1.65,0,4.95],[1.65,0,4.95],[-1.55,0,3.25],[0,0,2],[0,0,-6.8]]}],movers:[{kind:"pendulum",x:0,y:0,z:2,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:0,frameSpan:2.35},{kind:"pendulum",x:0,y:0,z:-1.6,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:Math.PI,frameSpan:2.35}],scenery:[{type:"palm",x:-4.2,y:-.1,z:-7.4,scale:1.2,variant:1},{type:"palm",x:4.2,y:-.1,z:-7,scale:1.1,variant:0},{type:"anchor",x:-3.7,y:-.1,z:.2,scale:1.15,rot:.9},{type:"anchor",x:3.7,y:-.1,z:.2,scale:1.15,rot:-.9},{type:"torch",x:-3.5,y:-.05,z:4.8,scale:.95},{type:"torch",x:3.5,y:-.05,z:4.8,scale:.95},{type:"skullRock",x:-4.1,y:-.12,z:6.2,scale:1,rot:.7}]},{id:16,name:"Skull Lagoon",par:3,hint:"Launch straight across Skull Lagoon — or loop around the capstan boardwalk!",tee:{x:-2.4,y:0,z:5},cup:{x:-2.4,y:0,z:-5.4,radius:.36},camera:{yaw:.32,pitch:.72,distance:18.6,target:[.2,.2,-.2]},island:{cx:.2,cz:-.2,rx:7.4,rz:9.6,baseY:-.78},surfaces:[{type:"water",x:-.6,z:-.2,w:6.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:-.2,z:4.8,w:9.6,d:3.6,y0:0,y1:0},{type:"green",x:-2.4,z:1.7,w:2.4,d:2.6,y0:1.05,y1:0,slopeAxis:"z"},{type:"boost",x:-2.4,z:1.8,w:1.7,d:2,y0:.95,y1:.15,slopeAxis:"z",boostDir:[0,-1],boostForce:17},{type:"wood",x:3.2,z:0,w:3.2,d:6.4,y0:0,y1:0},{type:"green",x:-.2,z:-5,w:9.6,d:5,y0:0,y1:0},{type:"sand",x:.3,z:-4.2,w:1.8,d:2,y0:0,y1:0}],walls:[{x1:-5,z1:6.6,x2:3,z2:6.6,y:0},{x1:3,z1:6.6,x2:4.8,z2:4.8,y:0,bouncy:!0},{x1:-5,z1:6.6,x2:-5,z2:3,y:0},{x1:-5,z1:3,x2:-3.6,z2:3,y:0},{x1:-1.2,z1:3,x2:1.6,z2:3,y:0},{x1:-3.6,z1:3,x2:-3.6,z2:.4,y:0,h:1.42},{x1:-1.2,z1:3,x2:-1.2,z2:.4,y:0,h:1.42},{x1:4.8,z1:4.8,x2:4.8,z2:-5.7,y:0},{x1:1.6,z1:3,x2:1.6,z2:-2.5,y:0},{x1:4.8,z1:-5.7,x2:3,z2:-7.5,y:0,bouncy:!0},{x1:3,z1:-7.5,x2:-5,z2:-7.5,y:0},{x1:-5,z1:-7.5,x2:-5,z2:-2.5,y:0}],bumpers:[],movers:[{kind:"turnstile",x:3.2,y:0,z:.1,len:1.25,thick:.24,h:.52,omega:1.15}],scenery:[{type:"skullRock",x:.1,y:-.45,z:-.3,scale:1.35,rot:-.4},{type:"palm",x:-5.8,y:-.1,z:-6.4,scale:1.2,variant:0},{type:"palm",x:5.9,y:-.1,z:-5.6,scale:1.1,variant:2},{type:"palm",x:-5.8,y:-.1,z:5.6,scale:1.05,variant:1},{type:"shipwreck",x:-5.4,y:-.5,z:-.5,scale:1.05,rot:.5},{type:"torch",x:-4.4,y:-.05,z:-2.9,scale:.95}]},{id:17,name:"Bastion Windmill",par:3,hint:"",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.8,z:-6.2,radius:.36},camera:{yaw:.28,pitch:.68,distance:18.8,target:[0,.55,-.4]},island:{cx:0,cz:-.2,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.2,w:5.2,d:5.6,y0:0,y1:0},{type:"wood",x:0,z:1,w:4.8,d:2.8,y0:.8,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-4.2,w:5.6,d:7.6,y0:.8,y1:.8}],walls:[{x1:-2.6,z1:8,x2:2.6,z2:8,y:0},{x1:-2.6,z1:8,x2:-2.6,z2:2.4,y:0},{x1:2.6,z1:8,x2:2.6,z2:2.4,y:0},{x1:-2.6,z1:2.4,x2:-2.4,z2:2.4,y:0},{x1:2.6,z1:2.4,x2:2.4,z2:2.4,y:0},{x1:-2.4,z1:2.4,x2:-2.4,z2:-.4,y:0,h:1.3},{x1:2.4,z1:2.4,x2:2.4,z2:-.4,y:0,h:1.3},{x1:-2.8,z1:-.4,x2:-.95,z2:-.4,y:.8,h:1.2},{x1:2.8,z1:-.4,x2:.95,z2:-.4,y:.8,h:1.2},{x1:-2.8,z1:-.4,x2:-2.8,z2:-8,y:.8},{x1:2.8,z1:-.4,x2:2.8,z2:-8,y:.8},{x1:-2.8,z1:-8,x2:2.8,z2:-8,y:.8}],bumpers:[{x:-1.65,y:.8,z:-4,r:.44,bounce:1.25},{x:1.65,y:.8,z:-4,r:.44,bounce:1.25}],chests:[{x:0,y:.8,z:-4.8,r:.52,item:"wing",rot:0,dropOnAllPiratesKnocked:!0}],puzzleNodes:[{kind:"stormConduit",x:-1.85,y:0,z:5.2,r:.48,action:{freezeMoverIndices:[0,1],clearLightning:!0}}],runeLines:[{color:"#74c0fc",points:[[-1.85,0,5.2],[-1.85,0,2.4],[0,.8,-.4],[0,.8,-3.2]]}],movers:[{kind:"gate",x1:-1.45,z1:3.9,x2:1.45,z2:3.9,y:0,w:1.45,d:.36,h:.55,freq:1.3,phase:0},{kind:"windmill",x:0,y:.8,z:-.4,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:-1.25}],scenery:[{type:"palm",x:-4.2,y:.35,z:-6.4,scale:1.2,variant:2},{type:"palm",x:4.2,y:.35,z:-6.6,scale:1.15,variant:0},{type:"cannon",x:-4,y:-.05,z:5.8,scale:1.1,rot:.5},{type:"cannon",x:4,y:-.05,z:5.8,scale:1.1,rot:-.5},{type:"torch",x:-3.5,y:.55,z:-1.2,scale:.95},{type:"torch",x:3.5,y:.55,z:-1.2,scale:.95},{type:"barrel",x:-4,y:.35,z:-3.5,scale:1.05}]},{id:18,name:"The Ghost Galleon",par:9,hauntedShip:!0,cupSealed:!0,hint:"Break all 4 emerald Cursed Seals across the haunted decks to unseal the Captain's Cup!",tee:{x:0,y:0,z:16.4},cup:{x:0,y:1.5,z:-17.8,radius:.36},camera:{yaw:.24,pitch:.72,distance:23,target:[0,.5,9.5]},island:{cx:0,cz:-.5,rx:6.8,rz:21.5,baseY:-.35},surfaces:[{type:"wood",x:0,z:14.75,w:6.4,d:6.5,y0:0,y1:0},{type:"water",x:0,z:8,w:2.2,d:7,y0:-.22,y1:-.22},{type:"wood",x:-2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"boost",x:-2.15,z:8,w:1.2,d:3.4,y0:0,y1:0,boostDir:[0,-1],boostForce:11},{type:"wood",x:2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"sand",x:2.15,z:6.6,w:1.6,d:2.2,y0:0,y1:0},{type:"wood",x:0,z:.5,w:7.2,d:8,y0:0,y1:0},{type:"fast",x:0,z:.5,w:2.2,d:6.2,y0:0,y1:0},{type:"wood",x:0,z:-5,w:4.6,d:3,y0:.9,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-9.5,w:6.8,d:6,y0:.9,y1:.9},{type:"sand",x:-2.1,z:-8.2,w:1.7,d:2.2,y0:.9,y1:.9},{type:"wood",x:0,z:-13.5,w:3.8,d:2,y0:1.5,y1:.9,slopeAxis:"z"},{type:"green",x:0,z:-17,w:6.4,d:5,y0:1.5,y1:1.5,poly:[[-3.2,-14.5],[3.2,-14.5],[3.2,-17.5],[1.5,-19.5],[-1.5,-19.5],[-3.2,-17.5]]}],walls:[{x1:-3.2,z1:18,x2:3.2,z2:18,y:0},{x1:-3.2,z1:18,x2:-3.2,z2:4.5,y:0},{x1:3.2,z1:18,x2:3.2,z2:4.5,y:0},{x1:-3.2,z1:4.5,x2:-3.6,z2:4.5,y:0},{x1:3.2,z1:4.5,x2:3.6,z2:4.5,y:0},{x1:-3.6,z1:4.5,x2:-3.6,z2:-3.5,y:0},{x1:3.6,z1:4.5,x2:3.6,z2:-3.5,y:0},{x1:-3.6,z1:-3.5,x2:-2.3,z2:-3.5,y:0},{x1:3.6,z1:-3.5,x2:2.3,z2:-3.5,y:0},{x1:-2.3,z1:-3.5,x2:-2.3,z2:-6.5,y:0,h:1.4},{x1:2.3,z1:-3.5,x2:2.3,z2:-6.5,y:0,h:1.4},{x1:-3.4,z1:-6.5,x2:-2.3,z2:-6.5,y:.9},{x1:2.3,z1:-6.5,x2:3.4,z2:-6.5,y:.9},{x1:-3.4,z1:-6.5,x2:-3.4,z2:-12.5,y:.9},{x1:3.4,z1:-6.5,x2:3.4,z2:-12.5,y:.9},{x1:-3.4,z1:-12.5,x2:-1.9,z2:-12.5,y:.9},{x1:3.4,z1:-12.5,x2:1.9,z2:-12.5,y:.9},{x1:-1.9,z1:-12.5,x2:-1.9,z2:-14.5,y:.9,h:1.1},{x1:1.9,z1:-12.5,x2:1.9,z2:-14.5,y:.9,h:1.1},{x1:-3.2,z1:-14.5,x2:-1.9,z2:-14.5,y:1.5},{x1:1.9,z1:-14.5,x2:3.2,z2:-14.5,y:1.5},{x1:-3.2,z1:-14.5,x2:-3.2,z2:-17.5,y:1.5},{x1:3.2,z1:-14.5,x2:3.2,z2:-17.5,y:1.5},{x1:-3.2,z1:-17.5,x2:-1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:3.2,z1:-17.5,x2:1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:-1.5,z1:-19.5,x2:1.5,z2:-19.5,y:1.5}],bumpers:[{x:-1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:2,y:.9,z:-11,r:.44,bounce:1.4},{x:-1.45,y:1.5,z:-16,r:.42,bounce:1.4},{x:1.45,y:1.5,z:-16,r:.42,bounce:1.4}],puzzleNodes:[{kind:"cursedSeal",x:-2.2,y:0,z:14.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.15,y:0,z:9.6,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:-2.6,y:0,z:.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.4,y:.9,z:-8.2,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}}],runeLines:[{color:"#2dd4bf",points:[[-2.2,0,14.4],[0,0,12],[2.15,0,9.6],[2.15,0,4.5],[-2.6,0,.4],[0,0,-3.5],[0,.9,-6.5],[2.4,.9,-8.2],[0,.9,-12.5],[0,1.5,-14.5],[0,1.5,-17.8]]}],movers:[{kind:"gate",x1:-2,z1:2.2,x2:2,z2:2.2,y:0,w:1.45,d:.36,h:.56,freq:1.15,phase:0},{kind:"turnstile",x:0,y:0,z:-1.2,len:1.75,thick:.26,h:.55,omega:1.15},{kind:"pendulum",x:0,y:.9,z:-9.5,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.88,freq:1.5,phase:.5,frameSpan:3.2}],fallingObstacles:[{kind:"barrel",label:"Rum Barrels",x:-1.1,y:0,z:12.2,r:.48},{kind:"beam",label:"Mast Beam",x1:.85,z1:3.8,x2:2.85,z2:2.8,y:0,thick:.34,h:.52},{kind:"crate",label:"Cursed Crate",x:-1.8,y:0,z:-2.4,w:1.2,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:1.2,y:.9,z:-7.2,r:.46,bounce:1.35},{kind:"beam",label:"Broken Spar",x1:-2.8,z1:-11.4,x2:-.9,z2:-10.5,y:.9,thick:.34,h:.52},{kind:"barrel",label:"Grog Barrels",x:0,y:1.5,z:-15.4,r:.46},{kind:"crate",label:"Cargo Crate",x:1.85,y:0,z:15.2,w:1.15,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:-1.9,y:0,z:3.4,r:.46,bounce:1.35},{kind:"barrel",label:"Salt Barrels",x:2.2,y:0,z:-.4,r:.48},{kind:"crate",label:"Gunner Crate",x:-.95,y:.9,z:-7.1,w:1.1,d:.95,h:.72},{kind:"keg",label:"Powder Keg",x:1.7,y:0,z:12.4,r:.46,bounce:1.35},{kind:"beam",label:"Yardarm Timber",x1:.9,z1:-16.8,x2:2.55,z2:-17.4,y:1.5,thick:.32,h:.5}],scenery:[{type:"cannon",x:-4.2,y:.05,z:3,scale:1.05,rot:1.55},{type:"cannon",x:4.2,y:.05,z:-.6,scale:1.05,rot:-1.55},{type:"cannon",x:-4,y:.95,z:-8.6,scale:1,rot:1.55},{type:"cannon",x:4,y:.95,z:-10.6,scale:1,rot:-1.55},{type:"barrel",x:-4.1,y:0,z:14.8,scale:1.05},{type:"skullRock",x:0,y:1.5,z:-20.6,scale:.95,rot:0},{type:"shipwreck",x:-5,y:-.35,z:8.2,scale:1.1,rot:.3},{type:"shipwreck",x:5,y:-.35,z:-4.8,scale:1.05,rot:-.4}]}],zh={1:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},2:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},3:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},4:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},5:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},6:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},7:{timeOfDay:"sunset",condition:"breezy",icon:"🌅",label:"Golden Sunset",rain:0,lightning:!1,wind:{x:.9,z:.35,mph:9}},8:{timeOfDay:"sunset",condition:"windy",icon:"🌅",label:"Sunset Gale",rain:0,lightning:!1,wind:{x:-1,z:-.2,mph:13}},9:{timeOfDay:"sunset",condition:"clear",icon:"🌅",label:"Amber Dusk",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},10:{timeOfDay:"morning",condition:"breezy",icon:"⛅",label:"Harbor Breeze",rain:0,lightning:!1,wind:{x:-.9,z:.3,mph:10}},11:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Thunder Squall",rain:.85,lightning:!0,wind:{x:.85,z:-.5,mph:9}},12:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Stormy Reef",rain:.9,lightning:!0,wind:{x:-.95,z:-.25,mph:12}},13:{timeOfDay:"moonlit",condition:"windy",icon:"🌙",label:"Moonlit Gale",rain:0,lightning:!1,wind:{x:-.6,z:-.8,mph:14}},14:{timeOfDay:"moonlit",condition:"breezy",icon:"🌙",label:"Moonlit Galleon",rain:0,lightning:!1,wind:{x:.9,z:-.35,mph:8}},15:{timeOfDay:"moonlit",condition:"rain",icon:"🌙",label:"Midnight Drizzle",rain:.68,lightning:!1,wind:{x:-.85,z:-.45,mph:11}},16:{timeOfDay:"tempest",condition:"storm",icon:"⛈️",label:"Haunted Tempest",rain:.88,lightning:!0,wind:{x:.95,z:-.3,mph:13}},17:{timeOfDay:"tempest",condition:"storm",icon:"⚡",label:"Lightning Bastion",rain:.92,lightning:!0,wind:{x:0,z:0,mph:0},lightningSpot:{x:0,y:.8,z:-3.2,r:1.2}},18:{timeOfDay:"tempest",condition:"storm",icon:"👻",label:"Haunted Galleon",rain:0,lightning:!0,sheltered:!0,wind:{x:0,z:0,mph:0}}},Ty={10:[{x:1.3,y:0,z:-3.5,aggroRadius:7,speed:.82}],11:[{x:-1.6,y:0,z:-3.6,aggroRadius:7,speed:.85}],12:[{x:.4,y:0,z:-4.4,aggroRadius:7.2,speed:.85}],13:[{x:-.8,y:.75,z:-3.4,aggroRadius:7.2,speed:.85}],14:[{x:1.2,y:.15,z:-6.2,aggroRadius:7.5,speed:.88}],15:[{x:-1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.88},{x:1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.84}],16:[{x:-.9,y:0,z:-4.2,aggroRadius:7.5,speed:.9},{x:1.6,y:0,z:-5.2,aggroRadius:7.5,speed:.85}],17:[{x:1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.9},{x:-1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.86}],18:[{x:1.8,y:0,z:.6,aggroRadius:7.2,speed:.88},{x:-1.3,y:.9,z:-10.4,aggroRadius:7.2,speed:.88},{x:1.1,y:1.5,z:-16.8,aggroRadius:7.5,speed:.92}]};pe.forEach(i=>{var s;const t=zh[i.id]||zh[1],e=!!((s=i.puzzleNodes)!=null&&s.some(o=>o.kind==="brazier"||o.kind==="firePit")),n=Math.hypot(t.wind.x,t.wind.z);i.weather={...t,rain:e?0:t.rain,wind:{x:n>.001?t.wind.x/n:0,z:n>.001?t.wind.z/n:0,mph:t.wind.mph}},i.pirates=Ty[i.id]||[]});const tl=pe.reduce((i,t)=>i+t.par,0);function Nn(i=1337){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ph(i="#49b563",t="#3ca055"){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),o=8,r=512/o;for(let l=0;l<o;l++){s.fillStyle=l%2===0?i:t,s.fillRect(l*r,0,r,512);const u=s.createLinearGradient(l*r,0,(l+1)*r,0);u.addColorStop(0,"rgba(255,250,220,0.06)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.05)"),s.fillStyle=u,s.fillRect(l*r,0,r,512)}const a=Nn(42);for(let l=0;l<6500;l++){const u=a()*512,h=a()*512,p=a()>.5;s.fillStyle=p?"rgba(225,255,205,0.08)":"rgba(15,60,28,0.08)",s.fillRect(u,h,2,2)}const c=new yn(n);return c.colorSpace=Pe,c.wrapS=un,c.wrapT=un,c.anisotropy=8,c}function Ey(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=e.createImageData(256,256),r=s.createImageData(256,256),a=Nn(99);for(let u=0;u<256;u++)for(let h=0;h<256;h++){const p=(u*256+h)*4,g=h/256*Math.PI*2,m=u/256*Math.PI*2,x=Math.sin(g*5+Math.sin(m*2)*.9)*.5+.5,f=(a()-.5)*16;o.data[p]=Math.min(255,Math.max(0,236+x*17+f)),o.data[p+1]=Math.min(255,Math.max(0,206+x*16+f*.8)),o.data[p+2]=Math.min(255,Math.max(0,142+x*15+f*.6)),o.data[p+3]=255;const d=Math.min(255,Math.max(0,95+x*130+f*1.4));r.data[p]=d,r.data[p+1]=d,r.data[p+2]=d,r.data[p+3]=255}e.putImageData(o,0,0),s.putImageData(r,0,0);const c=new yn(t);c.colorSpace=Pe,c.wrapS=c.wrapT=un;const l=new yn(n);return l.wrapS=l.wrapT=un,{map:c,bumpMap:l}}function Ay(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#9c6b43",e.fillRect(0,0,256,256);const n=Nn(777);for(let o=0;o<256;o+=2){const r=(n()-.5)*18;e.fillStyle=r>0?`rgba(255,225,180,${r/110})`:`rgba(55,28,12,${-r/100})`,e.fillRect(0,o,256,2)}e.strokeStyle="rgba(48, 26, 12, 0.45)",e.lineWidth=3;for(let o=1;o<4;o++){const r=o*256/4;e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}for(let o=0;o<4;o++){const r=o*256/4;e.strokeStyle="rgba(42, 24, 12, 0.32)",e.lineWidth=2,e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.fillStyle="#3b3733";for(let a=0;a<4;a++){const c=(a+.5)*64;e.beginPath(),e.arc(r+10,c,3.2,0,Math.PI*2),e.fill()}}const s=new yn(t);return s.colorSpace=Pe,s.wrapS=s.wrapT=un,s}function Cy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#bd814c",e.fillRect(0,0,256,256);const n=Nn(314),s=6,o=256/s;for(let a=0;a<s;a++){const c=(n()-.5)*20;e.fillStyle=c>0?`rgba(255,230,190,${c/140})`:`rgba(60,30,10,${-c/140})`,e.fillRect(a*o,0,o,256),e.strokeStyle="rgba(65, 36, 16, 0.42)",e.lineWidth=2,e.beginPath(),e.moveTo(a*o,0),e.lineTo(a*o,256),e.stroke()}for(let a=0;a<256;a+=3)e.fillStyle=n()>.5?"rgba(255,230,195,0.05)":"rgba(55,28,10,0.06)",e.fillRect(0,a,256,2);const r=new yn(t);return r.colorSpace=Pe,r.wrapS=r.wrapT=un,r}function Ry(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#0f8c82",e.fillRect(0,0,256,256),e.fillStyle="rgba(255, 212, 82, 0.35)",e.fillRect(0,0,14,256),e.fillRect(242,0,14,256),e.lineWidth=24,e.lineCap="round",e.lineJoin="round";for(let s=-1;s<3;s++){const o=s*96+48;e.strokeStyle="rgba(255, 224, 102, 0.96)",e.beginPath(),e.moveTo(36,o+42),e.lineTo(128,o-22),e.lineTo(220,o+42),e.stroke()}const n=new yn(t);return n.colorSpace=Pe,n.wrapS=n.wrapT=un,n}function Fu(){const e=document.createElement("canvas");e.width=256,e.height=144;const n=e.getContext("2d");n.fillStyle="#1b1d22",n.fillRect(0,0,256,144),n.fillStyle="#c92a2a",n.fillRect(0,0,256,14),n.fillRect(0,130,256,14),n.fillStyle="#ffd166",n.fillRect(0,14,256,4),n.fillRect(0,126,256,4);const s=256*.36,o=144*.5;n.save(),n.translate(s,o),n.strokeStyle="#f8f5ec",n.lineWidth=9,n.lineCap="round";for(const a of[-.48,.48]){n.save(),n.rotate(a),n.beginPath(),n.moveTo(-38,0),n.lineTo(38,0),n.stroke(),n.fillStyle="#f8f5ec";for(const c of[-38,38])n.beginPath(),n.arc(c,-5,5,0,Math.PI*2),n.arc(c,5,5,0,Math.PI*2),n.fill();n.restore()}n.fillStyle="#fcfaf2",n.beginPath(),n.arc(0,-6,22,0,Math.PI*2),n.fill(),n.fillRect(-12,8,24,14),n.fillStyle="#1b1d22",n.beginPath(),n.arc(-8,-6,5.5,0,Math.PI*2),n.arc(8,-6,5.5,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(0,1),n.lineTo(-3.5,8),n.lineTo(3.5,8),n.closePath(),n.fill(),n.strokeStyle="#1b1d22",n.lineWidth=2;for(const a of[-6,0,6])n.beginPath(),n.moveTo(a,13),n.lineTo(a,22),n.stroke();n.restore();const r=new yn(e);return r.colorSpace=Pe,r}function zy(){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),s=n.createImageData(512,256),o=document.createElement("canvas");o.width=512,o.height=256;const r=o.getContext("2d");r.fillStyle="#fdfaf2",r.fillRect(0,0,512,256),r.fillStyle="#c92a2a",r.fillRect(0,256*.465,512,256*.07),r.fillStyle="#ffd166",r.fillRect(0,256*.488,512,256*.024);const a=14,c=28,l=[];for(let g=1;g<a;g++){const m=g/a,x=(m-.5)*Math.PI,f=Math.max(6,Math.round(c*Math.cos(x)));for(let d=0;d<f;d++){const _=(d+g%2*.5)/f;l.push({u:_,v:m,cosLat:Math.max(.25,Math.cos(x))})}}const u=.027;for(let g=0;g<256;g++){const m=g/256;for(let x=0;x<512;x++){const f=x/512;let d=0,_=0,v=1;for(let T=0;T<l.length;T++){const A=l[T];let C=f-A.u;C>.5&&(C-=1),C<-.5&&(C+=1);const R=C*A.cosLat*2,b=m-A.v,S=R*R+b*b,z=u*u;if(S<z){const I=Math.sqrt(S)/u*.72,W=Math.atan2(b,R);d=Math.cos(W)*I,_=Math.sin(W)*I,v=Math.sqrt(Math.max(.05,1-d*d-_*_));break}}const y=(g*512+x)*4;s.data[y]=Math.round((d*.5+.5)*255),s.data[y+1]=Math.round((_*.5+.5)*255),s.data[y+2]=Math.round((v*.5+.5)*255),s.data[y+3]=255}}n.putImageData(s,0,0);const h=new yn(e);h.wrapS=un,h.wrapT=pi;const p=new yn(o);return p.colorSpace=Pe,p.wrapS=un,{map:p,normalMap:h}}function Py(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);return n.addColorStop(0,"rgba(18, 22, 16, 0.58)"),n.addColorStop(.55,"rgba(18, 22, 16, 0.24)"),n.addColorStop(1,"rgba(18, 22, 16, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new yn(t)}function Ly(){const i=new Se(195,32,24),t=new Vn({side:en,depthWrite:!1,uniforms:{uTopColor:{value:new Vt("#165a96")},uMidColor:{value:new Vt("#4eb7dc")},uHorizonColor:{value:new Vt("#ffe0a8")},uBottomColor:{value:new Vt("#8cd3dc")},uSunDir:{value:new L(.58,.52,-.62).normalize()},uSunColor:{value:new Vt("#ffe8b3")},uSunGlow:{value:.52},uMoonMode:{value:0},uStarIntensity:{value:0},uFlash:{value:0},uTime:{value:0}},vertexShader:`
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
    `});return new D(i,t)}function Iy(){return new Vn({transparent:!0,uniforms:{uTime:{value:0},uDeepColor:{value:new Vt("#0c6e8c")},uShallowColor:{value:new Vt("#2ad8c6")},uFoamColor:{value:new Vt("#eafffc")}},vertexShader:`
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
    `})}function Dy(){const i=Ph("#4eb865","#3ea356"),t=Ph("#78de87","#63cb74"),e=Ey(),n=Ay(),s=Cy(),o=Ry(),r=zy(),a=Py(),c=Fu();return{turfTex:i,fastTurfTex:t,boostTex:o,shadowTex:a,jollyRogerTex:c,green:new ut({map:i,roughness:.78,metalness:.02}),fastGreen:new ut({map:t,roughness:.34,metalness:.06}),roughBorder:new ut({color:"#2e884b",roughness:.86,metalness:0}),sand:new ut({map:e.map,bumpMap:e.bumpMap,bumpScale:.06,roughness:.94,metalness:0}),wall:new ut({map:n,roughness:.62,metalness:.05}),wallCap:new ut({color:"#d9b97e",roughness:.44,metalness:.14}),wood:new ut({map:s,roughness:.7,metalness:.04}),darkWood:new ut({color:"#5c361d",roughness:.78,metalness:.06}),iron:new ut({color:"#2f343a",roughness:.46,metalness:.68}),gold:new ut({color:"#ffd147",emissive:"#d48906",emissiveIntensity:.18,roughness:.26,metalness:.72}),islandSoil:new ut({color:"#d2a871",roughness:.88,flatShading:!0}),islandRock:new ut({color:"#6e635d",roughness:.92,flatShading:!0}),boost:new ut({map:o,emissive:new Vt("#0f8074"),emissiveIntensity:.4,roughness:.28}),bumperBase:new ut({color:"#b83227",emissive:new Vt("#801810"),emissiveIntensity:.18,roughness:.44,metalness:.14}),bumperRing:new ut({color:"#ffd55a",emissive:new Vt("#e09112"),emissiveIntensity:.26,roughness:.28,metalness:.58}),movingGate:new ut({color:"#703d22",roughness:.58,metalness:.12}),cupInner:new ut({color:"#14191d",roughness:.92,side:de}),cupRim:new ut({color:"#f2c96b",roughness:.26,metalness:.68}),ball:new ut({map:r.map,normalMap:r.normalMap,normalScale:new yt(.85,.85),roughness:.22,metalness:.06,clearcoat:.4}),curveBall:new ut({map:Ny(),normalMap:r.normalMap,normalScale:new yt(.65,.65),emissive:new Vt("#7b2cbf"),emissiveIntensity:.36,roughness:.18,metalness:.28}),cannonBall:new ut({color:"#25292e",emissive:new Vt("#3b1408"),emissiveIntensity:.22,roughness:.42,metalness:.82}),magicBall:new ut({map:Uy(),normalMap:r.normalMap,normalScale:new yt(.55,.55),emissive:new Vt("#10b981"),emissiveIntensity:.42,roughness:.15,metalness:.38}),wingBall:new ut({color:new Vt("#f0f9ff"),normalMap:r.normalMap,normalScale:new yt(.45,.45),emissive:new Vt("#38bdf8"),emissiveIntensity:.38,roughness:.14,metalness:.3}),water:Iy()}}function Uy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#059669"),n.addColorStop(.5,"#14b8a6"),n.addColorStop(1,"#f59e0b"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let r=0;r<6;r++)e.strokeStyle=r%2===0?"rgba(255, 243, 176, 0.78)":"rgba(167, 243, 208, 0.65)",e.lineWidth=r%2===0?10:6,e.beginPath(),e.moveTo(0,r*44),e.bezierCurveTo(256*.35,r*44+28,256*.65,r*44-24,256,r*44+14),e.stroke();const s=Nn(888);e.fillStyle="#fffbeb";for(let r=0;r<36;r++){const a=s()*256,c=s()*256,l=1.8+s()*2.6;e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}const o=new yn(t);return o.colorSpace=Pe,o.wrapS=o.wrapT=un,o}function Ny(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#5a189a"),n.addColorStop(.5,"#7b2cbf"),n.addColorStop(1,"#3a0ca3"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let o=-2;o<8;o++)e.strokeStyle=o%2===0?"rgba(76, 201, 240, 0.85)":"rgba(255, 224, 102, 0.55)",e.lineWidth=o%2===0?18:8,e.beginPath(),e.moveTo(o*48-40,0),e.bezierCurveTo(o*48+30,256*.33,o*48-20,256*.66,o*48+56,256),e.stroke();const s=new yn(t);return s.colorSpace=Pe,s.wrapS=s.wrapT=un,s}function Fy(i){const t=new Op("#d6f3ff","#5c7c48",.98);t.position.set(0,30,0),i.add(t);const e=new sh("#fff0cf",1.82);e.position.set(17,26,15),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.near=2,e.shadow.camera.far=85;const n=26;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.bias=-5e-4,e.shadow.normalBias=.03,i.add(e);const s=new sh("#7fd8ff",.58);return s.position.set(-18,13,-16),i.add(s),{hemi:t,sun:e,rim:s,baseSunIntensity:1.82,baseHemiIntensity:.98}}const Lh={morning:{skyTop:"#165a96",skyMid:"#4eb7dc",skyHorizon:"#ffe0a8",skyBottom:"#8cd3dc",sunDir:[.58,.52,-.62],sunColor:"#ffe8b3",sunGlow:1,moonMode:0,stars:0,fogColor:"#b2e0e8",hemiSky:"#d6f3ff",hemiGround:"#5c7c48",hemiInt:.98,sunLightColor:"#fff0cf",sunInt:1.82,sunPos:[17,26,15],rimColor:"#7fd8ff",rimInt:.58,cloudColor:"#fffaf0",cloudEmissive:"#ffe9c8",cloudEmissiveInt:.24,waterDeep:"#0c6e8c",waterShallow:"#2ad8c6",waterFoam:"#eafffc",exposure:1.08,moonlitBall:!1},afternoon:{skyTop:"#144c8a",skyMid:"#43a5d6",skyHorizon:"#ffd596",skyBottom:"#7ec7d8",sunDir:[.68,.44,-.58],sunColor:"#ffdc99",sunGlow:1.05,moonMode:0,stars:0,fogColor:"#a8d8e6",hemiSky:"#d4eeff",hemiGround:"#567545",hemiInt:.94,sunLightColor:"#ffe7ba",sunInt:1.86,sunPos:[20,23,14],rimColor:"#78d2ff",rimInt:.56,cloudColor:"#fff5e4",cloudEmissive:"#ffdca8",cloudEmissiveInt:.22,waterDeep:"#0a6585",waterShallow:"#24cfbe",waterFoam:"#e8fffb",exposure:1.07,moonlitBall:!1},sunset:{skyTop:"#2c1e54",skyMid:"#b84a62",skyHorizon:"#ff9652",skyBottom:"#7a4562",sunDir:[-.62,.16,-.76],sunColor:"#ff9d42",sunGlow:1.25,moonMode:0,stars:.22,fogColor:"#d98a6c",hemiSky:"#ffc299",hemiGround:"#4a3538",hemiInt:.86,sunLightColor:"#ff9e5e",sunInt:1.72,sunPos:[-20,14,-18],rimColor:"#9b72ff",rimInt:.65,cloudColor:"#ffd4b8",cloudEmissive:"#ff7b47",cloudEmissiveInt:.34,waterDeep:"#1b3b5c",waterShallow:"#cc6d5e",waterFoam:"#ffe5c8",exposure:1.04,moonlitBall:!1},overcast:{skyTop:"#1c2b38",skyMid:"#3d5668",skyHorizon:"#708a99",skyBottom:"#435866",sunDir:[.35,.65,-.5],sunColor:"#c4d8e6",sunGlow:.32,moonMode:0,stars:0,fogColor:"#667e8c",hemiSky:"#9db6c7",hemiGround:"#32423a",hemiInt:.82,sunLightColor:"#d6e5f0",sunInt:1.12,sunPos:[12,26,12],rimColor:"#6aa4c4",rimInt:.55,cloudColor:"#778a96",cloudEmissive:"#354857",cloudEmissiveInt:.22,waterDeep:"#0b384d",waterShallow:"#1f7082",waterFoam:"#cde5eb",exposure:.98,moonlitBall:!1},moonlit:{skyTop:"#050b1f",skyMid:"#102247",skyHorizon:"#23446e",skyBottom:"#0d2238",sunDir:[-.46,.5,-.73],sunColor:"#d9ecff",sunGlow:1.12,moonMode:1,stars:1,fogColor:"#152b47",hemiSky:"#7fb3eb",hemiGround:"#1b2b38",hemiInt:.78,sunLightColor:"#b5d8ff",sunInt:1.24,sunPos:[-16,24,-18],rimColor:"#48cae4",rimInt:.82,cloudColor:"#3a5373",cloudEmissive:"#1d3659",cloudEmissiveInt:.32,waterDeep:"#041f33",waterShallow:"#14b8a6",waterFoam:"#8ef9f3",exposure:1.02,moonlitBall:!0},tempest:{skyTop:"#040814",skyMid:"#101d33",skyHorizon:"#243a54",skyBottom:"#0c1829",sunDir:[-.42,.46,-.78],sunColor:"#bdd9ff",sunGlow:.72,moonMode:1,stars:.42,fogColor:"#162538",hemiSky:"#7198c2",hemiGround:"#172330",hemiInt:.72,sunLightColor:"#a6c8f5",sunInt:1.06,sunPos:[-15,22,-16],rimColor:"#4cc9f0",rimInt:.78,cloudColor:"#2a394d",cloudEmissive:"#142236",cloudEmissiveInt:.28,waterDeep:"#041929",waterShallow:"#0e8f8a",waterFoam:"#7de8e8",exposure:1,moonlitBall:!0}};function Oy(i,t,e,n,s,o,r){const a=(r==null?void 0:r.timeOfDay)||"morning",c=Lh[a]||Lh.morning,l=(r==null?void 0:r.rain)||0,u=n.material.uniforms;u.uTopColor.value.set(c.skyTop),u.uMidColor.value.set(c.skyMid),u.uHorizonColor.value.set(c.skyHorizon),u.uBottomColor.value.set(c.skyBottom),u.uSunDir.value.set(c.sunDir[0],c.sunDir[1],c.sunDir[2]).normalize(),u.uSunColor.value.set(c.sunColor),u.uSunGlow.value=c.sunGlow,u.uMoonMode.value=c.moonMode,u.uStarIntensity.value=c.stars,u.uFlash.value=0,i.fog.color.set(c.fogColor),i.fog.near=l>.4?38:52,i.fog.far=l>.4?115:145,t.toneMappingExposure=c.exposure,e.hemi.color.set(c.hemiSky),e.hemi.groundColor.set(c.hemiGround),e.hemi.intensity=c.hemiInt,e.baseHemiIntensity=c.hemiInt,e.sun.color.set(c.sunLightColor),e.sun.intensity=c.sunInt,e.baseSunIntensity=c.sunInt,e.sun.position.set(c.sunPos[0],c.sunPos[1],c.sunPos[2]),e.rim.color.set(c.rimColor),e.rim.intensity=c.rimInt,s.userData.mat&&(s.userData.mat.color.set(c.cloudColor),s.userData.mat.emissive.set(c.cloudEmissive),s.userData.mat.emissiveIntensity=c.cloudEmissiveInt);const h=o.water.uniforms;h.uDeepColor.value.set(c.waterDeep),h.uShallowColor.value.set(c.waterShallow),h.uFoamColor.value.set(c.waterFoam);const p=Math.min(1,l);o.green.roughness=.78-p*.52,o.green.metalness=.02+p*.14,o.fastGreen.roughness=.34-p*.18,o.wood.roughness=.7-p*.42,o.wood.metalness=.04+p*.12,c.moonlitBall?(o.ball.emissive.set("#46688a"),o.ball.emissiveIntensity=.32):(o.ball.emissive.set("#000000"),o.ball.emissiveIntensity=0)}function By(i=1,t=0){const e=new wt,n=Nn(t*73+19),s=new ut({color:"#9c6e44",roughness:.86,flatShading:!0}),o=new ut({color:"#7f5532",roughness:.88,flatShading:!0}),r=["#3da854","#2e9552","#52b85b"],a=new ut({color:r[t%r.length],roughness:.68,flatShading:!0,side:de}),c=6,l=n()*Math.PI*2,u=.09+n()*.09;let h=0,p=0,g=0;for(let d=0;d<c;d++){const _=.16-d*.015,v=.145-d*.015,y=.42,T=new D(new Wt(v,_,y+.04,7),d%2===0?s:o),A=Math.pow((d+.5)/c,1.35)*u*5.2,C=Math.cos(l)*A,R=Math.sin(l)*A;T.position.set(C,p+y*.5,R),T.rotation.z=-Math.cos(l)*(d*.065),T.rotation.x=Math.sin(l)*(d*.065),T.castShadow=!0,T.receiveShadow=!0,e.add(T),h=C,p+=y*.94,g=R}const m=new wt;m.position.set(h,p+.06,g);const x=new ut({color:"#5c3820",roughness:.82,flatShading:!0});for(let d=0;d<3;d++){const _=d/3*Math.PI*2+t,v=new D(new Ls(.11,0),x);v.position.set(Math.cos(_)*.13,-.06,Math.sin(_)*.13),v.castShadow=!0,m.add(v)}const f=6+t%2;for(let d=0;d<f;d++){const _=new wt;_.rotation.y=d/f*Math.PI*2+n()*.25;const v=new D(new on(.24,.88,4),a);v.rotation.z=-Math.PI*.42,v.scale.set(.32,1,1),v.position.set(.42,.12,0),v.castShadow=!0,_.add(v);const y=new D(new on(.18,.72,4),a);y.rotation.z=-Math.PI*.72,y.scale.set(.28,1,.95),y.position.set(.98,-.08,0),y.castShadow=!0,_.add(y),m.add(_)}return e.add(m),e.scale.setScalar(i),e}function ky(i=1,t=1){const e=Nn(t),n=new wt,s=["#339b4e","#4ab85d","#247f45"];for(let r=0;r<3;r++){const a=new ut({color:s[r%s.length],roughness:.78,flatShading:!0}),c=.28+e()*.14,l=new D(new _o(c,1),a);l.position.set((e()-.5)*.36,c*.75,(e()-.5)*.36),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const o=["#ff595e","#ffd166","#ff85a1"];for(let r=0;r<3;r++){const a=new ut({color:o[Math.floor(e()*o.length)],roughness:.48,emissive:"#ffffff",emissiveIntensity:.1}),c=new D(new Se(.06,6,6),a);c.position.set((e()-.5)*.42,.3+e()*.16,(e()-.5)*.42),n.add(c)}return n.scale.setScalar(i),n}function Gy(i=1,t=1){const e=Nn(t),n=new Ls(.42,0),s=n.attributes.position;for(let a=0;a<s.count;a++){const c=.85+e()*.35,l=.6+e()*.32,u=.85+e()*.35;s.setXYZ(a,s.getX(a)*c,s.getY(a)*l,s.getZ(a)*u)}n.computeVertexNormals();const o=new ut({color:e()>.5?"#8f8780":"#7a726c",roughness:.88,flatShading:!0}),r=new D(n,o);return r.scale.setScalar(i),r.castShadow=!0,r.receiveShadow=!0,r}function Vy(i="curve",t=0){const e=new wt,n=i==="empty",s=new ut({color:"#5c2e14",roughness:.62}),o=new ut({color:"#24140a",roughness:.92}),r=new ut({color:"#ffd859",emissive:"#d48906",emissiveIntensity:.34,roughness:.22,metalness:.82}),a=new ut({color:"#ffe066",emissive:"#f59f00",emissiveIntensity:.85,roughness:.16,metalness:.35}),c=new wt;c.rotation.y=t,e.add(c);const l=new D(new Dt(.76,.42,.5),s);l.position.y=.21,l.castShadow=!0,l.receiveShadow=!0,c.add(l);for(const R of[-.31,.31]){const b=new D(new Dt(.075,.44,.54),r);b.position.set(R,.22,0),c.add(b)}const u=new D(new Dt(.16,.17,.08),r);u.position.set(0,.32,.26),c.add(u);const h=new D(new Tn(.065,0),a);if(h.position.set(0,.32,.31),c.add(h),n){const R=new D(new Dt(.64,.04,.38),o);R.position.set(0,.415,0),c.add(R)}else{const R=new D(new Se(.29,10,8),r);R.scale.set(1.12,.46,.7),R.position.set(0,.4,0),c.add(R)}const p=new wt;p.position.set(0,.42,-.25);const g=new D(new Wt(.25,.25,.76,12,1,!1,0,Math.PI),s);g.rotation.z=Math.PI/2,g.rotation.y=Math.PI,g.position.set(0,0,.25),g.castShadow=!0,p.add(g);const m=new D(new Dt(.76,.04,.5),s);m.position.set(0,0,.25),p.add(m);for(const R of[-.31,.31]){const b=new D(new Ee(.255,.032,6,12,Math.PI),r);b.rotation.y=Math.PI/2,b.position.set(R,0,.25),p.add(b)}c.add(p);const x=new te({color:"#ffd166",transparent:!0,opacity:.72,side:de,depthWrite:!1}),f=new D(new rn(.52,.66,30),x);f.rotation.x=-Math.PI/2,f.position.y=.02,e.add(f);let d=!1,_=!1,v=0,y=0,T=!1,A=0;e.userData.setHidden=R=>{e.visible=!R},e.userData.dropIn=()=>{_||(e.visible=!0,T=!0,A=0,c.position.y=6.2,f.visible=!1)};const C=()=>{if(_)return;_=!0,e.visible=!1,e.parent&&e.parent.remove(e);const R=new Set,b=new Set;e.traverse(S=>{if(S.geometry&&!R.has(S.geometry)&&(R.add(S.geometry),S.geometry.dispose()),S.material){const z=Array.isArray(S.material)?S.material:[S.material];for(const N of z)b.has(N)||(b.add(N),N.dispose())}})};return e.userData.setOpened=(R,b=!1)=>{d=R,R&&(y=0),b&&R?C():b&&(v=0,p.rotation.x=0,f.visible=!0)},e.userData.update=(R,b=.016)=>{if(_||!e.visible)return;if(T){A+=b;const z=.42,N=.22;if(A<z){const I=A/z;c.position.y=6.2*(1-I*I),c.scale.set(1-I*.1,1+I*.18,1-I*.1)}else if(A<z+N){const I=(A-z)/N,W=Math.sin(I*Math.PI);c.position.y=0,c.scale.set(1+W*.22,1-W*.2,1+W*.22)}else T=!1,c.position.y=0,c.scale.set(1,1,1),f.visible=!d;return}if(v+=((d?-1.18:0)-v)*.16,p.rotation.x=v,d){f.visible=!1,y+=b;const z=.55,N=.28;if(y<z)c.scale.set(1,1,1);else{const I=Math.min(1,(y-z)/N),W=Math.max(.001,1-I*I);c.scale.setScalar(W),c.position.y=I*.22,I>=1&&C()}}else{const z=1+Math.sin(R*4.2)*.09;f.scale.setScalar(z),x.opacity=.45+Math.sin(R*4.2)*.28,c.scale.set(1+Math.sin(R*3.2)*.025,1-Math.sin(R*3.2)*.025,1+Math.sin(R*3.2)*.025)}},e}function Hy(i=1,t=0){const e=new wt,n=new ut({color:"#2b3036",roughness:.42,metalness:.72}),s=new ut({color:"#e6b84c",roughness:.3,metalness:.7}),o=new ut({color:"#784421",roughness:.76}),r=new D(new Dt(.54,.28,.84),o);r.position.set(0,.24,0),r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new Wt(.16,.16,.08,12);a.rotateZ(Math.PI/2);for(const[p,g]of[[-.3,-.26],[.3,-.26],[-.3,.26],[.3,.26]]){const m=new D(a,o);m.position.set(p,.16,g),m.castShadow=!0,e.add(m)}const c=new D(new Wt(.15,.22,1.32,14),n);c.rotation.x=Math.PI/2-.18,c.position.set(0,.54,.08),c.castShadow=!0,e.add(c);const l=new D(new Ee(.155,.035,8,16),s);l.position.set(0,.65,.72),e.add(l);const u=new D(new Se(.11,10,10),n);u.position.set(0,.42,-.62),e.add(u);const h=new Se(.11,10,10);for(const[p,g,m]of[[.56,.11,.12],[.78,.11,.12],[.67,.11,-.07],[.67,.28,.05]]){const x=new D(h,n);x.position.set(p,g,m),x.castShadow=!0,e.add(x)}return e.rotation.y=t,e.scale.setScalar(i),e}function Ou(i=1,t=1){const e=Nn(t*41),n=new wt,s=new ut({color:"#875029",roughness:.76}),o=new ut({color:"#33373d",roughness:.48,metalness:.65}),r=()=>{const l=new wt,u=new D(new Wt(.24,.24,.68,12),s);u.scale.set(1.08,1,1.08),u.position.y=.34,u.castShadow=!0,u.receiveShadow=!0,l.add(u);for(const h of[.16,.52]){const p=new D(new Ee(.26,.024,6,14),o);p.rotation.x=Math.PI/2,p.position.y=h,l.add(p)}return l},a=r();a.position.set(-.2,0,.12),n.add(a);const c=r();if(c.position.set(.28,0,-.08),c.rotation.z=.06,n.add(c),e()>.35){const l=r();l.rotation.z=Math.PI/2,l.rotation.y=e()*Math.PI,l.position.set(.05,.26,.44),n.add(l)}return n.scale.setScalar(i),n}function Wy(i=1,t=0){const e=new wt,n=new ut({color:"#9c958c",roughness:.9,flatShading:!0}),s=new ut({color:"#1b1d20",roughness:.95}),o=new D(new Ls(.68,1),n);o.position.y=.66,o.scale.set(1,1.08,.94),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const r=new D(new Dt(.62,.36,.52),n);r.position.set(0,.22,.18),r.castShadow=!0,e.add(r);for(const c of[-.22,.22]){const l=new D(new Se(.16,8,8),s);l.position.set(c,.64,.54),l.scale.set(1,.85,.55),e.add(l)}const a=new D(new on(.1,.18,4),s);return a.position.set(0,.44,.6),e.add(a),e.rotation.y=t,e.scale.setScalar(i),e}function Xy(i=1,t=0){const e=new wt,n=new ut({color:"#6b4022",roughness:.82}),s=new ut({color:"#f5ead6",roughness:.72,side:de}),o=new ut({color:"#c92a2a",roughness:.68,side:de}),r=new wt;r.rotation.z=.16,r.rotation.x=-.08;const a=new D(new Wt(.09,.15,3.3,8),n);a.position.y=1.65,a.castShadow=!0,r.add(a);const c=new D(new Wt(.055,.055,1.9,8),n);c.rotation.z=Math.PI/2,c.position.y=2.1,c.castShadow=!0,r.add(c);const l=new Un(1.65,1.15,8,4),u=l.attributes.position;for(let f=0;f<u.count;f++){const d=u.getX(f),_=u.getY(f),v=Math.cos(d/.85*1.1)*Math.cos(_/.6*1.1)*.28;u.setZ(f,v)}l.computeVertexNormals();const h=new D(l,s);h.position.set(0,1.54,.08),h.castShadow=!0,r.add(h);const p=new Un(1.66,.2,8,1),g=p.attributes.position;for(let f=0;f<g.count;f++){const d=g.getX(f),_=Math.cos(d/.85*1.1)*.28+.015;g.setZ(f,_)}p.computeVertexNormals();const m=new D(p,o);m.position.set(0,1.54,.08),r.add(m);const x=new D(new Wt(.28,.2,.34,8),n);return x.position.y=2.85,x.castShadow=!0,r.add(x),e.add(r),e.rotation.y=t,e.scale.setScalar(i),e}function qy(i=1){const t=new wt,e=new ut({color:"#61381c",roughness:.82}),n=new ut({color:"#2b3036",roughness:.45,metalness:.65}),s=new ut({color:"#ff7b29",emissive:"#ff5500",emissiveIntensity:.9,roughness:.3}),o=new ut({color:"#fff08a",emissive:"#ffd000",emissiveIntensity:1,roughness:.2}),r=new D(new Wt(.07,.1,1.25,7),e);r.position.y=.62,r.castShadow=!0,t.add(r);const a=new D(new Wt(.18,.11,.24,8),n);a.position.y=1.28,t.add(a);const c=new D(new on(.16,.42,7),s);c.position.y=1.56,t.add(c);const l=new D(new on(.09,.25,6),o);return l.position.y=1.52,t.add(l),t.userData.flame=c,t.userData.core=l,t.scale.setScalar(i),t}function Yy(i=1,t=0){const e=new wt,n=new ut({color:"#3b4249",roughness:.52,metalness:.68}),s=new ut({color:"#c49d68",roughness:.9}),o=new wt;o.rotation.x=.35;const r=new D(new Wt(.055,.065,1.15,8),n);r.position.y=.62,r.castShadow=!0,o.add(r);const a=new D(new Dt(.68,.1,.1),s);a.position.y=1.02,o.add(a);const c=new D(new Ee(.12,.032,6,14),n);c.position.y=1.26,o.add(c);const l=new D(new Ee(.36,.055,7,14,Math.PI),n);return l.rotation.z=Math.PI,l.position.y=.42,l.castShadow=!0,o.add(l),e.add(o),e.rotation.y=t,e.scale.setScalar(i),e}function Zy(){const i=new wt,t=new ut({color:"#fffaf0",roughness:.9,emissive:"#ffe9c8",emissiveIntensity:.24,flatShading:!0}),e=Nn(2026),n=[];for(let s=0;s<10;s++){const o=new wt,r=3+Math.floor(e()*3);for(let u=0;u<r;u++){const h=1.15+e()*1.15,p=new D(new _o(h,1),t);p.position.set((u-r/2)*1.25,(e()-.5)*.4,(e()-.5)*.7),p.scale.set(1.2,.65,.9),o.add(p)}const a=s/10*Math.PI*2+e()*.4,c=26+e()*18,l=-5+e()*14;o.position.set(Math.cos(a)*c,l,Math.sin(a)*c),o.userData={angle:a,dist:c,speed:.015+e()*.02,baseY:l,phase:e()*Math.PI*2},i.add(o),n.push(o)}return i.userData.mat=t,i.userData.update=s=>{for(const o of n){const r=o.userData,a=r.angle+s*r.speed;o.position.x=Math.cos(a)*r.dist,o.position.z=Math.sin(a)*r.dist,o.position.y=r.baseY+Math.sin(s*.6+r.phase)*.45,o.rotation.y=-a}},i}function Ky(i=null){const t=new wt,e=new ut({color:"#d8be8a",roughness:.36,metalness:.35}),n=new D(new Wt(.032,.038,2.4,10),e);n.position.y=1.2,n.castShadow=!0,t.add(n);const s=new D(new Se(.078,12,12),new ut({color:"#ffd147",roughness:.24,metalness:.72}));s.position.y=2.44,t.add(s);const o=new Un(1.08,.6,9,2);o.translate(.54,0,0);const r=o.attributes.position;for(let m=0;m<r.count;m++){const x=r.getX(m),f=r.getY(m),d=1-x/1.08*.42;r.setY(m,f*d)}o.computeVertexNormals();const a=new Float32Array(r.count),c=i||Fu(),l=new ut({map:c,roughness:.58,side:de}),u=new wt;u.position.set(0,2.08,0);const h=new D(o,l);h.position.set(.02,0,0),h.castShadow=!0,u.add(h),t.add(u);let p=0,g=0;return t.userData.update=(m,x,f=null)=>{const d=(f==null?void 0:f.mph)??0,_=4.6+d*.55,v=.065+Math.min(.14,d*.0085),y=o.attributes.position;for(let A=0;A<y.count;A++){const C=y.getX(A),R=Math.sin(m*_-C*4.8)*v*(C/1.08);y.setZ(A,a[A]+R)}if(y.needsUpdate=!0,o.computeVertexNormals(),f&&d>.5){let C=Math.atan2(-f.z,f.x)-g;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;g+=C*.14,u.rotation.y=g}const T=x<1.85?1.55:0;p+=(T-p)*.12,t.position.y=p,n.scale.y=x<1.3?.65:1},t}function $y(i="#4cc9f0",t=0){const e=new wt,n=new wt;n.position.y=.36;const s=new ut({color:i,emissive:i,emissiveIntensity:.42,roughness:.14,metalness:.28,flatShading:!0}),o=new D(new Tn(.24,0),s);o.scale.set(.84,1.32,.84),o.castShadow=!0,n.add(o);const r=new te({color:"#ffffff",transparent:!0,opacity:.55}),a=new D(new Tn(.11,0),r);a.scale.set(.8,1.25,.8),n.add(a),e.add(n);const c=new te({color:i,transparent:!0,opacity:.48,side:de,depthWrite:!1}),l=new D(new rn(.14,.24,22),c);l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l);let u=!1,h=0;return e.userData.collect=()=>{u||(u=!0,h=0)},e.userData.update=(p,g=.016)=>{if(!e.visible)return;if(u){h+=g;const x=Math.min(1,h/.24),f=x<.35?1+x/.35*.38:Math.max(.001,1.38*(1-(x-.35)/.65));n.scale.setScalar(f),n.position.y=.36+x*.65,n.rotation.y+=g*14,c.opacity=.48*(1-x),l.scale.setScalar(1+x*.9),x>=1&&(e.visible=!1);return}n.position.y=.36+Math.sin(p*2.8+t)*.08,n.rotation.y=p*1.9+t,n.rotation.z=Math.sin(p*1.6+t)*.1;const m=.92+Math.sin(p*3.4+t)*.12;l.scale.setScalar(m),c.opacity=.34+Math.sin(p*3.4+t)*.14},e}function Jy(i=0){const t=new wt,e=new wt;t.add(e);const n=i%2===0?"#c92a2a":"#1d4ed8",s=i%2===0?"#e03131":"#7c3aed",o=new ut({color:"#ffddb8",roughness:.65}),r=new ut({color:n,roughness:.72}),a=new ut({color:"#1e293b",roughness:.78}),c=new ut({color:"#ffd43b",metalness:.65,roughness:.28}),l=new ut({color:s,roughness:.7}),u=new ut({color:"#f8fafc",roughness:.6}),h=new D(new kn(.32,18),new te({color:"#000000",transparent:!0,opacity:.28,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.014,t.add(h);const p=new Se(.1,10,8);p.scale(1,.65,1.35);const g=new D(p,a);g.position.set(-.12,.07,.04),g.castShadow=!0,e.add(g);const m=new D(p,a);m.position.set(.12,.07,.04),m.castShadow=!0,e.add(m);const x=new D(new Se(.28,16,14),r);x.position.y=.34,x.scale.set(1.04,.96,1),x.castShadow=!0,e.add(x);const f=new D(new Ee(.275,.036,8,20),a);f.rotation.x=Math.PI/2,f.position.y=.28,e.add(f);const d=new D(new Dt(.1,.09,.05),c);d.position.set(0,.28,.28),e.add(d);const _=new D(new Se(.21,14,12),o);_.position.set(0,.61,.02),_.castShadow=!0,e.add(_);const v=new D(new Se(.032,8,8),a);v.position.set(.075,.63,.195),e.add(v);const y=new D(new kn(.052,10),a);y.position.set(-.075,.63,.222),e.add(y);const T=new D(new Se(.11,10,8),a);T.scale.set(1.15,.55,.65),T.position.set(0,.52,.17),e.add(T);const A=new D(new Se(.222,14,10,0,Math.PI*2,0,Math.PI*.48),l);A.position.set(0,.63,.02),e.add(A);const C=new D(new Wt(.29,.31,.055,3),a);C.position.set(0,.78,.01),C.rotation.y=Math.PI,C.castShadow=!0,e.add(C);const R=new D(new Wt(.14,.18,.14,10),a);R.position.set(0,.85,.01),R.castShadow=!0,e.add(R);const b=new D(new Se(.036,8,8),u);b.position.set(0,.85,.16),e.add(b);const S=new Se(.085,10,8);S.scale(.85,1.25,.85);const z=new D(S,r);z.position.set(-.3,.38,.04),z.castShadow=!0,e.add(z);const N=new D(S,r);N.position.set(.3,.38,.04),N.castShadow=!0,e.add(N);let I=0,W=!1;return t.userData.sync=(B,q,Q=.016)=>{if(W)return;if(B.state==="knocked"){I+=Q;const et=Math.min(1,I/.24);if(e.rotation.x=-et*(Math.PI*.52),e.rotation.z=et*.35,e.position.y=Math.sin(et*Math.PI)*.28,I>.34){const rt=Math.min(1,(I-.34)/.26),st=Math.max(.001,1-rt*rt);t.scale.setScalar(st),rt>=1&&(W=!0,t.visible=!1,t.parent&&t.parent.remove(t))}return}t.position.set(B.x,B.y,B.z),t.rotation.y=B.yaw;const F=(B.curSpeed??B.speed??0)>.06,G=B.chasing?11.5:6.5,$=F?Math.sin(q*G+i*1.7):0;if(B.throwAnim>0){const et=Math.sin(B.throwAnim/.55*Math.PI);e.position.y=et*.22,e.rotation.z=0,e.rotation.x=-et*.28,z.position.y=.38+et*.22,N.position.y=.38+et*.22}else e.position.y=Math.abs($)*.065,e.rotation.z=$*.14,e.rotation.x=B.chasing?.12:0,g.position.z=.04+$*.08,m.position.z=.04-$*.08,z.position.y=.38+(B.chasing?.08+$*.06:$*.04),N.position.y=.38+(B.chasing?.08-$*.06:-$*.04)},t}const _t=.19,Bu=.48,ku=19,Gu=1.15,jy=.35,Qy=22,ba=1/240;function Ih(i,t,e){const n=i.w*.5,s=i.d*.5;if(t<i.x-n||t>i.x+n||e<i.z-s||e>i.z+s)return null;let o=i.y0,r=0,a=1,c=0;if(i.slopeAxis==="z"&&i.y0!==i.y1){const l=(e-(i.z-s))/i.d;o=i.y0+(i.y1-i.y0)*l;const u=(i.y1-i.y0)/i.d,h=1/Math.sqrt(1+u*u);c=-u*h,a=h}else if(i.slopeAxis==="x"&&i.y0!==i.y1){const l=(t-(i.x-n))/i.w;o=i.y0+(i.y1-i.y0)*l;const u=(i.y1-i.y0)/i.w,h=1/Math.sqrt(1+u*u);r=-u*h,a=h}return{y:o,nx:r,ny:a,nz:c,surf:i}}function Sn(i,t,e,n,s=null){let o=null,r=-1;const a=c=>c==="boost"?4:c==="sand"||c==="fast"?3:c==="wood"||c==="green"?2:c==="water"?1:0;for(let c=0;c<i.surfaces.length;c++){const l=i.surfaces[c],u=Ih(l,t,n);if(!u||u.y>e+.36)continue;const h=a(l.type);o?(u.y>o.y+.08||Math.abs(u.y-o.y)<=.08&&h>r)&&(o=u,r=h):(o=u,r=h)}if(s&&i.puzzleGates&&i.puzzleGates.length>0)for(let c=0;c<i.puzzleGates.length;c++){const l=i.puzzleGates[c];if(l.kind!=="bridge"||!s.has(l.id))continue;const u={type:"wood",x:l.x,z:l.z,w:l.w,d:l.d,y0:l.y0??0,y1:l.y1??l.y0??0,slopeAxis:l.slopeAxis},h=Ih(u,t,n);if(!h||h.y>e+.36)continue;const p=3;(!o||h.y>o.y+.08||Math.abs(h.y-o.y)<=.08&&p>r)&&(o=h,r=p)}return o}function Vi(i,t){if(i.kind==="gate"){const e=Math.sin(t*i.freq+(i.phase||0)),n=Math.cos(t*i.freq+(i.phase||0))*i.freq,s=.5+.5*e,o=.5*n,r=i.x1+(i.x2-i.x1)*s,a=i.z1+(i.z2-i.z1)*s,c=(i.x2-i.x1)*o,l=(i.z2-i.z1)*o;return{cx:r,cz:a,vx:c,vz:l}}if(i.kind==="turnstile")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="windmill")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="pendulum"){const e=i.maxAngle??.92,n=i.phase||0,s=i.freq??1.45,o=Math.sin(t*s+n)*e,r=Math.cos(t*s+n)*s*e,a=i.y+(i.pivotHeight??2.65),c=i.armLen??2.4,l=Math.sin(o),u=Math.cos(o),h=i.axis||"x",p=h==="x"?i.x+l*c:i.x,g=h==="z"?i.z+l*c:i.z,m=a-u*c,x=h==="x"?u*c*r:0,f=h==="z"?u*c*r:0,d=l*c*r;return{theta:o,dTheta:r,bobX:p,bobY:m,bobZ:g,bobVx:x,bobVy:d,bobVz:f}}return{}}class t1{constructor(t={}){this.cb=t,this.course=null,this.pos=new L,this.vel=new L,this.quat=new xi,this.spinY=0,this.lastSafePos=new L,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor=new L,this.lastBarrierHitTime=-999,this.cupRattleCooldown=0,this.accumulator=0,this.courseTime=0,this.hazardTimer=0,this.sunkTimer=0,this.rollSoundSpeed=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set,this.hiddenChests=new Set,this.wingCruiseY=_t,this.collectedGems=new Set,this.cupRevealed=!0,this.cupSealed=!1,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates=new Set,this.activatedNodes=new Set,this.frozenMovers=new Set,this.frozenMoverAngles=new Map,this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups=new Set,this.destroyedBumpers=new Set,this.destroyedMovers=new Set,this.activeFallingObstacles=new Set,this.destroyedFallingObstacles=new Set,this.pirates=[],this.throwState=null,this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor=new L,this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents=[],this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}clearMechanismTracking(){this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents.length=0,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}loadCourse(t,e=new Set){if(this.course=t,this.pos.set(t.tee.x,t.tee.y+_t,t.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.quat.identity(),this.spinY=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.accumulator=0,this.hazardTimer=0,this.sunkTimer=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set(e),this.hiddenChests=new Set,this.wingCruiseY=t.tee.y+_t,t.chests&&t.chests.forEach((n,s)=>{n.dropOnAllPiratesKnocked&&!this.openedChests.has(s)&&this.hiddenChests.add(s)}),this.collectedGems.clear(),this.cupRevealed=!t.hiddenCup,this.cupSealed=!!t.cupSealed,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates.clear(),t.puzzleGates)for(const n of t.puzzleGates)n.openInitially&&this.openGates.add(n.id);this.activatedNodes.clear(),t.puzzleNodes&&t.puzzleNodes.forEach((n,s)=>{n.kind==="brazier"&&n.lit&&this.activatedNodes.add(s)}),this.frozenMovers.clear(),this.frozenMoverAngles.clear(),this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups.clear(),this.destroyedBumpers.clear(),this.destroyedMovers.clear(),this.activeFallingObstacles.clear(),this.destroyedFallingObstacles.clear(),this.throwState=null,this.pirates=(t.pirates||[]).map((n,s)=>({homeX:n.x,homeY:n.y??0,homeZ:n.z,baseY:n.y??0,x:n.x,y:n.y??0,z:n.z,r:n.r??.34,speed:n.speed??.85,aggroRadius:n.aggroRadius??7.2,yaw:0,curSpeed:0,chasing:!1,state:"active",throwCooldown:0,throwAnim:0,patrolPhase:s*2.1,steerBias:s%2===0?1:-1})),this.clearMechanismTracking()}activateFallingObstacle(t){this.destroyedFallingObstacles.has(t)||this.activeFallingObstacles.add(t)}strike(t,e,n=0,s=0,o=null,r="standard"){return this.state!=="ready"?!1:(this.currentStroke=o??this.currentStroke+1,this.activeBallType=r,this.ballElement==="fire"&&this.fireStrokesRemaining>0&&(this.fireStrokesRemaining-=1),this.lastSafePos.copy(this.pos),this.vel.set(t,s,e),this.spinY=n,this.state="moving",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),!0)}recoverFromHazard(){var t,e;this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(e=(t=this.cb).onRecovered)==null||e.call(t)}resetBallManually(){if(!this.course)return null;const t=this.pos.clone();return this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.throwState=null,this.clearMechanismTracking(),{fromPos:t,toPos:this.pos.clone()}}resetFromStuckMechanism(){var e,n;if(!this.course)return;const t=this.pos.clone();this.pos.set(this.course.tee.x,this.course.tee.y+_t,this.course.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(n=(e=this.cb).onMechanismStuck)==null||n.call(e,t,this.pos.clone())}update(t){var r,a;if(!this.course)return 1;const e=Math.min(t,.05);this.updateSlowMo(e);const n=e*this.slowMoFactor;if(this.courseTime+=n,this.state==="hazard")return this.hazardTimer-=e,this.hazardTimer<=0&&this.recoverFromHazard(),this.slowMoFactor;if(this.state==="thrown"&&this.throwState){const c=this.throwState;c.elapsed+=e;const l=Math.min(1,c.elapsed/c.duration);return this.pos.lerpVectors(c.start,c.end,l),this.pos.y+=Math.sin(l*Math.PI)*c.arcHeight,this.rollSoundSpeed=0,this.updatePirates(n),l>=1&&(this.pos.copy(c.end),this.vel.set(0,0,0),this.spinY=0,this.grounded=!0,this.state="ready",this.lastSafePos.copy(c.end),this.restAnchor.copy(c.end),this.restTimer=0,this.throwState=null,(a=(r=this.cb).onRecovered)==null||a.call(r)),this.slowMoFactor}if(this.state==="sunk"){this.sunkTimer+=e;const c=this.course.cup,l=c.y-.34+_t;return this.pos.x+=(c.x-this.pos.x)*Math.min(1,e*8),this.pos.z+=(c.z-this.pos.z)*Math.min(1,e*8),this.pos.y+=(l-this.pos.y)*Math.min(1,e*12),this.rollSoundSpeed=0,this.slowMoFactor}this.accumulator+=n;let s=0;for(;this.accumulator>=ba&&s<14;)this.step(ba),this.accumulator-=ba,s++;const o=Math.hypot(this.vel.x,this.vel.z);return this.rollSoundSpeed=this.grounded&&this.state==="moving"?o:0,this.pirates.length>0&&(this.state==="ready"||this.state==="moving")&&this.updatePirates(n),this.slowMoFactor}updateSlowMo(t){var a,c;let e=!1;const n=this.course&&this.currentStroke>0&&(this.currentStroke===1||this.currentStroke<=this.course.par-2);if(this.state==="moving"&&n&&this.cupRevealed&&!this.cupSealed){const l=this.course.cup,u=l.x-this.pos.x,h=l.z-this.pos.z,p=Math.hypot(u,h),g=Math.hypot(this.vel.x,this.vel.z),m=Math.abs(this.pos.y-(l.y+_t));p<2.9&&p>.08&&m<.7&&g>.45&&g<9.5&&(this.vel.x*u+this.vel.z*h)/(g*p)>.84&&(e=!0)}const s=e?.3:1,o=e?7.5:5.5;this.slowMoFactor+=(s-this.slowMoFactor)*Math.min(1,t*o);const r=this.slowMoFactor<.65;r!==this.isSlowMo&&(this.isSlowMo=r,(c=(a=this.cb).onSlowMoChange)==null||c.call(a,r))}step(t){var R,b,S,z,N,I,W,B,q,Q,F,G;if(this.cupRattleCooldown>0&&(this.cupRattleCooldown-=t),this.crystalCooldown>0&&(this.crystalCooldown-=t),this.bellCooldown>0&&(this.bellCooldown-=t),this.state==="ready"){const $=this.resolveMovers(t),et=$.hitCount>0?this.resolveWalls():!1;return this.evaluateMechanismStuck(t,$,et,!1),void 0}const e=this.course,n=e.cup;if(this.vel.y-=Qy*t,Math.abs(this.spinY)>.05){const $=Math.hypot(this.vel.x,this.vel.z);if($>.25){const rt=Math.min($,ku),st=this.spinY*rt*Bu/$*t,X=Math.cos(st),tt=Math.sin(st),at=this.vel.x*X-this.vel.z*tt,j=this.vel.x*tt+this.vel.z*X;this.vel.x=at,this.vel.z=j}const et=this.grounded?Gu:jy;this.spinY*=Math.exp(-et*t),Math.abs(this.spinY)<.04&&(this.spinY=0)}const s=this.windOverride||((R=e.weather)==null?void 0:R.wind);if(s&&s.mph>.5&&this.activeBallType!=="magic"){const $=Math.hypot(this.vel.x,this.vel.z),et=this.activeBallType==="cannon"?.25:1;if(this.grounded){if($>.24){const rt=Math.min(1,($-.24)/2.8),st=this.vel.x/$,X=this.vel.z/$,tt=s.x*st+s.z*X,at=s.x-tt*st,j=s.z-tt*X,gt=s.mph*.175*rt*et;this.vel.x+=at*gt*t,this.vel.z+=j*gt*t;let Bt=s.mph*(tt<0?.125:.115)*rt*et*tt;if(Bt>0){const St=.5*(.45*$+.15);Bt=Math.min(Bt,St)}this.vel.x+=st*Bt*t,this.vel.z+=X*Bt*t}}else{const rt=s.mph*.24*et;this.vel.x+=s.x*rt*t,this.vel.z+=s.z*rt*t}}const o=this.pos.x,r=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.y+=this.vel.y*t,this.pos.z+=this.vel.z*t;const a=this.pos.x-n.x,c=this.pos.z-n.z,l=Math.hypot(a,c),u=this.cupRevealed&&!this.cupSealed&&l<n.radius&&this.pos.y<=n.y+_t+.14;let h=!1;if(u){const $=Math.hypot(this.vel.x,this.vel.z),et=this.pos.y<n.y+_t-.025,rt=3.5,st=6.4,X=Math.max(0,Math.min(1,($-rt)/(st-rt))),tt=n.radius-_t*.45*X;if(et||l<tt&&$<st&&this.pos.y<=n.y+_t+.08){h=!0,this.grounded=!1;const at=l>1e-4?a/l:0,j=l>1e-4?c/l:0,gt=14+l*18;this.vel.x-=at*gt*t,this.vel.z-=j*gt*t,this.vel.x*=Math.exp(-4.5*t),this.vel.z*=Math.exp(-4.5*t);const Bt=Math.max(0,Math.min(1,(n.y+_t-this.pos.y)/(_t-.05))),St=n.radius-_t*.82,Kt=(n.radius-.01)*(1-Bt)+St*Bt;if(l>Kt&&l>1e-4){this.pos.x=n.x+at*Kt,this.pos.z=n.z+j*Kt;const lt=this.vel.x*at+this.vel.z*j;lt>0&&(this.vel.x-=1.45*lt*at,this.vel.z-=1.45*lt*j,this.cupRattleCooldown<=0&&$>1&&(this.cupRattleCooldown=.09,(S=(b=this.cb).onCupRim)==null||S.call(b,Math.min(1,$/6))))}if(this.pos.y<n.y-.08){this.state="sunk",this.sunkTimer=0,this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",(N=(z=this.cb).onHoleSunk)==null||N.call(z);return}}else if(l<n.radius&&this.pos.y<=n.y+_t+.06){const at=12*(1-.65*(l/n.radius));this.vel.x-=a/(l+.001)*at*t,this.vel.z-=c/(l+.001)*at*t,this.cupRattleCooldown<=0&&$>1.8&&(this.cupRattleCooldown=.16,(W=(I=this.cb).onCupRim)==null||W.call(I,Math.min(1,$/8)))}}const p=Sn(e,this.pos.x,this.pos.y-_t,this.pos.z,this.openGates);if(p&&!h){const $=p.y+_t;if(p.surf.type==="water"){if(this.activeBallType==="wing"){const et=Math.max(this.wingCruiseY+.35,$+.45);this.pos.y+=(et-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const rt=Math.hypot(this.vel.x,this.vel.z);if(rt>.05&&rt<2.6){const st=2.6/rt;this.vel.x*=st,this.vel.z*=st}this.grounded=!1}else if(this.pos.y<=$+.05){this.triggerHazard("water");return}}else if(this.pos.y<=$+.025){this.wingCruiseY=$;const et=this.vel.x*p.nx+this.vel.y*p.ny+this.vel.z*p.nz;if(this.pos.y=$,et<-1.8){const rt=p.surf.type==="sand"?.12:.34;this.vel.x-=(1+rt)*et*p.nx,this.vel.y-=(1+rt)*et*p.ny,this.vel.z-=(1+rt)*et*p.nz,this.grounded=!1,(q=(B=this.cb).onGroundBounce)==null||q.call(B,Math.min(1,-et/10),p.surf.type,this.pos.clone())}else{et<0&&(this.vel.x-=et*p.nx,this.vel.y-=et*p.ny,this.vel.z-=et*p.nz),this.grounded=!0,this.surfaceType=p.surf.type;let rt=1.08,st=.42;const X=this.activeBallType==="magic"?0:((Q=e.weather)==null?void 0:Q.rain)||0;if(p.surf.type==="sand")this.activeBallType==="cannon"?(rt=1.25,st=.48):(rt=5.4,st=2.8);else if(p.surf.type==="fast")rt=.42,st=.16,X>0&&(rt*=1-X*.28,st*=1-X*.3);else if(p.surf.type==="wood")rt=.85,st=.3,X>0&&(rt*=1-X*.5,st*=1-X*.52);else if(p.surf.type==="boost"){rt=.3,st=.1;const[at,j]=p.surf.boostDir||[0,-1],gt=p.surf.boostForce||12;if(this.vel.x+=at*gt*t,this.vel.z+=j*gt*t,p.surf.slopeAxis==="z"||p.surf.slopeAxis==="x"){const Bt=-(at*p.nx+j*p.nz)/Math.max(.2,p.ny);this.vel.y+=Math.max(0,Bt)*gt*.95*t}}else X>0&&(rt*=1-X*.44,st*=1-X*.48);const tt=this.vel.length();if(tt>1e-4){const at=Math.exp(-rt*t),gt=Math.max(0,tt*at-st*t)/tt;this.vel.multiplyScalar(gt)}}}else this.grounded=!1}else if(!u){if(this.activeBallType==="wing"){const $=e.island||{cx:0,cz:0,rx:12,rz:16};if(!(Math.hypot(this.pos.x-$.cx,this.pos.z-$.cz)>Math.max($.rx,$.rz)+5.5)){const rt=this.wingCruiseY+.38;this.pos.y+=(rt-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const st=Math.hypot(this.vel.x,this.vel.z);if(st>.05&&st<2.6){const X=2.6/st;this.vel.x*=X,this.vel.z*=X}}}this.grounded=!1}if(this.pos.y<-3.2){this.triggerHazard("oob");return}const g=this.resolveWalls()||this.resolvePuzzleGates();this.resolveChests(),this.resolveGems();const m=this.resolvePuzzleNodes(),x=this.resolveBumpers(),f=this.resolveFallingObstacles();(g||m||f)&&(this.lastBarrierHitTime=this.courseTime);const d=this.resolveMovers(t);if(this.evaluateMechanismStuck(t,d,g,x))return;const _=this.pos.x-o,v=this.pos.z-r,y=Math.hypot(_,v);if(y>.015*t){const $=new L(v/y,0,-_/y),et=y/_t,rt=new xi().setFromAxisAngle($,et);this.quat.premultiply(rt)}if(Math.abs(this.spinY)>.02){const $=new xi().setFromAxisAngle(new L(0,1,0),this.spinY*t*2.5);this.quat.premultiply($)}const T=this.vel.length(),A=!p||p.ny>.985,C=!A&&this.courseTime-this.lastBarrierHitTime<.15;if(this.grounded&&(A||C)&&T<.14&&!u){this.restTimer===0&&this.restAnchor.copy(this.pos);const $=Math.hypot(this.pos.x-this.restAnchor.x,this.pos.z-this.restAnchor.z);A||$<.05?this.restTimer+=t:(this.restAnchor.copy(this.pos),this.restTimer=0);const et=A?.22:.28;if(this.restTimer>et){const rt=this.activeBallType;this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement==="fire"?this.fireStrokesRemaining<=0&&(this.ballElement=null):this.ballElement=null,this.state="ready",this.restTimer=0,this.mechStallTimer=0,(G=(F=this.cb).onBallStopped)==null||G.call(F,rt)}}else this.restTimer=0}evaluateMechanismStuck(t,e,n,s){if(this.activeBallType==="cannon"||!(this.course&&this.course.movers&&this.course.movers.length>0))return!1;this.squishKnockCooldown>0&&(this.squishKnockCooldown=Math.max(0,this.squishKnockCooldown-t));const r=e.hitCount>0;return r?(this.mechOverlapTimer+=t,this.lastMoverHitTime=this.courseTime):this.mechOverlapTimer=Math.max(0,this.mechOverlapTimer-t*2),e.deepPenetration||e.hitCount>=2||r&&(n||s)?this.mechPinchTimer+=t:this.mechPinchTimer=Math.max(0,this.mechPinchTimer-t*2.5),this.squishKnockCooldown<=0&&(e.deepPenetration||this.mechPinchTimer>=.04||this.mechOverlapTimer>=.14)&&(this.knockOutOfSquish(e),this.mechPinchTimer=0,this.mechOverlapTimer=0,this.squishKnockCooldown=.25),!1}knockOutOfSquish(t){var u,h;const e=Math.hypot(t.pushX||0,t.pushZ||0),n=e>1e-4?t.pushX/e:0,s=e>1e-4?t.pushZ/e:0;let o=-1/0,r=n||1,a=s||0;const c=16;for(let p=0;p<c;p++){const g=p/c*Math.PI*2,m=Math.cos(g),x=Math.sin(g);let f=0;const d=Sn(this.course,this.pos.x+m*.9,this.pos.y+.55,this.pos.z+x*.9,this.openGates),_=Sn(this.course,this.pos.x+m*2,this.pos.y+.55,this.pos.z+x*2,this.openGates);d&&d.surf.type!=="water"?f+=3.2:f-=6,_&&_.surf.type!=="water"?f+=2.6:f-=2.2,e>1e-4&&(f+=(m*n+x*s)*2.2);const v=this.pos.x+m*.65,y=this.pos.z+x*.65;for(const T of this.course.bumpers||[])Math.hypot(v-T.x,y-T.z)<T.r+_t+.2&&(f-=3.5);for(const T of this.course.walls||[]){if(this.pos.y<(T.y??0)-.1||this.pos.y>(T.y??0)+(T.h??.55)+.25)continue;const A=T.x2-T.x1,C=T.z2-T.z1,R=A*A+C*C;if(R<1e-6)continue;const b=Math.max(0,Math.min(1,((v-T.x1)*A+(y-T.z1)*C)/R)),S=T.x1+A*b,z=T.z1+C*b;Math.hypot(v-S,y-z)<_t+.24&&(f-=4)}f+=(Math.random()-.5)*.35,f>o&&(o=f,r=m,a=x)}this.pos.x+=r*.22,this.pos.z+=a*.22;const l=4.6+Math.random()*1.4;this.vel.x=r*l,this.vel.z=a*l,this.vel.y=Math.max(this.vel.y,1.85+Math.random()*.55),this.grounded=!1,this.spinY=(Math.random()-.5)*3.5,this.state="moving",this.restTimer=0,(h=(u=this.cb).onWallHit)==null||h.call(u,l,!1,this.pos.clone())}triggerHazard(t){var e,n;this.state="hazard",this.hazardTimer=1.05,this.vel.set(0,0,0),this.spinY=0,(n=(e=this.cb).onHazard)==null||n.call(e,t,this.pos.clone())}resolveWalls(){var n,s;let t=!1;const e=this.course.walls;for(let o=0;o<e.length;o++){const r=e[o],a=r.h??.48,c=(r.thick??.22)*.5;if(this.pos.y+_t<r.y-.05||this.pos.y-_t>r.y+a)continue;const l=this.collideSegment2D(r.x1,r.z1,r.x2,r.z2,_t+c,r.bouncy?1.12:.78,0,0);l&&(t=!0,l.impactSpeed>.05&&((s=(n=this.cb).onWallHit)==null||s.call(n,l.impactSpeed,!!r.bouncy,this.pos.clone())))}return t}resolvePuzzleGates(){var s,o,r,a;const t=this.course.puzzleGates;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(let c=0;c<t.length;c++){const l=t[c];if(l.kind==="bridge"||this.openGates.has(l.id))continue;const u=l.h??.68,h=(l.thick??.28)*.5;if(this.pos.y+_t<l.y-.05||this.pos.y-_t>l.y+u)continue;if(l.kind==="crackedWall"&&n){const g=l.x2-l.x1,m=l.z2-l.z1,x=g*g+m*m,f=x>1e-6?Math.max(0,Math.min(1,((this.pos.x-l.x1)*g+(this.pos.z-l.z1)*m)/x)):0,d=l.x1+g*f,_=l.z1+m*f;if(Math.hypot(this.pos.x-d,this.pos.z-_)<_t+h){this.openGates.add(l.id),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onPuzzleSolved)==null||o.call(s,{openGateIds:[l.id],wallShatter:!0,message:"💥 Cracked Wall Blasted Open!"},new L(d,l.y+.35,_));continue}}const p=this.collideSegment2D(l.x1,l.z1,l.x2,l.z2,_t+h,.78,0,0);p&&(e=!0,p.impactSpeed>.05&&((a=(r=this.cb).onWallHit)==null||a.call(r,p.impactSpeed,!1,this.pos.clone())))}return e}resolvePuzzleNodes(){var a,c,l,u,h,p,g,m,x,f,d,_,v,y,T,A,C,R,b,S,z,N,I,W,B,q,Q;const t=this.course.puzzleNodes;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="magic",s=this.activeBallType==="cannon",o=n?1.7:1,r=(a=this.course.weather)==null?void 0:a.lightningSpot;if(r&&this.ballElement!=="electric"&&!this.solvedGroups.has("storm_conduit")){const F=Math.hypot(this.pos.x-r.x,this.pos.z-r.z),G=r.r??1.2;F<G+.35&&Math.abs(this.pos.y-(r.y+_t))<.4&&(this.ballElement="electric",(l=(c=this.cb).onBallElement)==null||l.call(c,"electric",this.pos.clone()))}for(let F=0;F<t.length;F++){const G=t[F],$=G.y??0;if(this.pos.y<$-.25||this.pos.y>$+1.15)continue;const et=this.pos.x-G.x,rt=this.pos.z-G.z,st=Math.hypot(et,rt),X=G.r??.48,tt=X*o+_t,at=(G.physR??X*.78)+_t,j=new L(G.x,$+.35,G.z);if(G.kind==="floorSwitch")!this.activatedNodes.has(F)&&st<tt&&(this.activatedNodes.add(F),(h=(u=this.cb).onPuzzleNode)==null||h.call(u,F,G,j,{type:"floorSwitch"}),this.checkGroupComplete(G.group,"floorSwitch",G.action,j));else if(G.kind==="fuseKeg"){if(this.activatedNodes.has(F))continue;if(st<tt){if(this.activatedNodes.add(F),!s&&st>1e-4){const gt=et/st,Bt=rt/st;this.pos.x=G.x+gt*tt,this.pos.z=G.z+Bt*tt;const St=5.2;this.vel.x+=gt*St,this.vel.z+=Bt*St}(g=(p=this.cb).onPuzzleNode)==null||g.call(p,F,G,j,{type:"fuseKeg"}),G.action&&this.triggerPuzzleAction(G.action,j)}}else if(G.kind==="crystalSwitch")st<tt&&(this.crystalCooldown<=0&&(this.crystalCooldown=.42,this.crystalState=this.crystalState==="blue"?"red":"blue",(x=(m=this.cb).onCrystalToggle)==null||x.call(m,this.crystalState,F,j)),st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.92)&&(e=!0));else if(G.kind==="firePit"){if(st<tt){const gt=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=1,gt||(d=(f=this.cb).onBallElement)==null||d.call(f,"fire",j)}}else if(G.kind==="brazier"){const gt=this.activatedNodes.has(F);if(st<tt)if(gt){const Bt=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=1,Bt||(v=(_=this.cb).onBallElement)==null||v.call(_,"fire",j)}else this.ballElement==="fire"&&(this.activatedNodes.add(F),(T=(y=this.cb).onPuzzleNode)==null||T.call(y,F,G,j,{type:"brazier"}),this.checkGroupComplete(G.group,"brazier",G.action,j));st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.72)&&(e=!0)}else if(G.kind==="eyeSwitch")st<tt&&(this.activatedNodes.has(F)||(this.activatedNodes.add(F),(C=(A=this.cb).onPuzzleNode)==null||C.call(A,F,G,j,{type:"eyeSwitch"}),G.action&&this.triggerPuzzleAction(G.action,j)),st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.85)&&(e=!0));else if(G.kind==="windVane"){if(st<tt){if(!this.activatedNodes.has(F)){if(this.activatedNodes.add(F),G.newWind){const gt=Math.hypot(G.newWind.x,G.newWind.z)||1;this.windOverride={x:G.newWind.x/gt,z:G.newWind.z/gt,mph:G.newWind.mph}}(b=(R=this.cb).onPuzzleNode)==null||b.call(R,F,G,j,{type:"windVane",newWind:this.windOverride}),G.action&&this.triggerPuzzleAction(G.action,j)}st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.85)&&(e=!0)}}else if(G.kind==="bell")st<tt&&(!(G.group&&this.solvedGroups.has(G.group))&&this.bellCooldown<=0&&(this.bellCooldown=.36,G.order===this.bellProgress+1?(this.bellProgress+=1,this.activatedNodes.add(F),(z=(S=this.cb).onBellRing)==null||z.call(S,F,G,!0,this.bellProgress,j),this.checkGroupComplete(G.group,"bell",G.action,j)):this.activatedNodes.has(F)||(this.bellProgress=0,t.forEach((Bt,St)=>{Bt.kind==="bell"&&Bt.group===G.group&&this.activatedNodes.delete(St)}),(I=(N=this.cb).onBellRing)==null||I.call(N,F,G,!1,0,j))),st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.88)&&(e=!0));else if(G.kind==="stormConduit"){if(st<tt){const gt=Math.hypot(this.vel.x,this.vel.z);!this.activatedNodes.has(F)&&(this.ballElement==="electric"||n||s||gt>1.8)&&(this.activatedNodes.add(F),this.solvedGroups.add("storm_conduit"),(B=(W=this.cb).onPuzzleNode)==null||B.call(W,F,G,j,{type:"stormConduit"}),G.action&&this.triggerPuzzleAction(G.action,j)),st<at&&!s&&st>1e-4&&this.bounceOffCircle(G.x,G.z,at,.85)&&(e=!0)}}else if(G.kind==="cursedSeal"&&!this.activatedNodes.has(F)&&st<tt){this.activatedNodes.add(F);const gt=t.filter(St=>St.kind==="cursedSeal"&&St.group===G.group),Bt=t.reduce((St,Kt,lt)=>Kt.kind==="cursedSeal"&&Kt.group===G.group&&this.activatedNodes.has(lt)?St+1:St,0);(Q=(q=this.cb).onPuzzleNode)==null||Q.call(q,F,G,j,{type:"cursedSeal",count:Bt,total:gt.length}),this.checkGroupComplete(G.group,"cursedSeal",G.action,j)}}return e}bounceOffCircle(t,e,n,s=.82){const o=this.pos.x-t,r=this.pos.z-e,a=Math.hypot(o,r);if(a<n&&a>1e-4){const c=o/a,l=r/a;this.pos.x=t+c*n,this.pos.z=e+l*n;const u=this.vel.x*c+this.vel.z*l;if(u<0){const h=s<=1&&-u<.35?0:s;this.vel.x-=(1+h)*u*c,this.vel.z-=(1+h)*u*l}return!0}return!1}checkGroupComplete(t,e,n,s){if(!t||this.solvedGroups.has(t))return;const o=this.course.puzzleNodes||[];let r=!0;for(let a=0;a<o.length;a++){const c=o[a];if(c.kind===e&&c.group===t&&!this.activatedNodes.has(a)){r=!1;break}}r&&(this.solvedGroups.add(t),n&&this.triggerPuzzleAction(n,s))}triggerPuzzleAction(t,e){var n,s,o,r;if(t){if(t.openGateIds)for(const a of t.openGateIds)this.openGates.add(a);if(t.freezeMoverIndices){for(const a of t.freezeMoverIndices)if(!this.frozenMovers.has(a)){this.frozenMovers.add(a);const c=(s=(n=this.course)==null?void 0:n.movers)==null?void 0:s[a];if(c&&c.kind==="turnstile"){const l=Vi(c,this.courseTime).angle,u=c.arms===4?Math.floor(l/(Math.PI/2))*(Math.PI/2)+Math.PI/4:l;this.frozenMoverAngles.set(a,u)}}}t.unsealCup&&(this.cupSealed=!1),(r=(o=this.cb).onPuzzleSolved)==null||r.call(o,t,e)}}resolveChests(){var e,n;const t=this.course.chests;if(!(!t||t.length===0))for(let s=0;s<t.length;s++){if(this.openedChests.has(s)||this.hiddenChests.has(s))continue;const o=t[s];if(this.pos.y<o.y-.25||this.pos.y>o.y+.95)continue;const r=this.pos.x-o.x,a=this.pos.z-o.z,c=Math.hypot(r,a),l=(o.r??.52)+_t;if(c<l){if(this.openedChests.add(s),this.activeBallType!=="cannon"&&c>1e-4){const u=r/c,h=a/c;this.pos.x=o.x+u*l,this.pos.z=o.z+h*l;const p=this.vel.x*u+this.vel.z*h;p<0&&(this.vel.x-=1.45*p*u,this.vel.z-=1.45*p*h)}(n=(e=this.cb).onChestHit)==null||n.call(e,s,o,new L(o.x,o.y+.35,o.z))}}}resolveGems(){var e,n,s,o;const t=this.course.gems;if(!(!t||t.length===0))for(let r=0;r<t.length;r++){if(this.collectedGems.has(r))continue;const a=t[r];if(this.pos.y<a.y-.25||this.pos.y>a.y+.95)continue;const c=this.pos.x-a.x,l=this.pos.z-a.z,u=Math.hypot(c,l),h=(a.r??.34)+_t;if(u<h){this.collectedGems.add(r);const p=this.collectedGems.size,g=t.length;if((n=(e=this.cb).onGemCollect)==null||n.call(e,r,a,new L(a.x,a.y+.35,a.z),p,g),!this.cupRevealed&&p>=g){this.cupRevealed=!0;const m=this.course.cup;(o=(s=this.cb).onCupRevealed)==null||o.call(s,new L(m.x,m.y+.15,m.z))}}}}resolveBumpers(){var n,s,o,r;let t=!1;const e=this.course.bumpers;for(let a=0;a<e.length;a++){if(this.destroyedBumpers.has(a))continue;const c=e[a];if(this.pos.y<c.y-.2||this.pos.y>c.y+.9)continue;const l=this.pos.x-c.x,u=this.pos.z-c.z,h=Math.hypot(l,u),p=c.r+_t;if(h<p&&h>1e-4){if(this.activeBallType==="cannon"){this.destroyedBumpers.add(a),this.vel.x*=.94,this.vel.z*=.94,(s=(n=this.cb).onCannonSmash)==null||s.call(n,"bumper",a,new L(c.x,c.y+.35,c.z));continue}t=!0;const g=l/h,m=u/h;this.pos.x=c.x+g*p,this.pos.z=c.z+m*p;const x=this.vel.x*g+this.vel.z*m;if(x<0){const f=c.bounce??1.25,d=Math.max(-x*f,4.2);this.vel.x+=(d-x)*g,this.vel.z+=(d-x)*m,(r=(o=this.cb).onBumperHit)==null||r.call(o,a,Math.min(1,d/12),new L(c.x,c.y+.3,c.z))}}}return t}resolveFallingObstacles(){var s,o,r,a,c,l,u,h,p,g,m,x,f,d;const t=this.course.fallingObstacles;if(!t||this.activeFallingObstacles.size===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(const _ of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(_))continue;const v=t[_];if(!v)continue;const y=v.y??0,T=v.h??.85;if(!(this.pos.y<y-.2||this.pos.y>y+T+_t)){if(v.kind==="barrel"||v.kind==="keg"){const A=v.r??.5,C=this.pos.x-v.x,R=this.pos.z-v.z,b=Math.hypot(C,R),S=A+_t;if(b<S&&b>1e-4){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onCannonSmash)==null||o.call(s,"falling",_,new L(v.x,y+.35,v.z));continue}const z=C/b,N=R/b;this.pos.x=v.x+z*S,this.pos.z=v.z+N*S,v.kind!=="keg"&&(e=!0);const I=this.vel.x*z+this.vel.z*N;if(I<0)if(v.kind==="keg"){const W=Math.max(-I*(v.bounce??1.32),4);this.vel.x+=(W-I)*z,this.vel.z+=(W-I)*N,(a=(r=this.cb).onWallHit)==null||a.call(r,W,!0,new L(v.x,y+.3,v.z))}else{const W=-I<.35?0:.72;this.vel.x-=(1+W)*I*z,this.vel.z-=(1+W)*I*N,(l=(c=this.cb).onWallHit)==null||l.call(c,Math.abs(I),!1,this.pos.clone())}}}else if(v.kind==="crate"){const A=(v.w??1.25)*.5,C=(v.d??1.05)*.5,R=Math.max(v.x-A,Math.min(this.pos.x,v.x+A)),b=Math.max(v.z-C,Math.min(this.pos.z,v.z+C)),S=this.pos.x-R,z=this.pos.z-b,N=Math.hypot(S,z);if(N<_t){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(h=(u=this.cb).onCannonSmash)==null||h.call(u,"falling",_,new L(v.x,y+.35,v.z));continue}let I=0,W=0;N>1e-4?(I=S/N,W=z/N,this.pos.x=R+I*_t,this.pos.z=b+W*_t):(I=1,this.pos.x+=_t),e=!0;const B=this.vel.x*I+this.vel.z*W;if(B<0){const q=-B<.35?0:.74;this.vel.x-=(1+q)*B*I,this.vel.z-=(1+q)*B*W,(g=(p=this.cb).onWallHit)==null||g.call(p,Math.abs(B),!1,this.pos.clone())}}}else if(v.kind==="beam"){const A=_t+(v.thick??.34)*.5;if(n){const R=v.x2-v.x1,b=v.z2-v.z1,S=R*R+b*b,z=S>1e-6?Math.max(0,Math.min(1,((this.pos.x-v.x1)*R+(this.pos.z-v.z1)*b)/S)):0,N=v.x1+R*z,I=v.z1+b*z;Math.hypot(this.pos.x-N,this.pos.z-I)<A&&(this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(x=(m=this.cb).onCannonSmash)==null||x.call(m,"falling",_,new L(N,y+.35,I)));continue}const C=this.collideSegment2D(v.x1,v.z1,v.x2,v.z2,A,.78,0,0);C&&(e=!0,C.impactSpeed>.05&&((d=(f=this.cb).onWallHit)==null||d.call(f,C.impactSpeed,!1,this.pos.clone())))}}}return e}resolveMovers(t){var c,l,u,h,p,g,m,x,f,d,_,v,y,T,A,C,R,b,S,z;let e=0,n=!1,s=0,o=0;const r=this.course.movers,a=this.activeBallType==="cannon";for(let N=0;N<r.length;N++){if(this.destroyedMovers.has(N))continue;const I=r[N],W=this.frozenMovers.has(N);if(W&&I.kind!=="turnstile"||I.crystalColor&&this.crystalState===I.crystalColor)continue;const B=W&&I.kind==="turnstile"?{angle:this.frozenMoverAngles.get(N)??Math.PI/4,omega:0}:Vi(I,this.courseTime);if(I.kind==="gate"){if(this.pos.y<I.y-.1||this.pos.y>I.y+I.h+_t)continue;const q=I.w*.5,Q=I.d*.5,F=Math.max(B.cx-q,Math.min(this.pos.x,B.cx+q)),G=Math.max(B.cz-Q,Math.min(this.pos.z,B.cz+Q)),$=this.pos.x-F,et=this.pos.z-G,rt=Math.hypot($,et);if(rt<_t){if(a){this.destroyedMovers.add(N),this.vel.x*=.95,this.vel.z*=.95,(l=(c=this.cb).onCannonSmash)==null||l.call(c,"gate",N,new L(B.cx,I.y+I.h*.5,B.cz));continue}e++,rt<_t*.35&&(n=!0);let st=0,X=0;rt>1e-4?(st=$/rt,X=et/rt,this.pos.x=F+st*_t,this.pos.z=G+X*_t):(st=B.vx>=0?1:-1,this.pos.x+=st*_t);const tt=(this.vel.x-B.vx)*st+(this.vel.z-B.vz)*X;s+=B.vx+st*2,o+=B.vz+X*2,tt<0&&(this.vel.x-=1.82*tt*st,this.vel.z-=1.82*tt*X,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(h=(u=this.cb).onWallHit)==null||h.call(u,Math.abs(tt),!1,this.pos.clone()))}}else if(I.kind==="turnstile"){if(this.pos.y<I.y-.1||this.pos.y>I.y+I.h+_t)continue;const q=this.pos.x-I.x,Q=this.pos.z-I.z,F=Math.hypot(q,Q),G=.28+_t;if(F<G){if(a){this.destroyedMovers.add(N),this.vel.x*=.95,this.vel.z*=.95,(g=(p=this.cb).onCannonSmash)==null||g.call(p,"turnstile",N,new L(I.x,I.y+.4,I.z));continue}W||(e++,F<G-_t*.5&&(n=!0));const rt=F>1e-4?q/F:1,st=F>1e-4?Q/F:0;this.pos.x=I.x+rt*G,this.pos.z=I.z+st*G;const X=this.vel.x*rt+this.vel.z*st;X<0&&(this.vel.x-=1.75*X*rt,this.vel.z-=1.75*X*st,-X>.05&&((x=(m=this.cb).onWallHit)==null||x.call(m,-X,!1,this.pos.clone()))),W||(s+=rt*2.5,o+=st*2.5)}const $=I.arms===4?2:1;let et=!1;for(let rt=0;rt<$;rt++){const st=B.angle+rt*Math.PI/2,X=Math.cos(st),tt=Math.sin(st),at=I.x-X*I.len,j=I.z-tt*I.len,gt=I.x+X*I.len,Bt=I.z+tt*I.len;if(a){const Nt=gt-at,pt=Bt-j,zt=Nt*Nt+pt*pt,xt=zt>1e-6?Math.max(0,Math.min(1,((this.pos.x-at)*Nt+(this.pos.z-j)*pt)/zt)):0,Ht=at+Nt*xt,bt=j+pt*xt;if(Math.hypot(this.pos.x-Ht,this.pos.z-bt)<_t+I.thick*.5){this.destroyedMovers.add(N),this.vel.x*=.95,this.vel.z*=.95,(d=(f=this.cb).onCannonSmash)==null||d.call(f,"turnstile",N,new L(Ht,I.y+.35,bt)),et=!0;break}continue}const St=this.pos.x-I.x,Kt=this.pos.z-I.z,lt=-B.omega*Kt,ht=B.omega*St,P=this.collideSegment2D(at,j,gt,Bt,_t+I.thick*.5,.85,lt,ht);P&&(W||(e++,s+=lt,o+=ht,P.penetration>_t*.55&&(n=!0)),P.impactSpeed>.05&&(!W&&this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(v=(_=this.cb).onWallHit)==null||v.call(_,P.impactSpeed,!1,this.pos.clone())))}if(et)continue}else if(I.kind==="windmill"){const q=I.z+.35;if(Math.abs(this.pos.z-q)>_t+.18)continue;const Q=I.y+I.hubHeight;for(let F=0;F<4;F++){const G=B.angle+F*Math.PI/2,$=Math.cos(G)*I.bladeLen,et=Math.sin(G)*I.bladeLen,rt=this.pos.x-I.x,st=this.pos.y-Q,X=$*$+et*et,tt=Math.max(.18,Math.min(1,(rt*$+st*et)/X)),at=I.x+$*tt,j=Q+et*tt,gt=Math.hypot(this.pos.x-at,this.pos.y-j),Bt=_t+I.bladeWidth*.55;if(gt<Bt){if(a){this.destroyedMovers.add(N),this.vel.x*=.95,this.vel.z*=.95,(T=(y=this.cb).onCannonSmash)==null||T.call(y,"windmill",N,new L(at,j,q));break}e++,gt<Bt-_t*.55&&(n=!0);const St=this.pos.z>=q?1:-1;this.pos.z=q+St*(_t+.19);const Kt=Math.max(3.2,Math.abs(this.vel.z)*.85+2);this.vel.z=St*Kt,this.vel.x+=-Math.sin(G)*B.omega*1.4,s+=-Math.sin(G)*B.omega*1.4,o+=St*Kt,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(C=(A=this.cb).onWallHit)==null||C.call(A,Kt,!1,this.pos.clone());break}}}else if(I.kind==="pendulum"){const q=I.bobRadius??.42,Q=this.pos.x-B.bobX,F=this.pos.y-B.bobY,G=this.pos.z-B.bobZ,$=Math.hypot(Q,F,G),et=_t+q;if($<et&&$>1e-4){if(a){this.destroyedMovers.add(N),this.vel.x*=.95,this.vel.z*=.95,(b=(R=this.cb).onCannonSmash)==null||b.call(R,"pendulum",N,new L(B.bobX,B.bobY,B.bobZ));continue}e++,$<et-_t*.55&&(n=!0);let rt=Q,st=G;const X=Math.hypot(rt,st);X>1e-4?(rt/=X,st/=X):(rt=B.bobVx>=0?1:-1,st=0);const tt=Math.sqrt(Math.max(.01,et*et-F*F*.5));this.pos.x=B.bobX+rt*tt,this.pos.z=B.bobZ+st*tt;const at=(this.vel.x-B.bobVx)*rt+(this.vel.z-B.bobVz)*st;if(s+=B.bobVx+rt*2,o+=B.bobVz+st*2,at<0){const j=Math.max(-at*1.85,3.6);this.vel.x+=j*rt,this.vel.z+=j*st,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(z=(S=this.cb).onWallHit)==null||z.call(S,Math.abs(at),!1,this.pos.clone())}}}}return{hitCount:e,deepPenetration:n,pushX:s,pushZ:o}}collideSegment2D(t,e,n,s,o,r,a=0,c=0){const l=n-t,u=s-e,h=l*l+u*u;if(h<1e-6)return null;const p=Math.max(0,Math.min(1,((this.pos.x-t)*l+(this.pos.z-e)*u)/h)),g=t+l*p,m=e+u*p,x=this.pos.x-g,f=this.pos.z-m,d=Math.hypot(x,f);if(d<o&&d>1e-5){const _=o-d,v=x/d,y=f/d;this.pos.x=g+v*o,this.pos.z=m+y*o;const T=this.vel.x-a,A=this.vel.z-c,C=T*v+A*y;if(C<0){const b=a===0&&c===0&&r<=1&&-C<.35?0:r;return this.vel.x-=(1+b)*C*v,this.vel.z-=(1+b)*C*y,this.spinY*=.72,{impactSpeed:Math.abs(C),penetration:_}}return{impactSpeed:0,penetration:_}}return null}findFarOnCoursePoint(){const t=this.course.cup,e=this.course.tee;let n=null,s=-1;for(const o of this.course.surfaces){if(o.type==="water")continue;const r=.65,a=o.w*.5-r,c=o.d*.5-r;if(a<=0||c<=0)continue;const l=.85;for(let u=o.x-a;u<=o.x+a;u+=l)for(let h=o.z-c;h<=o.z+c;h+=l){const p=Sn(this.course,u,(o.y0+o.y1)*.5+_t,h,this.openGates);if(!p||p.surf.type==="water")continue;const g=.42,m=Sn(this.course,u+g,p.y+_t,h,this.openGates),x=Sn(this.course,u-g,p.y+_t,h,this.openGates),f=Sn(this.course,u,p.y+_t,h+g,this.openGates),d=Sn(this.course,u,p.y+_t,h-g,this.openGates);if(!m||m.surf.type==="water"||!x||x.surf.type==="water"||!f||f.surf.type==="water"||!d||d.surf.type==="water")continue;let _=!1;for(const A of this.course.bumpers||[])if(Math.hypot(u-A.x,h-A.z)<A.r+.5){_=!0;break}if(_)continue;const v=Math.hypot(u-t.x,h-t.z);if(Math.hypot(u-this.pos.x,h-this.pos.z)<2.2)continue;const T=v+Math.random()*1.1;T>s&&(s=T,n=new L(u,p.y+_t,h))}}return n||new L(e.x,e.y+_t,e.z)}evaluatePiratePos(t,e,n,s,o){var x;const r=this.course.cup;if(Math.hypot(t-r.x,e-r.z)<.56)return null;const a=Sn(this.course,t,n+.3,e,this.openGates);if(!a||a.surf.type==="water"||Math.abs(a.y-n)>.28)return null;const c=s*.65;for(const[f,d]of[[c,0],[-c,0],[0,c],[0,-c]]){const _=Sn(this.course,t+f,a.y+.3,e+d,this.openGates);if(!_||_.surf.type==="water"||Math.abs(_.y-a.y)>.3)return null}const l=(f,d,_,v)=>{const y=_-f,T=v-d,A=y*y+T*T;if(A<1e-6)return Math.hypot(t-f,e-d);const C=Math.max(0,Math.min(1,((t-f)*y+(e-d)*T)/A));return Math.hypot(t-(f+y*C),e-(d+T*C))},u=(f,d,_,v)=>{const y=Math.max(f-_,Math.min(t,f+_)),T=Math.max(d-v,Math.min(e,d+v));return Math.hypot(t-y,e-T)};for(const f of this.course.walls||[]){const d=f.y??0,_=f.h??.55;if(a.y+.55<d||a.y>d+_+.1)continue;const v=s+(f.thick?f.thick*.5:.08);if(l(f.x1,f.z1,f.x2,f.z2)<v)return null}for(const f of this.course.puzzleGates||[]){if(f.kind==="bridge"||this.openGates.has(f.id))continue;const d=f.y??0,_=f.h??.68;if(a.y+.55<d||a.y>d+_+.1)continue;const v=s+(f.thick??.28)*.5+.06;if(l(f.x1,f.z1,f.x2,f.z2)<v)return null}const h=this.course.bumpers||[];for(let f=0;f<h.length;f++){if(this.destroyedBumpers.has(f))continue;const d=h[f];if(!(Math.abs((d.y??0)-a.y)>.45)&&Math.hypot(t-d.x,e-d.z)<d.r+s+.06)return null}for(const f of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(f))continue;const d=(x=this.course.fallingObstacles)==null?void 0:x[f];if(!(!d||Math.abs((d.y??0)-a.y)>.45))if(d.kind==="crate"){const _=(d.w??1.25)*.5,v=(d.d??1.05)*.5;if(u(d.x,d.z,_,v)<s+.06)return null}else if(d.kind==="beam"){const _=s+(d.thick??.34)*.5+.06;if(l(d.x1,d.z1,d.x2,d.z2)<_)return null}else{const _=d.r??.5;if(Math.hypot(t-d.x,e-d.z)<_+s+.06)return null}}const p=this.course.chests||[];for(let f=0;f<p.length;f++){if(this.hiddenChests.has(f))continue;const d=p[f];if(!(Math.abs((d.y??0)-a.y)>.45)&&Math.hypot(t-d.x,e-d.z)<(d.r??.52)+s+.05)return null}const g=this.course.puzzleNodes||[];for(let f=0;f<g.length;f++){const d=g[f];if(d.kind==="floorSwitch"||d.kind==="cursedSeal"||d.kind==="fuseKeg"&&this.activatedNodes.has(f)||Math.abs((d.y??0)-a.y)>.45)continue;const _=d.r??.48,v=d.physR??(d.kind==="firePit"?_*.9:_*.82);if(Math.hypot(t-d.x,e-d.z)<v+s+.05)return null}const m=this.course.movers||[];for(let f=0;f<m.length;f++){if(this.destroyedMovers.has(f))continue;const d=m[f];if(d.crystalColor&&this.crystalState===d.crystalColor)continue;const _=Vi(d,this.courseTime);if(d.kind==="gate"){if(a.y+.55<d.y||a.y>d.y+d.h+.15)continue;if(u(_.cx,_.cz,d.w*.5,d.d*.5)<s+.08)return null}else if(d.kind==="turnstile"){if(a.y+.55<d.y||a.y>d.y+d.h+.15)continue;if(Math.hypot(t-d.x,e-d.z)<.28+s+.06)return null;const v=d.arms===4?2:1,y=s+(d.thick??.24)*.5+.06;for(let T=0;T<v;T++){const A=_.angle+T*Math.PI/2,C=Math.cos(A),R=Math.sin(A);if(l(d.x-C*d.len,d.z-R*d.len,d.x+C*d.len,d.z+R*d.len)<y)return null}}else if(d.kind==="windmill"){if(Math.abs((d.y??0)-a.y)>.6)continue;if(u(d.x-1.18,d.z,.32,.56)<s+.05||u(d.x+1.18,d.z,.32,.56)<s+.05)return null}else if(d.kind==="pendulum"){const v=d.bobRadius??.42;if(_.bobY<a.y+.95&&Math.hypot(t-_.bobX,e-_.bobZ)<v+s+.06)return null}}for(let f=0;f<this.pirates.length;f++){if(f===o)continue;const d=this.pirates[f];if(d.state!=="knocked"&&!(Math.abs((d.baseY??d.homeY)-a.y)>.45)&&Math.hypot(t-d.x,e-d.z)<s+d.r+.04)return null}return{groundY:a.y}}updatePirates(t){var n,s,o,r,a,c,l;if(!this.pirates||this.pirates.length===0)return;const e=Math.hypot(this.vel.x,this.vel.z);for(let u=0;u<this.pirates.length;u++){const h=this.pirates[u];if(h.state==="knocked")continue;h.throwCooldown>0&&(h.throwCooldown=Math.max(0,h.throwCooldown-t)),h.throwAnim>0&&(h.throwAnim=Math.max(0,h.throwAnim-t));const p=this.pos.x-h.x,g=this.pos.z-h.z,m=Math.hypot(p,g),x=Math.abs(this.pos.y-(h.y+_t)),f=h.r+_t;if(this.state==="moving"&&(e>.65||this.activeBallType==="cannon")&&m<f&&x<.78){if(h.state="knocked",h.curSpeed=0,this.activeBallType!=="cannon"&&m>1e-4&&this.bounceOffCircle(h.x,h.z,f,.55),(s=(n=this.cb).onPirateKnocked)==null||s.call(n,u,new L(h.x,h.y+.35,h.z)),this.hiddenChests.size>0&&this.pirates.every(b=>b.state==="knocked")){const b=Array.from(this.hiddenChests);for(const S of b){this.hiddenChests.delete(S);const z=(o=this.course.chests)==null?void 0:o[S];z&&((a=(r=this.cb).onChestDropped)==null||a.call(r,S,z))}}continue}if(h.throwCooldown<=0&&!this.throwState&&(this.state==="ready"||this.state==="moving"&&e<=.65)&&m<f+.1&&x<.68){const b=this.course.tee,S=new L(b.x,b.y+_t,b.z),z=this.pos.distanceTo(S);this.state="thrown",this.vel.set(0,0,0),this.spinY=0,this.throwState={start:this.pos.clone(),end:S.clone(),elapsed:0,duration:Math.min(1.25,Math.max(.75,.55+z*.032)),arcHeight:Math.min(5,2.2+z*.14)},h.throwCooldown=2.8,h.throwAnim=.55,h.curSpeed=0,h.chasing=!1,h.yaw=Math.atan2(S.x-h.x,S.z-h.z),(l=(c=this.cb).onPirateThrow)==null||l.call(c,u,this.pos.clone(),S.clone());continue}const d=h.baseY??h.homeY;if(this.evaluatePiratePos(h.x,h.z,d,h.r,u)===null){let b=!1;for(const S of[.18,.36,.6,.9]){for(let z=0;z<12;z++){const N=z/12*Math.PI*2,I=h.x+Math.sin(N)*S,W=h.z+Math.cos(N)*S,B=this.evaluatePiratePos(I,W,d,h.r,u);if(B!==null){h.x=I,h.z=W,h.baseY=B.groundY,h.y+=(B.groundY-h.y)*Math.min(1,t*12),b=!0;break}}if(b)break}}const _=(this.state==="ready"||this.state==="moving")&&h.throwCooldown<=0&&m<h.aggroRadius&&x<1.1;h.chasing=_;let v,y,T;_?(v=this.pos.x,y=this.pos.z,T=h.speed):(h.patrolPhase+=t*.9,v=h.homeX+Math.cos(h.patrolPhase)*.65,y=h.homeZ+Math.sin(h.patrolPhase)*.65,T=.42);const A=v-h.x,C=y-h.z,R=Math.hypot(A,C);if(R>.06){const b=Math.min(R,T*t),S=Math.min(R,Math.max(b,h.r*.95)),z=Math.atan2(A,C),N=h.steerBias||1;let I=null,W=null;const B=[0,18,36,54,72,90,108,126];for(let Q=0;Q<B.length;Q++){const F=B[Q],G=F===0?[0]:[N,-N];for(const $ of G){const et=z+$*F*Math.PI/180,rt=Math.sin(et),st=Math.cos(et),X=h.x+rt*b,tt=h.z+st*b,at=this.evaluatePiratePos(X,tt,d,h.r,u);if(!at)continue;W||(W={x:X,z:tt,groundY:at.groundY,ang:et,sign:$,deg:F});const j=h.x+rt*S,gt=h.z+st*S;if(S<=b+1e-4||this.evaluatePiratePos(j,gt,d,h.r,u)!==null){I={x:X,z:tt,groundY:at.groundY,ang:et,sign:$,deg:F};break}}if(I)break}const q=I||W;q?(h.x=q.x,h.z=q.z,h.baseY=q.groundY,h.y+=(q.groundY-h.y)*Math.min(1,t*12),h.curSpeed=q.deg===0?T:T*.85,h.yaw=q.ang,q.sign!==0&&(h.steerBias=q.sign)):(h.steerBias=-N,h.curSpeed=0)}else h.curSpeed=0}}}function e1(i,t="#ffd166",e="#1e293b"){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(8,8,112,112),s.fillStyle=t,s.font="bold 64px Georgia, serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,64,68);const o=new yn(n);return o.colorSpace=Pe,o}function n1(i){const t=new wt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.56,n=new D(new Wt(e*1.08,e*1.15,.06,8),new ut({color:"#64748b",roughness:.85,flatShading:!0}));n.position.y=.03,n.receiveShadow=!0,t.add(n);const s=new ut({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.85,roughness:.35}),o=new D(new Wt(e*.86,e*.9,.09,8),s);o.position.y=.075,t.add(o);const r=new D(new Ee(e*.52,.035,6,18),new ut({color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:.7}));return r.rotation.x=Math.PI/2,r.position.y=.125,t.add(r),{group:t,plate:o,plateMat:s,ring:r,activated:!1}}function i1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=i.r??.48,s=new ut({color:"#e03131",emissive:"#991b1b",emissiveIntensity:.55,roughness:.42}),o=new D(new Wt(n*.88,n*.96,.58,16),s);o.position.y=.29,o.castShadow=!0,e.add(o);for(const c of[.16,.44]){const l=new D(new Ee(n*.94,.045,7,18),t.gold);l.rotation.x=Math.PI/2,l.position.y=c,e.add(l)}const r=new D(new Wt(.025,.03,.22,6),new ut({color:"#d4a373",roughness:.9}));r.position.set(0,.68,0),r.rotation.z=.25,e.add(r);const a=new D(new Tn(.11,0),new te({color:"#ffd43b"}));return a.position.set(.05,.8,0),e.add(a),{group:e,spark:a,kegMat:s,activated:!1}}function s1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Wt(.28,.36,.34,8),new ut({color:"#475569",roughness:.8,flatShading:!0}));n.position.y=.17,n.castShadow=!0,e.add(n);const s=new D(new Ee(.32,.035,6,16),t.gold);s.rotation.x=Math.PI/2,s.position.y=.34,e.add(s);const o=new ut({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:1.15,roughness:.12,metalness:.25,flatShading:!0}),r=new D(new Tn(.28,0),o);return r.scale.set(.85,1.45,.85),r.position.y=.72,r.castShadow=!0,e.add(r),{group:e,crystal:r,crystalMat:o,pulse:0}}function o1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Wt(.24,.34,.38,8),new ut({color:"#475569",roughness:.85,flatShading:!0}));n.position.y=.19,n.castShadow=!0,e.add(n);const s=new D(new Wt(.38,.24,.2,8),t.iron);s.position.y=.44,s.castShadow=!0,e.add(s);const o=new D(new Wt(.3,.26,.08,8),new ut({color:"#1e1b18",roughness:.95}));o.position.y=.52,e.add(o);const r=new wt;r.position.y=.56;const a=new D(new on(.24,.62,7),new te({color:"#ff6b1a",transparent:!0,opacity:.92}));a.position.y=.3,r.add(a);const c=new D(new on(.13,.42,6),new te({color:"#fff3bf"}));c.position.y=.22,r.add(c);const l=new te({color:i.lit?"#ff922b":"#94a3b8",transparent:!0,opacity:i.lit?.55:.35,side:de,depthWrite:!1}),u=new D(new rn(.46,.54,24),l);return u.rotation.x=-Math.PI/2,u.position.y=.015,e.add(u),r.visible=!!i.lit,e.add(r),{group:e,flameGroup:r,outerFlame:a,innerFlame:c,ringMat:l,activated:!!i.lit}}function r1(i){const t=new wt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.68,n=new ut({color:"#2b1208",emissive:"#ff4d00",emissiveIntensity:.9,roughness:.9}),s=new D(new Wt(e*.72,e*.82,.04,14),n);s.position.y=.02,t.add(s);const o=new ut({color:"#475569",roughness:.9,flatShading:!0});for(let g=0;g<8;g++){const m=g/8*Math.PI*2,x=new D(new Ls(.09,0),o);x.position.set(Math.cos(m)*e*.82,.05,Math.sin(m)*e*.82),x.scale.set(1.1,.65,1),t.add(x)}const r=[],a=new te({color:"#ff6b1a",transparent:!0,opacity:.88}),c=new te({color:"#fff3bf",transparent:!0,opacity:.95}),l=[{x:0,z:0,rad:.24,h:.72,inner:!1,phase:0},{x:0,z:0,rad:.13,h:.48,inner:!0,phase:.6},{x:.2,z:.14,rad:.15,h:.46,inner:!1,phase:1.4},{x:-.22,z:.1,rad:.14,h:.42,inner:!1,phase:2.5},{x:.05,z:-.2,rad:.16,h:.5,inner:!1,phase:3.7}];for(const g of l){const m=new D(new on(g.rad,g.h,7),g.inner?c:a);m.position.set(g.x,.04+g.h*.5,g.z),t.add(m),r.push({mesh:m,baseY:.04+g.h*.5,phase:g.phase})}const u=new te({color:"#ff922b",transparent:!0,opacity:.62,side:de,depthWrite:!1}),h=new D(new rn(e*.88,e*1.02,28),u);h.rotation.x=-Math.PI/2,h.position.y=.015,t.add(h);const p=new jc("#ff6b1a",2.4,7.5,1.5);return p.position.set(0,.65,0),t.add(p),{group:t,flames:r,ringMat:u,light:p,activated:!0}}function a1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Dt(.56,.88,.56),new ut({color:"#cbd5e1",roughness:.78,flatShading:!0}));n.position.y=.44,n.castShadow=!0,e.add(n);const s=new D(new Dt(.64,.1,.64),t.gold);s.position.y=.9,e.add(s);const o=new ut({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:1,roughness:.2}),r=new D(new Se(.24,14,12),o);r.position.y=.56,e.add(r);const a=new D(new Dt(.08,.26,.52),new te({color:"#0f172a"}));a.position.y=.56,e.add(a);const c=new te({color:"#fbbf24",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new rn(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,eyeBall:r,irisMat:o,ringMat:c,activated:!1}}function c1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Wt(.11,.16,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new D(new Wt(.32,.38,.16,8),new ut({color:"#64748b",roughness:.8}));s.position.y=.08,e.add(s);const o=new wt;o.position.y=1.18;const r=new ut({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.9,roughness:.25}),a=new D(new Dt(.08,.08,.95),t.gold);o.add(a);const c=new D(new on(.18,.34,4),r);c.rotation.x=-Math.PI/2,c.position.z=-.52,o.add(c);const l=new D(new Dt(.04,.28,.26),r);l.position.z=.42,o.add(l),e.add(o);const u=new te({color:"#38bdf8",transparent:!0,opacity:.5,side:de,depthWrite:!1}),h=new D(new rn(.4,.48,22),u);return h.rotation.x=-Math.PI/2,h.position.y=.015,e.add(h),{group:e,spinner:o,arrowMat:r,ringMat:u,activated:!1}}function l1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Wt(.08,.11,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new wt;s.position.y=.98;const o=new ut({color:"#f59e0b",emissive:"#78350f",emissiveIntensity:.35,metalness:.72,roughness:.28}),r=new D(new Wt(.12,.28,.36,14),o);r.position.y=-.2,r.castShadow=!0,s.add(r);const a=new D(new Se(.075,8,8),t.iron);a.position.y=-.38,s.add(a),e.add(s);const c=i.order===1?"I":i.order===2?"II":"III",l=e1(c,"#fde047","#1e293b"),u=new D(new Dt(.36,.36,.06),new te({map:l}));u.position.y=1.32,e.add(u);const h=new te({color:"#fbbf24",transparent:!0,opacity:.45,side:de,depthWrite:!1}),p=new D(new rn(.38,.46,20),h);return p.rotation.x=-Math.PI/2,p.position.y=.015,e.add(p),{group:e,bellPivot:s,bellMat:o,ringMat:h,swing:0,activated:!1}}function h1(i,t){const e=new wt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Wt(.32,.4,.22,8),new ut({color:"#334155",roughness:.8}));n.position.y=.11,e.add(n);const s=new ut({color:"#d97706",metalness:.78,roughness:.26}),o=new D(new Wt(.07,.11,1.35,8),s);o.position.y=.82,o.castShadow=!0,e.add(o);const r=new ut({color:"#74c0fc",emissive:"#3b82f6",emissiveIntensity:.9,roughness:.2});for(const u of[.55,.85,1.15]){const h=new D(new Ee(.18,.032,6,16),r);h.rotation.x=Math.PI/2,h.position.y=u,e.add(h)}const a=new D(new Tn(.2,0),r);a.position.y=1.56,e.add(a);const c=new te({color:"#74c0fc",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new rn(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,orb:a,coilMat:r,ringMat:c,activated:!1}}function u1(i){const t=new wt;t.position.set(i.x,i.y??0,i.z);const e=new ut({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.35,roughness:.15,flatShading:!0}),n=new D(new Tn(.32,0),e);n.scale.set(.9,1.35,.9),n.position.y=.55,t.add(n);const s=new D(new Ee(.44,.035,6,20),new te({color:"#5eead4",transparent:!0,opacity:.75}));s.rotation.x=Math.PI/2,s.position.y=.55,t.add(s);const o=new D(new rn(.38,.48,22),new te({color:"#2dd4bf",transparent:!0,opacity:.55,side:de,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.016,t.add(o),{group:t,crystal:n,halo:s,activated:!1}}function d1(i,t){if(i.kind==="bridge"){const x=new wt,f=new ut({color:"#eab308",emissive:"#ca8a04",emissiveIntensity:.55,roughness:.4,transparent:!0,opacity:.92}),d=new D(new Dt(i.w,.2,i.d),f);d.position.set(i.x,(i.y0??0)-.1,i.z),d.receiveShadow=!0,x.add(d);const _=!!i.openInitially;return x.visible=_,{def:i,group:x,open:_,anim:_?1:0}}const e=new wt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.68,c=i.thick??.28,l=i.kind==="crackedWall",u=new ut({color:l?"#57534e":i.color||"#334155",emissive:l?"#7c2d12":"#0ea5e9",emissiveIntensity:l?.35:.28,roughness:.78,flatShading:!0}),h=new D(new Dt(c,a,o),u);h.position.set(0,a*.5,0),h.castShadow=!0,h.receiveShadow=!0,e.add(h);const p=new te({color:l?"#fb923c":"#38bdf8"}),g=new D(new Dt(c+.04,.09,o*.94),p);if(g.position.set(0,a*.52,0),e.add(g),l)for(const x of[-o*.24,0,o*.24]){const f=new D(new Dt(c+.05,a*.7,.07),p);f.position.set(0,a*.5,x),f.rotation.x=.45,e.add(f)}else{const x=new D(new Dt(c+.06,.08,o+.06),t.gold);x.position.set(0,a+.02,0),e.add(x)}e.position.set((i.x1+i.x2)*.5,i.y??0,(i.z1+i.z2)*.5),e.rotation.y=r;const m=!!i.openInitially;return m&&(e.position.y=(i.y??0)-a-.15,e.visible=!1),{def:i,group:e,h:a,baseY:i.y??0,open:m,anim:m?1:0,isCracked:l}}function f1(i){const t=new wt;t.position.set(i.x,i.y+.03,i.z);const e=new ut({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.25,roughness:.2}),n=new D(new Wt(i.radius+.08,i.radius+.12,.07,16),new ut({color:"#0f172a",emissive:"#134e4a",emissiveIntensity:.65,roughness:.5}));t.add(n);const s=new D(new Ee(i.radius+.1,.045,8,24),e);s.rotation.x=Math.PI/2,s.position.y=.05,t.add(s);for(const o of[Math.PI/4,-Math.PI/4]){const r=new D(new Dt(i.radius*2.1,.06,.08),e);r.position.y=.08,r.rotation.y=o,t.add(r)}return{group:t,outerRing:s,ringMat:e,sealed:!0}}function p1(i){const t=i.points||[];if(t.length<2)return null;const e=new wt,n=new te({color:i.color||"#38bdf8",transparent:!0,opacity:.52,depthWrite:!1});for(let s=0;s<t.length-1;s++){const[o,r,a]=t[s],[c,l,u]=t[s+1],h=c-o,p=l-r,g=u-a,m=Math.hypot(h,p,g);if(m<.01)continue;const x=new D(new Dt(.11,.014,m),n);x.position.set((o+c)*.5,(r+l)*.5+.016,(a+u)*.5),x.lookAt(c,l+.016,u),e.add(x)}return{group:e,mat:n,solved:!1,id:i.id}}function m1(i,t){const e=new wt,n=[],s=new Map,o=[];let r=null;if(i.runeLines)for(const m of i.runeLines){const x=p1(m);x&&(e.add(x.group),o.push(x))}if(i.puzzleGates)for(const m of i.puzzleGates){const x=d1(m,t);e.add(x.group),s.set(m.id,x)}if(i.puzzleNodes)for(const m of i.puzzleNodes){let x=null;m.kind==="floorSwitch"?x=n1(m):m.kind==="fuseKeg"?x=i1(m,t):m.kind==="crystalSwitch"?x=s1(m,t):m.kind==="brazier"?x=o1(m,t):m.kind==="firePit"?x=r1(m):m.kind==="eyeSwitch"?x=a1(m,t):m.kind==="windVane"?x=c1(m,t):m.kind==="bell"?x=l1(m,t):m.kind==="stormConduit"?x=h1(m):m.kind==="cursedSeal"&&(x=u1(m)),x?(x.kind=m.kind,x.def=m,e.add(x.group),n.push(x)):n.push(null)}return i.cupSealed&&(r=f1(i.cup),e.add(r.group)),{root:e,update:(m,x=.016)=>{for(let f=0;f<n.length;f++){const d=n[f];if(d)if(d.kind==="fuseKeg"&&!d.activated){const _=.8+Math.sin(m*22+f)*.25;d.spark.scale.setScalar(_),d.spark.rotation.y=m*8}else if(d.kind==="crystalSwitch")d.crystal.rotation.y=m*2.2,d.crystal.position.y=.72+Math.sin(m*3.4+f)*.05,d.pulse>.01&&(d.pulse*=.86,d.crystal.scale.set(.85+d.pulse*.3,1.45+d.pulse*.3,.85+d.pulse*.3));else if(d.kind==="brazier"&&d.activated){const _=.88+Math.sin(m*15+f*2)*.16;d.outerFlame.scale.set(1,_,1),d.innerFlame.scale.set(1,.9+_*.15,1)}else if(d.kind==="firePit"){for(const _ of d.flames){const v=.84+Math.sin(m*16+_.phase)*.22,y=.92+Math.cos(m*11+_.phase)*.1;_.mesh.scale.set(y,v,y)}d.ringMat.opacity=.45+Math.sin(m*5+f)*.2,d.light.intensity=2.1+Math.sin(m*14+f)*.45}else if(d.kind==="eyeSwitch")d.eyeBall.position.y=.56+Math.sin(m*2.8)*.04;else if(d.kind==="windVane"){const _=d.activated?4.2:1.3;d.spinner.rotation.y+=x*_}else d.kind==="bell"?d.swing>.005?(d.swing*=Math.exp(-3.2*x),d.bellPivot.rotation.z=Math.sin(m*20)*d.swing*.45):d.bellPivot.rotation.z=Math.sin(m*2+f)*.04:d.kind==="stormConduit"?(d.orb.rotation.y=m*(d.activated?6.5:2),d.orb.position.y=1.56+Math.sin(m*4)*.05):d.kind==="cursedSeal"&&!d.activated&&(d.crystal.rotation.y=m*2.4+f,d.crystal.position.y=.55+Math.sin(m*3.2+f)*.08,d.halo.rotation.z=m*1.8)}for(const f of s.values())f.open&&!f.isCracked&&f.def.kind!=="bridge"&&f.anim<1&&(f.anim=Math.min(1,f.anim+x*2.4),f.group.position.y=f.baseY-f.anim*(f.h+.15),f.anim>=1&&(f.group.visible=!1));r&&r.sealed&&(r.outerRing.rotation.z=m*1.4,r.ringMat.emissiveIntensity=1+Math.sin(m*4)*.35);for(const f of o)f.solved||(f.mat.opacity=.35+Math.sin(m*3.2)*.18)},activateNode:(m,x={})=>{const f=n[m];f&&(f.activated=!0,f.kind==="floorSwitch"?(f.plate.position.y=.032,f.plateMat.color.set("#facc15"),f.plateMat.emissive.set("#ca8a04"),f.plateMat.emissiveIntensity=1.25):f.kind==="fuseKeg"?f.group.visible=!1:f.kind==="brazier"?(f.flameGroup.visible=!0,f.ringMat.color.set("#ff922b"),f.ringMat.opacity=.6):f.kind==="eyeSwitch"?(f.irisMat.color.set("#34d399"),f.irisMat.emissive.set("#059669"),f.ringMat.color.set("#34d399")):f.kind==="windVane"?(f.arrowMat.color.set("#34d399"),f.arrowMat.emissive.set("#10b981"),f.ringMat.color.set("#34d399")):f.kind==="bell"?(f.swing=1,f.bellMat.color.set("#34d399"),f.bellMat.emissive.set("#059669"),f.bellMat.emissiveIntensity=.8,f.ringMat.color.set("#34d399")):f.kind==="stormConduit"?(f.coilMat.color.set("#fde047"),f.coilMat.emissive.set("#eab308"),f.coilMat.emissiveIntensity=1.6,f.ringMat.color.set("#fde047")):f.kind==="cursedSeal"&&(f.group.visible=!1))},resetBells:m=>{for(const x of n)x&&x.kind==="bell"&&x.def.group===m&&(x.activated=!1,x.swing=.6,x.bellMat.color.set("#f59e0b"),x.bellMat.emissive.set("#78350f"),x.bellMat.emissiveIntensity=.35,x.ringMat.color.set("#fbbf24"))},setCrystalState:m=>{const x=m==="red";for(const f of n)f&&f.kind==="crystalSwitch"&&(f.pulse=1,f.crystalMat.color.set(x?"#f43f5e":"#38bdf8"),f.crystalMat.emissive.set(x?"#e11d48":"#0284c7"))},openGate:m=>{const x=s.get(m);x&&(x.open=!0,x.isCracked?x.group.visible=!1:x.def.kind==="bridge"&&(x.group.visible=!0))},unsealCup:()=>{r&&(r.sealed=!1,r.group.visible=!1)},markSolved:()=>{for(const m of o)m.solved=!0,m.mat.color.set("#fde047"),m.mat.opacity=.85}}}function g1(i,t,e){const n=i.w*.5,s=i.d*.5,o=i.type==="green"&&i.y0===i.y1&&Math.abs(t.y-i.y0)<.05&&t.x>i.x-n+t.radius+.1&&t.x<i.x+n-t.radius-.1&&t.z>i.z-s+t.radius+.1&&t.z<i.z+s-t.radius-.1,r=.34,a=i.type==="fast"?e.fastGreen:i.type==="sand"?e.sand:i.type==="wood"?e.wood:i.type==="boost"?e.boost:e.green;if(i.slopeAxis&&i.y0!==i.y1){const m=new Dt(i.w,r,i.d,1,1,1),x=m.attributes.position;for(let d=0;d<x.count;d++){const _=x.getX(d),v=x.getY(d),y=x.getZ(d);let T=i.y0;if(i.slopeAxis==="z"){const A=(y+s)/i.d;T=i.y0+(i.y1-i.y0)*A}else{const A=(_+n)/i.w;T=i.y0+(i.y1-i.y0)*A}x.setY(d,v>0?T:Math.min(i.y0,i.y1)-r)}m.computeVertexNormals();const f=new D(m,a.clone());if(f.material.map)if(f.material.map=f.material.map.clone(),f.material.map.needsUpdate=!0,i.type==="boost"){f.material.map.repeat.set(1,Math.max(1,i.d/1.5));const[d,_]=i.boostDir||[0,-1];f.material.map.center.set(.5,.5),f.material.map.rotation=Math.atan2(d,-_)}else f.material.map.repeat.set(i.w/3.2,i.d/3.2);return f.position.set(i.x,i.type==="boost"?.018:0,i.z),f.receiveShadow=!0,f.castShadow=!0,f}if(o||i.poly){const m=new Is;if(i.poly&&i.poly.length>=3){m.moveTo(i.poly[0][0]-i.x,-(i.poly[0][1]-i.z));for(let y=1;y<i.poly.length;y++)m.lineTo(i.poly[y][0]-i.x,-(i.poly[y][1]-i.z));m.closePath()}else m.moveTo(-n,-s),m.lineTo(n,-s),m.lineTo(n,s),m.lineTo(-n,s),m.closePath();if(o){const y=t.x-i.x,T=-(t.z-i.z),A=new _r;A.absarc(y,T,t.radius,0,Math.PI*2,!0),m.holes.push(A)}const x=new vo(m,{depth:r,bevelEnabled:!1,curveSegments:28});x.rotateX(-Math.PI/2),x.translate(0,-r,0);const f=x.attributes.uv,d=x.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,(d.getX(y)+n)/3.4,(d.getZ(y)+s)/3.4);f.needsUpdate=!0;const _=a.clone();_.map&&(_.map=_.map.clone(),_.map.needsUpdate=!0);const v=new D(x,_);return v.position.set(i.x,i.y0,i.z),v.receiveShadow=!0,v.castShadow=!0,v}const c=i.type==="sand"||i.type==="fast"||i.type==="boost",l=c?.035:r,u=new Dt(i.w,l,i.d),h=a.clone();if(h.map)if(h.map=h.map.clone(),h.map.needsUpdate=!0,i.type==="boost"){const[m,x]=i.boostDir||[0,-1],f=Math.abs(m)>Math.abs(x);h.map.repeat.set(1,Math.max(1,(f?i.w:i.d)/1.5)),h.map.center.set(.5,.5),h.map.rotation=Math.atan2(m,-x)}else h.map.repeat.set(i.w/3.4,i.d/3.4);const p=new D(u,h),g=c?i.y0+.004:i.y0-l*.5;if(p.position.set(i.x,g,i.z),p.receiveShadow=!0,p.castShadow=!c,i.type==="wood"){const m=new wt;if(m.add(p),i.w>i.d*1.35){const f=Math.max(3,Math.floor(i.w/.55));for(let d=0;d<f;d++){const _=new D(new Dt(.045,.02,i.d+.04),e.darkWood),v=i.x-n+(d+.5)/f*i.w;_.position.set(v,i.y0+.004,i.z),_.receiveShadow=!0,m.add(_)}}else{const f=Math.max(3,Math.floor(i.d/.55));for(let d=0;d<f;d++){const _=new D(new Dt(i.w+.04,.02,.045),e.darkWood),v=i.z-s+(d+.5)/f*i.d;_.position.set(i.x,i.y0+.004,v),_.receiveShadow=!0,m.add(_)}}return m}return p}function x1(i,t,e,n){const s=Nn(n*97+13),o=new wt,r=new Is;if(r.absellipse(0,0,i.rx*1.03,i.rz*1.03,0,Math.PI*2,!1,0),t&&t.y<i.baseY+.45){const x=new _r;x.absarc(t.x-i.cx,-(t.z-i.cz),t.radius+.03,0,Math.PI*2,!0),r.holes.push(x)}const a=new vo(r,{depth:.42,bevelEnabled:!1,curveSegments:24});a.rotateX(-Math.PI/2),a.translate(0,-.42,0);const c=new D(a,e.roughBorder);c.position.set(i.cx,i.baseY+.07,i.cz),c.receiveShadow=!0,c.castShadow=!0,o.add(c);const l=new Wt(.96,.72,1.38,14);l.scale(i.rx,1,i.rz);const u=l.attributes.position;for(let x=0;x<u.count;x++)if(u.getY(x)<0){const f=.88+s()*.24;u.setX(x,u.getX(x)*f),u.setZ(x,u.getZ(x)*f)}l.computeVertexNormals();const h=new D(l,e.islandSoil);h.position.set(i.cx,i.baseY-.96,i.cz),h.castShadow=!0,o.add(h);const p=new on(.74,2.8,11);p.rotateX(Math.PI),p.scale(i.rx,1,i.rz);const g=p.attributes.position;for(let x=0;x<g.count;x++){const f=.85+s()*.3;g.setX(x,g.getX(x)*f),g.setZ(x,g.getZ(x)*f)}p.computeVertexNormals();const m=new D(p,e.islandRock);return m.position.set(i.cx,i.baseY-2.9,i.cz),o.add(m),o}function y1(i,t){const e=new wt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.48,c=i.thick??.22,l=i.bouncy?t.bumperBase:t.wall,u=i.bouncy?t.bumperRing:t.wallCap,h=new D(new Dt(c,a,o),l);h.position.set((i.x1+i.x2)*.5,i.y+a*.5,(i.z1+i.z2)*.5),h.rotation.y=r,h.castShadow=!0,h.receiveShadow=!0,e.add(h);const p=new D(new Dt(c+.05,.075,o+.04),u);p.position.set((i.x1+i.x2)*.5,i.y+a+.02,(i.z1+i.z2)*.5),p.rotation.y=r,p.castShadow=!0,p.receiveShadow=!0,e.add(p);const g=new Wt(c*.56,c*.6,a+.08,10),m=i.bouncy?t.bumperRing:t.darkWood;for(const[x,f]of[[i.x1,i.z1],[i.x2,i.z2]]){const d=new D(g,m);d.position.set(x,i.y+(a+.06)*.5,f),d.castShadow=!0,d.receiveShadow=!0,e.add(d)}return e}function Vu(i,t){const e=new wt;e.position.set(i.x,i.y,i.z);const n=new D(new Wt(i.r*.9,i.r*.98,.46,18),t.bumperBase);n.position.y=.23,n.castShadow=!0,n.receiveShadow=!0,e.add(n);for(const o of[.14,.36]){const r=new D(new Ee(i.r*.94,.055,8,22),t.bumperRing);r.rotation.x=Math.PI/2,r.position.y=o,r.castShadow=!0,e.add(r)}const s=new D(new Se(i.r*.72,16,10,0,Math.PI*2,0,Math.PI*.5),t.bumperRing);return s.position.y=.44,s.castShadow=!0,e.add(s),e.userData.pulse=0,e}function v1(i,t){const e=new wt;e.position.set(i.x,i.y,i.z);const n=new ut({color:"#d8cbb3",roughness:.8,flatShading:!0}),s=new ut({color:"#282c34",roughness:.62,flatShading:!0}),o=new ut({color:"#f7ebd2",roughness:.58,side:de}),r=new ut({color:"#c92a2a",roughness:.55});for(const x of[-1.18,1.18]){const f=new D(new Dt(.58,1.38,1.08),n);f.position.set(x,.69,0),f.castShadow=!0,f.receiveShadow=!0,e.add(f);const d=new D(new Dt(.62,.16,1.12),t.darkWood);d.position.set(x,.25,0),e.add(d)}const a=new D(new Dt(2.96,.46,1.12),t.darkWood);a.position.set(0,1.5,0),a.castShadow=!0,e.add(a);const c=new D(new Wt(.9,1.24,1.88,8),n);c.position.set(0,2.38,0),c.castShadow=!0,c.receiveShadow=!0,e.add(c);const l=new D(new Wt(.98,1.06,.34,8),r);l.position.set(0,2.9,0),e.add(l);const u=new D(new on(1.24,1.18,8),s);u.position.set(0,3.82,0),u.castShadow=!0,e.add(u);const h=new D(new Se(.16,10,10),t.gold);h.position.set(0,4.46,0),e.add(h);const p=new wt;p.position.set(0,i.hubHeight,.35);const g=new D(new Wt(.2,.2,.44,12),t.gold);g.rotation.x=Math.PI/2,p.add(g);const m=new D(new Ee(.45,.055,8,18),t.darkWood);m.position.z=.06,p.add(m);for(let x=0;x<4;x++){const f=new wt;f.rotation.z=x*Math.PI/2;const d=new D(new Dt(i.bladeLen,.095,.085),t.darkWood);d.position.x=i.bladeLen*.5,d.castShadow=!0,f.add(d);const _=new D(new Dt(i.bladeLen*.76,i.bladeWidth,.03),o);_.position.set(i.bladeLen*.58,.08,.03),_.castShadow=!0,f.add(_);const v=new D(new Dt(i.bladeLen*.76,.08,.04),r);v.position.set(i.bladeLen*.58,-.06,.035),f.add(v),p.add(f)}return e.add(p),{root:e,hub:p}}function _1(i,t){const e=new wt;e.position.set(i.x,i.y,i.z);const n=i.pivotHeight??2.65,s=i.armLen??2.4,o=i.bobRadius??.42,r=i.axis||"x",a=i.frameSpan??2.35,c=new wt;r==="z"&&(c.rotation.y=Math.PI/2);for(const d of[-a,a]){const _=new D(new Dt(.24,n+.25,.24),t.darkWood);_.position.set(d,(n+.25)*.5,0),_.castShadow=!0,_.receiveShadow=!0,c.add(_);const v=new D(new Dt(.28,.14,.28),t.iron);v.position.set(d,n-.12,0),c.add(v)}const l=new D(new Dt(a*2+.6,.24,.28),t.darkWood);l.position.set(0,n+.08,0),l.castShadow=!0,c.add(l);const u=new D(new Wt(.14,.14,.36,12),t.gold);u.rotation.x=Math.PI/2,u.position.set(0,n,0),c.add(u);const h=new wt;h.position.set(0,n,0);const p=new D(new Wt(.045,.045,s,8),t.iron);p.position.y=-s*.5,p.castShadow=!0,h.add(p);const g=new wt;g.position.y=-s;const m=new D(new Se(o*.88,16,14),t.iron);m.castShadow=!0,g.add(m);const x=new D(new Ee(o*.86,.055,8,20),t.gold);x.rotation.x=Math.PI/2,g.add(x);const f=new D(new Ee(o*.92,.065,7,14,Math.PI),t.iron);return f.rotation.z=Math.PI,f.position.y=.08,f.castShadow=!0,g.add(f),h.add(g),c.add(h),e.add(c),{root:e,swingGroup:h,axis:r}}function M1(i){const t=new wt,e=new ut({color:"#2b1d16",roughness:.86,flatShading:!0}),n=new ut({color:"#3f2a1e",roughness:.82,flatShading:!0}),s=new ut({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:1.2,roughness:.2}),o=new Is;o.moveTo(-4.35,-19),o.lineTo(4.35,-19),o.lineTo(4.75,-5),o.lineTo(4.75,12.8),o.lineTo(4.1,18.2),o.lineTo(0,22),o.lineTo(-4.1,18.2),o.lineTo(-4.75,12.8),o.lineTo(-4.75,-5),o.closePath();const r=new vo(o,{depth:1.55,bevelEnabled:!0,bevelThickness:.16,bevelSize:.14,bevelSegments:2});r.rotateX(-Math.PI/2),r.translate(0,-1.78,0);const a=new D(r,e);a.receiveShadow=!0,a.castShadow=!0,t.add(a);const c=new D(new Dt(1.15,1.4,38.5),e);c.position.set(0,-2.35,-.8),c.castShadow=!0,t.add(c);const l=new D(new Wt(.11,.24,5.8,8),n);l.rotation.x=Math.PI/2-.26,l.position.set(0,2.25,-22.8),l.castShadow=!0,t.add(l);const u=new D(new Dt(8,1.75,.45),n);u.position.set(0,.7,18.6),u.castShadow=!0,t.add(u);for(const m of[-2.4,-.8,.8,2.4]){const x=new D(new Dt(.76,.64,.52),s);x.position.set(m,.8,18.6),t.add(x)}const h=[16.2,12.2,8,3.8,-.4,-4.8,-8.8,-12.6,-16.6],p=[];let g=0;for(let m=0;m<h.length;m++){const x=h[m],f=x<-14?1.5:x<-5.8?.9:0,d=x<-16?3.55:Math.abs(x-.5)<4.5?4.12:3.92;for(const _ of[-1,1]){const v=new wt;v.position.set(_*d,f,x);const y=new D(new Dt(.32,1.9,.34),n);y.position.set(0,.88,0),y.rotation.z=-_*.14,y.castShadow=!0,v.add(y);const T=new D(new Dt(.28,1.35,.3),e);T.position.set(-_*.38,2.22,0),T.rotation.z=_*.56,T.castShadow=!0,v.add(T);const A=new D(new Dt(.38,.16,.38),i.iron);if(A.position.set(-_*.08,1.68,0),v.add(A),m%2===0){const C=new wt;C.position.set(-_*.65,2.48,0);const R=new D(new Wt(.02,.02,.45,5),i.iron);R.position.y=-.22,C.add(R);const b=new D(new Wt(.14,.11,.32,6),s);b.position.y=-.54,C.add(b);const S=new D(new on(.18,.14,6),i.iron);if(S.position.y=-.35,C.add(S),g<2&&_===(m===0?-1:1)){const z=new jc("#2dd4bf",2.6,13,1.5);z.position.set(0,-.6,0),C.add(z),g++}v.add(C),p.push({pivot:C,phase:m*1.4+_})}t.add(v)}}return{group:t,lanterns:p}}function w1(i,t){const e=new wt,n=i.y??0;if(i.kind==="barrel"){const l=Ou(1.12,Math.round(Math.abs(i.x*17+i.z*31)));e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="keg"){const l=Vu({x:0,y:0,z:0,r:i.r??.48},t);e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="crate"){const l=i.w??1.25,u=i.d??1.05,h=i.h??.72,p=new D(new Dt(l,h,u),t.darkWood);p.position.y=h*.5,p.castShadow=!0,p.receiveShadow=!0,e.add(p);const g=new D(new Dt(l+.04,.11,u+.04),t.wallCap);g.position.y=h*.5,e.add(g);const m=new D(new Dt(l+.05,.09,u+.05),t.iron);m.position.y=h-.07,e.add(m);const x=new D(new Tn(.1,0),new ut({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:.9,roughness:.2}));x.position.y=h+.08,e.add(x),e.position.set(i.x,n,i.z)}else if(i.kind==="beam"){const l=i.x2-i.x1,u=i.z2-i.z1,h=Math.hypot(l,u),p=i.thick??.34,g=i.h??.52,m=new D(new Dt(h,g,p),t.darkWood);m.position.y=g*.5,m.castShadow=!0,m.receiveShadow=!0,e.add(m);for(const x of[-.36,.36]){const f=new D(new Dt(.14,g+.04,p+.05),t.iron);f.position.set(h*x,g*.5,0),e.add(f)}e.position.set((i.x1+i.x2)*.5,n,(i.z1+i.z2)*.5),e.rotation.y=-Math.atan2(u,l)}const s=i.kind==="beam"?.95:i.kind==="crate"?.82:.62,o=new te({color:"#070b12",transparent:!0,opacity:.55,depthWrite:!1}),r=new D(new kn(s,20),o);r.rotation.x=-Math.PI/2;const a=i.kind==="beam"?(i.x1+i.x2)*.5:i.x,c=i.kind==="beam"?(i.z1+i.z2)*.5:i.z;return r.position.set(a,n+.025,c),r.visible=!1,e.visible=!1,{def:i,mesh:e,shadowDisc:r,shadowMat:o,baseY:n,state:"hidden",dropElapsed:0,squash:0,onLanded:null}}function S1(i,t,e=new Set){var xt,Ht,bt;const n=new wt,s=[],o=[],r=[],a=[],c=[],l=[],u=[],h=[];let p=[],g=null;if(i.hauntedShip){const M=M1(t);n.add(M.group),p=M.lanterns}else n.add(x1(i.island,i.cup,t,i.id));for(const M of i.surfaces)if(M.type==="water"){const w=new Un(M.w,M.d,28,28),U=new D(w,t.water);U.rotation.x=-Math.PI/2,U.position.set(M.x,M.y0,M.z),n.add(U);const Y=new D(new Un(M.w+.1,M.d+.1),new ut({color:"#073c54",roughness:.9}));Y.rotation.x=-Math.PI/2,Y.position.set(M.x,M.y0-.3,M.z),n.add(Y)}else{const w=g1(M,i.cup,t);n.add(w),M.type==="green"&&M.y0===M.y1&&Math.abs(i.cup.y-M.y0)<.05&&i.cup.x>M.x-M.w*.5+i.cup.radius+.1&&i.cup.x<M.x+M.w*.5-i.cup.radius-.1&&i.cup.z>M.z-M.d*.5+i.cup.radius+.1&&i.cup.z<M.z+M.d*.5-i.cup.radius-.1&&(g=M),M.type==="boost"&&((xt=w.material)!=null&&xt.map)&&s.push(w)}const m=i.cup;let x=!i.hiddenCup,f=x?1:0;const d=new wt;d.visible=x,n.add(d);const _=new D(new Wt(m.radius,m.radius*.96,.36,28,1,!0),t.cupInner);_.position.set(m.x,m.y-.18,m.z),d.add(_);const v=new D(new kn(m.radius,24),t.cupInner);v.rotation.x=-Math.PI/2,v.position.set(m.x,m.y-.34,m.z),d.add(v);const y=new D(new Ee(m.radius,.028,10,28),t.cupRim);y.rotation.x=Math.PI/2,y.position.set(m.x,m.y+.006,m.z),d.add(y);const T=new wt;T.position.set(m.x,m.y,m.z);const A=Ky(t.jollyRogerTex);T.add(A),d.add(T);let C=null;if(i.hiddenCup){const M=new kn(m.radius+.025,32);M.rotateX(-Math.PI/2);const w=M.attributes.uv,U=M.attributes.position,Y=g||{x:m.x,z:m.z,w:5.6,d:4.6},ot=Y.w*.5,H=Y.d*.5;for(let dt=0;dt<w.count;dt++){const vt=m.x-Y.x+U.getX(dt),Gt=m.z-Y.z+U.getZ(dt);w.setXY(dt,(vt+ot)/3.4,(Gt+H)/3.4)}w.needsUpdate=!0;const J=t.green.clone();J.map&&(J.map=J.map.clone(),J.map.needsUpdate=!0),C=new D(M,J),C.position.set(m.x,m.y+.001,m.z),C.receiveShadow=!0,n.add(C)}const R=new wt,b=new D(new Dt(1.18,.022,.62),t.wood);b.position.y=.011,b.receiveShadow=!0,R.add(b);const S=new ut({color:"#2eb872",roughness:.85,metalness:.02}),z=new D(new Dt(1.04,.026,.48),S);z.position.y=.013,z.receiveShadow=!0,R.add(z);const N=new ut({color:"#f8fafc",roughness:.5,metalness:.05}),I=new D(new Dt(.76,.006,.045),N);I.position.y=.028,R.add(I);const W=new Dt(.16,.006,.036),B=new D(W,N);B.position.set(-.05,.028,-.15),B.rotation.y=Math.PI/4,R.add(B);const q=new D(W,N);q.position.set(.05,.028,-.15),q.rotation.y=-Math.PI/4,R.add(q);const Q=new ut({color:"#ef4444",roughness:.35,metalness:.1});for(const M of[-1,1]){const w=new D(new Wt(.065,.08,.03,12),t.gold);w.position.set(M*.5,.035,0),R.add(w);const U=new D(new Se(.078,14,12),Q);U.position.set(M*.5,.095,0),U.castShadow=!0,R.add(U)}R.position.set(i.tee.x,i.tee.y+.002,i.tee.z),n.add(R);for(const M of i.walls)n.add(y1(M,t));for(const M of i.bumpers){const w=Vu(M,t);n.add(w),o.push(w)}i.chests&&i.chests.length>0&&i.chests.forEach((M,w)=>{if(e.has(w)){a.push(null);return}const U=Vy(M.item,M.rot??0);U.position.set(M.x,M.y,M.z),M.dropOnAllPiratesKnocked&&U.userData.setHidden(!0),n.add(U),a.push(U)}),i.gems&&i.gems.length>0&&i.gems.forEach((M,w)=>{const U=$y(M.color,w*1.05);U.position.set(M.x,M.y,M.z),n.add(U),c.push(U)}),i.pirates&&i.pirates.length>0&&i.pirates.forEach((M,w)=>{const U=Jy(w);U.position.set(M.x,M.y??0,M.z),n.add(U),l.push(U)}),i.fallingObstacles&&i.fallingObstacles.length>0&&i.fallingObstacles.forEach(M=>{const w=w1(M,t);n.add(w.mesh),n.add(w.shadowDisc),u.push(w)});const F=m1(i,t);n.add(F.root);let G="blue";const $=new Set,et=new Map;for(const M of i.movers)if(M.kind==="gate"){const w=new wt,U=new D(new Dt(M.w,M.h,M.d),t.movingGate);U.position.y=M.h*.5,U.castShadow=!0,U.receiveShadow=!0,w.add(U);const Y=new D(new Dt(M.w+.03,.1,M.d+.03),t.gold);Y.position.y=M.h*.76,w.add(Y);const ot=Math.max(2,Math.round(M.w/.45));for(let vt=0;vt<ot;vt++){const Gt=-M.w*.36+(ot>1?vt/(ot-1)*(M.w*.72):0),ft=new D(new Dt(.07,M.h+.04,M.d+.04),t.iron);ft.position.set(Gt,M.h*.5,0),w.add(ft)}const H=Math.hypot(M.x2-M.x1,M.z2-M.z1)+Math.max(M.w,M.d),J=Math.atan2(M.x2-M.x1,M.z2-M.z1),dt=new D(new Dt(.14,.02,H),t.iron);dt.rotation.y=J,dt.position.set((M.x1+M.x2)*.5,M.y+.01,(M.z1+M.z2)*.5),n.add(dt),w.position.set(M.x1,M.y,M.z1),n.add(w),r.push({def:M,mesh:w})}else if(M.kind==="turnstile"){const w=new wt;w.position.set(M.x,M.y,M.z);const U=new D(new Wt(.24,.3,M.h+.24,14),t.darkWood);U.position.y=(M.h+.24)*.5,U.castShadow=!0,w.add(U);const Y=new D(new Wt(.28,.28,.1,14),t.gold);Y.position.y=M.h+.24,w.add(Y);const ot=M.arms===4?2:1;for(let H=0;H<ot;H++){const J=new wt;J.rotation.y=H*Math.PI/2;const dt=new D(new Dt(M.len*2,M.h*.72,M.thick),t.movingGate);dt.position.y=M.h*.45,dt.castShadow=!0,dt.receiveShadow=!0,J.add(dt);for(const vt of[-1,1]){const Gt=new D(new Dt(.16,M.h*.78,M.thick+.04),t.gold);Gt.position.set(vt*(M.len-.08),M.h*.45,0),J.add(Gt)}w.add(J)}n.add(w),r.push({def:M,mesh:w})}else if(M.kind==="windmill"){const w=v1(M,t);n.add(w.root),r.push({def:M,mesh:w.hub})}else if(M.kind==="pendulum"){const w=_1(M,t);n.add(w.root),r.push({def:M,mesh:w.swingGroup,axis:w.axis})}const rt=((Ht=i.weather)==null?void 0:Ht.timeOfDay)==="moonlit"||((bt=i.weather)==null?void 0:bt.timeOfDay)==="tempest";let st=0,X=i.id*100;for(const M of i.scenery){X++;let w;if(M.type==="tree"||M.type==="palm")w=By(M.scale??1,M.variant??X);else if(M.type==="bush")w=ky(M.scale??1,X);else if(M.type==="cannon")w=Hy(M.scale??1,M.rot??0);else if(M.type==="barrel")w=Ou(M.scale??1,X);else if(M.type==="skullRock")w=Wy(M.scale??1,M.rot??0);else if(M.type==="shipwreck")w=Xy(M.scale??1,M.rot??0);else if(M.type==="torch"){if(w=qy(M.scale??1),rt&&st<2){const U=new jc("#ff8c38",2.4,10.5,1.6);U.position.set(0,1.65,0),w.add(U),w.userData.light=U,st++}h.push({prop:w,phase:X*1.3})}else M.type==="anchor"?w=Yy(M.scale??1,M.rot??0):w=Gy(M.scale??1,X);w.position.set(M.x,M.y,M.z),n.add(w)}return{root:n,update:(M,w,U,Y=.016)=>{var ot;t.water.uniforms.uTime.value=w;for(const H of s)H.material.map.offset.y=-(w*1.45)%1;for(const H of p)H.pivot.rotation.z=Math.sin(w*1.9+H.phase)*.12,H.pivot.rotation.x=Math.cos(w*1.5+H.phase)*.08;for(let H=0;H<u.length;H++){const J=u[H];if(J.state==="falling"){J.dropElapsed+=Y;const vt=Math.min(1,J.dropElapsed/.42),Gt=(1-vt*vt)*9.5;if(J.mesh.position.y=J.baseY+Gt,J.shadowDisc.visible=!0,J.shadowDisc.scale.setScalar(.35+vt*.7),J.shadowMat.opacity=.18+vt*.48,vt>=1){J.state="landed",J.mesh.position.y=J.baseY,J.shadowDisc.visible=!1,J.squash=1;const ft=J.onLanded;J.onLanded=null,ft==null||ft(H)}}else if(J.state==="landed"&&J.squash>.001){J.squash*=.82;const dt=J.squash;J.mesh.scale.set(1+dt*.22,1-dt*.18,1+dt*.22),J.squash<=.002&&(J.squash=0,J.mesh.scale.set(1,1,1))}}for(let H=0;H<r.length;H++){const J=r[H];if(J.smashed)continue;const dt=$.has(H),vt=!!(J.def.crystalColor&&G===J.def.crystalColor);if(J.def.kind==="gate"){const Gt=dt?{cx:J.mesh.position.x,cz:J.mesh.position.z}:Vi(J.def,M),ft=vt||dt?J.def.y-J.def.h-.12:J.def.y,Lt=J.mesh.position.y+(ft-J.mesh.position.y)*Math.min(1,Y*10);J.mesh.position.set(Gt.cx,Lt,Gt.cz)}else if(J.def.kind==="turnstile")if(dt){if(et.has(H)){const Gt=-et.get(H);J.mesh.rotation.y+=(Gt-J.mesh.rotation.y)*Math.min(1,Y*10)}}else{const Gt=Vi(J.def,M);J.mesh.rotation.y=-Gt.angle}else if(J.def.kind==="windmill"){if(!dt){const Gt=Vi(J.def,M);J.mesh.rotation.z=Gt.angle}}else if(J.def.kind==="pendulum")if(dt){const Gt=(J.def.maxAngle??.84)*1.08,ft=J.axis==="z"?-Gt:Gt;J.mesh.rotation.z+=(ft-J.mesh.rotation.z)*Math.min(1,Y*6)}else{const Gt=Vi(J.def,M);J.mesh.rotation.z=J.axis==="z"?-Gt.theta:Gt.theta}}F.update(w,Y);for(const H of a)H&&H.userData.update(w,Y);for(const H of c)H.userData.update(w,Y);if(x&&f<1){f=Math.min(1,f+Y/.65);const H=f,J=1.70158,vt=1+(J+1)*Math.pow(H-1,3)+J*Math.pow(H-1,2);y.scale.setScalar(Math.max(.01,vt)),T.position.y=m.y-(1-Math.min(1,vt))*2.5,T.scale.setScalar(Math.max(.01,Math.min(1,H*1.4)))}for(const H of h){const J=.9+Math.sin(w*13+H.phase)*.14+Math.cos(w*21+H.phase)*.08;H.prop.userData.flame&&H.prop.userData.flame.scale.set(1,J,1),H.prop.userData.core&&H.prop.userData.core.scale.set(1,.85+J*.2,1),H.prop.userData.light&&(H.prop.userData.light.intensity=2+J*.9)}for(const H of o)if(H.userData.pulse>.001){H.userData.pulse*=.86;const J=H.userData.pulse;H.scale.set(1+J*.28,1-J*.22,1+J*.28)}else H.scale.set(1,1,1);if(x){const H=Math.hypot(U.x-m.x,U.z-m.z);A.userData.update(w,H,(ot=i.weather)==null?void 0:ot.wind)}},pulseBumper:M=>{o[M]&&o[M].visible&&(o[M].userData.pulse=1)},openChest:M=>{a[M]&&a[M].userData.setOpened(!0,!1)},dropChest:M=>{a[M]&&a[M].userData.dropIn()},collectGem:M=>{c[M]&&c[M].userData.collect()},revealCup:()=>{x||(x=!0,f=0,C&&(C.visible=!1),d.visible=!0,y.scale.setScalar(.01),T.position.y=m.y-2.5,T.scale.setScalar(.01))},smashBumper:M=>{o[M]&&(o[M].visible=!1)},smashMover:M=>{r[M]&&(r[M].smashed=!0,r[M].mesh.visible=!1)},dropFallingObstacle:(M,w)=>{const U=u[M];return!U||U.state!=="hidden"?!1:(U.state="falling",U.dropElapsed=0,U.onLanded=w,U.mesh.visible=!0,U.mesh.position.y=U.baseY+9.5,U.shadowDisc.visible=!0,!0)},smashFallingObstacle:M=>{const w=u[M];w&&(w.state="smashed",w.mesh.visible=!1,w.shadowDisc.visible=!1)},freezeMover:(M,w=null)=>{$.add(M),w!==null&&et.set(M,w)},setCrystalState:M=>{G=M,F.setCrystalState(M)},syncPirates:(M,w,U=.016)=>{if(M)for(let Y=0;Y<l.length;Y++){const ot=l[Y],H=M[Y];ot&&H&&ot.userData.sync(H,w,U)}},puzzleVis:F}}const Ta=18,b1=195,Ea=18,T1=8.5;class E1{constructor(t,e,n,s={}){this.canvas=t,this.camera=e,this.scene=n,this.cb=s,this.enabled=!1,this.lookMode=!1,this.ballPos=new L,this.ballReady=!0,this.ballMode="standard",this.curveSpinNormalized=0,this.pointers=new Map,this.mode="none",this.aimPointerId=null,this.aimStart={x:0,y:0},this.aimCurrent={x:0,y:0},this.isAiming=!1,this.aimPower=0,this.aimDir=new yt(0,-1),this.lastTickBucket=0,this.prevOrbit={x:0,y:0},this.prevPinchDist=0,this.prevPinchCenter={x:0,y:0},this.showTutorialGhost=!1,this.buildVisuals(),this.bindEvents()}getMaxPullPx(){const t=Math.min(window.innerWidth,window.innerHeight);return bc.clamp(t*.34,130,b1)}buildVisuals(){const t=new rn(.42,.56,32);t.rotateX(-Math.PI/2),this.haloMat=new te({color:"#a8ffcf",transparent:!0,opacity:.55,side:de,depthWrite:!1}),this.readyHalo=new D(t,this.haloMat),this.scene.add(this.readyHalo),this.aimGroup=new wt,this.aimGroup.visible=!1,this.scene.add(this.aimGroup),this.aimDots=[];const e=new Se(.095,12,10);for(let a=0;a<Ea;a++){const c=new ut({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.92}),l=new D(e,c);l.castShadow=!1,this.aimGroup.add(l),this.aimDots.push(l)}this.arrowMat=new ut({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25});const n=new on(.22,.52,14);n.rotateX(Math.PI/2),this.arrowHead=new D(n,this.arrowMat),this.aimGroup.add(this.arrowHead),this.tetherMat=new ut({color:"#ffd166",emissive:"#ff922b",emissiveIntensity:.45,roughness:.3,transparent:!0,opacity:.85});const s=new Wt(.05,.07,1,10);s.rotateX(Math.PI/2),this.tetherMesh=new D(s,this.tetherMat),this.aimGroup.add(this.tetherMesh),this.handleKnob=new D(new Ee(.22,.055,10,22),this.tetherMat),this.handleKnob.rotation.x=Math.PI/2,this.aimGroup.add(this.handleKnob),this.ghostGroup=new wt;const o=new D(new Se(.14,12,12),new te({color:"#ffffff",transparent:!0,opacity:.85})),r=new D(new rn(.22,.32,20),new te({color:"#ffe066",transparent:!0,opacity:.85,side:de}));r.rotation.x=-Math.PI/2,this.ghostGroup.add(o,r),this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup)}getCameraBasisXZ(){const t=new L;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-5?t.set(0,0,-1):t.normalize();const e=new L(-t.z,0,t.x).normalize();return{forward:t,right:e}}getActiveSpinY(){if(this.ballMode!=="curve")return 0;const t=this.curveSpinNormalized;return Math.sign(t)*Math.pow(Math.abs(t),1.35)*T1}buildAimCurvePoints(t,e,n,s,o,r,a){const c=[{x:t,z:e,dist:0,tx:n,tz:s}];let l=t,u=e,h=n*o,p=s*o,g=r,m=0;const x=.015;for(let f=0;f<180&&m<a;f++){const d=Math.hypot(h,p);if(d<.35)break;if(Math.abs(g)>.05){const A=Math.min(d,ku),C=g*A*Bu/d*x,R=Math.cos(C),b=Math.sin(C),S=h*R-p*b,z=h*b+p*R;h=S,p=z,g*=Math.exp(-Gu*x)}const _=Math.hypot(h,p);if(_>.001){const C=Math.max(0,_*Math.exp(-1.08*x)-.42*x)/_;h*=C,p*=C}const v=h*x,y=p*x,T=Math.hypot(v,y);if(T<1e-4)break;l+=v,u+=y,m+=T,c.push({x:l,z:u,dist:m,tx:v/T,tz:y/T})}return c}samplePolyline(t,e){if(t.length===1)return t[0];const n=t[t.length-1];if(e>=n.dist)return n;for(let s=1;s<t.length;s++)if(t[s].dist>=e){const o=t[s-1],r=t[s],a=Math.max(1e-5,r.dist-o.dist),c=(e-o.dist)/a;return{x:o.x+(r.x-o.x)*c,z:o.z+(r.z-o.z)*c,tx:r.tx,tz:r.tz}}return n}computeAimFromDrag(){var x,f,d,_,v,y;const t=this.aimCurrent.x-this.aimStart.x,e=this.aimCurrent.y-this.aimStart.y,n=Math.hypot(t,e);if(n<Ta){this.aimPower=0,this.lastTickBucket=0,(f=(x=this.cb).onAimUpdate)==null||f.call(x,{active:!0,cancelled:!0,power01:0,mph:0,spinY:this.getActiveSpinY(),ballMode:this.ballMode});return}const s=this.getMaxPullPx(),o=Math.min(1,(n-Ta)/(s-Ta)),r=Math.pow(o,1.08);this.aimPower=r;const{forward:a,right:c}=this.getCameraBasisXZ(),l=a.x*e-c.x*t,u=a.z*e-c.z*t,h=Math.hypot(l,u)||1;this.aimDir.set(l/h,u/h);const p=Math.floor(r*4);p!==this.lastTickBucket&&p>0&&(this.lastTickBucket=p,(_=(d=this.cb).onPowerTick)==null||_.call(d,r));const g=this.powerToBallSpeed(r),m=Math.max(3,Math.round(g*2.1));(y=(v=this.cb).onAimUpdate)==null||y.call(v,{active:!0,cancelled:!1,power01:r,mph:m,spinY:this.getActiveSpinY(),ballMode:this.ballMode})}powerToBallSpeed(t){return 1.35+Math.pow(t,1.12)*20.2}bindEvents(){this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{var n,s,o,r;if(this.enabled){if(this.canvas.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.pointers.size===2){this.cancelAim(),this.mode="pinch";const a=Array.from(this.pointers.values());this.prevPinchDist=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y),this.prevPinchCenter={x:(a[0].x+a[1].x)*.5,y:(a[0].y+a[1].y)*.5};return}if(!(this.pointers.size>2)){if(e.button===2||e.button===1||this.lookMode||!this.ballReady){this.mode="orbit",this.prevOrbit={x:e.clientX,y:e.clientY};return}this.mode="aim",this.aimPointerId=e.pointerId,this.isAiming=!0,this.aimPower=0,this.lastTickBucket=0,this.aimStart={x:e.clientX,y:e.clientY},this.aimCurrent={x:e.clientX,y:e.clientY},(s=(n=this.cb).onSwingStart)==null||s.call(n),(r=(o=this.cb).onAimUpdate)==null||r.call(o,{active:!0,cancelled:!0,power01:0,mph:0})}}}),this.canvas.addEventListener("pointermove",e=>{var n,s,o,r,a,c;if(this.pointers.has(e.pointerId)){if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.mode==="pinch"&&this.pointers.size===2){const l=Array.from(this.pointers.values()),u=Math.hypot(l[1].x-l[0].x,l[1].y-l[0].y),h=(l[0].x+l[1].x)*.5,p=(l[0].y+l[1].y)*.5,g=u-this.prevPinchDist,m=h-this.prevPinchCenter.x,x=p-this.prevPinchCenter.y;(s=(n=this.cb).onOrbit)==null||s.call(n,m*.0085,x*.006),(r=(o=this.cb).onZoom)==null||r.call(o,-g*.045),this.prevPinchDist=u,this.prevPinchCenter={x:h,y:p};return}if(this.mode==="orbit"&&this.pointers.size===1){const l=e.clientX-this.prevOrbit.x,u=e.clientY-this.prevOrbit.y;this.prevOrbit={x:e.clientX,y:e.clientY},(c=(a=this.cb).onOrbit)==null||c.call(a,l*.0085,u*.0065);return}this.mode==="aim"&&e.pointerId===this.aimPointerId&&(this.aimCurrent={x:e.clientX,y:e.clientY},this.computeAimFromDrag())}});const t=e=>{var n,s;if(this.pointers.delete(e.pointerId),this.mode==="aim"&&e.pointerId===this.aimPointerId){const o=this.isAiming&&this.aimPower>0&&this.ballReady,r=this.aimPower,a=this.aimDir.x,c=this.aimDir.y;if(this.cancelAim(),this.mode="none",o){const l=this.powerToBallSpeed(r),u=r>.85?(r-.85)*2.8:0,h=this.getActiveSpinY(),p=this.ballMode;(s=(n=this.cb).onStrike)==null||s.call(n,{vx:a*l,vz:c*l,speed:l,power01:r,spinY:h,hopVy:u,ballType:p})}return}if(this.pointers.size===0)this.mode="none";else if(this.pointers.size===1){const o=Array.from(this.pointers.values())[0];this.prevOrbit={x:o.x,y:o.y},this.mode="orbit"}};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",e=>{this.pointers.delete(e.pointerId),e.pointerId===this.aimPointerId&&this.cancelAim(),this.pointers.size===0&&(this.mode="none")}),this.canvas.addEventListener("wheel",e=>{var n,s;this.enabled&&(e.preventDefault(),(s=(n=this.cb).onZoom)==null||s.call(n,e.deltaY*.012))},{passive:!1})}cancelAim(){var t,e;this.isAiming=!1,this.aimPower=0,this.aimPointerId=null,this.lastTickBucket=0,this.aimGroup.visible=!1,(e=(t=this.cb).onAimUpdate)==null||e.call(t,{active:!1,cancelled:!0,power01:0,mph:0})}update(t,e,n,s){if(this.ballPos.copy(e),this.ballReady=n,!n&&this.isAiming&&this.cancelAim(),this.readyHalo.visible=this.enabled&&n&&!this.lookMode&&!this.isAiming,this.readyHalo.visible){this.readyHalo.position.set(e.x,e.y-.16,e.z);const o=1+Math.sin(t*4.2)*.11;this.readyHalo.scale.setScalar(o),this.haloMat.opacity=.38+Math.sin(t*4.2)*.16,this.ballMode==="curve"?this.haloMat.color.set(this.curveSpinNormalized<-.05?"#4cc9f0":"#c77dff"):this.ballMode==="cannon"?this.haloMat.color.set("#ff6b35"):this.ballMode==="magic"?this.haloMat.color.set("#34d399"):this.haloMat.color.set("#a8ffcf")}if(this.enabled&&this.isAiming&&this.aimPower>0&&n){this.aimGroup.visible=!0;const o=this.aimPower,r=this.aimDir.x,a=this.aimDir.y,c=Math.atan2(r,a),l=this.getActiveSpinY(),u=this.ballMode==="curve"&&Math.abs(l)>.08;let h;this.ballMode==="curve"?h=new Vt(l<-.08?"#4cc9f0":l>.08?"#c77dff":"#b197fc"):this.ballMode==="cannon"?h=new Vt().setHSL(.06-o*.05,.96,.54):this.ballMode==="magic"?h=new Vt("#34d399").lerp(new Vt("#fde047"),o*.55):h=new Vt().setHSL(.43-o*.42,.92,.58),this.arrowMat.color.copy(h),this.arrowMat.emissive.copy(h),this.tetherMat.color.copy(h),this.tetherMat.emissive.copy(h);const p=1+o*(u?8.8:5.8),g=Math.max(3,Math.ceil(o*Ea)),m=e.y+.04,x=this.ballMode==="cannon"?1.18:1;let f=null,d=p;if(u){const y=this.powerToBallSpeed(o);f=this.buildAimCurvePoints(e.x,e.z,r,a,y,l,p+.35),d=Math.max(.8,Math.min(p,f[f.length-1].dist-.15))}for(let y=0;y<Ea;y++){const T=this.aimDots[y];if(y>=g){T.visible=!1;continue}T.visible=!0;const A=(y+.5+t*2.4%1*.5)/(g+.5),C=.42+A*Math.max(.35,d-.42);if(f){const b=this.samplePolyline(f,C);T.position.set(b.x,m,b.z)}else T.position.set(e.x+r*C,m,e.z+a*C);const R=(1.05-A*.45)*(.78+o*.38)*x;T.scale.setScalar(R),T.material.color.copy(h),T.material.emissive.copy(h),T.material.opacity=.95-A*.35}if(f){const y=this.samplePolyline(f,d+.2);this.arrowHead.position.set(y.x,m,y.z),this.arrowHead.rotation.y=Math.atan2(y.tx,y.tz)}else{const y=p+.25;this.arrowHead.position.set(e.x+r*y,m,e.z+a*y),this.arrowHead.rotation.y=c}const _=(.72+o*.55)*x;this.arrowHead.scale.setScalar(_);const v=.45+o*1.95;this.tetherMesh.position.set(e.x-r*(v*.5),m-.02,e.z-a*(v*.5)),this.tetherMesh.rotation.y=c,this.tetherMesh.scale.set(.8+o*.4,.8+o*.4,v),this.handleKnob.position.set(e.x-r*(v+.14),m-.02,e.z-a*(v+.14)),this.handleKnob.scale.setScalar(.85+o*.35)}else this.aimGroup.visible=!1;if(this.showTutorialGhost&&this.enabled&&n&&!this.lookMode&&!this.isAiming&&s){this.ghostGroup.visible=!0;const o=t*.65%1,r=s.x-e.x,a=s.z-e.z,c=Math.hypot(r,a)||1,l=r/c,u=a/c,p=-.35-(o<.72?Math.pow(o/.72,1.35):1)*1.85;this.ghostGroup.position.set(e.x+l*p,e.y+.08,e.z+u*p);const g=o<.15?o/.15:o>.72?Math.max(0,1-(o-.72)/.25):1;this.ghostGroup.scale.setScalar(.85+g*.25),this.ghostGroup.children.forEach(m=>{m.material&&(m.material.opacity=g*.82)})}else this.ghostGroup.visible=!1}}function tr(i){return 440*Math.pow(2,(i-69)/12)}const Hu=[{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,60,55]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,69,65]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,61,64,61]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[53,60],pad:[57,60,65],arp:[53,57,60,65,60,57]},{bass:[55,62],pad:[59,62,67],arp:[55,59,62,67,62,59]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,64,61,57]},{bass:[46,53],pad:[58,62,65],arp:[46,53,58,62,65,62]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,67,64]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,69,65]},{bass:[53,60],pad:[57,60,65],arp:[53,57,60,65,69,65]},{bass:[43,50],pad:[55,58,62],arp:[43,50,55,58,62,58]},{bass:[50,57],pad:[57,62,65],arp:[50,57,62,65,62,57]},{bass:[48,55],pad:[55,60,64],arp:[48,55,60,64,60,55]},{bass:[45,52],pad:[57,61,64],arp:[45,52,57,61,64,61]}],A1=[[0,69,2,.9],[2,72,1,.78],[3,74,3,1],[6,72,2,.88],[8,69,1,.75],[9,67,3,.85],[12,69,2,.92],[14,72,1,.82],[15,74,2,.96],[17,76,1,.86],[18,73,4,.9],[22,69,2,.72],[24,74,2,.95],[26,76,1,.86],[27,77,3,1],[30,76,2,.88],[32,74,1,.82],[33,72,3,.9],[36,71,2,.9],[38,74,1,.84],[39,76,2,.94],[41,74,1,.82],[42,73,5,.9],[48,77,3,1],[51,74,2,.88],[53,77,1,.84],[54,76,3,.94],[57,72,2,.85],[59,76,1,.82],[60,74,2,.95],[62,76,1,.86],[63,77,2,.96],[65,79,1,.92],[66,81,4,1],[70,77,2,.8],[72,79,2,.94],[74,77,1,.86],[75,74,2,.9],[77,70,1,.78],[78,74,3,.92],[81,69,3,.82],[84,72,2,.88],[86,74,1,.84],[87,76,3,.92],[90,73,4,.88],[94,69,2,.74]],C1=new Map(A1.map(([i,t,e,n])=>[i,{midi:t,dur:e,vel:n}])),ls=.215,R1=Hu.length*6;class z1{constructor(t,e){this.ctx=t,this.noiseBuffer=e,this.playing=!1,this.muted=!1,this.ducked=!1,this.baseVolume=.24,this.stepIndex=0,this.nextStepTime=0,this.timerId=null,this.masterGain=t.createGain(),this.masterGain.gain.value=1e-4,this.masterFilter=t.createBiquadFilter(),this.masterFilter.type="lowpass",this.masterFilter.frequency.value=3400,this.masterFilter.Q.value=.5,this.echoInput=t.createGain(),this.echoInput.gain.value=.24,this.echoDelay=t.createDelay(1),this.echoDelay.delayTime.value=ls*1.5,this.echoFilter=t.createBiquadFilter(),this.echoFilter.type="lowpass",this.echoFilter.frequency.value=1750,this.echoFeedback=t.createGain(),this.echoFeedback.gain.value=.28,this.echoInput.connect(this.echoDelay),this.echoDelay.connect(this.echoFilter),this.echoFilter.connect(this.echoFeedback),this.echoFeedback.connect(this.echoDelay),this.echoFilter.connect(this.masterFilter),this.masterFilter.connect(this.masterGain),this.masterGain.connect(t.destination),this._onVisibilityChange=()=>{this.playing&&(document.hidden?this._stopTimer():(this.nextStepTime=this.ctx.currentTime+.08,this._startTimer()))},typeof document<"u"&&document.addEventListener("visibilitychange",this._onVisibilityChange)}_updateMasterGain(t=.35){const e=this.ctx.currentTime,n=!this.playing||this.muted?1e-4:this.baseVolume*(this.ducked?.38:1);this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(n,e,t*.35)}start(){if(this.playing){this._updateMasterGain(.35);return}this.playing=!0,this.stepIndex=0,this.nextStepTime=this.ctx.currentTime+.08,this._updateMasterGain(.6),(typeof document>"u"||!document.hidden)&&this._startTimer()}stop(){this.playing&&(this.playing=!1,this._stopTimer(),this._updateMasterGain(.3))}setMuted(t){this.muted=t,this._updateMasterGain(.15)}setDucked(t){this.ducked!==t&&(this.ducked=t,this._updateMasterGain(.28))}_startTimer(){this.timerId===null&&(this.timerId=window.setInterval(()=>this._schedule(),75),this._schedule())}_stopTimer(){this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}_schedule(){if(!this.playing||this.ctx.state!=="running")return;const t=.24;for(this.nextStepTime<this.ctx.currentTime-.5&&(this.nextStepTime=this.ctx.currentTime+.06);this.nextStepTime<this.ctx.currentTime+t;)this._scheduleStep(this.stepIndex,this.nextStepTime),this.stepIndex=(this.stepIndex+1)%R1,this.nextStepTime+=ls}_scheduleStep(t,e){const n=Math.floor(t/6),s=t%6,o=Hu[n];s===0&&this._playPad(o.pad,e,ls*6.05),s===0?this._playBass(o.bass[0],e,ls*2.8,.34):s===3&&this._playBass(o.bass[1],e,ls*2.4,.24);const r=o.arp[s];if(r!==void 0){const c=s===0?.16:s===3?.13:.095;this._playLute(r,e,c)}s===0?this._playBodhran(e,.16,108):s===3?this._playBodhran(e,.09,132):(s===2||s===5)&&this._playShaker(e,.032);const a=C1.get(t);a&&this._playFlute(a.midi,e,a.dur*ls*.94,a.vel)}_playPad(t,e,n){const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(760,e),s.frequency.linearRampToValueAtTime(1020,e+n*.45),s.frequency.linearRampToValueAtTime(720,e+n);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.095,e+.26),o.gain.setValueAtTime(.085,e+n-.3),o.gain.exponentialRampToValueAtTime(1e-4,e+n),s.connect(o),o.connect(this.masterFilter);for(const r of t){const a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(tr(r),e),a.connect(s),a.start(e),a.stop(e+n+.04)}}_playBass(t,e,n,s){const o=tr(t-12),r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(o,e);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(320,e);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+.025),c.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(c),c.connect(this.masterFilter),r.start(e),r.stop(e+n+.03)}_playLute(t,e,n){const s=tr(t),o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(s,e);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2200,e),r.frequency.exponentialRampToValueAtTime(620,e+.24);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+.008),a.gain.exponentialRampToValueAtTime(1e-4,e+.34),o.connect(r),r.connect(a),a.connect(this.masterFilter),a.connect(this.echoInput),o.start(e),o.stop(e+.36)}_playFlute(t,e,n,s){const o=tr(t),r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(o,e);const a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(o*2,e);const c=this.ctx.createGain();if(c.gain.value=.14,n>.32){const p=this.ctx.createOscillator();p.type="sine",p.frequency.value=5.1;const g=this.ctx.createGain();g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(o*.007,e+.18),p.connect(g),g.connect(r.frequency),p.start(e),p.stop(e+n+.04)}const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(2400,e);const u=this.ctx.createGain(),h=.15*s;u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(h,e+.045),u.gain.setValueAtTime(h*.88,e+Math.max(.06,n-.09)),u.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(l),a.connect(c),c.connect(l),l.connect(u),u.connect(this.masterFilter),u.connect(this.echoInput),r.start(e),a.start(e),r.stop(e+n+.05),a.stop(e+n+.05)}_playBodhran(t,e,n){const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(n,t),s.frequency.exponentialRampToValueAtTime(n*.52,t+.11);const o=this.ctx.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.14),s.connect(o),o.connect(this.masterFilter),s.start(t),s.stop(t+.16)}_playShaker(t,e){if(!this.noiseBuffer)return;const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=3200,s.Q.value=1.8;const o=this.ctx.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(s),s.connect(o),o.connect(this.masterFilter),n.start(t),n.stop(t+.05)}}class P1{constructor(){this.ctx=null,this.muted=!1,this.noiseBuffer=null,this.music=null,this._musicWanted=!1,this._musicDucked=!1,this._slowMoActive=!1,this.rollGain=null,this.rollFilter=null,this.slowMoGain=null,this.slowMoOsc=null,this.rainGain=null,this.windGain=null,this.windFilter=null,this.ambientWeather={rain:0,windMph:0},this._iosHapticLabel=null,this._lastIosHapticMs=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.sampleRate,n=e*2;this.noiseBuffer=this.ctx.createBuffer(1,n,e);const s=this.noiseBuffer.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.rollFilter=this.ctx.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=520,this.rollFilter.Q.value=1.6,this.rollGain=this.ctx.createGain(),this.rollGain.gain.value=0,o.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.ctx.destination),o.start(),this.slowMoOsc=this.ctx.createOscillator(),this.slowMoOsc.type="sine",this.slowMoOsc.frequency.value=293.66,this.slowMoGain=this.ctx.createGain(),this.slowMoGain.gain.value=0,this.slowMoOsc.connect(this.slowMoGain),this.slowMoGain.connect(this.ctx.destination),this.slowMoOsc.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1850,a.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(a),a.connect(this.rainGain),this.rainGain.connect(this.ctx.destination),r.start();const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=2.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,c.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ctx.destination),c.start(),this.music=new z1(this.ctx,this.noiseBuffer),this.music.setMuted(this.muted),this.music.setDucked(this._musicDucked||this._slowMoActive),this._musicWanted&&this.music.start(),this.applyAmbientWeather()}_ensureIosHapticSwitch(){if(this._iosHapticLabel||typeof document>"u"||!document.body)return this._iosHapticLabel;const t=document.createElement("label");t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0.001;pointer-events:none;overflow:hidden;";const e=document.createElement("input");return e.type="checkbox",e.setAttribute("switch",""),e.tabIndex=-1,t.appendChild(e),document.body.appendChild(t),this._iosHapticLabel=t,t}vibrate(t){if(this.muted)return;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t);return}catch{}const e=performance.now();if(e-this._lastIosHapticMs<45)return;const n=this._ensureIosHapticSwitch();if(n){this._lastIosHapticMs=e;try{n.click()}catch{}}}setMuted(t){var e,n,s,o,r;this.muted=t,(e=this.music)==null||e.setMuted(t),t&&this.ctx?((n=this.rollGain)==null||n.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(s=this.slowMoGain)==null||s.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(o=this.rainGain)==null||o.gain.setTargetAtTime(0,this.ctx.currentTime,.06),(r=this.windGain)==null||r.gain.setTargetAtTime(0,this.ctx.currentTime,.06)):t||this.applyAmbientWeather()}startMusic(){this._musicWanted=!0,this.unlock(),this.music&&(this.music.setMuted(this.muted),this.music.setDucked(this._musicDucked||this._slowMoActive),this.music.start())}stopMusic(){var t;this._musicWanted=!1,(t=this.music)==null||t.stop()}setMusicDucked(t){var e;this._musicDucked=t,(e=this.music)==null||e.setDucked(this._musicDucked||this._slowMoActive)}setWeatherAmbience(t=0,e=0){this.ambientWeather={rain:t,windMph:e},this.applyAmbientWeather()}applyAmbientWeather(){var r,a;if(!this.ctx)return;const t=this.ctx.currentTime,{rain:e,windMph:n}=this.ambientWeather,s=this.muted?0:Math.min(1,e)*.042,o=this.muted?0:Math.min(1,n/16)*.036;(r=this.rainGain)==null||r.gain.setTargetAtTime(s,t,.25),(a=this.windGain)==null||a.gain.setTargetAtTime(o,t,.3),this.windFilter&&this.windFilter.frequency.setTargetAtTime(240+Math.min(16,n)*26,t,.3)}playStrike(t,e){if(this.vibrate(Math.round(10+t*24)),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1800+t*1800,o.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.18+t*.28,n),r.gain.exponentialRampToValueAtTime(.001,n+.045),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.05);const a=this.ctx.createOscillator();a.type="triangle";const c=190+t*150;a.frequency.setValueAtTime(c*1.45,n),a.frequency.exponentialRampToValueAtTime(c*.58,n+.09);const l=this.ctx.createGain();if(l.gain.setValueAtTime(.16+t*.25,n),l.gain.exponentialRampToValueAtTime(.001,n+.11),a.connect(l),l.connect(this.ctx.destination),a.start(n),a.stop(n+.12),e){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(520,n),u.frequency.exponentialRampToValueAtTime(980,n+.22);const h=this.ctx.createGain();h.gain.setValueAtTime(.09,n),h.gain.exponentialRampToValueAtTime(.001,n+.24),u.connect(h),h.connect(this.ctx.destination),u.start(n),u.stop(n+.25)}}updateRolling(t,e){if(!this.ctx||!this.rollGain||this.muted)return;const n=this.ctx.currentTime,s=Math.min(1,t/14),o=t>.2?s*(e==="sand"?.11:.045):0,r=e==="sand"?1100+s*600:380+s*480;this.rollGain.gain.setTargetAtTime(o,n,.05),this.rollFilter.frequency.setTargetAtTime(r,n,.05)}setSlowMo(t){var n;if(this._slowMoActive=t,(n=this.music)==null||n.setDucked(this._musicDucked||this._slowMoActive),!this.ctx||!this.slowMoGain||this.muted)return;const e=this.ctx.currentTime;this.slowMoGain.gain.setTargetAtTime(t?.055:0,e,.14),this.slowMoOsc.frequency.setTargetAtTime(t?440:293.66,e,.35)}playWallBounce(t,e=!1){const n=Math.min(1,t/12);if(n<.06||(n>.25&&this.vibrate(8),this.muted||!this.ctx))return;const s=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=e?"sine":"triangle";const r=e?340+n*220:260+n*180;o.frequency.setValueAtTime(r,s),o.frequency.exponentialRampToValueAtTime(e?r*1.4:r*.65,s+.08);const a=this.ctx.createGain();a.gain.setValueAtTime(.06+n*.18,s),a.gain.exponentialRampToValueAtTime(.001,s+.095),o.connect(a),a.connect(this.ctx.destination),o.start(s),o.stop(s+.1)}playBumper(t){if(this.vibrate(18),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(240,e),n.frequency.exponentialRampToValueAtTime(580+t*180,e+.08),n.frequency.exponentialRampToValueAtTime(320,e+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.25)}playCupRim(t){if(this.vibrate(10),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(1150+t*320,e),n.frequency.exponentialRampToValueAtTime(760,e+.06);const s=this.ctx.createGain();s.gain.setValueAtTime(.12+t*.1,e),s.gain.exponentialRampToValueAtTime(.001,e+.075),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.08)}playSplash(){if(this.vibrate([15,25,20]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(320,t+.35);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.4);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.2),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.22)}playMechanismReset(){if(this.vibrate([12,20,12]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[440,330,523.25].forEach((n,s)=>{const o=t+s*.065,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.012),a.gain.exponentialRampToValueAtTime(.001,o+.22),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.24)})}playHoleSunk(t=!1,e=!1){if(this.vibrate(t?[20,40,25,40,60]:[18,35,45]),this.muted||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(380,n),s.frequency.exponentialRampToValueAtTime(185,n+.11);const o=this.ctx.createGain();o.gain.setValueAtTime(.26,n),o.gain.exponentialRampToValueAtTime(.001,n+.13),s.connect(o),o.connect(this.ctx.destination),s.start(n),s.stop(n+.14),(t?[523.25,659.25,783.99,1046.5,1318.5]:e?[523.25,659.25,783.99,1046.5]:[440,554.37,659.25]).forEach((a,c)=>{const l=n+.12+c*.075,u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(a,l);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,l),h.gain.linearRampToValueAtTime(.16,l+.015),h.gain.exponentialRampToValueAtTime(.001,l+.55),u.connect(h),h.connect(this.ctx.destination),u.start(l),u.stop(l+.58)})}playTreasureOpen(){if(this.vibrate([18,28,22,32]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(280,t),e.frequency.exponentialRampToValueAtTime(620,t+.07);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.1),[587.33,739.99,880,1174.66,1479.98].forEach((o,r)=>{const a=t+.06+r*.055,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(o,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.16,a+.014),l.gain.exponentialRampToValueAtTime(.001,a+.42),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.45)})}playCannonStrike(t){if(this.vibrate([30,20,40]),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(145+t*45,e),n.frequency.exponentialRampToValueAtTime(34,e+.34);const s=this.ctx.createGain();s.gain.setValueAtTime(.36+t*.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.38),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.4);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1600,e),r.frequency.exponentialRampToValueAtTime(220,e+.28);const a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.3),o.connect(r),r.connect(a),a.connect(this.ctx.destination),o.start(e),o.stop(e+.32)}playCannonSmash(){if(this.vibrate([25,18,35]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(840,t),n.frequency.exponentialRampToValueAtTime(190,t+.32),n.Q.value=.9;const s=this.ctx.createGain();s.gain.setValueAtTime(.34,t),s.gain.exponentialRampToValueAtTime(.001,t+.35),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.36);const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(130,t),o.frequency.exponentialRampToValueAtTime(42,t+.2);const r=this.ctx.createGain();r.gain.setValueAtTime(.22,t),r.gain.exponentialRampToValueAtTime(.001,t+.22),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.24)}playBallEquip(t){if(this.vibrate(10),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cannon"?"triangle":"sine",t==="curve"?(n.frequency.setValueAtTime(440,e),n.frequency.exponentialRampToValueAtTime(880,e+.14)):t==="cannon"?(n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(95,e+.12)):t==="magic"?(n.frequency.setValueAtTime(523.25,e),n.frequency.exponentialRampToValueAtTime(1046.5,e+.18)):(n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(360,e+.08));const s=this.ctx.createGain();s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.17)}playLightningCharge(){if(this.vibrate(10),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(160,t),e.frequency.exponentialRampToValueAtTime(740,t+1.35);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(2600,t+1.35),n.Q.value=3;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.065,t+1.25),s.gain.exponentialRampToValueAtTime(.001,t+1.45),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+1.48)}playThunder(t=!1){if(t&&this.vibrate([45,25,55]),this.muted||!this.ctx)return;const e=this.ctx.currentTime;if(t){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=950;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.24),r.connect(a),a.connect(c),c.connect(this.ctx.destination),r.start(e),r.stop(e+.26)}const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(t?260:165,e),s.frequency.exponentialRampToValueAtTime(68,e+(t?1.7:1.35));const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(t?.34:.14,e+.08),o.gain.exponentialRampToValueAtTime(.001,e+(t?1.85:1.45)),n.connect(s),s.connect(o),o.connect(this.ctx.destination),n.start(e),n.stop(e+(t?1.9:1.5))}playLightningZap(){if(this.vibrate([50,20,60,20,70]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.setValueAtTime(1450,t),e.frequency.exponentialRampToValueAtTime(110,t+.28);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.32),this.playThunder(!0)}playEmptyChest(){if(this.vibrate([12,30,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[330,277.18,220].forEach((n,s)=>{const o=t+s*.11,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.88,o+.12);const a=this.ctx.createGain();a.gain.setValueAtTime(.14,o),a.gain.exponentialRampToValueAtTime(.001,o+.16),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.18)})}playMagicShimmer(){if(this.vibrate([14,18,22]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[659.25,880,1174.66,1567.98].forEach((n,s)=>{const o=t+s*.045,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.12,o+.015),a.gain.exponentialRampToValueAtTime(.001,o+.36),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.38)})}playWreckageCrash(){if(this.vibrate([22,18,30]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(44,t+.22);const n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.26);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(720,t),o.frequency.exponentialRampToValueAtTime(240,t+.22),o.Q.value=1.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.26)}playGemCollect(t=1,e=6){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=[523.25,587.33,659.25,783.99,880,1046.5],o=Math.max(0,Math.min(s.length-1,t-1)),r=s[o];[r,r*1.5,r*2].forEach((a,c)=>{const l=n+c*.032,u=this.ctx.createOscillator();u.type=c===0?"sine":"triangle",u.frequency.setValueAtTime(a,l);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,l),h.gain.linearRampToValueAtTime(c===0?.16:.08,l+.012),h.gain.exponentialRampToValueAtTime(.001,l+.36),u.connect(h),h.connect(this.ctx.destination),u.start(l),u.stop(l+.38)})}playCupReveal(){if(this.vibrate([18,25,22,30,45]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[392,493.88,587.33,783.99,987.77,1174.66].forEach((n,s)=>{const o=t+s*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.025),a.gain.exponentialRampToValueAtTime(.001,o+.72),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.75)})}playZeldaSecret(){if(this.vibrate([15,22,15,22,40]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=[783.99,739.99,622.25,440,415.3,659.25,830.61,1046.5];e.forEach((n,s)=>{const o=t+s*.088,r=s===e.length-1,a=r?.65:.22,c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(n,o);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(n*2,o);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,o),u.gain.linearRampToValueAtTime(r?.2:.14,o+.012),u.gain.exponentialRampToValueAtTime(.001,o+a);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(r?.08:.045,o+.012),h.gain.exponentialRampToValueAtTime(.001,o+a*.85),c.connect(u),l.connect(h),u.connect(this.ctx.destination),h.connect(this.ctx.destination),c.start(o),l.start(o),c.stop(o+a+.04),l.stop(o+a+.04)})}playSwitchClick(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(95,t+.09);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(659.25,t+.03);const o=this.ctx.createGain();o.gain.setValueAtTime(.14,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.03),s.stop(t+.34)}playCrystalToggle(t=!1){if(this.vibrate(12),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;(t?[587.33,880]:[659.25,987.77]).forEach((s,o)=>{const r=e+o*.045,a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(s,r);const c=this.ctx.createGain();c.gain.setValueAtTime(.15,r),c.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(c),c.connect(this.ctx.destination),a.start(r),a.stop(r+.32)})}playBrazierLight(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(1400,t+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.3);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(523.25,t),o.frequency.exponentialRampToValueAtTime(783.99,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.12,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.36)}playBellNote(t=1){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,s=[523.25,659.25,783.99][Math.max(0,Math.min(2,t-1))];[s,s*2.02,s*3.01].forEach((o,r)=>{const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(o,e);const c=this.ctx.createGain();c.gain.setValueAtTime(r===0?.18:.06,e),c.gain.exponentialRampToValueAtTime(.001,e+(r===0?.65:.32)),a.connect(c),c.connect(this.ctx.destination),a.start(e),a.stop(e+.68)})}playBellWrong(){if(this.vibrate([18,25,18]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[220,207.65].forEach(e=>{const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*.82,t+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.14,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.3)})}playWindShift(){if(this.vibrate([12,20,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[440,587.33,659.25,880].forEach((n,s)=>{const o=t+s*.075,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.13,o+.02),a.gain.exponentialRampToValueAtTime(.001,o+.42),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.44)})}playSealBreak(){if(this.vibrate([18,16,24]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[987.77,1318.5,1567.98].forEach((e,n)=>{const s=t+n*.035,o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(e,s),o.frequency.exponentialRampToValueAtTime(e*.72,s+.28);const r=this.ctx.createGain();r.gain.setValueAtTime(.15,s),r.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(r),r.connect(this.ctx.destination),o.start(s),o.stop(s+.32)})}playPirateBonk(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(340,t),e.frequency.exponentialRampToValueAtTime(110,t+.14);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.18);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,t+.05),s.frequency.exponentialRampToValueAtTime(240,t+.3);const o=this.ctx.createGain();o.gain.setValueAtTime(.11,t+.05),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.05),s.stop(t+.34)}playPirateThrow(){if(this.vibrate([16,20,16]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(880,t+.24);const n=this.ctx.createGain();n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3)}}class L1{constructor(t){this.group=new wt,t.add(this.group),this.particles=[],this.geos={box:new Dt(.11,.11,.11),confetti:new Dt(.15,.025,.09),sphere:new _o(.08,0)}}spawnBurst(t,{count:e=12,colors:n=["#ffffff"],speed:s=4,up:o=3,life:r=.65,shape:a="sphere",gravity:c=12,scale:l=1}){for(let u=0;u<e;u++){const h=n[u%n.length],p=new ut({color:h,roughness:.45,emissive:h,emissiveIntensity:.25,flatShading:!0}),g=new D(this.geos[a]||this.geos.sphere,p);g.position.copy(t);const m=Math.random()*Math.PI*2,x=(.35+Math.random()*.85)*s,f=new L(Math.cos(m)*x,(.45+Math.random()*.75)*o,Math.sin(m)*x),d=l*(.65+Math.random()*.75);g.scale.setScalar(d),this.group.add(g),this.particles.push({mesh:g,vel:f,rotVel:new L((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:r,maxLife:r,gravity:c,baseScale:d})}}emitStrike(t,e,n){const s=n?["#c77dff","#ffd166","#ffffff"]:e>.65?["#ff7b54","#ffd166","#ffffff"]:["#8ce99a","#d8f5a2","#ffffff"];this.spawnBurst(t,{count:Math.round(7+e*12),colors:s,speed:2.2+e*4.5,up:2+e*3,life:.48,shape:"sphere",gravity:11,scale:.75+e*.5})}emitSpinSparkle(t,e){this.spawnBurst(t,{count:1,colors:[e>0?"#c77dff":"#4cc9f0","#ffe066"],speed:.8,up:1,life:.38,shape:"sphere",gravity:1.5,scale:.65})}emitBumper(t){this.spawnBurst(t,{count:14,colors:["#ffd166","#ff6f52","#fff3bf"],speed:4.8,up:3.4,life:.55,shape:"box",gravity:12,scale:.9})}emitSand(t){this.spawnBurst(t,{count:7,colors:["#f0d399","#e2bc78","#fff0c8"],speed:2,up:2.4,life:.45,shape:"sphere",gravity:10,scale:.7})}emitSplash(t){this.spawnBurst(t,{count:22,colors:["#ffffff","#90f1ef","#48cae4"],speed:3.8,up:5.5,life:.78,shape:"sphere",gravity:14,scale:1.1})}emitReset(t){this.spawnBurst(t,{count:16,colors:["#ffd166","#4de0c8","#ffffff"],speed:3.4,up:3.8,life:.6,shape:"sphere",gravity:9,scale:.9})}emitConfetti(t,e=!1){this.spawnBurst(t,{count:e?65:36,colors:["#ff595e","#ffca3a","#8ac926","#1982c4","#c77dff","#ffffff"],speed:e?6.2:4.5,up:e?8.8:6.8,life:1.85,shape:"confetti",gravity:6.5,scale:e?1.35:1.05})}emitTreasureOpen(t,e="curve"){if(e==="empty"){this.spawnBurst(t,{count:16,colors:["#868e96","#adb5bd","#495057"],speed:2.2,up:2.8,life:.72,shape:"sphere",gravity:4.5,scale:.95});return}const n=e==="curve"?["#ffd859","#c77dff","#4cc9f0","#fff3bf"]:e==="magic"?["#34d399","#fde047","#6ee7b7","#ffffff"]:["#ffd859","#ff6b35","#ff922b","#fff3bf"];this.spawnBurst(t,{count:34,colors:n,speed:4.8,up:6.4,life:1.05,shape:"box",gravity:11,scale:1.05})}emitMagicSparkle(t){this.spawnBurst(t,{count:2,colors:["#34d399","#fde047","#ffffff"],speed:1,up:1.4,life:.48,shape:"sphere",gravity:1.2,scale:.65})}emitGemCollect(t,e="#4cc9f0"){this.spawnBurst(t,{count:18,colors:[e,"#ffffff","#fff3bf"],speed:3.6,up:4.4,life:.68,shape:"box",gravity:9.5,scale:.85})}emitCupReveal(t){this.spawnBurst(t,{count:38,colors:["#ffd166","#34d399","#4cc9f0","#ffffff","#c77dff"],speed:4.8,up:6.8,life:1.15,shape:"box",gravity:9,scale:1.05})}emitWreckageCrash(t){this.spawnBurst(t,{count:20,colors:["#5c361d","#3b2416","#8c6239"],speed:4.4,up:4.8,life:.78,shape:"box",gravity:13,scale:1.05}),this.spawnBurst(t,{count:10,colors:["#5eead4","#94a3b8","#cbd5e1"],speed:2.6,up:2.4,life:.65,shape:"sphere",gravity:3.5,scale:.9})}emitCannonSmoke(t){this.spawnBurst(t,{count:2,colors:["#343a40","#5c636a","#ff7b29"],speed:1.1,up:1.6,life:.42,shape:"sphere",gravity:1.8,scale:.82})}emitCannonSmash(t){this.spawnBurst(t,{count:24,colors:["#ff5e3a","#ff922b","#ffd166","#495057"],speed:6.4,up:5.8,life:.85,shape:"box",gravity:13,scale:1.2}),this.spawnBurst(t,{count:14,colors:["#704022","#4d2c18","#2f343a"],speed:5.2,up:6.6,life:.95,shape:"confetti",gravity:15,scale:1.35})}emitRainRipple(t){this.spawnBurst(t,{count:2,colors:["#d0ebff","#ffffff"],speed:.7,up:1.15,life:.24,shape:"sphere",gravity:9.5,scale:.36})}emitLightningStrike(t,e=!1){this.spawnBurst(t,{count:e?42:24,colors:["#ffffff","#74c0fc","#a5f3fc","#ffd43b"],speed:e?7.2:5.4,up:e?7.5:5.2,life:.85,shape:"box",gravity:12,scale:e?1.15:.9}),e&&this.spawnBurst(t,{count:16,colors:["#212529","#495057","#74c0fc"],speed:3.4,up:4.5,life:.95,shape:"sphere",gravity:3.5,scale:1.15})}emitFireTrail(t){this.spawnBurst(t,{count:2,colors:["#ff6b1a","#ff922b","#fff3bf"],speed:1.1,up:2,life:.38,shape:"sphere",gravity:-2,scale:.72})}emitElectricTrail(t){this.spawnBurst(t,{count:2,colors:["#74c0fc","#e7f5ff","#fde047"],speed:1.6,up:1.8,life:.3,shape:"box",gravity:2,scale:.62})}emitPuzzleBurst(t,e="#fde047"){this.spawnBurst(t,{count:22,colors:[e,"#ffffff","#fde047"],speed:4.2,up:5.2,life:.78,shape:"box",gravity:9.5,scale:.95})}emitWallShatter(t){this.spawnBurst(t,{count:28,colors:["#78716c","#57534e","#fb923c","#fde047"],speed:6.2,up:6.4,life:.95,shape:"box",gravity:14,scale:1.2})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.group.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const s=n.life/n.maxLife;n.mesh.scale.setScalar(n.baseScale*Math.min(1,s*1.4))}}clear(){for(const t of this.particles)this.group.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0}}const er=320,I1=28,Dh=.85,Uh=1.85;class D1{constructor(t,e={}){this.scene=t,this.cb=e,this.course=null,this.weather={timeOfDay:"morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},this.center=new L(0,0,0),this.spanX=12,this.spanZ=14,this.flashIntensity=0,this.rainSplashAcc=0,this.craterSparkAcc=0,this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.boltTimer=0,this.distantFlashTimer=6.5,this.root=new wt,this.scene.add(this.root),this.buildRain(),this.buildWindStreaks(),this.buildLightningVisuals()}buildRain(){this.rainDrops=[];const t=new Float32Array(er*2*3);for(let e=0;e<er;e++)this.rainDrops.push({x:(Math.random()-.5)*24,y:Math.random()*14,z:(Math.random()-.5)*28,speed:14.5+Math.random()*5.5});this.rainGeo=new qe,this.rainGeo.setAttribute("position",new bn(t,3)),this.rainMat=new Yc({color:"#cfe9ff",transparent:!0,opacity:.42,depthWrite:!1}),this.rainLines=new np(this.rainGeo,this.rainMat),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.root.add(this.rainLines)}buildWindStreaks(){this.windGroup=new wt,this.windStreaks=[];const t=new Un(.11,1.85);t.rotateX(-Math.PI/2);for(let e=0;e<I1;e++){const n=new te({color:"#e8fbff",transparent:!0,opacity:0,side:de,depthWrite:!1}),s=new D(t,n);this.windGroup.add(s),this.windStreaks.push({mesh:s,mat:n,progress:Math.random(),lateral:(Math.random()-.5)*16,height:.65+Math.random()*3.1,speedMul:.78+Math.random()*.45,lenMul:.75+Math.random()*.65,wavePhase:Math.random()*Math.PI*2})}this.windGroup.visible=!1,this.root.add(this.windGroup)}buildLightningVisuals(){this.craterGroup=new wt,this.craterGroup.visible=!1,this.scorchMat=new te({color:"#11161f",transparent:!0,opacity:.72,side:de,depthWrite:!1}),this.scorchDisc=new D(new kn(.86,28),this.scorchMat),this.scorchDisc.rotation.x=-Math.PI/2,this.craterGroup.add(this.scorchDisc),this.craterGlowMat=new te({color:"#4dabf7",transparent:!0,opacity:.24,side:de,depthWrite:!1}),this.craterGlow=new D(new kn(1,32),this.craterGlowMat),this.craterGlow.rotation.x=-Math.PI/2,this.craterGlow.position.y=.008,this.craterGroup.add(this.craterGlow),this.craterOuterMat=new te({color:"#74c0fc",transparent:!0,opacity:.9,side:de,depthWrite:!1}),this.craterOuter=new D(new rn(.9,1,36),this.craterOuterMat),this.craterOuter.rotation.x=-Math.PI/2,this.craterOuter.position.y=.015,this.craterGroup.add(this.craterOuter),this.craterPulseMat=new te({color:"#e7f5ff",transparent:!0,opacity:.75,side:de,depthWrite:!1}),this.craterPulse=new D(new rn(.24,.31,24),this.craterPulseMat),this.craterPulse.rotation.x=-Math.PI/2,this.craterPulse.position.y=.022,this.craterGroup.add(this.craterPulse),this.root.add(this.craterGroup),this.boltGroup=new wt,this.boltGroup.visible=!1,this.boltCoreMat=new te({color:"#e7f5ff",transparent:!0,opacity:.96,depthWrite:!1}),this.boltHaloMat=new te({color:"#4dabf7",transparent:!0,opacity:.5,depthWrite:!1}),this.boltSegments=[],this.boltBranches=[];const t=new Wt(.085,.085,1,6),e=new Wt(.24,.24,1,6),n=new Wt(.045,.025,1,5);for(let s=0;s<12;s++){const o=new D(t,this.boltCoreMat),r=new D(e,this.boltHaloMat);this.boltGroup.add(o,r),this.boltSegments.push({core:o,halo:r})}for(let s=0;s<6;s++){const o=new D(n,this.boltCoreMat);this.boltGroup.add(o),this.boltBranches.push(o)}this.impactDisc=new D(new kn(1.35,24),this.boltHaloMat),this.impactDisc.rotation.x=-Math.PI/2,this.impactDisc.position.y=.04,this.boltGroup.add(this.impactDisc),this.root.add(this.boltGroup)}loadCourse(t){var a;this.course=t,this.weather=t.weather||{timeOfDay:"morning",condition:"clear",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}};const e=t.island||{cx:0,cz:0,rx:7,rz:9};this.center.set(e.cx,0,e.cz),this.spanX=Math.max(10,e.rx*1.75),this.spanZ=Math.max(12,e.rz*1.75),this.boltGroup.visible=!1,this.boltTimer=0,this.flashIntensity=0,this.distantFlashTimer=5.5+Math.random()*5;const n=this.weather.lightningSpot;if(n){this.introStrikePending=!0,this.introChargeActive=!0,this.introStrikeTimer=Uh,this.craterActive=!1,this.craterGroup.visible=!0,this.scorchDisc.visible=!1,this.craterGroup.position.set(n.x,n.y+.025,n.z);const c=n.r??1.2;this.craterGroup.scale.set(c,1,c)}else this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.craterGroup.visible=!1;const s=this.weather.rain||0;this.rainLines.visible=s>.01,this.rainMat.opacity=.22+s*.36;const o=this.weather.timeOfDay==="moonlit"||this.weather.timeOfDay==="tempest";this.rainMat.color.set(o?"#a5d8ff":"#e3f2fd");const r=((a=this.weather.wind)==null?void 0:a.mph)||0;this.windGroup.visible=r>.5;for(const c of this.windStreaks)c.mat.color.set(this.weather.timeOfDay==="sunset"?"#ffe8cc":o?"#a5f3fc":"#ffffff")}setWindOverride(t){t&&(this.weather={...this.weather,wind:{...t}},this.windGroup.visible=(t.mph||0)>.5)}clearLightningCrater(){this.craterActive=!1,this.introStrikePending=!1,this.introChargeActive=!1,this.craterGroup.visible=!1}completeIntroStrikeImmediately(){var t;!this.introStrikePending||!((t=this.weather)!=null&&t.lightningSpot)||(this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0)}orientSegment(t,e,n){const s=new L().addVectors(e,n).multiplyScalar(.5),o=new L().subVectors(n,e),r=o.length();t.position.copy(s),t.scale.set(1,Math.max(.01,r),1),r>1e-4&&t.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize())}buildBoltGeometry(t){const e=t.y+21,n=this.boltSegments.length,s=[];for(let a=0;a<=n;a++){const c=a/n,l=e+(t.y-e)*c,u=c===1?0:(1-c*.55)*1.45;s.push(new L(t.x+(Math.random()-.5)*2*u,l,t.z+(Math.random()-.5)*2*u))}for(let a=0;a<n;a++)this.orientSegment(this.boltSegments[a].core,s[a],s[a+1]),this.orientSegment(this.boltSegments[a].halo,s[a],s[a+1]);const o=[3,6];let r=0;for(const a of o){let c=s[a].clone();const l=(Math.random()>.5?1:-1)*(1.1+Math.random()*1.2),u=(Math.random()-.5)*2;for(let h=0;h<3&&r<this.boltBranches.length;h++){const p=c.clone().add(new L(l*.75+(Math.random()-.5)*.6,-(1.6+Math.random()*1.1),u*.75+(Math.random()-.5)*.6));this.orientSegment(this.boltBranches[r],c,p),c=p,r++}}this.impactDisc.position.set(t.x,t.y+.05,t.z)}fireBoltAt(t){this.buildBoltGeometry(t),this.boltGroup.visible=!0,this.boltTimer=Dh,this.flashIntensity=1}isBallInLightningZone(t){var o;const e=(o=this.weather)==null?void 0:o.lightningSpot;if(!e||!this.craterActive)return!1;const n=Math.hypot(t.x-e.x,t.z-e.z),s=Math.abs(t.y-(e.y+.19));return n<=(e.r??1.2)&&s<.75}strikeBall(t){var n,s;const e=new L(t.x,Math.max(0,t.y-.19),t.z);this.fireBoltAt(e),(s=(n=this.cb).onLightningBallZap)==null||s.call(n,e.clone())}update(t,e,{isPlaying:n=!1}={}){var r,a,c,l,u,h,p,g;const s=this.weather.rain||0,o=this.weather.wind||{x:0,z:0,mph:0};if(this.flashIntensity>.001&&(this.flashIntensity=Math.max(0,this.flashIntensity-t*3.1)),this.boltTimer>0){this.boltTimer-=t;const m=Math.max(0,this.boltTimer/Dh);this.boltCoreMat.opacity=m,this.boltHaloMat.opacity=m*.52,this.boltTimer<=0&&(this.boltGroup.visible=!1)}if(s>.01){const m=this.rainGeo.attributes.position,x=m.array,f=Math.floor(er*(.35+s*.65)),d=o.x*o.mph*.22,_=o.z*o.mph*.22,v=.55+s*.35;for(let y=0;y<er;y++){const T=this.rainDrops[y];if(y>=f){x[y*6+1]=-999,x[y*6+4]=-999;continue}T.y-=T.speed*t,T.x+=d*t,T.z+=_*t,T.y<-.6&&(T.y=11.5+Math.random()*4,T.x=this.center.x+(Math.random()-.5)*this.spanX*2,T.z=this.center.z+(Math.random()-.5)*this.spanZ*2);const A=y*6;x[A]=T.x,x[A+1]=T.y,x[A+2]=T.z,x[A+3]=T.x-d*.04,x[A+4]=T.y+v,x[A+5]=T.z-_*.04}if(m.needsUpdate=!0,this.rainSplashAcc+=t*s,this.rainSplashAcc>.22&&this.course){this.rainSplashAcc=0;const y=this.center.x+(Math.random()-.5)*this.spanX*.9,T=this.center.z+(Math.random()-.5)*this.spanZ*.9,A=Sn(this.course,y,2.5,T);A&&((a=(r=this.cb).onRainDrop)==null||a.call(r,new L(y,A.y+.02,T)))}}if(o.mph>.5){const m=Math.atan2(o.x,o.z),x=-o.z,f=o.x,d=Math.max(this.spanX,this.spanZ)*1.65,_=.16+o.mph/15*.42,v=Math.min(.52,.16+o.mph/15*.34);for(const y of this.windStreaks){y.progress+=t*_*y.speedMul,y.progress>1&&(y.progress-=1,y.lateral=(Math.random()-.5)*Math.min(this.spanX,this.spanZ)*1.4,y.height=.55+Math.random()*2.9);const T=(y.progress-.5)*d,A=Math.sin(e*3.2+y.wavePhase)*.22,C=this.center.x+o.x*T+x*(y.lateral+A),R=this.center.z+o.z*T+f*(y.lateral+A),b=y.height+Math.sin(e*2.4+y.wavePhase)*.18;y.mesh.position.set(C,b,R),y.mesh.rotation.y=m;const S=(.65+o.mph/15*.95)*y.lenMul;y.mesh.scale.set(1,1,S),y.mat.opacity=Math.sin(y.progress*Math.PI)*v}}if(this.introStrikePending&&n&&this.weather.lightningSpot){this.introStrikeTimer-=t;const m=1-Math.max(0,this.introStrikeTimer)/Uh,x=.55+.45*Math.sin(e*(12+m*20));this.craterOuterMat.opacity=.35+x*.55,this.craterOuterMat.color.set(m>.7?"#ffffff":"#74c0fc"),this.craterGlowMat.opacity=.1+m*.32;const f=1-e*2.4%1;if(this.craterPulse.scale.setScalar(Math.max(.15,f*3.2)),this.craterPulseMat.opacity=f*.9,this.introStrikeTimer<=0){this.introStrikePending=!1,this.introChargeActive=!1,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0;const d=this.weather.lightningSpot,_=new L(d.x,d.y,d.z);this.fireBoltAt(_),(l=(c=this.cb).onIntroLightningStrike)==null||l.call(c,_)}}if(this.craterActive&&this.weather.lightningSpot){const m=.55+.45*Math.sin(e*7.5);this.craterOuterMat.opacity=.55+m*.4,this.craterOuterMat.color.set(m>.8?"#e7f5ff":"#74c0fc"),this.craterGlowMat.opacity=.14+m*.18;const x=e*.95%1;if(this.craterPulse.scale.setScalar(.25+x*2.85),this.craterPulseMat.opacity=(1-x)*.75,this.craterSparkAcc+=t,this.craterSparkAcc>.48){this.craterSparkAcc=0;const f=this.weather.lightningSpot,d=Math.random()*Math.PI*2,_=Math.random()*(f.r??1.2)*.7;(h=(u=this.cb).onCraterSpark)==null||h.call(u,new L(f.x+Math.cos(d)*_,f.y+.08,f.z+Math.sin(d)*_))}}this.weather.lightning&&n&&(this.distantFlashTimer-=t,this.distantFlashTimer<=0&&this.boltTimer<=0&&(this.distantFlashTimer=6.5+Math.random()*6.5,this.flashIntensity=Math.max(this.flashIntensity,.44),(g=(p=this.cb).onDistantThunder)==null||g.call(p)))}getState(){return{timeOfDay:this.weather.timeOfDay,condition:this.weather.condition,label:this.weather.label,rain:this.weather.rain,lightning:this.weather.lightning,lightningSpot:this.weather.lightningSpot?{...this.weather.lightningSpot}:null,craterActive:this.craterActive,wind:{...this.weather.wind}}}}const Wu="finger_golf_pirate_18_v1";function U1(){try{const i=localStorage.getItem(Wu);if(i){const t=JSON.parse(i);return{bestRound:null,bestHoles:{},maxUnlockedHoleIdx:0,...t}}}catch{}return{bestRound:null,bestHoles:{},maxUnlockedHoleIdx:0}}function qi(i){try{localStorage.setItem(Wu,JSON.stringify(i))}catch{}}function Mo(i){return i===0?"E":i>0?`+${i}`:`${i}`}function N1(i,t){if(i===1)return"HOLE IN ONE!";const e=i-t;return e<=-3?"ALBATROSS!":e===-2?"EAGLE!":e===-1?"BIRDIE!":e===0?"PAR":e===1?"BOGEY":e===2?"DOUBLE BOGEY":`+${e} FINISH`}const el=document.getElementById("game-canvas"),Xu=document.getElementById("hud"),Rc=document.getElementById("slowmo-vignette"),F1=document.getElementById("lightning-flash"),Xs=document.getElementById("weather-pill"),O1=document.getElementById("wp-icon"),B1=document.getElementById("wp-label"),nr=document.getElementById("wp-tags"),k1=document.getElementById("wp-wind-box"),qu=document.getElementById("wind-arrow"),G1=document.getElementById("wp-wind-mph"),V1=document.getElementById("hud-hole-num"),H1=document.getElementById("hud-hole-name"),W1=document.getElementById("hud-par"),X1=document.getElementById("hud-par-badge"),q1=document.getElementById("hud-total"),Y1=document.getElementById("hud-stroke-pill"),Z1=document.getElementById("hud-strokes"),hs=document.getElementById("toast"),Nh=document.getElementById("power-meter"),ir=document.getElementById("power-tier"),Fh=document.getElementById("power-pct"),Oh=document.getElementById("power-fill"),$s=document.getElementById("bottom-hint"),Bh=document.getElementById("hint-text"),Yu=document.getElementById("title-screen"),dr=document.getElementById("btn-continue"),Js=document.getElementById("btn-play"),Aa=document.getElementById("best-score-banner"),Lr=document.getElementById("hole-complete"),K1=document.getElementById("hole-complete-card"),kh=document.getElementById("complete-kicker"),Gh=document.getElementById("complete-verdict"),Ca=document.getElementById("complete-subcopy"),$1=document.getElementById("complete-strokes"),J1=document.getElementById("complete-par"),j1=document.getElementById("complete-total"),fr=document.getElementById("btn-next-hole"),js=document.getElementById("btn-replay-hole"),Pi=document.getElementById("btn-share-hole"),vn=document.getElementById("holes-modal"),Vh=document.getElementById("hole-grid"),Q1=document.getElementById("sc-par"),tv=document.getElementById("sc-total"),nl=document.getElementById("round-complete"),ev=document.getElementById("round-title"),nv=document.getElementById("round-strokes"),iv=document.getElementById("round-vspar"),sv=document.getElementById("round-best"),ov=document.getElementById("round-breakdown"),rv=document.getElementById("icon-sound-on"),av=document.getElementById("icon-sound-off"),il=document.getElementById("curve-dock"),Hh=document.getElementById("curve-controls"),Hn=document.getElementById("curve-slider"),us=document.getElementById("curve-readout"),cv=document.getElementById("btn-spin-left"),lv=document.getElementById("btn-spin-right"),sl=document.getElementById("ball-inventory"),hv=document.getElementById("ball-inventory-drawer"),Qs=document.getElementById("btn-ball-inventory"),uv=document.getElementById("btn-close-inventory"),qs=document.getElementById("inv-toggle-orb"),Ys=document.getElementById("inv-toggle-label"),Zs=document.getElementById("inv-toggle-sub"),Wh=document.getElementById("inv-count-badge"),dv=document.getElementById("inv-empty-state"),Zu=document.getElementById("btn-ball-curve"),fv=document.getElementById("status-ball-curve"),Ku=document.getElementById("btn-ball-cannon"),pv=document.getElementById("status-ball-cannon"),$u=document.getElementById("btn-ball-magic"),mv=document.getElementById("status-ball-magic"),Ju=document.getElementById("btn-ball-wing"),gv=document.getElementById("status-ball-wing"),Ir=document.getElementById("par-or-die-modal"),xv=document.getElementById("btn-par-or-die-ok"),Dr=document.getElementById("instructions-modal"),yv=document.getElementById("btn-instructions-ok"),vi=document.getElementById("btn-download-app"),In=document.getElementById("download-modal"),Ra=document.getElementById("download-modal-kicker"),za=document.getElementById("download-modal-title"),Pa=document.getElementById("download-steps"),to=document.getElementById("btn-download-install"),La=document.getElementById("btn-download-close");let gs=null;const wo=document.getElementById("unlock-modal"),Ur=document.getElementById("pause-modal"),vv=document.getElementById("unlock-orb"),sr=document.getElementById("unlock-title"),or=document.getElementById("unlock-summary"),zc=document.getElementById("btn-unlock-equip"),Pc=document.getElementById("btn-unlock-save"),ri=new by({canvas:el,antialias:!0,powerPreference:"high-performance"});ri.setPixelRatio(Math.min(window.devicePixelRatio,2));ri.setSize(window.innerWidth,window.innerHeight);ri.shadowMap.enabled=!0;ri.shadowMap.type=Kh;ri.toneMapping=Jh;ri.toneMappingExposure=1.08;const Be=new Qf;Be.fog=new Xc("#b2e0e8",52,145);const _s=new mn(42,window.innerWidth/window.innerHeight,.1,240),eo=Fy(Be),Mr=Ly();Be.add(Mr);const ol=Zy();Be.add(ol);const jn=Dy(),Yt=new L1(Be),Mt=new P1,ln=new D(new Se(_t,32,24),jn.ball);ln.castShadow=!0;ln.receiveShadow=!0;Be.add(ln);const _i=new wt,rl=new D(new Wt(.024,.03,.17,7),new ut({color:"#c49d68",roughness:.9}));rl.position.set(.02,_t+.06,0);rl.rotation.z=-.28;_i.add(rl);const fo=new D(new Tn(.068,0),new te({color:"#ff922b"}));fo.position.set(.055,_t+.16,0);_i.add(fo);const al=new D(new Tn(.038,0),new te({color:"#fff3b0"}));al.position.copy(fo.position);_i.add(al);_i.visible=!1;Be.add(_i);const ju=new te({color:"#4cc9f0",transparent:!0,opacity:.85}),Fi=new D(new Ee(_t*1.48,.024,8,28),ju);Fi.visible=!1;Be.add(Fi);const Ms=new wt,Lc=new D(new Ee(_t*1.52,.022,8,28),new te({color:"#34d399",transparent:!0,opacity:.88})),wr=new D(new Ee(_t*1.32,.018,8,24),new te({color:"#fde047",transparent:!0,opacity:.85}));wr.rotation.x=Math.PI*.5;Ms.add(Lc,wr);Ms.visible=!1;Be.add(Ms);const Qn=new wt,Qu=new ut({color:"#f8fafc",emissive:"#7dd3fc",emissiveIntensity:.45,roughness:.25,side:de}),So=new Is;So.moveTo(0,0);So.quadraticCurveTo(.14,.16,.3,.1);So.quadraticCurveTo(.24,-.02,.12,-.06);So.closePath();const td=new $c(So),Nr=new wt;Nr.position.set(-_t*.85,.03,0);const ed=new D(td,Qu);ed.scale.x=-1;Nr.add(ed);Qn.add(Nr);const Fr=new wt;Fr.position.set(_t*.85,.03,0);const _v=new D(td,Qu);Fr.add(_v);Qn.add(Fr);Qn.visible=!1;Be.add(Qn);const Oi=new D(new Ee(_t*1.44,.032,8,24),new te({color:"#ff7b29",transparent:!0,opacity:.9}));Oi.visible=!1;Be.add(Oi);const Bi=new D(new Ee(_t*1.46,.028,8,24),new te({color:"#74c0fc",transparent:!0,opacity:.92}));Bi.visible=!1;Be.add(Bi);const ki=new D(new Un(_t*2.7,_t*2.7),new te({map:jn.shadowTex,transparent:!0,opacity:.72,depthWrite:!1}));ki.rotation.x=-Math.PI/2;Be.add(ki);const Ic=26,hn=[],cl=new qe,pr=new Float32Array(Ic*3);cl.setAttribute("position",new bn(pr,3));const no=new Yc({color:"#fff6cc",transparent:!0,opacity:.65}),Sr=new Mu(cl,no);Sr.frustumCulled=!1;Be.add(Sr);let xe=U1(),re="title",Le=0,Et=pe[0],kt=null,De=0,sn=new Array(pe.length).fill(null),bo=!1,Xh=null,Ia=0,Da=0,Ua=0,Na=0,ds=0,ae=0,Je={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},Mi={},ve=null,xn=!1,Bn=null,Xe=!1,Ue=!1,Ne=!1,He=!1,Rs=!1,br=null;const Dc=4.6,Fa=1.15;let gn=!1,Tr=null,Ie=0,po=!1,Uc=new Set;const Ut={yaw:.25,pitch:.72,distance:14,targetYaw:.25,targetPitch:.72,targetDistance:14,targetLook:new L,currentLook:new L};function Er(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.85?1+(.85-i)*.95:1}function ll(i,t=!1){const e=Er();Ut.targetYaw=i.camera.yaw,Ut.targetPitch=i.camera.pitch,Ut.targetDistance=i.camera.distance*e,Ut.targetLook.set(i.camera.target[0],i.camera.target[1],i.camera.target[2]),t&&(Ut.yaw=Ut.targetYaw,Ut.pitch=Ut.targetPitch,Ut.distance=Ut.targetDistance,Ut.currentLook.copy(Ut.targetLook))}function nd(i,t=1500,e="danger"){hs.textContent=i,hs.classList.toggle("toast-info",e==="info"),hs.classList.toggle("toast-gold",e==="gold"),hs.classList.toggle("toast-lightning",e==="lightning"),hs.classList.remove("hidden"),clearTimeout(Xh),Xh=setTimeout(()=>hs.classList.add("hidden"),t)}function an(){if(re!=="playing"||He||Ue||Ne||Qt.isAiming){$s.classList.add("hidden");return}if(Ie>0){Bh.textContent="Tap anywhere to skip",$s.classList.remove("hidden");return}if(!bo){Bh.textContent="Pull back to shoot • 2 fingers to pan & zoom",$s.classList.remove("hidden");return}$s.classList.add("hidden")}function id(){Ie<=0||(ni.completeIntroStrikeImmediately(),Ie=0,po=!0,ll(Et,!1),an(),be(),requestAnimationFrame(()=>{re==="playing"&&!He&&!Ue&&!Ne&&!Xe&&!gn&&Ie<=0&&vn.classList.contains("hidden")&&(Qt.enabled=!0)}))}function Or(){var s,o;const i=Et==null?void 0:Et.weather,t=!!i&&(i.rain>0||((s=i.wind)==null?void 0:s.mph)>0||i.lightning||i.lightningSpot||i.sheltered);if(re!=="playing"||!t){Xs.classList.add("hidden");return}Xs.classList.remove("hidden"),Xs.classList.toggle("is-storm",!!(i.lightning||i.lightningSpot)),Xs.classList.toggle("is-rain",!i.lightning&&!i.lightningSpot&&i.rain>0),Xs.classList.toggle("is-moonlit",i.timeOfDay==="moonlit"||i.timeOfDay==="tempest"),O1.textContent=i.icon||"☀️",B1.textContent=i.label||"Sunlit Cove";const e=[];i.sheltered?e.push("FALLING DEBRIS"):(i.rain>0&&e.push("SLIPPERY"),i.lightningSpot?e.push("⚡ STRIKE ZONE"):i.lightning&&e.push("STORM")),nr.textContent=e.join(" · "),nr.classList.toggle("hidden",e.length===0),nr.classList.toggle("danger",!!(i.lightningSpot||i.sheltered)),nr.classList.toggle("warn",!i.lightningSpot&&!i.sheltered&&(i.rain>0||i.lightning));const n=((o=i.wind)==null?void 0:o.mph)||0;k1.classList.toggle("hidden",n<=0),n>0&&(G1.textContent=`${n} MPH`,qu.style.opacity="1")}function sd(){var u;const i=(it==null?void 0:it.windOverride)||((u=Et==null?void 0:Et.weather)==null?void 0:u.wind);if(!i||!i.mph)return;const t=Math.sin(Ut.yaw),e=Math.cos(Ut.yaw),n=-t,s=-e,o=e,r=-t,a=i.x*o+i.z*r,c=i.x*n+i.z*s,l=Math.atan2(a,c)*180/Math.PI;qu.style.transform=`rotate(${l.toFixed(1)}deg)`}const ni=new D1(Be,{onRainDrop(i){Yt.emitRainRipple(i)},onCraterSpark(i){Yt.emitSpinSparkle(i,-1)},onDistantThunder(){re==="playing"&&Mt.playThunder(!1)},onIntroLightningStrike(i){Yt.emitLightningStrike(i,!1),re==="playing"&&(Mt.playThunder(!0),ae=.34)},onLightningBallZap(i){Yt.emitLightningStrike(i,!0),re==="playing"&&it.state!=="sunk"&&!gn&&(gn=!0,Qt.cancelAim(),Qt.enabled=!1,Mt.playLightningZap(),ae=.44,hn.length=0,clearTimeout(Tr),Tr=setTimeout(()=>{gn=!1,re==="playing"&&(kr(Le,!1),Qt.enabled=!0)},1150))}});function hl(i){return Mi[i]||(Mi[i]=new Set),Mi[i]}function ul(){Je={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},Mi={},ve=null,xn=!1,Bn=null,Xe=!1,Rs=!1,br=null,Qt.ballMode="standard",Qt.curveSpinNormalized=.6,Hn.value="60",Us(),wo.classList.add("hidden"),be()}function Us(){const i=Number(Hn.value),t=Math.abs(i),e=t>=80;Qt.curveSpinNormalized=i/100,Hh.classList.toggle("extreme-hook",e&&i<0),Hh.classList.toggle("extreme-slice",e&&i>0),i===0?(us.textContent="STRAIGHT · 0%",us.style.color="#e2e8f0"):i<0?(us.textContent=e?`⚡ MAX HOOK ${t}%`:`↺ HOOK ${t}%`,us.style.color=e?"#72efdd":"#4cc9f0"):(us.textContent=e?`MAX SLICE ${i}% ⚡`:`SLICE ↻ ${i}%`,us.style.color=e?"#f0abfc":"#e0aaff")}function Ns(i){return Je[i]==="ready"||Je[i]==="active"}function od(){for(const i of["curve","cannon","magic","wing"])Je[i]==="active"&&(Je[i]="used",ve===i&&(ve=null,Qt.ballMode="standard"))}function Fs(i,{silent:t=!1}={}){i!==null&&!Ns(i)||(ve=i,xn=!1,Qt.ballMode=ve||"standard",ve==="curve"&&(Math.abs(Number(Hn.value))<10&&(Hn.value="60"),Us()),t||Mt.playBallEquip(ve||"standard"),be(),an())}function be(){const i=re==="playing"&&!He&&!Ue&&!Ne&&!Xe&&!Qt.isAiming;sl.classList.toggle("hidden",!i),i||(xn=!1),hv.classList.toggle("hidden",!i||!xn);const t=Object.values(Je).filter(r=>r==="ready"||r==="active").length;Wh.textContent=String(t),Wh.classList.toggle("hidden",t===0),Qs.classList.toggle("armed-curve",ve==="curve"),Qs.classList.toggle("armed-cannon",ve==="cannon"),Qs.classList.toggle("armed-magic",ve==="magic"),Qs.classList.toggle("armed-wing",ve==="wing");const e=ve&&Je[ve]==="active"?"THIS HOLE":"ARMED";ve==="curve"?(qs.className="sp-orb sp-orb-curve",Ys.textContent="CURVE",Zs.textContent=e):ve==="cannon"?(qs.className="sp-orb sp-orb-cannon",Ys.textContent="CANNON",Zs.textContent=e):ve==="magic"?(qs.className="sp-orb sp-orb-magic",Ys.textContent="MAGIC",Zs.textContent=e):ve==="wing"?(qs.className="sp-orb sp-orb-wing",Ys.textContent="WING",Zs.textContent=e):(qs.className="sp-orb sp-orb-bag",Ys.textContent="BALLS",Zs.textContent=t>0?`${t} READY`:"INVENTORY");const n=[{key:"curve",btn:Zu,badge:fv},{key:"cannon",btn:Ku,badge:pv},{key:"magic",btn:$u,badge:mv},{key:"wing",btn:Ju,badge:gv}];let s=0;for(const{key:r,btn:a,badge:c}of n){const l=Je[r],u=l==="locked",h=l==="used",p=l==="active",g=l==="ready"||p,m=ve===r&&g;a.classList.toggle("hidden",u),u||s++,a.classList.toggle("used",h),a.classList.toggle("ready",g&&!m),a.classList.toggle("armed",m),a.disabled=!g,c.textContent=h?"USED":m?p?"THIS HOLE":"ARMED":p?"THIS HOLE":"1 HOLE"}dv.classList.toggle("hidden",s>0);const o=i&&!xn&&ve==="curve"&&it.state==="ready";il.classList.toggle("hidden",!o)}function rd(i,t=!1){Xe=!0,xn=!1,br=i,Qt.cancelAim(),Qt.enabled=!1,vv.className=`unlock-orb ${i}`,i==="curve"?(sr.textContent="CURVE BALL",or.textContent="Slide the Hook / Slice bar to bend your shot around corners, bumpers, and hazards."):i==="magic"?(sr.textContent="MAGIC BALL",or.textContent="Defies wind, rain, and lightning while auto-triggering nearby braziers, switches, and seals."):i==="wing"?(sr.textContent="WING BALL",or.textContent="Flies over water and gaps without falling in — and still drops cleanly into the cup."):(sr.textContent="CANNON BALL",or.textContent="Blasts straight through bumpers, cracked walls, windmills, gates, anchors, and sand."),t?(zc.textContent="CONTINUE",Pc.classList.add("hidden")):(zc.textContent="EQUIP",Pc.classList.remove("hidden")),be(),wo.classList.remove("hidden")}function ad(i){const t=br;if(Xe=!1,br=null,wo.classList.add("hidden"),Rs){Rs=!1,fd();return}re==="playing"&&(Qt.enabled=!0,i&&t&&Je[t]==="ready"?Fs(t):be())}function Oa(){if(Bn&&re==="playing"){const i=Bn;return Bn=null,rd(i,!1),!0}return!1}function Mv(){const i=Et==null?void 0:Et.fallingObstacles;if(!i||i.length===0)return;let t=-1;for(let r=0;r<i.length;r++){if(Uc.has(r))continue;const a=i[r],c=a.kind==="beam"?(a.x1+a.x2)*.5:a.x,l=a.kind==="beam"?(a.z1+a.z2)*.5:a.z,u=a.kind==="beam"?1.8:1.45;if(Math.hypot(it.pos.x-c,it.pos.z-l)>=u){t=r;break}}if(t===-1)return;Uc.add(t);const e=i[t],n=e.kind==="beam"?(e.x1+e.x2)*.5:e.x,s=e.kind==="beam"?(e.z1+e.z2)*.5:e.z,o=new L(n,(e.y??0)+.25,s);kt==null||kt.dropFallingObstacle(t,()=>{it.activateFallingObstacle(t),Mt.playWreckageCrash(),Yt.emitWreckageCrash(o),ae=Math.max(ae,.24)})}const it=new t1({onWallHit(i,t,e){Mt.playWallBounce(i,t),i>4.5&&(ae=Math.min(.18,i*.012)),t&&Yt.emitBumper(e)},onBumperHit(i,t,e){kt==null||kt.pulseBumper(i),Mt.playBumper(t),Yt.emitBumper(e),ae=Math.min(.24,.08+t*.14)},onChestHit(i,t,e){if(hl(Et.id).add(i),kt==null||kt.openChest(i),Yt.emitTreasureOpen(e,t.item),t.item==="empty"){Mt.playEmptyChest();return}Mt.playTreasureOpen(),ae=.16,Je[t.item]==="locked"&&(Je[t.item]="ready",Bn=t.item),be(),mo(Le)},onChestDropped(i,t){kt==null||kt.dropChest(i),Mt.playZeldaSecret(),Yt.emitPuzzleBurst(new L(t.x,(t.y??0)+.35,t.z),"#fde047"),ae=Math.max(ae,.16)},onGemCollect(i,t,e,n,s){kt==null||kt.collectGem(i),Yt.emitGemCollect(e,t.color),Mt.playGemCollect(n,s)},onCupRevealed(i){kt==null||kt.revealCup(),Yt.emitCupReveal(i),Mt.playCupReveal(),Mt.playZeldaSecret(),ae=Math.max(ae,.22)},onPuzzleNode(i,t,e,n){var s;(s=kt==null?void 0:kt.puzzleVis)==null||s.activateNode(i,n),n.type==="floorSwitch"?(Mt.playSwitchClick(),Yt.emitPuzzleBurst(e,"#fde047")):n.type==="fuseKeg"?(Mt.playCannonSmash(),Yt.emitCannonSmash(e),ae=Math.max(ae,.34)):n.type==="brazier"?(Mt.playBrazierLight(),Yt.emitPuzzleBurst(e,"#ff922b")):n.type==="eyeSwitch"?(Mt.playSwitchClick(),Yt.emitPuzzleBurst(e,"#34d399")):n.type==="windVane"?(Mt.playWindShift(),Yt.emitPuzzleBurst(e,"#38bdf8"),n.newWind&&(ni.setWindOverride(n.newWind),sd())):n.type==="stormConduit"?(Mt.playLightningZap(),Yt.emitLightningStrike(e,!1),ae=Math.max(ae,.28)):n.type==="cursedSeal"&&(Mt.playSealBreak(),Yt.emitPuzzleBurst(e,"#2dd4bf"),ae=Math.max(ae,.2))},onCrystalToggle(i,t,e){kt==null||kt.setCrystalState(i),Mt.playCrystalToggle(i==="red"),Yt.emitPuzzleBurst(e,i==="red"?"#f43f5e":"#38bdf8")},onBellRing(i,t,e,n,s){var o,r;e?((o=kt==null?void 0:kt.puzzleVis)==null||o.activateNode(i),Mt.playBellNote(t.order),Yt.emitPuzzleBurst(s,"#fde047")):((r=kt==null?void 0:kt.puzzleVis)==null||r.resetBells(t.group),Mt.playBellWrong())},onBallElement(i,t){i==="fire"?(Mt.playBrazierLight(),Yt.emitFireTrail(t)):i==="electric"&&(Mt.playLightningCharge(),Yt.emitElectricTrail(t))},onPuzzleSolved(i,t){var e,n,s;if(Mt.playZeldaSecret(),(e=kt==null?void 0:kt.puzzleVis)==null||e.markSolved(),i.openGateIds){for(const o of i.openGateIds)(n=kt==null?void 0:kt.puzzleVis)==null||n.openGate(o);i.wallShatter?(Mt.playCannonSmash(),Yt.emitWallShatter(t),ae=Math.max(ae,.36)):(Yt.emitPuzzleBurst(t,"#fde047"),ae=Math.max(ae,.18))}if(i.freezeMoverIndices)for(const o of i.freezeMoverIndices){const r=it.frozenMoverAngles.has(o)?it.frozenMoverAngles.get(o):null;kt==null||kt.freezeMover(o,r)}if(i.unsealCup){(s=kt==null?void 0:kt.puzzleVis)==null||s.unsealCup();const o=Et.cup;Yt.emitCupReveal(new L(o.x,o.y+.2,o.z)),ae=Math.max(ae,.25)}i.clearLightning&&ni.clearLightningCrater()},onCannonSmash(i,t,e){i==="bumper"?kt==null||kt.smashBumper(t):i==="falling"?kt==null||kt.smashFallingObstacle(t):kt==null||kt.smashMover(t),Mt.playCannonSmash(),Yt.emitCannonSmash(e),ae=.34},onGroundBounce(i,t,e){t==="sand"&&Yt.emitSand(e),Mt.playWallBounce(i*5.5,!1)},onCupRim(i){Mt.playCupRim(i)},onSlowMoChange(i){Rc.classList.toggle("hidden",!i),Mt.setSlowMo(i)},onPirateKnocked(i,t){Mt.playPirateBonk(),Yt.emitBumper(t),ae=Math.max(ae,.1)},onPirateThrow(i,t){Mt.playPirateThrow(),Yt.emitBumper(t),Qt.cancelAim(),hn.length=0,ae=Math.max(ae,.12)},onHazard(i,t){Mt.playSplash(),i==="water"&&Yt.emitSplash(t)},onMechanismStuck(i,t){Mt.playMechanismReset(),Yt.emitReset(i),Yt.emitReset(t),hn.length=0,Qt.cancelAim(),Oa()||be()},onRecovered(){hn.length=0,Oa()||be()},onBallStopped(i="standard"){var t;if(hn.length=0,ni.isBallInLightningZone(it.pos)&&re==="playing"&&!gn)if(i==="magic")Mt.playMagicShimmer(),Yt.emitTreasureOpen(it.pos,"magic");else{ni.strikeBall(it.pos);return}re==="playing"&&((t=Et.fallingObstacles)==null?void 0:t.length)>0&&Mv(),Oa()||be()},onHoleSunk(){const i=De===1,t=De<Et.par,e=De>Et.par;if(Mt.setSlowMo(!1),Rc.classList.add("hidden"),e)Mt.playBellWrong();else{Mt.playHoleSunk(i,t),Yt.emitConfetti(new L(Et.cup.x,Et.cup.y+.35,Et.cup.z),i),sn[Le]=De;const n=xe.bestHoles[Et.id];(!n||De<n)&&(xe.bestHoles[Et.id]=De);const s=Le<pe.length-1?Le+1:Le;wv(s),qi(xe),mo(s)}Br(),setTimeout(()=>{if(re==="playing")if(Bn){const n=Bn;Bn=null,Rs=!0,rd(n,!0)}else fd()},950)}}),Qt=new E1(el,_s,Be,{onSwingStart(){Mt.unlock(),xn&&(xn=!1,be())},onPowerTick(){Mt.vibrate(6)},onAimUpdate({active:i,cancelled:t,power01:e,mph:n,spinY:s=0,ballMode:o="standard"}){if(!i){Nh.classList.add("hidden"),an(),be();return}if($s.classList.add("hidden"),sl.classList.add("hidden"),il.classList.add("hidden"),Nh.classList.remove("hidden"),t){ir.textContent="PULL BACK · RELEASE TO CANCEL",ir.style.color="#cbd5e1",Fh.textContent="0%",Oh.style.width="0%";return}const r=Math.round(e*100);let a="SOFT PUTT",c="#63e6be";if(o==="cannon")a="CANNON BLAST",c="#ff6b35";else if(o==="magic")a="✨ MAGIC SHOT",c="#34d399";else if(o==="wing")a="🪽 WING SHOT",c="#7dd3fc";else if(o==="curve"){const l=Math.abs(s)>=5.5;a=s<-.1?l?"⚡ EXTREME HOOK":"↺ HOOK CURVE":s>.1?l?"⚡ EXTREME SLICE":"↻ SLICE CURVE":"CURVE BALL",c=s<-.1?l?"#72efdd":"#4cc9f0":l?"#f0abfc":"#c77dff"}else e>.8?(a="MAX POWER!",c="#ff7b54"):e>.5?(a="CRISP DRIVE",c="#ffd43b"):e>.25&&(a="SMOOTH APPROACH",c="#a9e34b");ir.textContent=`${a} · ${n} MPH`,ir.style.color=c,Fh.textContent=`${r}%`,Oh.style.width=`${r}%`},onOrbit(i,t){Ut.targetYaw-=i,Ut.targetPitch=bc.clamp(Ut.targetPitch+t,.28,1.38)},onZoom(i){Ut.targetDistance=bc.clamp(Ut.targetDistance+i,6.5,28)},onStrike({vx:i,vz:t,speed:e,power01:n,spinY:s,hopVy:o,ballType:r="standard"}){if(re!=="playing"||!it.strike(i,t,s,o,De+1,r))return;De+=1,bo=!0,Qt.showTutorialGhost=!1,(r==="curve"||r==="cannon"||r==="magic"||r==="wing")&&(Je[r]="active",xn=!1),Br(),mo(Le),be(),an();const a=Math.abs(s)>.25;r==="cannon"?(Mt.playCannonStrike(n),Yt.emitCannonSmash(it.pos),ae=Math.min(.28,.14+n*.14),no.color.set("#ff6b35")):r==="magic"?(Mt.playStrike(n,!1),Mt.playMagicShimmer(),Yt.emitTreasureOpen(it.pos,"magic"),ae=Math.min(.16,n*.12),no.color.set("#34d399")):r==="wing"?(Mt.playStrike(n,!1),Mt.playMagicShimmer(),Yt.emitSpinSparkle(it.pos,-1),ae=Math.min(.14,n*.1),no.color.set("#7dd3fc")):(Mt.playStrike(n,a),Yt.emitStrike(it.pos,n,a),ae=Math.min(.16,n*.14),no.color.set(r==="curve"?s<-.1?"#4cc9f0":"#d094ff":n>.65?"#ff9f68":"#fff7d6")),hn.length=0}});function dl(){let i=0,t=0;for(let e=0;e<pe.length;e++)sn[e]!==null&&(i+=sn[e],t+=pe[e].par);return{playedStrokes:i,playedPar:t,diff:i-t}}function To(){let i=Math.max(0,Math.min(pe.length-1,Number(xe.maxUnlockedHoleIdx)||0));for(let t=0;t<pe.length-1;t++)sn[t]!==null&&sn[t]<=pe[t].par&&t+1>i&&(i=t+1);return Math.max(0,Math.min(pe.length-1,i))}function wv(i){const t=Math.max(0,Math.min(pe.length-1,Number(i)||0)),e=Number(xe.maxUnlockedHoleIdx)||0;t>e&&(xe.maxUnlockedHoleIdx=t,qi(xe))}function Sv(i){return i>=0&&i<=To()}function Br(){V1.textContent=`${Et.id}/${pe.length}`,H1.textContent=Et.name,W1.textContent=Et.par,X1.textContent=Et.par,Z1.textContent=De,Y1.classList.toggle("over-par",De>Et.par);const{diff:i}=dl();q1.textContent=Mo(i)}function bv(){const i={};for(const[t,e]of Object.entries(Mi))e&&e.size>0&&(i[t]=Array.from(e));return i}function mo(i=null){if(sn.every(c=>c!==null)){xe.inProgress=null,qi(xe),Ar();return}const e=i!==null?i:Le,n=sn.some(c=>c!==null),s=Object.values(Mi).some(c=>c&&c.size>0);if(!n&&e===0&&!s&&De===0)return;const o=i!==null&&i!==Le,r={...Je};let a=ve;if(o)for(const c of["curve","cannon","magic","wing"])r[c]==="active"&&(r[c]="used",a===c&&(a=null));xe.inProgress={currentHoleIdx:Math.max(0,Math.min(pe.length-1,e)),roundScores:[...sn],specialBalls:r,armedBall:a,openedChestsByHole:bv(),hasStartedPlaying:bo},qi(xe),Ar()}function fl(){xe.inProgress=null,qi(xe),Ar()}function Tv(){var e,n,s,o;const i=xe.inProgress;if(!i||!Array.isArray(i.roundScores)||i.roundScores.length!==pe.length)return!1;if(sn=i.roundScores.map(r=>typeof r=="number"?r:null),Je={curve:((e=i.specialBalls)==null?void 0:e.curve)||"locked",cannon:((n=i.specialBalls)==null?void 0:n.cannon)||"locked",magic:((s=i.specialBalls)==null?void 0:s.magic)||"locked",wing:((o=i.specialBalls)==null?void 0:o.wing)||"locked"},Mi={},i.openedChestsByHole&&typeof i.openedChestsByHole=="object")for(const[r,a]of Object.entries(i.openedChestsByHole))Array.isArray(a)&&(Mi[r]=new Set(a));ve=i.armedBall&&Ns(i.armedBall)?i.armedBall:null,Qt.ballMode=ve||"standard",bo=!!i.hasStartedPlaying;const t=Math.max(0,Math.min(pe.length-1,Number(i.currentHoleIdx)||0));return Le=Math.min(t,To()),!0}function Ar(){const i=xe.inProgress;if(i&&Array.isArray(i.roundScores)){const t=Math.max(1,Math.min(pe.length,(Number(i.currentHoleIdx)||0)+1));dr.textContent=`CONTINUE · HOLE ${t}`,dr.classList.remove("hidden"),Js.textContent="NEW ROUND",Js.className="secondary-btn"}else dr.classList.add("hidden"),Js.textContent="PLAY 18 HOLES",Js.className="primary-btn"}function cd(){if(xe.bestRound!==null){const i=xe.bestRound-tl;Aa.textContent=`Personal Best 18-Hole Voyage: ${xe.bestRound} (${Mo(i)})`,Aa.classList.remove("hidden")}else Aa.classList.add("hidden")}function kr(i,t=!1){var n,s,o,r;i!==Le&&od(),Le=i,Et=pe[i],De=0,Bn=null,Rs=!1,gn=!1,Ie=0,po=!1,Uc=new Set,clearTimeout(Tr),Qt.cancelAim(),Oy(Be,ri,eo,Mr,ol,jn,Et.weather),ni.loadCourse(Et),Mt.setWeatherAmbience(((n=Et.weather)==null?void 0:n.rain)||0,((o=(s=Et.weather)==null?void 0:s.wind)==null?void 0:o.mph)||0),kt&&Be.remove(kt.root),Yt.clear();const e=hl(Et.id);kt=S1(Et,jn,e),Be.add(kt.root),it.loadCourse(Et,e),hn.length=0,ll(Et,t),re==="playing"&&((r=Et.weather)!=null&&r.lightningSpot)&&(Ut.currentLook.set(Et.tee.x,Et.tee.y+.2,Et.tee.z),Ut.targetLook.copy(Ut.currentLook),Ut.yaw=Et.camera.yaw,Ut.targetYaw=Et.camera.yaw,Ut.pitch=.58,Ut.targetPitch=.58,Ut.distance=15.5*Er(),Ut.targetDistance=Ut.distance,Ie=Dc,po=!1,Qt.enabled=!1,Mt.playLightningCharge()),Qt.showTutorialGhost=!bo&&i===0,Br(),be(),Or(),an()}function Ev(){Ue=!0,Qt.cancelAim(),Qt.enabled=!1,Ir.classList.remove("hidden"),be(),an()}function ld(){if(Ue){if(Ue=!1,Ir.classList.add("hidden"),!xe.hasSeenInstructions){hd();return}re==="playing"&&!He&&!Ne&&!Xe&&!gn&&Ie<=0&&vn.classList.contains("hidden")&&(Qt.enabled=!0),be(),an()}}function hd(){Ne=!0,Qt.cancelAim(),Qt.enabled=!1,Dr.classList.remove("hidden"),be(),an()}function ud(){Ne&&(Ne=!1,xe.hasSeenInstructions=!0,qi(xe),Dr.classList.add("hidden"),In.classList.add("hidden"),re==="playing"&&!He&&!Ue&&!Xe&&!gn&&Ie<=0&&vn.classList.contains("hidden")&&(Qt.enabled=!0),be(),an())}function oi(i=0,{showParOrDie:t=!1,allowLocked:e=!1}={}){const n=e?Math.max(0,Math.min(pe.length-1,i)):Math.max(0,Math.min(To(),i)),s=re==="title";Mt.unlock(),Mt.setMusicDucked(!1),Mt.startMusic(),Yu.classList.add("hidden"),Ur.classList.add("hidden"),Lr.classList.add("hidden"),vn.classList.add("hidden"),nl.classList.add("hidden"),wo.classList.add("hidden"),Ir.classList.add("hidden"),Dr.classList.add("hidden"),In.classList.add("hidden"),Xe=!1,Ue=!1,Ne=!1,He=!1,Xu.classList.remove("hidden"),re="playing",Qt.enabled=!0,kr(n,!1),mo(n),t||s?Ev():xe.hasSeenInstructions||hd()}function dd(){re!=="playing"||He||Ue||Ne||(He=!0,Qt.cancelAim(),Qt.enabled=!1,Mt.updateRolling(0,"green"),Mt.setMusicDucked(!0),Ur.classList.remove("hidden"),be(),an())}function pl(){He&&(He=!1,Mt.setMusicDucked(!1),Ur.classList.add("hidden"),re==="playing"&&!Ue&&!Ne&&!Xe&&Ie<=0&&vn.classList.contains("hidden")&&(Qt.enabled=!0),be(),an())}function Av(){mo(Le),He=!1,Ue=!1,Ne=!1,Xe=!1,Bn=null,Rs=!1,gn=!1,Ie=0,clearTimeout(Tr),re="title",Qt.cancelAim(),Qt.enabled=!1,Mt.updateRolling(0,"green"),Mt.setWeatherAmbience(0,0),Mt.stopMusic(),Ur.classList.add("hidden"),Xu.classList.add("hidden"),Lr.classList.add("hidden"),vn.classList.add("hidden"),nl.classList.add("hidden"),wo.classList.add("hidden"),Ir.classList.add("hidden"),Dr.classList.add("hidden"),In.classList.add("hidden"),Rc.classList.add("hidden"),Yu.classList.remove("hidden"),be(),Or(),an()}function fd(){re="holeComplete",Qt.enabled=!1,Mt.setMusicDucked(!0),be(),Or(),an();const i=Le===pe.length-1,t=sn.every(s=>s!==null),e=De>Et.par;K1.classList.toggle("is-over-par",e),$1.textContent=De,J1.textContent=Et.par;const{diff:n}=dl();j1.textContent=Mo(n),e?(kh.textContent=`HOLE ${Et.id} · PAR OR DIE`,Gh.textContent="OVER PAR!",Ca.textContent=`You finished ${De-Et.par} over par. Make Par (${Et.par}) or better to advance!`,Ca.classList.remove("hidden"),fr.classList.add("hidden"),js.textContent="REPLAY HOLE ↺",js.className="primary-btn par-or-die-btn"):(kh.textContent=`HOLE ${Et.id} COMPLETE`,Gh.textContent=N1(De,Et.par),Ca.classList.add("hidden"),fr.classList.remove("hidden"),fr.textContent=i&&t?"VIEW SCORECARD →":i?"FINISH ROUND →":"NEXT HOLE →",js.textContent="REPLAY",js.className="secondary-btn"),Lr.classList.remove("hidden")}function Cv(){re="roundComplete",Qt.enabled=!1,Lr.classList.add("hidden"),be(),Or(),an();const i=pe.map((o,r)=>{const a=xe.bestHoles[o.id],c=sn[r];return typeof a=="number"&&typeof c=="number"?Math.min(a,c):typeof a=="number"?a:typeof c=="number"?c:null});let t=0,e=0;for(let o=0;o<pe.length;o++)i[o]!==null&&(t+=i[o],e+=pe[o].par);const n=t-e;i.every(o=>o!==null)&&(xe.bestRound===null||t<xe.bestRound)&&(xe.bestRound=t,qi(xe),cd()),ev.textContent=n<=-4?"PIRATE KING!":n<=0?"CAPTAIN UNDER PAR!":"VOYAGE COMPLETE!",nv.textContent=t,iv.textContent=Mo(n),sv.textContent=xe.bestRound??t,ov.innerHTML=pe.map((o,r)=>{const a=i[r],c=a===null?"—":`${a} (Par ${o.par})`;return`<div class="rb-item"><div>Hole ${o.id}</div><strong>${c}</strong></div>`}).join(""),nl.classList.remove("hidden")}function pd(){Q1.textContent=tl;const{diff:i}=dl();tv.textContent=Mo(i);const t=To(),e=(n,s)=>{var g;const o=s<=t,r=sn[s],a=xe.bestHoles[n.id],c=o?r!==null?`Scored <strong>${r}</strong>`:a?`Best <strong>${a}</strong> · Par ${n.par}`:`Par <strong>${n.par}</strong>`:`Par <strong>${n.par}</strong>`,l=hl(n.id),u=o&&n.chests&&n.chests.some((m,x)=>!l.has(x)),h=o?u?'<span class="ht-loot">★ TREASURE CHEST</span>':"":'<span class="ht-lock">🔒 LOCKED</span>',p=o?((g=n.weather)==null?void 0:g.icon)||"☀️":"🔒";return`
      <button class="hole-tile ${s===Le?"current":""} ${o?"":"locked"}" data-hole="${s}" ${o?"":'disabled aria-disabled="true"'}>
        <span class="ht-num">HOLE ${n.id} · ${p}</span>
        <span class="ht-name">${n.name}</span>
        <span class="ht-score">${c}</span>
        ${h}
      </button>
    `};Vh.innerHTML=`<div class="hole-section-label">FRONT 9 · BUCCANEER'S HARBOR</div>`+pe.slice(0,9).map((n,s)=>e(n,s)).join("")+'<div class="hole-section-label">BACK 9 · SKULL REEF &amp; FORTRESS</div>'+pe.slice(9).map((n,s)=>e(n,s+9)).join(""),Vh.querySelectorAll(".hole-tile:not(.locked)").forEach(n=>{n.addEventListener("click",()=>{const s=Number(n.dataset.hole);Sv(s)&&oi(s)})}),Qt.cancelAim(),Qt.enabled=!1,vn.classList.remove("hidden")}dr.addEventListener("click",()=>{var t;const i=((t=xe.inProgress)==null?void 0:t.currentHoleIdx)??Le;oi(i)});Js.addEventListener("click",()=>{sn=new Array(pe.length).fill(null),ul(),fl(),oi(0)});document.getElementById("btn-title-holes").addEventListener("click",()=>{Mt.unlock(),pd()});var Yh;const Rv=((Yh=window.matchMedia)==null?void 0:Yh.call(window,"(display-mode: standalone)").matches)||window.navigator.standalone===!0;Rv&&vi&&vi.classList.add("hidden");window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),gs=i});function md(){const i=navigator.userAgent||"";return/iPad|iPhone|iPod/.test(i)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?"ios":/Android/i.test(i)?"android":"other"}function zv(){const i=md();i==="ios"?(Ra.textContent="IOS · SAFARI",za.textContent="SAVE TO HOME SCREEN",Pa.innerHTML=["<li><span>Tap the <strong>Share</strong> button (square with up arrow) at the bottom of Safari.</span></li>","<li><span>Scroll down and tap <strong>Add to Home Screen</strong>.</span></li>","<li><span>Tap <strong>Add</strong> in the top right to launch Golf Realms like an app.</span></li>"].join("")):i==="android"?(Ra.textContent="ANDROID · CHROME",za.textContent="INSTALL APP",Pa.innerHTML=["<li><span>Tap the <strong>Menu</strong> icon (<strong>⋮</strong>) in the top-right corner of Chrome.</span></li>","<li><span>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</span></li>","<li><span>Tap <strong>Install</strong> to save Golf Realms to your home screen.</span></li>"].join("")):(Ra.textContent="SAVE WEB APP",za.textContent="INSTALL APP",Pa.innerHTML=["<li><span>Click the <strong>Install</strong> icon in your browser's address bar (or open the browser menu).</span></li>","<li><span>Select <strong>Install Golf Realms</strong> or <strong>Add to Home Screen / Dock</strong>.</span></li>","<li><span>Launch anytime in full-screen app mode.</span></li>"].join("")),to.classList.toggle("hidden",!gs),In.classList.remove("hidden")}function Gr(){In.classList.add("hidden")}vi==null||vi.addEventListener("click",()=>{Mt.unlock(),Mt.vibrate(6),zv()});to==null||to.addEventListener("click",async()=>{if(gs){gs.prompt();try{const i=await gs.userChoice;(i==null?void 0:i.outcome)==="accepted"&&(vi==null||vi.classList.add("hidden"),Gr())}catch{}gs=null,to.classList.add("hidden")}});La==null||La.addEventListener("click",()=>{Mt.vibrate(6),Gr()});In==null||In.addEventListener("click",i=>{i.target===In&&Gr()});document.getElementById("btn-holes").addEventListener("click",()=>{pd()});document.getElementById("btn-close-holes").addEventListener("click",()=>{vn.classList.add("hidden"),re==="playing"&&!Ue&&!Ne&&!Xe&&Ie<=0&&(Qt.enabled=!0)});document.getElementById("btn-reset-round").addEventListener("click",()=>{sn=new Array(pe.length).fill(null),ul(),fl(),oi(0,{showParOrDie:!0})});fr.addEventListener("click",()=>{De>Et.par||(Le<pe.length-1?oi(Le+1):(od(),Cv()))});js.addEventListener("click",()=>{oi(Le)});const Ba="https://pixelfilm44.github.io/FingerGolf/";async function Pv(i){if(navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return document.body.removeChild(t),e}catch{return!1}}Pi==null||Pi.addEventListener("click",async()=>{if(Mt.vibrate(6),await Pv(Ba)){nd("Game link copied!",1800,"info");const o=Pi.textContent;Pi.textContent="Link Copied!",setTimeout(()=>{Pi.textContent==="Link Copied!"&&(Pi.textContent=o)},1800)}const t=md();if(!(t==="ios"||t==="android"))return;const n=`Try to beat my ${De} on Hole ${Et.id} (${Et.name}) in Golf Realms! ⛳`;if(navigator.share)try{await navigator.share({title:"Golf Realms",text:n,url:Ba});return}catch(o){if(o&&o.name==="AbortError")return}const s=encodeURIComponent(`${n} ${Ba}`);window.location.href=t==="ios"?`sms:?&body=${s}`:`sms:?body=${s}`});document.getElementById("btn-play-again").addEventListener("click",()=>{sn=new Array(pe.length).fill(null),ul(),fl(),oi(0,{showParOrDie:!0})});Qs.addEventListener("click",()=>{re!=="playing"||Ue||Ne||Xe||(Mt.unlock(),xn=!xn,be())});uv.addEventListener("click",()=>{xn=!1,be()});Zu.addEventListener("click",()=>{it.state!=="ready"||!Ns("curve")||Fs(ve==="curve"?null:"curve")});Ku.addEventListener("click",()=>{it.state!=="ready"||!Ns("cannon")||Fs(ve==="cannon"?null:"cannon")});$u.addEventListener("click",()=>{it.state!=="ready"||!Ns("magic")||Fs(ve==="magic"?null:"magic")});Ju.addEventListener("click",()=>{it.state!=="ready"||!Ns("wing")||Fs(ve==="wing"?null:"wing")});Hn.addEventListener("input",()=>{Us()});cv.addEventListener("click",()=>{const i=Number(Hn.value);Hn.value=String(Math.max(-100,i>0?-65:i-25)),Us(),Mt.vibrate(6)});lv.addEventListener("click",()=>{const i=Number(Hn.value);Hn.value=String(Math.min(100,i<0?65:i+25)),Us(),Mt.vibrate(6)});sl.addEventListener("pointerdown",i=>i.stopPropagation());il.addEventListener("pointerdown",i=>i.stopPropagation());xv.addEventListener("click",()=>{Mt.vibrate(6),ld()});yv.addEventListener("click",()=>{Mt.vibrate(6),ud()});zc.addEventListener("click",()=>{ad(!0)});Pc.addEventListener("click",()=>{ad(!1)});document.getElementById("btn-restart").addEventListener("click",()=>{re==="playing"&&(Mt.vibrate(8),kr(Le,!1))});document.getElementById("btn-sound").addEventListener("click",()=>{Mt.setMuted(!Mt.muted),Mt.muted||Mt.vibrate(6),rv.classList.toggle("hidden",Mt.muted),av.classList.toggle("hidden",!Mt.muted)});document.getElementById("btn-pause").addEventListener("click",()=>{Mt.vibrate(6),dd()});document.getElementById("btn-resume").addEventListener("click",()=>{Mt.vibrate(6),pl()});document.getElementById("btn-reset-ball").addEventListener("click",()=>{if(re!=="playing")return;const i=it.resetBallManually();i&&(Mt.playMechanismReset(),Yt.emitReset(i.fromPos),Yt.emitReset(i.toPos),hn.length=0,Qt.cancelAim(),nd("Ball Reset")),pl()});document.getElementById("btn-main-menu").addEventListener("click",()=>{Av()});el.addEventListener("pointerdown",()=>{Ie>0&&re==="playing"&&!He&&!Ue&&!Ne&&!Xe&&vn.classList.contains("hidden")&&id()});window.addEventListener("keydown",i=>{if(In&&!In.classList.contains("hidden")&&i.key==="Escape"){i.preventDefault(),Gr();return}if(Ue&&(i.key==="Escape"||i.key==="Enter"||i.key===" ")){i.preventDefault(),ld();return}if(Ne&&(i.key==="Escape"||i.key==="Enter"||i.key===" ")){i.preventDefault(),ud();return}if((i.key===" "||i.key==="Enter")&&Ie>0&&re==="playing"&&!He&&!Ue&&!Ne&&!Xe&&vn.classList.contains("hidden")){i.preventDefault(),id();return}i.key==="Escape"&&re==="playing"&&(He?pl():!Ue&&!Ne&&!Xe&&vn.classList.contains("hidden")&&dd())});window.addEventListener("resize",()=>{_s.aspect=window.innerWidth/window.innerHeight,_s.updateProjectionMatrix(),ri.setSize(window.innerWidth,window.innerHeight)});const Lv=Tv();kr(Lv?Le:0,!0);cd();Ar();let qh=performance.now();function gd(i){var x;requestAnimationFrame(gd);const t=Math.min(.05,(i-qh)/1e3);qh=i;const e=i/1e3,n=re==="playing"&&!He&&!Ue&&!Ne&&!gn?it.update(t):1;ln.position.copy(it.pos),ln.quaternion.copy(it.quat),ln.visible=it.state!=="hazard"&&!gn;const s=it.state==="moving"?it.activeBallType:ve||"standard",o=s==="curve"?jn.curveBall:s==="cannon"?jn.cannonBall:s==="magic"?jn.magicBall:s==="wing"?jn.wingBall:jn.ball;if(ln.material!==o&&(ln.material=o),_i.visible=ln.visible&&s==="cannon",_i.visible){_i.position.copy(it.pos);const f=.8+Math.sin(e*28)*.28+Math.cos(e*41)*.16;fo.scale.setScalar(f),fo.rotation.y=e*9,al.scale.setScalar(f*.85)}if(Fi.visible=ln.visible&&s==="curve",Fi.visible){Fi.position.copy(it.pos),Fi.rotation.x=Math.PI*.36+Math.sin(e*2.4)*.18;const f=it.state==="moving"?Math.min(1,Math.abs(it.spinY)/8.5):Math.abs(Qt.curveSpinNormalized);Fi.rotation.y+=t*(2.6+f*9.5);const d=it.state==="moving"?it.spinY<-.05:Qt.curveSpinNormalized<-.05;ju.color.set(d?"#4cc9f0":"#c77dff")}if(Ms.visible=ln.visible&&s==="magic",Ms.visible&&(Ms.position.copy(it.pos),Lc.rotation.x=Math.PI*.38+Math.sin(e*2.6)*.2,Lc.rotation.y=e*2.8,wr.rotation.y=-e*3.6,wr.rotation.z=e*1.9),Qn.visible=ln.visible&&s==="wing",Qn.visible){Qn.position.copy(it.pos);const f=it.state==="moving"?18:6.5,d=it.state==="moving"?.58:.22,_=Math.sin(e*f)*d;Nr.rotation.z=-_,Fr.rotation.z=_,it.state==="moving"&&Math.hypot(it.vel.x,it.vel.z)>.2?Qn.rotation.y=Math.atan2(it.vel.x,it.vel.z):Qn.rotation.y=Ut.yaw}Oi.visible=ln.visible&&it.ballElement==="fire",Oi.visible&&(Oi.position.copy(it.pos),Oi.rotation.x=Math.PI*.4+Math.sin(e*8)*.3,Oi.rotation.y=e*6.5),Bi.visible=ln.visible&&it.ballElement==="electric",Bi.visible&&(Bi.position.copy(it.pos),Bi.rotation.x=Math.PI*.35+Math.cos(e*12)*.35,Bi.rotation.y=-e*8);const r=Sn(Et,it.pos.x,it.pos.y-_t,it.pos.z,it.openGates);if(r&&r.surf.type!=="water"&&it.state!=="hazard"&&it.state!=="sunk"){const f=Math.max(0,it.pos.y-_t-r.y);ki.visible=!0,ki.position.set(it.pos.x,r.y+.012,it.pos.z);const d=Math.max(.45,1-f*.25);ki.scale.setScalar(d),ki.material.opacity=Math.max(.15,.72-f*.22)}else ki.visible=!1;if(Mt.updateRolling(He?0:it.rollSoundSpeed,it.surfaceType),it.state==="moving"?(hn.push(it.pos.clone()),hn.length>Ic&&hn.shift(),Math.abs(it.spinY)>.25&&(Ia+=t*n,Ia>.035&&(Ia=0,Yt.emitSpinSparkle(it.pos,Math.sign(it.spinY)))),it.activeBallType==="cannon"&&(Ua+=t*n,Ua>.045&&(Ua=0,Yt.emitCannonSmoke(it.pos))),it.activeBallType==="magic"&&(Na+=t*n,Na>.04&&(Na=0,Yt.emitMagicSparkle(it.pos))),(it.ballElement==="fire"||it.ballElement==="electric")&&(ds+=t*n,ds>.035&&(ds=0,it.ballElement==="fire"?Yt.emitFireTrail(it.pos):Yt.emitElectricTrail(it.pos))),it.grounded&&it.surfaceType==="sand"&&it.rollSoundSpeed>.8&&(Da+=t*n,Da>.06&&(Da=0,Yt.emitSand(it.pos)))):it.state==="ready"&&it.ballElement==="fire"&&(ds+=t,ds>.09&&(ds=0,Yt.emitFireTrail(it.pos))),hn.length>=2){Sr.visible=!0;for(let f=0;f<Ic;f++){const d=hn[Math.min(f,hn.length-1)];pr[f*3]=d.x,pr[f*3+1]=d.y,pr[f*3+2]=d.z}cl.attributes.position.needsUpdate=!0}else Sr.visible=!1;kt==null||kt.update(it.courseTime,e,it.pos,t),kt==null||kt.syncPirates(it.pirates,e,t),ol.userData.update(e),Mr.material.uniforms.uTime.value=e;const a=re==="playing"&&!He&&!Ue&&!Ne&&!Xe&&vn.classList.contains("hidden");ni.update(t,e,{isPlaying:a});const c=ni.flashIntensity;if(Mr.material.uniforms.uFlash.value=c,eo.sun.intensity=eo.baseSunIntensity+c*2.4,eo.hemi.intensity=eo.baseHemiIntensity+c*1.3,F1.style.opacity=(c*.42).toFixed(3),Ie>0&&re==="playing"&&!He&&!Ue&&!Ne&&vn.classList.contains("hidden")&&(Ie=Math.max(0,Ie-t),Ie<=Fa&&!po&&(po=!0,ll(Et,!1)),Ie<=0&&(!Ue&&!Ne&&!Xe&&!gn&&(Qt.enabled=!0),an(),be())),Yt.update(t*n),Qt.update(e,it.pos,it.state==="ready"&&!gn&&Ie<=0,Et.cup),sd(),re==="title")Ut.targetYaw=e*.22,Ut.targetPitch=.62,Ut.targetDistance=14.5*Er(),Ut.targetLook.set(0,.2,0);else if(Ie>Fa&&((x=Et.weather)!=null&&x.lightningSpot)){const f=Et.weather.lightningSpot,d=Dc-Ie,_=Math.min(1,d/1.7),v=_*_*(3-2*_),y=Math.max(0,Math.min(1,(d-1.7)/(Dc-Fa-1.7))),T=Et.camera.yaw,A=1.18,C=.52;Ut.targetYaw=d<=1.7?T+(A-T)*v:A+(C-A)*y,Ut.targetPitch=.58+(.4-.58)*v,Ut.targetDistance=(15.5+(11.6-15.5)*v)*Er(),Ut.targetLook.set(Et.tee.x+(f.x-Et.tee.x)*v,Et.tee.y+.2+(f.y+.85-(Et.tee.y+.2))*v,Et.tee.z+(f.z-Et.tee.z)*v)}else if(it.isSlowMo)Ut.targetLook.set((it.pos.x+Et.cup.x)*.5,Et.cup.y+.15,(it.pos.z+Et.cup.z)*.5);else if(it.state==="moving"||it.state==="thrown")Ut.targetLook.lerp(new L(it.pos.x,Math.max(0,it.pos.y),it.pos.z),Math.min(1,t*4.5));else if(it.state==="ready"){const f=it.pos.x*.72+Et.cup.x*.28,d=it.pos.z*.72+Et.cup.z*.28;Ut.targetLook.lerp(new L(f,Math.max(0,it.pos.y)+.1,d),Math.min(1,t*3.5))}const l=1-Math.exp(-7.5*t);Ut.yaw+=(Ut.targetYaw-Ut.yaw)*l;const u=it.isSlowMo?Math.min(Ut.targetPitch,.48):Ut.targetPitch,h=it.isSlowMo?Math.min(Ut.targetDistance,7.6):Ut.targetDistance;Ut.pitch+=(u-Ut.pitch)*l,Ut.distance+=(h-Ut.distance)*l,Ut.currentLook.lerp(Ut.targetLook,l);let p=0,g=0;ae>.002&&(p=(Math.random()-.5)*ae,g=(Math.random()-.5)*ae,ae*=Math.exp(-14*t));const m=Math.cos(Ut.pitch)*Ut.distance;_s.position.set(Ut.currentLook.x+Math.sin(Ut.yaw)*m+p,Ut.currentLook.y+Math.sin(Ut.pitch)*Ut.distance+g,Ut.currentLook.z+Math.cos(Ut.yaw)*m),_s.lookAt(Ut.currentLook),ri.render(Be,_s)}requestAnimationFrame(gd);window.__fingerGolf={getState:()=>{var i;return{mode:re,totalHoles:pe.length,totalPar:tl,holeId:Et.id,holeName:Et.name,par:Et.par,strokes:De,ballState:it.state,ballPos:{x:it.pos.x,y:it.pos.y,z:it.pos.z},teePos:Et.tee,cupPos:Et.cup,cupRevealed:it.cupRevealed,cupSealed:it.cupSealed,ballElement:it.ballElement,openGates:Array.from(it.openGates),activatedNodes:Array.from(it.activatedNodes),frozenMovers:Array.from(it.frozenMovers),crystalState:it.crystalState,bellProgress:it.bellProgress,collectedGems:Array.from(it.collectedGems),totalGems:((i=Et.gems)==null?void 0:i.length)||0,slowMo:it.isSlowMo,specialBalls:{...Je},armedBall:ve,activeBallType:it.activeBallType,isUnlockModalOpen:Xe,destroyedBumpers:Array.from(it.destroyedBumpers),destroyedMovers:Array.from(it.destroyedMovers),weather:ni.getState(),maxUnlockedHoleIdx:To()}},loadHole:i=>oi(i,{allowLocked:!0}),armBall:i=>Fs(i),setCurveSpin:i=>{Hn.value=String(i),Us()},strikeDirect:(i,t,e=null,n=null)=>{re!=="playing"&&oi(Le);const s=n||ve||"standard",o=e!==null?e:s==="curve"?Qt.getActiveSpinY():0;it.strike(i,t,o,0,De+1,s)&&((s==="curve"||s==="cannon"||s==="magic")&&(Je[s]="active",xn=!1),De+=1,Br(),be())}};
