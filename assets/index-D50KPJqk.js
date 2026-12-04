(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="174",Xu=0,nl=1,qu=2,bh=1,Th=2,Zn=3,yi=0,Qe=1,de=2,di=0,ls=1,il=2,sl=3,ol=4,Yu=5,Ri=100,Zu=101,Ku=102,$u=103,Ju=104,ju=200,Qu=201,td=202,ed=203,wa=204,Sa=205,nd=206,id=207,sd=208,od=209,rd=210,ad=211,cd=212,ld=213,hd=214,ba=0,Ta=1,Ea=2,ps=3,Aa=4,Ca=5,za=6,Ra=7,Eh=0,ud=1,dd=2,fi=0,fd=1,pd=2,md=3,Ah=4,gd=5,xd=6,yd=7,Ch=300,ms=301,gs=302,Pa=303,La=304,xr=306,cn=1e3,ui=1001,Ia=1002,Rn=1003,vd=1004,vo=1005,Un=1006,Pr=1007,Ni=1008,ei=1009,zh=1010,Rh=1011,Js=1012,vc=1013,Fi=1014,Jn=1015,ao=1016,_c=1017,Mc=1018,xs=1020,Ph=35902,Lh=1021,Ih=1022,Cn=1023,Dh=1024,Uh=1025,hs=1026,ys=1027,Nh=1028,wc=1029,Fh=1030,Sc=1031,bc=1033,$o=33776,Jo=33777,jo=33778,Qo=33779,Da=35840,Ua=35841,Na=35842,Fa=35843,Oa=36196,Ba=37492,ka=37496,Ga=37808,Va=37809,Ha=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ka=37816,$a=37817,Ja=37818,ja=37819,Qa=37820,tc=37821,tr=36492,ec=36494,nc=36495,Oh=36283,ic=36284,sc=36285,oc=36286,_d=3200,Md=3201,Bh=0,wd=1,hi="",Ce="srgb",vs="srgb-linear",sr="linear",ye="srgb",Vi=7680,rl=519,Sd=512,bd=513,Td=514,kh=515,Ed=516,Ad=517,Cd=518,zd=519,al=35044,cl="300 es",jn=2e3,or=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ll=1234567;const Ys=Math.PI/180,js=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Tc(i,t){return(i%t+t)%t}function Rd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pd(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Ld(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Id(i,t=1){return t-Math.abs(Tc(i,t*2)-t)}function Dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(ll=i);let t=ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(i){return i*Ys}function Gd(i){return i*js}function Vd(i){return(i&i-1)===0&&i!==0}function Hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),u=r((t-n)/2),g=o((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*g,a*l);break;case"YXY":i.set(c*g,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*g,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const rc={DEG2RAD:Ys,RAD2DEG:js,generateUUID:ki,clamp:se,euclideanModulo:Tc,mapLinear:Rd,inverseLerp:Pd,lerp:Zs,damp:Ld,pingpong:Id,smoothstep:Dd,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:kd,radToDeg:Gd,isPowerOfTwo:Vd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:Je,denormalize:os};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,s,o,r,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],g=n[5],m=n[8],x=s[0],f=s[3],p=s[6],_=s[1],v=s[4],y=s[7],A=s[2],C=s[5],z=s[8];return o[0]=r*x+a*_+c*A,o[3]=r*f+a*v+c*C,o[6]=r*p+a*y+c*z,o[1]=l*x+h*_+d*A,o[4]=l*f+h*v+d*C,o[7]=l*p+h*y+d*z,o[2]=u*x+g*_+m*A,o[5]=u*f+g*v+m*C,o[8]=u*p+g*y+m*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,u=a*c-h*o,g=l*o-r*c,m=e*d+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lr=new te;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){const i=rr("canvas");return i.style.display="block",i}const hl={};function Ai(i){i in hl||(hl[i]=!0,console.warn(i))}function Yd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Zd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ul=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){const i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ye&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?sr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}const ue=$d();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=rr("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ti(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jd=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ir(s[r].image)):o.push(Ir(s[r]))}else o=Ir(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ir(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qd=0;class tn extends ws{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=ui,s=ui,o=Un,r=Ni,a=Cn,c=ei,l=tn.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ki(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ch;tn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],g=c[5],m=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(g+1)/2,A=(p+1)/2,C=(h+u)/4,z=(d+x)/4,P=(m+f)/4;return v>y&&v>A?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=C/n,o=z/n):y>A?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=P/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=z/o,s=P/o),this.set(n,s,o,e),this}let _=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tf extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ec(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends tf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=o[r+0],g=o[r+1],m=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=g,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==g||h!==m){let f=1-a;const p=c*u+l*g+h*m+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),C=Math.atan2(A,p*_);f=Math.sin(f*C)/A,a=Math.sin(a*C)/A}const y=a*_;if(c=c*f+u*y,l=l*f+g*y,h=h*f+m*y,d=d*f+x*y,f===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],u=o[r+1],g=o[r+2],m=o[r+3];return t[e]=a*m+h*d+c*g-l*u,t[e+1]=c*m+h*u+l*d-a*g,t[e+2]=l*m+h*g+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),u=c(n/2),g=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=u*h*d+l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d-u*g*m;break;case"YXZ":this._x=u*h*d+l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d+u*g*m;break;case"ZXY":this._x=u*h*d-l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d-u*g*m;break;case"ZYX":this._x=u*h*d-l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d+u*g*m;break;case"YZX":this._x=u*h*d+l*g*m,this._y=l*g*d+u*h*m,this._z=l*h*m-u*g*d,this._w=l*h*d-u*g*m;break;case"XZY":this._x=u*h*d-l*g*m,this._y=l*g*d-u*h*m,this._z=l*h*m+u*g*d,this._w=l*h*d+u*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(o-l)*g,this._z=(r-s)*g}else if(n>a&&n>d){const g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(o+l)/g}else if(a>d){const g=2*Math.sqrt(1+a-n-d);this._w=(o-l)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(c+h)/g}else{const g=2*Math.sqrt(1+d-n-a);this._w=(r-s)/g,this._x=(o+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const g=1-e;return this._w=g*r+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new I,fl=new pi;class co{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bn):bn.fromBufferAttribute(o,r),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Mo.subVectors(this.max,Ps),Wi.subVectors(t.a,Ps),Xi.subVectors(t.b,Ps),qi.subVectors(t.c,Ps),si.subVectors(Xi,Wi),oi.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-si.z,si.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,si.z,0,-si.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-si.y,si.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!Ur(e,Wi,Xi,qi,Mo)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,Wi,Xi,qi,Mo))?!1:(wo.crossVectors(si,oi),e=[wo.x,wo.y,wo.z],Ur(e,Wi,Xi,qi,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,_o=new co,Wi=new I,Xi=new I,qi=new I,si=new I,oi=new I,Mi=new I,Ps=new I,Mo=new I,wo=new I,wi=new I;function Ur(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){wi.fromArray(i,o);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const nf=new co,Ls=new I,Nr=new I;class yr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Nr)),this.expandByPoint(Ls.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new I,Fr=new I,So=new I,ri=new I,Or=new I,bo=new I,Br=new I;class Hh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fr.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Fr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(So),a=ri.dot(this.direction),c=-ri.dot(So),l=ri.lengthSq(),h=Math.abs(1-r*r);let d,u,g,m;if(h>0)if(d=r*c-a,u=r*a-c,m=o*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,g=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;else u=-o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-c),o),g=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-o,-c),o),g=u*(u+2*c)+l):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-c),o),g=-d*d+u*(u+2*c)+l);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),g=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fr).addScaledVector(So,u),g}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,o){Or.subVectors(e,t),bo.subVectors(n,t),Br.crossVectors(Or,bo);let r=this.direction.dot(Br),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ri.subVectors(this.origin,t);const c=a*this.direction.dot(bo.crossVectors(ri,bo));if(c<0)return null;const l=a*this.direction.dot(Or.cross(ri));if(l<0||c+l>r)return null;const h=-a*ri.dot(Br);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f)}set(t,e,n,s,o,r,a,c,l,h,d,u,g,m,x,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=g,p[7]=m,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),o=1/Yi.setFromMatrixColumn(t,1).length(),r=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,g=r*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+g*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,g=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-g,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=g*a-m,e[6]=x+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,g=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-r*d,e[8]=m+g*a,e[1]=g+m*a,e[5]=r*h,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,g=r*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-g,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=g*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+g,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=r*c,g=r*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=r*h,e[9]=g*d-m,e[2]=m*d-g,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,of)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ai.crossVectors(n,hn),ai.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ai.crossVectors(n,hn)),ai.normalize(),To.crossVectors(hn,ai),s[0]=ai.x,s[4]=To.x,s[8]=hn.x,s[1]=ai.y,s[5]=To.y,s[9]=hn.y,s[2]=ai.z,s[6]=To.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],g=n[13],m=n[2],x=n[6],f=n[10],p=n[14],_=n[3],v=n[7],y=n[11],A=n[15],C=s[0],z=s[4],P=s[8],w=s[12],M=s[1],E=s[5],N=s[9],U=s[13],G=s[2],W=s[6],q=s[10],$=s[14],F=s[3],B=s[7],Y=s[11],nt=s[15];return o[0]=r*C+a*M+c*G+l*F,o[4]=r*z+a*E+c*W+l*B,o[8]=r*P+a*N+c*q+l*Y,o[12]=r*w+a*U+c*$+l*nt,o[1]=h*C+d*M+u*G+g*F,o[5]=h*z+d*E+u*W+g*B,o[9]=h*P+d*N+u*q+g*Y,o[13]=h*w+d*U+u*$+g*nt,o[2]=m*C+x*M+f*G+p*F,o[6]=m*z+x*E+f*W+p*B,o[10]=m*P+x*N+f*q+p*Y,o[14]=m*w+x*U+f*$+p*nt,o[3]=_*C+v*M+y*G+A*F,o[7]=_*z+v*E+y*W+A*B,o[11]=_*P+v*N+y*q+A*Y,o[15]=_*w+v*U+y*$+A*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],g=t[14],m=t[3],x=t[7],f=t[11],p=t[15];return m*(+o*c*d-s*l*d-o*a*u+n*l*u+s*a*g-n*c*g)+x*(+e*c*g-e*l*u+o*r*u-s*r*g+s*l*h-o*c*h)+f*(+e*l*d-e*a*g-o*r*d+n*r*g+o*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*r*d-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],g=t[11],m=t[12],x=t[13],f=t[14],p=t[15],_=d*f*l-x*u*l+x*c*g-a*f*g-d*c*p+a*u*p,v=m*u*l-h*f*l-m*c*g+r*f*g+h*c*p-r*u*p,y=h*x*l-m*d*l+m*a*g-r*x*g-h*a*p+r*d*p,A=m*d*c-h*x*c-m*a*u+r*x*u+h*a*f-r*d*f,C=e*_+n*v+s*y+o*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/C;return t[0]=_*z,t[1]=(x*u*o-d*f*o-x*s*g+n*f*g+d*s*p-n*u*p)*z,t[2]=(a*f*o-x*c*o+x*s*l-n*f*l-a*s*p+n*c*p)*z,t[3]=(d*c*o-a*u*o-d*s*l+n*u*l+a*s*g-n*c*g)*z,t[4]=v*z,t[5]=(h*f*o-m*u*o+m*s*g-e*f*g-h*s*p+e*u*p)*z,t[6]=(m*c*o-r*f*o-m*s*l+e*f*l+r*s*p-e*c*p)*z,t[7]=(r*u*o-h*c*o+h*s*l-e*u*l-r*s*g+e*c*g)*z,t[8]=y*z,t[9]=(m*d*o-h*x*o-m*n*g+e*x*g+h*n*p-e*d*p)*z,t[10]=(r*x*o-m*a*o+m*n*l-e*x*l-r*n*p+e*a*p)*z,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*g-e*a*g)*z,t[12]=A*z,t[13]=(h*x*s-m*d*s+m*n*u-e*x*u-h*n*f+e*d*f)*z,t[14]=(m*a*s-r*x*s-m*n*c+e*x*c+r*n*f-e*a*f)*z,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*u+e*a*u)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,u=o*l,g=o*h,m=o*d,x=r*h,f=r*d,p=a*d,_=c*l,v=c*h,y=c*d,A=n.x,C=n.y,z=n.z;return s[0]=(1-(x+p))*A,s[1]=(g+y)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(g-y)*C,s[5]=(1-(u+p))*C,s[6]=(f+_)*C,s[7]=0,s[8]=(m+v)*z,s[9]=(f-_)*z,s[10]=(1-(u+x))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Yi.set(s[0],s[1],s[2]).length();const r=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const l=1/o,h=1/r,d=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=jn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let g,m;if(a===jn)g=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===or)g=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=jn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),u=(e+t)*l,g=(n+s)*h;let m,x;if(a===jn)m=(r+o)*d,x=-2*d;else if(a===or)m=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new I,Tn=new Se,sf=new I(0,0,0),of=new I(1,1,1),ai=new I,To=new I,hn=new I,pl=new Se,ml=new pi;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rf=0;const gl=new I,Zi=new pi,Xn=new Se,Eo=new I,Is=new I,af=new I,cf=new pi,xl=new I(1,0,0),yl=new I(0,1,0),vl=new I(0,0,1),_l={type:"added"},lf={type:"removed"},Ki={type:"childadded",child:null},kr={type:"childremoved",child:null};class ke extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new I,e=new On,n=new pi,s=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new te}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(xl,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(vl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xl,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Is,Eo,this.up):Xn.lookAt(Eo,Is,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),g=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new I(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new I,qn=new I,Gr=new I,Yn=new I,$i=new I,Ji=new I,Ml=new I,Vr=new I,Hr=new I,Wr=new I,Xr=new ve,qr=new ve,Yr=new ve;class An{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){En.subVectors(s,e),qn.subVectors(n,e),Gr.subVectors(t,e);const r=En.dot(En),a=En.dot(qn),c=En.dot(Gr),l=qn.dot(qn),h=qn.dot(Gr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,g=(l*c-a*h)*u,m=(r*h-a*c)*u;return o.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Yn.x),c.addScaledVector(r,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Xr.setScalar(0),qr.setScalar(0),Yr.setScalar(0),Xr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xr,o.x),r.addScaledVector(qr,o.y),r.addScaledVector(Yr,o.z),r}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),qn.subVectors(t,e),En.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;$i.subVectors(s,n),Ji.subVectors(o,n),Vr.subVectors(t,n);const c=$i.dot(Vr),l=Ji.dot(Vr);if(c<=0&&l<=0)return e.copy(n);Hr.subVectors(t,s);const h=$i.dot(Hr),d=Ji.dot(Hr);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector($i,r);Wr.subVectors(t,o);const g=$i.dot(Wr),m=Ji.dot(Wr);if(m>=0&&g<=m)return e.copy(o);const x=g*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ji,a);const f=h*m-g*d;if(f<=0&&d-h>=0&&g-m>=0)return Ml.subVectors(o,s),a=(d-h)/(d-h+(g-m)),e.copy(s).addScaledVector(Ml,a);const p=1/(f+x+u);return r=x*p,a=u*p,e.copy(n).addScaledVector($i,r).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Tc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Zr(r,o,t+1/3),this.g=Zr(r,o,t),this.b=Zr(r,o,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ue.fromWorkingColorSpace(Xe.copy(this),t),Math.round(se(Xe.r*255,0,255))*65536+Math.round(se(Xe.g*255,0,255))*256+Math.round(se(Xe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,o=Xe.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ce){ue.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ao);const n=Zs(ci.h,Ao.h,e),s=Zs(ci.s,Ao.s,e),o=Zs(ci.l,Ao.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Gt;Gt.NAMES=Xh;let hf=0;class Ss extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ls,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Sa,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jt extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new I,Co=new yt;let uf=0;class vn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),o=Je(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}}class qh extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yh extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let df=0;const xn=new Se,Kr=new ke,ji=new I,un=new co,Ds=new co,Be=new I;class Ge extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Yh:qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new te().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Kr.lookAt(t),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];un.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(un.min,Ds.min),un.expandByPoint(Be),Be.addVectors(un.max,Ds.max),un.expandByPoint(Be)):(un.expandByPoint(Ds.min),un.expandByPoint(Ds.max))}un.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Be.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(ji.fromBufferAttribute(t,l),Be.add(ji)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;const l=new I,h=new I,d=new I,u=new yt,g=new yt,m=new yt,x=new I,f=new I;function p(P,w,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),u.fromBufferAttribute(o,P),g.fromBufferAttribute(o,w),m.fromBufferAttribute(o,M),h.sub(l),d.sub(l),g.sub(u),m.sub(u);const E=1/(g.x*m.y-m.x*g.y);isFinite(E)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(E),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(E),a[P].add(x),a[w].add(x),a[M].add(x),c[P].add(f),c[w].add(f),c[M].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,w=_.length;P<w;++P){const M=_[P],E=M.start,N=M.count;for(let U=E,G=E+N;U<G;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new I,y=new I,A=new I,C=new I;function z(P){A.fromBufferAttribute(s,P),C.copy(A);const w=a[P];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),y.crossVectors(C,w);const E=y.dot(c[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,E)}for(let P=0,w=_.length;P<w;++P){const M=_[P],E=M.start,N=M.count;for(let U=E,G=E+N;U<G;U+=3)z(t.getX(U+0)),z(t.getX(U+1)),z(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const s=new I,o=new I,r=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,g=t.count;u<g;u+=3){const m=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let g=0,m=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[g++]}return new vn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new Se,Si=new Hh,zo=new yr,Sl=new I,Ro=new I,Po=new I,Lo=new I,$r=new I,Io=new I,bl=new I,Do=new I;class D extends ke{constructor(t=new Ge,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Io.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&($r.fromBufferAttribute(d,t),r?Io.addScaledVector($r,h):Io.addScaledVector($r.sub(e),h))}e.add(Io)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(o),Si.copy(t.ray).recast(t.near),!(zo.containsPoint(Si.origin)===!1&&(Si.intersectSphere(zo,Sl)===null||Si.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(wl.copy(o).invert(),Si.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,g=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const f=u[m],p=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,A=v;y<A;y+=3){const C=a.getX(y),z=a.getX(y+1),P=a.getX(y+2);s=Uo(this,p,t,n,l,h,d,C,z,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let f=m,p=x;f<p;f+=3){const _=a.getX(f),v=a.getX(f+1),y=a.getX(f+2);s=Uo(this,r,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const f=u[m],p=r[f.materialIndex],_=Math.max(f.start,g.start),v=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,A=v;y<A;y+=3){const C=y,z=y+1,P=y+2;s=Uo(this,p,t,n,l,h,d,C,z,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let f=m,p=x;f<p;f+=3){const _=f,v=f+1,y=f+2;s=Uo(this,r,t,n,l,h,d,_,v,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function ff(i,t,e,n,s,o,r,a){let c;if(t.side===Qe?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===yi,a),c===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:i}}function Uo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ro),i.getVertexPosition(c,Po),i.getVertexPosition(l,Lo);const h=ff(i,t,e,n,Ro,Po,Lo,bl);if(h){const d=new I;An.getBarycoord(bl,Ro,Po,Lo,d),s&&(h.uv=An.getInterpolatedAttribute(s,a,c,l,d,new yt)),o&&(h.uv1=An.getInterpolatedAttribute(o,a,c,l,d,new yt)),r&&(h.normal=An.getInterpolatedAttribute(r,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};An.getNormal(Ro,Po,Lo,u.normal),h.face=u,h.barycoord=d}return h}class Bt extends Ge{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,g=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function m(x,f,p,_,v,y,A,C,z,P,w){const M=y/z,E=A/P,N=y/2,U=A/2,G=C/2,W=z+1,q=P+1;let $=0,F=0;const B=new I;for(let Y=0;Y<q;Y++){const nt=Y*E-U;for(let pt=0;pt<W;pt++){const et=pt*M-N;B[x]=et*_,B[f]=nt*v,B[p]=G,l.push(B.x,B.y,B.z),B[x]=0,B[f]=0,B[p]=C>0?1:-1,h.push(B.x,B.y,B.z),d.push(pt/z),d.push(1-Y/P),$+=1}}for(let Y=0;Y<P;Y++)for(let nt=0;nt<z;nt++){const pt=u+nt+W*Y,et=u+nt+W*(Y+1),H=u+(nt+1)+W*(Y+1),ot=u+(nt+1)+W*Y;c.push(pt,et,ot),c.push(et,H,ot),F+=6}a.addGroup(g,F,w),g+=F,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const mf={clone:_s,merge:je};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new I,Tl=new yt,El=new yt;class dn extends Kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,El),e.subVectors(El,Tl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class yf extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Qi,ts,t,e);s.layers=this.layers,this.add(s);const o=new dn(Qi,ts,t,e);o.layers=this.layers,this.add(o);const r=new dn(Qi,ts,t,e);r.layers=this.layers,this.add(r);const a=new dn(Qi,ts,t,e);a.layers=this.layers,this.add(a);const c=new dn(Qi,ts,t,e);c.layers=this.layers,this.add(c);const l=new dn(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class $h extends tn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vf extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),o=new Bn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:di});o.uniforms.tEquirect.value=e;const r=new D(s,o),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Un),new yf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Mt extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,m=.005;l.inputState.pinching&&u>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ac{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mf extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const jr=new I,wf=new I,Sf=new te;class Ci{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=jr.subVectors(n,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sf.getNormalMatrix(t),s=this.coplanarPoint(jr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new yr,No=new I;class Cc{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,o=new Ci,r=new Ci){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],g=s[8],m=s[9],x=s[10],f=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-o,u-l,f-g,y-p).normalize(),n[1].setComponents(c+o,u+l,f+g,y+p).normalize(),n[2].setComponents(c+r,u+h,f+m,y+_).normalize(),n[3].setComponents(c-r,u-h,f-m,y-_).normalize(),n[4].setComponents(c-a,u-d,f-x,y-v).normalize(),e===jn)n[5].setComponents(c+a,u+d,f+x,y+v).normalize();else if(e===or)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zc extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ar=new I,cr=new I,Al=new Se,Us=new Hh,Fo=new yr,Qr=new I,Cl=new I;class Jh extends ke{constructor(t=new Ge,e=new zc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)ar.fromBufferAttribute(e,s-1),cr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ar.distanceTo(cr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=o,t.ray.intersectsSphere(Fo)===!1)return;Al.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Al);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const g=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const p=h.getX(x),_=h.getX(x+1),v=Oo(this,t,Us,c,p,_,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(m-1),f=h.getX(g),p=Oo(this,t,Us,c,x,f,m-1);p&&e.push(p)}}else{const g=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=g,f=m-1;x<f;x+=l){const p=Oo(this,t,Us,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Oo(this,t,Us,c,m-1,g,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Oo(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(ar.fromBufferAttribute(a,s),cr.fromBufferAttribute(a,o),e.distanceSqToSegment(ar,cr,Qr,Cl)>n)return;Qr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Qr);if(!(l<t.near||l>t.far))return{distance:l,point:Cl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const zl=new I,Rl=new I;class bf extends Jh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)zl.fromBufferAttribute(e,s),Rl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zl.distanceTo(Rl);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pn extends tn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jh extends tn{constructor(t,e,n,s,o,r,a,c,l,h=hs){if(h!==hs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hs&&(n=Fi),n===void 0&&h===ys&&(n=xs),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,g=(r-h)/u;return(s+g)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new yt:new I);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],o=[],r=[],a=new I,c=new Se;for(let g=0;g<=t;g++){const m=g/t;s[g]=this.getTangentAt(m,new I)}o[0]=new I,r[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let g=1;g<=t;g++){if(o[g]=o[g-1].clone(),r[g]=r[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(se(s[g-1].dot(s[g]),-1,1));o[g].applyMatrix4(c.makeRotationAxis(a,m))}r[g].crossVectors(s[g],o[g])}if(e===!0){let g=Math.acos(se(o[0].dot(o[t]),-1,1));g/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(g=-g);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],g*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Rc extends Gn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,g=l-this.aY;c=u*h-g*d+this.aX,l=u*d+g*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Tf extends Rc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,g=(a-r)/h-(c-r)/(h+d)+(c-a)/d;u*=h,g*=h,s(r,a,u,g)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Bo=new I,ta=new Pc,ea=new Pc,na=new Pc;class Ef extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);const d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Bo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(u),g),f=Math.pow(u.distanceToSquared(h),g);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),ta.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,f),ea.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,f),na.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,f)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),ea.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),na.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ta.calc(c),ea.calc(c),na.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Af(i,t){const e=1-i;return e*e*t}function Cf(i,t){return 2*(1-i)*i*t}function zf(i,t){return i*i*t}function Ks(i,t,e,n){return Af(i,t)+Cf(i,e)+zf(i,n)}function Rf(i,t){const e=1-i;return e*e*e*t}function Pf(i,t){const e=1-i;return 3*e*e*i*t}function Lf(i,t){return 3*(1-i)*i*i*t}function If(i,t){return i*i*i*t}function $s(i,t,e,n,s){return Rf(i,t)+Pf(i,e)+Lf(i,n)+If(i,s)}class Qh extends Gn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set($s(t,s.x,o.x,r.x,a.x),$s(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Df extends Gn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set($s(t,s.x,o.x,r.x,a.x),$s(t,s.y,o.y,r.y,a.y),$s(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tu extends Gn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends Gn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Gn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ks(t,s.x,o.x,r.x),Ks(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nf extends Gn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ks(t,s.x,o.x,r.x),Ks(t,s.y,o.y,r.y),Ks(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Pl(a,c.x,l.x,h.x,d.x),Pl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var ac=Object.freeze({__proto__:null,ArcCurve:Tf,CatmullRomCurve3:Ef,CubicBezierCurve:Qh,CubicBezierCurve3:Df,EllipseCurve:Rc,LineCurve:tu,LineCurve3:Uf,QuadraticBezierCurve:eu,QuadraticBezierCurve3:Nf,SplineCurve:nu});class Ff extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this}}class lr extends Ff{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tu(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new eu(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Qh(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Rc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fn extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new I,h=new yt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const g=n+d/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends Ge{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],u=[],g=[];let m=0;const x=[],f=n/2;let p=0;_(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(g,2));function _(){const y=new I,A=new I;let C=0;const z=(e-t)/n;for(let P=0;P<=o;P++){const w=[],M=P/o,E=M*(e-t)+t;for(let N=0;N<=s;N++){const U=N/s,G=U*c+a,W=Math.sin(G),q=Math.cos(G);A.x=E*W,A.y=-M*n+f,A.z=E*q,d.push(A.x,A.y,A.z),y.set(W,z,q).normalize(),u.push(y.x,y.y,y.z),g.push(U,1-M),w.push(m++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<o;w++){const M=x[w][P],E=x[w+1][P],N=x[w+1][P+1],U=x[w][P+1];(t>0||w!==0)&&(h.push(M,E,U),C+=3),(e>0||w!==o-1)&&(h.push(E,N,U),C+=3)}l.addGroup(p,C,0),p+=C}function v(y){const A=m,C=new yt,z=new I;let P=0;const w=y===!0?t:e,M=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*M,0),u.push(0,M,0),g.push(.5,.5),m++;const E=m;for(let N=0;N<=s;N++){const G=N/s*c+a,W=Math.cos(G),q=Math.sin(G);z.x=w*q,z.y=f*M,z.z=w*W,d.push(z.x,z.y,z.z),u.push(0,M,0),C.x=W*.5+.5,C.y=q*.5*M+.5,g.push(C.x,C.y),m++}for(let N=0;N<s;N++){const U=A+N,G=E+N;y===!0?h.push(G,G+1,U):h.push(G+1,G,U),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends Vt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lo extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(o.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new I,y=new I,A=new I;for(let C=0;C<e.length;C+=3)g(e[C+0],v),g(e[C+1],y),g(e[C+2],A),c(v,y,A,_)}function c(_,v,y,A){const C=A+1,z=[];for(let P=0;P<=C;P++){z[P]=[];const w=_.clone().lerp(y,P/C),M=v.clone().lerp(y,P/C),E=C-P;for(let N=0;N<=E;N++)N===0&&P===C?z[P][N]=w:z[P][N]=w.clone().lerp(M,N/E)}for(let P=0;P<C;P++)for(let w=0;w<2*(C-P)-1;w++){const M=Math.floor(w/2);w%2===0?(u(z[P][M+1]),u(z[P+1][M]),u(z[P][M])):(u(z[P][M+1]),u(z[P+1][M+1]),u(z[P+1][M]))}}function l(_){const v=new I;for(let y=0;y<o.length;y+=3)v.x=o[y+0],v.y=o[y+1],v.z=o[y+2],v.normalize().multiplyScalar(_),o[y+0]=v.x,o[y+1]=v.y,o[y+2]=v.z}function h(){const _=new I;for(let v=0;v<o.length;v+=3){_.x=o[v+0],_.y=o[v+1],_.z=o[v+2];const y=f(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;r.push(y,1-A)}m(),d()}function d(){for(let _=0;_<r.length;_+=6){const v=r[_+0],y=r[_+2],A=r[_+4],C=Math.max(v,y,A),z=Math.min(v,y,A);C>.9&&z<.1&&(v<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),A<.2&&(r[_+4]+=1))}}function u(_){o.push(_.x,_.y,_.z)}function g(_,v){const y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){const _=new I,v=new I,y=new I,A=new I,C=new yt,z=new yt,P=new yt;for(let w=0,M=0;w<o.length;w+=9,M+=6){_.set(o[w+0],o[w+1],o[w+2]),v.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),C.set(r[M+0],r[M+1]),z.set(r[M+2],r[M+3]),P.set(r[M+4],r[M+5]),A.copy(_).add(v).add(y).divideScalar(3);const E=f(A);x(C,M+0,_,E),x(z,M+2,v,E),x(P,M+4,y,E)}}function x(_,v,y,A){A<0&&_.x===1&&(r[v]=_.x-1),y.x===0&&y.z===0&&(r[v]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.vertices,t.indices,t.radius,t.details)}}class bs extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bs(t.radius,t.detail)}}class Ts extends lr{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new lr().fromJSON(s))}return this}}class Of{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=iu(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,d,u,g,m;if(s&&(r=Hf(t,e,r,n)),t.length>80*n){c=h=t[0],l=d=t[1];for(let x=n;x<o;x+=n)u=t[x],g=t[x+1],u<c&&(c=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g);m=Math.max(h-c,d-l),m=m!==0?32767/m:0}return Qs(r,a,n,c,l,m,0),a}}function iu(i,t,e,n,s){let o,r;if(s===tp(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Ll(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Ll(o,i[o],i[o+1],r);return r&&vr(r,r.next)&&(eo(r),r=r.next),r}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Te(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qs(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Zf(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?kf(i,n,s,o):Bf(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Gf(Bi(i),t,e),Qs(i,t,e,n,s,o,2)):r===2&&Vf(i,t,e,n,s,o):Qs(Bi(i),t,e,n,s,o,1);break}}}function Bf(i){const t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,g=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=g&&as(s,a,o,c,r,l,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kf(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Te(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,d=o.y,u=r.y,g=a<c?a<l?a:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,x=a>c?a>l?a:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,p=cc(g,m,t,e,n),_=cc(x,f,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&as(a,h,c,d,l,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&as(a,h,c,d,l,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=g&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==r&&as(a,h,c,d,l,u,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=g&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==r&&as(a,h,c,d,l,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gf(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!vr(s,o)&&su(s,n,n.next,o)&&to(s,o)&&to(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),eo(n),eo(n.next),n=i=o),n=n.next}while(n!==i);return Bi(n)}function Vf(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Jf(r,a)){let c=ou(r,a);r=Bi(r,r.next),c=Bi(c,c.next),Qs(r,t,e,n,s,o,0),Qs(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Hf(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=iu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push($f(l));for(s.sort(Wf),o=0;o<s.length;o++)e=Xf(s[o],e);return e}function Wf(i,t){return i.x-t.x}function Xf(i,t){const e=qf(i,t);if(!e)return t;const n=ou(e,i);return Bi(n,n.next),Bi(e,e.next)}function qf(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&as(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),to(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Yf(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Yf(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Zf(i,t,e,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kf(s)}function Kf(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $f(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function as(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Jf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jf(i,t)&&(to(i,t)&&to(t,i)&&Qf(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||vr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function su(i,t,e,n){const s=Go(Te(i,t,e)),o=Go(Te(i,t,n)),r=Go(Te(e,n,i)),a=Go(Te(e,n,t));return!!(s!==o&&r!==a||s===0&&ko(i,e,t)||o===0&&ko(i,n,t)||r===0&&ko(e,i,n)||a===0&&ko(e,t,n))}function ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Go(i){return i>0?1:i<0?-1:0}function jf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&su(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Qf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ou(i,t){const e=new lc(i.i,i.x,i.y),n=new lc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ll(i,t,e,n){const s=new lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tp(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class mi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Il(t),Dl(n,t);let r=t.length;e.forEach(Il);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Dl(n,e[c]);const a=Of.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Il(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ho extends Ge{constructor(t=new Ts([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:g-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ep;let v,y=!1,A,C,z,P;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,A=p.computeFrenetFrames(h,!1),C=new I,z=new I,P=new I),u||(f=0,g=0,m=0,x=0);const w=a.extractPoints(l);let M=w.shape;const E=w.holes;if(!mi.isClockWise(M)){M=M.reverse();for(let ht=0,L=E.length;ht<L;ht++){const b=E[ht];mi.isClockWise(b)&&(E[ht]=b.reverse())}}const U=mi.triangulateShape(M,E),G=M;for(let ht=0,L=E.length;ht<L;ht++){const b=E[ht];M=M.concat(b)}function W(ht,L,b){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(L,b)}const q=M.length,$=U.length;function F(ht,L,b){let ct,tt,_t;const J=ht.x-L.x,Q=ht.y-L.y,ft=b.x-ht.x,R=b.y-ht.y,S=J*J+Q*Q,X=J*R-Q*ft;if(Math.abs(X)>Number.EPSILON){const st=Math.sqrt(S),ut=Math.sqrt(ft*ft+R*R),rt=L.x-Q/st,kt=L.y+J/st,Tt=b.x-R/ut,Rt=b.y+ft/ut,oe=((Tt-rt)*R-(Rt-kt)*ft)/(J*R-Q*ft);ct=rt+J*oe-ht.x,tt=kt+Q*oe-ht.y;const xt=ct*ct+tt*tt;if(xt<=2)return new yt(ct,tt);_t=Math.sqrt(xt/2)}else{let st=!1;J>Number.EPSILON?ft>Number.EPSILON&&(st=!0):J<-Number.EPSILON?ft<-Number.EPSILON&&(st=!0):Math.sign(Q)===Math.sign(R)&&(st=!0),st?(ct=-Q,tt=J,_t=Math.sqrt(S)):(ct=J,tt=Q,_t=Math.sqrt(S/2))}return new yt(ct/_t,tt/_t)}const B=[];for(let ht=0,L=G.length,b=L-1,ct=ht+1;ht<L;ht++,b++,ct++)b===L&&(b=0),ct===L&&(ct=0),B[ht]=F(G[ht],G[b],G[ct]);const Y=[];let nt,pt=B.concat();for(let ht=0,L=E.length;ht<L;ht++){const b=E[ht];nt=[];for(let ct=0,tt=b.length,_t=tt-1,J=ct+1;ct<tt;ct++,_t++,J++)_t===tt&&(_t=0),J===tt&&(J=0),nt[ct]=F(b[ct],b[_t],b[J]);Y.push(nt),pt=pt.concat(nt)}for(let ht=0;ht<f;ht++){const L=ht/f,b=g*Math.cos(L*Math.PI/2),ct=m*Math.sin(L*Math.PI/2)+x;for(let tt=0,_t=G.length;tt<_t;tt++){const J=W(G[tt],B[tt],ct);it(J.x,J.y,-b)}for(let tt=0,_t=E.length;tt<_t;tt++){const J=E[tt];nt=Y[tt];for(let Q=0,ft=J.length;Q<ft;Q++){const R=W(J[Q],nt[Q],ct);it(R.x,R.y,-b)}}}const et=m+x;for(let ht=0;ht<q;ht++){const L=u?W(M[ht],pt[ht],et):M[ht];y?(z.copy(A.normals[0]).multiplyScalar(L.x),C.copy(A.binormals[0]).multiplyScalar(L.y),P.copy(v[0]).add(z).add(C),it(P.x,P.y,P.z)):it(L.x,L.y,0)}for(let ht=1;ht<=h;ht++)for(let L=0;L<q;L++){const b=u?W(M[L],pt[L],et):M[L];y?(z.copy(A.normals[ht]).multiplyScalar(b.x),C.copy(A.binormals[ht]).multiplyScalar(b.y),P.copy(v[ht]).add(z).add(C),it(P.x,P.y,P.z)):it(b.x,b.y,d/h*ht)}for(let ht=f-1;ht>=0;ht--){const L=ht/f,b=g*Math.cos(L*Math.PI/2),ct=m*Math.sin(L*Math.PI/2)+x;for(let tt=0,_t=G.length;tt<_t;tt++){const J=W(G[tt],B[tt],ct);it(J.x,J.y,d+b)}for(let tt=0,_t=E.length;tt<_t;tt++){const J=E[tt];nt=Y[tt];for(let Q=0,ft=J.length;Q<ft;Q++){const R=W(J[Q],nt[Q],ct);y?it(R.x,R.y+v[h-1].y,v[h-1].x+b):it(R.x,R.y,d+b)}}}H(),ot();function H(){const ht=s.length/3;if(u){let L=0,b=q*L;for(let ct=0;ct<$;ct++){const tt=U[ct];vt(tt[2]+b,tt[1]+b,tt[0]+b)}L=h+f*2,b=q*L;for(let ct=0;ct<$;ct++){const tt=U[ct];vt(tt[0]+b,tt[1]+b,tt[2]+b)}}else{for(let L=0;L<$;L++){const b=U[L];vt(b[2],b[1],b[0])}for(let L=0;L<$;L++){const b=U[L];vt(b[0]+q*h,b[1]+q*h,b[2]+q*h)}}n.addGroup(ht,s.length/3-ht,0)}function ot(){const ht=s.length/3;let L=0;mt(G,L),L+=G.length;for(let b=0,ct=E.length;b<ct;b++){const tt=E[b];mt(tt,L),L+=tt.length}n.addGroup(ht,s.length/3-ht,1)}function mt(ht,L){let b=ht.length;for(;--b>=0;){const ct=b;let tt=b-1;tt<0&&(tt=ht.length-1);for(let _t=0,J=h+f*2;_t<J;_t++){const Q=q*_t,ft=q*(_t+1),R=L+ct+Q,S=L+tt+Q,X=L+tt+ft,st=L+ct+ft;Ht(R,S,X,st)}}}function it(ht,L,b){c.push(ht),c.push(L),c.push(b)}function vt(ht,L,b){St(ht),St(L),St(b);const ct=s.length/3,tt=_.generateTopUV(n,s,ct-3,ct-2,ct-1);$t(tt[0]),$t(tt[1]),$t(tt[2])}function Ht(ht,L,b,ct){St(ht),St(L),St(ct),St(L),St(b),St(ct);const tt=s.length/3,_t=_.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);$t(_t[0]),$t(_t[1]),$t(_t[3]),$t(_t[1]),$t(_t[2]),$t(_t[3])}function St(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function $t(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ac[s.type]().fromJSON(s)),new ho(n,t.options)}}const ep={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new yt(o,r),new yt(a,c),new yt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],g=t[s*3+1],m=t[s*3+2],x=t[o*3],f=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new yt(r,1-c),new yt(l,1-d),new yt(u,1-m),new yt(x,1-p)]:[new yt(a,1-c),new yt(h,1-d),new yt(g,1-m),new yt(f,1-p)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class uo extends lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uo(t.radius,t.detail)}}class _n extends lo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _n(t.radius,t.detail)}}class Pn extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,g=[],m=[],x=[],f=[];for(let p=0;p<h;p++){const _=p*u-r;for(let v=0;v<l;v++){const y=v*d-o;m.push(y,-_,0),x.push(0,0,1),f.push(v/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const v=_+l*p,y=_+l*(p+1),A=_+1+l*(p+1),C=_+1+l*p;g.push(v,y,C),g.push(y,A,C)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class sn extends Ge{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,g=new I,m=new yt;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){const p=o+f/n*r;g.x=d*Math.cos(p),g.y=d*Math.sin(p),c.push(g.x,g.y,g.z),l.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){const f=x*(n+1);for(let p=0;p<n;p++){const _=p+f,v=_,y=_+n+1,A=_+n+2,C=_+1;a.push(v,y,C),a.push(y,A,C)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Lc extends Ge{constructor(t=new Ts([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(r,2));function l(h){const d=s.length/3,u=h.extractPoints(e);let g=u.shape;const m=u.holes;mi.isClockWise(g)===!1&&(g=g.reverse());for(let f=0,p=m.length;f<p;f++){const _=m[f];mi.isClockWise(_)===!0&&(m[f]=_.reverse())}const x=mi.triangulateShape(g,m);for(let f=0,p=m.length;f<p;f++){const _=m[f];g=g.concat(_)}for(let f=0,p=g.length;f<p;f++){const _=g[f];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let f=0,p=x.length;f<p;f++){const _=x[f],v=_[0]+d,y=_[1]+d,A=_[2]+d;n.push(v,y,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ip(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Lc(n,t.curveSegments)}}function ip(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class we extends Ge{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new I,u=new I,g=[],m=[],x=[],f=[];for(let p=0;p<=n;p++){const _=[],v=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const C=A/e;d.x=-t*Math.cos(s+C*o)*Math.sin(r+v*a),d.y=t*Math.cos(r+v*a),d.z=t*Math.sin(s+C*o)*Math.sin(r+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(C+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const v=h[p][_+1],y=h[p][_],A=h[p+1][_],C=h[p+1][_+1];(p!==0||r>0)&&g.push(v,y,C),(p!==n-1||c<Math.PI)&&g.push(y,A,C)}this.setIndex(g),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Me extends Ge{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new I,d=new I,u=new I;for(let g=0;g<=n;g++)for(let m=0;m<=s;m++){const x=m/s*o,f=g/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(g/n)}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const x=(s+1)*g+m-1,f=(s+1)*(g-1)+m-1,p=(s+1)*(g-1)+m,_=(s+1)*g+m;r.push(x,f,_),r.push(f,p,_)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class dt extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sp extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class op extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ic extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rp extends Ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ia=new Se,Ul=new I,Nl=new I;class ru{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fl=new Se,Ns=new I,sa=new I;class ap extends ru{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),sa.copy(n.position),sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sa),n.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl)}}class Dc extends Ic{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class au extends Kh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends ru{constructor(){super(new au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ol extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Bl(i,t,e,n){const s=hp(n);switch(e){case Lh:return i*t;case Dh:return i*t;case Uh:return i*t*2;case Nh:return i*t/s.components*s.byteLength;case wc:return i*t/s.components*s.byteLength;case Fh:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case $o:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tr:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oh:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case ei:case zh:return{byteLength:1,components:1};case Js:case Rh:case ao:return{byteLength:2,components:1};case _c:case Mc:return{byteLength:2,components:4};case Fi:case vc:case Jn:return{byteLength:4,components:1};case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function up(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((g,m)=>g.start-m.start);let u=0;for(let g=1;g<d.length;g++){const m=d[u],x=d[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let g=0,m=d.length;g<m;g++){const x=d[g];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Hm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:dp,alphahash_pars_fragment:fp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:xp,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:Mp,begin_vertex:wp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Tp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Rp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Ip,color_vertex:Dp,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:Bp,emissivemap_fragment:kp,emissivemap_pars_fragment:Gp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s0,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:Jp,fog_pars_fragment:jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:o0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:v0,map_particle_fragment:_0,map_particle_pars_fragment:M0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:T0,morphnormal_vertex:E0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:z0,normal_fragment_maps:R0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:$0,skinbase_vertex:J0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:om,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:cm,uv_vertex:lm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:ym,distanceRGBA_vert:vm,distanceRGBA_frag:_m,equirect_vert:Mm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Tm,meshbasic_frag:Em,meshlambert_vert:Am,meshlambert_frag:Cm,meshmatcap_vert:zm,meshmatcap_frag:Rm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Nm,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:km,shadow_vert:Gm,shadow_frag:Vm,sprite_vert:Hm,sprite_frag:Wm},bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Dn={basic:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:je([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:je([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:je([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:je([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:je([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Dn.physical={uniforms:je([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Vo={r:0,b:0,g:0},Ti=new On,Xm=new Se;function qm(i,t,e,n,s,o,r){const a=new Gt(0);let c=o===!0?0:1,l,h,d=null,u=0,g=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const A=m(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(v,y){const A=m(y);A&&(A.isCubeTexture||A.mapping===xr)?(h===void 0&&(h=new D(new Bt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:_s(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(y.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ti)),h.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,(d!==A||u!==A.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,g=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new D(new Pn(2,2),new Bn({name:"BackgroundMaterial",uniforms:_s(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ue.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,g=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Vo,Zh(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,y,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:f,dispose:_}}function Ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(M,E,N,U,G){let W=!1;const q=d(U,N,E);o!==q&&(o=q,l(o.object)),W=g(M,U,N,G),W&&m(M,U,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(M,E,N,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,E,N){const U=N.wireframe===!0;let G=n[M.id];G===void 0&&(G={},n[M.id]=G);let W=G[E.id];W===void 0&&(W={},G[E.id]=W);let q=W[U];return q===void 0&&(q=u(c()),W[U]=q),q}function u(M){const E=[],N=[],U=[];for(let G=0;G<e;G++)E[G]=0,N[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:U,object:M,attributes:{},index:null}}function g(M,E,N,U){const G=o.attributes,W=E.attributes;let q=0;const $=N.getAttributes();for(const F in $)if($[F].location>=0){const Y=G[F];let nt=W[F];if(nt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),Y===void 0||Y.attribute!==nt||nt&&Y.data!==nt.data)return!0;q++}return o.attributesNum!==q||o.index!==U}function m(M,E,N,U){const G={},W=E.attributes;let q=0;const $=N.getAttributes();for(const F in $)if($[F].location>=0){let Y=W[F];Y===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));const nt={};nt.attribute=Y,Y&&Y.data&&(nt.data=Y.data),G[F]=nt,q++}o.attributes=G,o.attributesNum=q,o.index=U}function x(){const M=o.newAttributes;for(let E=0,N=M.length;E<N;E++)M[E]=0}function f(M){p(M,0)}function p(M,E){const N=o.newAttributes,U=o.enabledAttributes,G=o.attributeDivisors;N[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),G[M]!==E&&(i.vertexAttribDivisor(M,E),G[M]=E)}function _(){const M=o.newAttributes,E=o.enabledAttributes;for(let N=0,U=E.length;N<U;N++)E[N]!==M[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function v(M,E,N,U,G,W,q){q===!0?i.vertexAttribIPointer(M,E,N,G,W):i.vertexAttribPointer(M,E,N,U,G,W)}function y(M,E,N,U){x();const G=U.attributes,W=N.getAttributes(),q=E.defaultAttributeValues;for(const $ in W){const F=W[$];if(F.location>=0){let B=G[$];if(B===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){const Y=B.normalized,nt=B.itemSize,pt=t.get(B);if(pt===void 0)continue;const et=pt.buffer,H=pt.type,ot=pt.bytesPerElement,mt=H===i.INT||H===i.UNSIGNED_INT||B.gpuType===vc;if(B.isInterleavedBufferAttribute){const it=B.data,vt=it.stride,Ht=B.offset;if(it.isInstancedInterleavedBuffer){for(let St=0;St<F.locationSize;St++)p(F.location+St,it.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<F.locationSize;St++)f(F.location+St);i.bindBuffer(i.ARRAY_BUFFER,et);for(let St=0;St<F.locationSize;St++)v(F.location+St,nt/F.locationSize,H,Y,vt*ot,(Ht+nt/F.locationSize*St)*ot,mt)}else{if(B.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)p(F.location+it,B.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let it=0;it<F.locationSize;it++)f(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,et);for(let it=0;it<F.locationSize;it++)v(F.location+it,nt/F.locationSize,H,Y,nt*ot,nt/F.locationSize*it*ot,mt)}}else if(q!==void 0){const Y=q[$];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}_()}function A(){P();for(const M in n){const E=n[M];for(const N in E){const U=E[N];for(const G in U)h(U[G].object),delete U[G];delete E[N]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const N in E){const U=E[N];for(const G in U)h(U[G].object),delete U[G];delete E[N]}delete n[M.id]}function z(M){for(const E in n){const N=n[E];if(N[M.id]===void 0)continue;const U=N[M.id];for(const G in U)h(U[G].object),delete U[G];delete N[M.id]}}function P(){w(),r=!0,o!==s&&(o=s,l(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:z,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function Zm(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m];e.update(g,n,1)}function c(l,h,d,u){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)r(l[m],h[m],u[m]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Km(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==Cn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const P=z===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ei&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Jn&&!P)}function c(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function $m(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ci,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const g=d.length!==0||u||n!==0||s;return s=u,n=d.length,g},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,g){const m=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||o&&!f)o?h(null):l();else{const _=o?0:n,v=_*4;let y=p.clippingState||null;c.value=y,y=h(m,u,v,g);for(let A=0;A!==v;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,g,m){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=c.value,m!==!0||f===null){const p=g+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,y=g;v!==x;++v,y+=4)r.copy(d[v]).applyMatrix4(_,a),r.normal.toArray(f,y),f[y+3]=r.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function Jm(i){let t=new WeakMap;function e(r,a){return a===Pa?r.mapping=ms:a===La&&(r.mapping=gs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Pa||a===La)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new vf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const cs=4,kl=[.125,.215,.35,.446,.526,.582],Pi=20,oa=new au,Gl=new Gt;let ra=null,aa=0,ca=0,la=!1;const zi=(1+Math.sqrt(5))/2,es=1/zi,Vl=[new I(-zi,es,0),new I(zi,es,0),new I(-es,0,zi),new I(es,0,zi),new I(0,zi,-es),new I(0,zi,es),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],jm=new I;class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=jm}=o;ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,aa,ca),this._renderer.xr.enabled=la,t.scissorTest=!1,Ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ao,format:Cn,colorSpace:vs,depthBuffer:!1},s=Wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(o)),this._blurMaterial=tg(o,t,e)}return s}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,n,s,o){const c=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,g=d.toneMapping;d.getClearColor(Gl),d.toneMapping=fi,d.autoClear=!1;const m=new jt({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),x=new D(new Bt,m);let f=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,f=!0):(m.color.copy(Gl),f=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));const y=this._cubeSize;Ho(s,v*y,_>2?y:0,y,y),d.setRenderTarget(s),f&&d.render(x,c),d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=g,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ho(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Vl[(s-o-1)%Vl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[s],l),u=l.uniforms,g=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Pi-1),x=o/m,f=isFinite(o)?1+Math.floor(h*x):Pi;f>Pi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Pi}`);const p=[];let _=0;for(let z=0;z<Pi;++z){const P=z/x,w=Math.exp(-P*P/2);p.push(w),z===0?_+=w:z<f&&(_+=2*w)}for(let z=0;z<p.length;z++)p[z]=p[z]/_;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;const y=this._sizeLods[s],A=3*y*(s>v-cs?s-v+cs:0),C=4*(this._cubeSize-y);Ho(e,A,C,3*y,2*y),c.setRenderTarget(e),c.render(d,oa)}}function Qm(i){const t=[],e=[],n=[];let s=i;const o=i-cs+1+kl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-cs?c=kl[r-i+cs-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,m=6,x=3,f=2,p=1,_=new Float32Array(x*m*g),v=new Float32Array(f*m*g),y=new Float32Array(p*m*g);for(let C=0;C<g;C++){const z=C%3*2/3-1,P=C>2?0:-1,w=[z,P,0,z+2/3,P,0,z+2/3,P+1,0,z,P,0,z+2/3,P+1,0,z,P+1,0];_.set(w,x*m*C),v.set(u,f*m*C);const M=[C,C,C,C,C,C];y.set(M,p*m*C)}const A=new Ge;A.setAttribute("position",new vn(_,x)),A.setAttribute("uv",new vn(v,f)),A.setAttribute("faceIndex",new vn(y,p)),t.push(A),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wl(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tg(i,t,e){const n=new Float32Array(Pi),s=new I(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Xl(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ql(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function eg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Pa||c===La,h=c===ms||c===gs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const g=a.image;return l&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new Hl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ai("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,t,e,n){const s={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete s[u.id];const g=o.get(u);g&&(t.remove(g),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER)}function l(d){const u=[],g=d.index,m=d.attributes.position;let x=0;if(g!==null){const _=g.array;x=g.version;for(let v=0,y=_.length;v<y;v+=3){const A=_[v+0],C=_[v+1],z=_[v+2];u.push(A,C,C,z,z,A)}}else if(m!==void 0){const _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const A=v+0,C=v+1,z=v+2;u.push(A,C,C,z,z,A)}}else return;const f=new(Gh(u)?Yh:qh)(u,1);f.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,f)}function h(d){const u=o.get(d);if(u){const g=d.index;g!==null&&u.version<g.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function sg(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,g){i.drawElements(n,g,o,u*r),e.update(g,n,1)}function l(u,g,m){m!==0&&(i.drawElementsInstanced(n,g,o,u*r,m),e.update(g,n,m))}function h(u,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,u,0,m);let f=0;for(let p=0;p<m;p++)f+=g[p];e.update(f,n,1)}function d(u,g,m,x){if(m===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)l(u[p]/r,g[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,o,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=g[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function og(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,t,e){const n=new WeakMap,s=new ve;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var g=M;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),f===!0&&(y=3);let A=a.attributes.position.count*y,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const z=new Float32Array(A*C*4*d),P=new Vh(z,A,C,d);P.type=Jn,P.needsUpdate=!0;const w=y*4;for(let E=0;E<d;E++){const N=p[E],U=_[E],G=v[E],W=A*C*4*E;for(let q=0;q<N.count;q++){const $=q*w;m===!0&&(s.fromBufferAttribute(N,q),z[W+$+0]=s.x,z[W+$+1]=s.y,z[W+$+2]=s.z,z[W+$+3]=0),x===!0&&(s.fromBufferAttribute(U,q),z[W+$+4]=s.x,z[W+$+5]=s.y,z[W+$+6]=s.z,z[W+$+7]=0),f===!0&&(s.fromBufferAttribute(G,q),z[W+$+8]=s.x,z[W+$+9]=s.y,z[W+$+10]=s.z,z[W+$+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new yt(A,C)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let f=0;f<l.length;f++)m+=l[f];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function ag(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const lu=new tn,Yl=new jh(1,1),hu=new Vh,uu=new ef,du=new $h,Zl=[],Kl=[],$l=new Float32Array(16),Jl=new Float32Array(9),jl=new Float32Array(4);function Es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Zl[s];if(o===void 0&&(o=new Float32Array(s),Zl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _r(i,t){let e=Kl[t];e===void 0&&(e=new Int32Array(t),Kl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Oe(e,n)}}function fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Jl.set(n),i.uniformMatrix3fv(this.addr,!1,Jl),Oe(e,n)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Oe(e,n)}}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Yl.compareFunction=kh,o=Yl):o=lu,e.setTexture2D(t||o,s)}function bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||du,s)}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function Ag(i){switch(i){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return yg;case 5125:return vg;case 36294:return _g;case 36295:return Mg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Cg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function Rg(i,t){const e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function Pg(i,t){const e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function Lg(i,t){const e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ig(i,t){const e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){const e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ug(i,t){i.uniform1iv(this.addr,t)}function Ng(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Bg(i,t){i.uniform1uiv(this.addr,t)}function kg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);Fe(n,o)||(i.uniform1iv(this.addr,o),Oe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||lu,o[r])}function Wg(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);Fe(n,o)||(i.uniform1iv(this.addr,o),Oe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||uu,o[r])}function Xg(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);Fe(n,o)||(i.uniform1iv(this.addr,o),Oe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||du,o[r])}function qg(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);Fe(n,o)||(i.uniform1iv(this.addr,o),Oe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hu,o[r])}function Yg(i){switch(i){case 5126:return Cg;case 35664:return zg;case 35665:return Rg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}}class $g{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function Ql(i,t){i.seq.push(t),i.map[t.id]=t}function Jg(i,t,e){const n=i.name,s=n.length;for(ha.lastIndex=0;;){const o=ha.exec(n),r=ha.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Ql(e,l===void 0?new Zg(a,i,t):new Kg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new $g(a),Ql(e,d)),e=d}}}class er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Jg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function th(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jg=37297;let Qg=0;function tx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const eh=new te;function ex(i){ue._getMatrix(eh,ue.workingColorSpace,i);const t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+tx(i.getShaderSource(t),r)}else return s}function nx(i,t){const e=ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(i,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case Ah:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wo=new I;function sx(){ue.getLuminanceCoefficients(Wo);const i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function rx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Gs(i){return i!==""}function ih(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(cx,hx)}const lx=new Map;function hx(i,t){let e=ie[t];if(e===void 0){const n=lx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(ux,dx)}function dx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function px(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function xx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yx(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=fx(e),l=px(e),h=mx(e),d=gx(e),u=xx(e),g=ox(e),m=rx(o),x=s.createProgram();let f,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(f=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ie.tonemapping_pars_fragment:"",e.toneMapping!==fi?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),r=hc(r),r=ih(r,e),r=sh(r,e),a=hc(a),a=ih(a,e),a=sh(a,e),r=oh(r),a=oh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+f+r,y=_+p+a,A=th(s,s.VERTEX_SHADER,v),C=th(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function z(E){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(C).trim();let W=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,C);else{const $=nh(s,A,"vertex"),F=nh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+$+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(q=!1);q&&(E.diagnostics={runnable:W,programLog:N,vertexShader:{log:U,prefix:f},fragmentShader:{log:G,prefix:p}})}s.deleteShader(A),s.deleteShader(C),P=new er(s,x),w=ax(s,x)}let P;this.getUniforms=function(){return P===void 0&&z(this),P};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,jg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}let vx=0;class _x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mx(t),e.set(t,n)),n}}class Mx{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}}function wx(i,t,e,n,s,o,r){const a=new Wh,c=new _x,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let g=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function f(w,M,E,N,U){const G=N.fog,W=U.geometry,q=w.isMeshStandardMaterial?N.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),F=$&&$.mapping===xr?$.image.height:null,B=m[w.type];w.precision!==null&&(g=s.getMaxPrecision(w.precision),g!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));const Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=Y!==void 0?Y.length:0;let pt=0;W.morphAttributes.position!==void 0&&(pt=1),W.morphAttributes.normal!==void 0&&(pt=2),W.morphAttributes.color!==void 0&&(pt=3);let et,H,ot,mt;if(B){const ge=Dn[B];et=ge.vertexShader,H=ge.fragmentShader}else et=w.vertexShader,H=w.fragmentShader,c.update(w),ot=c.getVertexShaderID(w),mt=c.getFragmentShaderID(w);const it=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ht=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,$t=!!w.map,ht=!!w.matcap,L=!!$,b=!!w.aoMap,ct=!!w.lightMap,tt=!!w.bumpMap,_t=!!w.normalMap,J=!!w.displacementMap,Q=!!w.emissiveMap,ft=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,st=w.dispersion>0,ut=w.iridescence>0,rt=w.sheen>0,kt=w.transmission>0,Tt=S&&!!w.anisotropyMap,Rt=X&&!!w.clearcoatMap,oe=X&&!!w.clearcoatNormalMap,xt=X&&!!w.clearcoatRoughnessMap,Dt=ut&&!!w.iridescenceMap,Yt=ut&&!!w.iridescenceThicknessMap,Zt=rt&&!!w.sheenColorMap,Ut=rt&&!!w.sheenRoughnessMap,ae=!!w.specularMap,ne=!!w.specularColorMap,_e=!!w.specularIntensityMap,O=kt&&!!w.transmissionMap,Et=kt&&!!w.thicknessMap,j=!!w.gradientMap,lt=!!w.alphaMap,zt=w.alphaTest>0,Ct=!!w.alphaHash,Qt=!!w.extensions;let Ee=fi;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const He={shaderID:B,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:H,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&U.instanceColor!==null,instancingMorph:Ht&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:vs,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:ht,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:F,aoMap:b,lightMap:ct,bumpMap:tt,normalMap:_t,displacementMap:u&&J,emissiveMap:Q,normalMapObjectSpace:_t&&w.normalMapType===wd,normalMapTangentSpace:_t&&w.normalMapType===Bh,metalnessMap:ft,roughnessMap:R,anisotropy:S,anisotropyMap:Tt,clearcoat:X,clearcoatMap:Rt,clearcoatNormalMap:oe,clearcoatRoughnessMap:xt,dispersion:st,iridescence:ut,iridescenceMap:Dt,iridescenceThicknessMap:Yt,sheen:rt,sheenColorMap:Zt,sheenRoughnessMap:Ut,specularMap:ae,specularColorMap:ne,specularIntensityMap:_e,transmission:kt,transmissionMap:O,thicknessMap:Et,gradientMap:j,opaque:w.transparent===!1&&w.blending===ls&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:zt,alphaHash:Ct,combine:w.combine,mapUv:$t&&x(w.map.channel),aoMapUv:b&&x(w.aoMap.channel),lightMapUv:ct&&x(w.lightMap.channel),bumpMapUv:tt&&x(w.bumpMap.channel),normalMapUv:_t&&x(w.normalMap.channel),displacementMapUv:J&&x(w.displacementMap.channel),emissiveMapUv:Q&&x(w.emissiveMap.channel),metalnessMapUv:ft&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:Tt&&x(w.anisotropyMap.channel),clearcoatMapUv:Rt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(w.sheenRoughnessMap.channel),specularMapUv:ae&&x(w.specularMap.channel),specularColorMapUv:ne&&x(w.specularColorMap.channel),specularIntensityMapUv:_e&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:Et&&x(w.thicknessMap.channel),alphaMapUv:lt&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_t||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&($t||lt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===ye,decodeVideoTextureEmissive:Q&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===de,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)M.push(E),M.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(_(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const M=m[w.type];let E;if(M){const N=Dn[M];E=mf.clone(N.uniforms)}else E=w.uniforms;return E}function A(w,M){let E;for(let N=0,U=h.length;N<U;N++){const G=h[N];if(G.cacheKey===M){E=G,++E.usedTimes;break}}return E===void 0&&(E=new yx(i,M,w,o),h.push(E)),E}function C(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function z(w){c.remove(w)}function P(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:z,programs:h,dispose:P}}function Sx(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ch(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,g,m,x,f){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:g,groupOrder:m,renderOrder:d.renderOrder,z:x,group:f},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=g,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=f),t++,p}function a(d,u,g,m,x,f){const p=r(d,u,g,m,x,f);g.transmission>0?n.push(p):g.transparent===!0?s.push(p):e.push(p)}function c(d,u,g,m,x,f){const p=r(d,u,g,m,x,f);g.transmission>0?n.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||bx),n.length>1&&n.sort(u||ah),s.length>1&&s.sort(u||ah)}function h(){for(let d=t,u=i.length;d<u;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Tx(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new ch,i.set(n,[r])):s>=o.length?(r=new ch,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ex(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){const t=new Ex,e=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,o=new Se,r=new Se;function a(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let g=0,m=0,x=0,f=0,p=0,_=0,v=0,y=0,A=0,C=0,z=0;l.sort(zx);for(let w=0,M=l.length;w<M;w++){const E=l[w],N=E.color,U=E.intensity,G=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*U,d+=N.g*U,u+=N.b*U;else if(E.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(E.sh.coefficients[q],U);z++}else if(E.isDirectionalLight){const q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,F=e.get(E);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.directionalShadow[g]=F,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=E.shadow.matrix,_++}n.directional[g]=q,g++}else if(E.isSpotLight){const q=t.get(E);q.position.setFromMatrixPosition(E.matrixWorld),q.color.copy(N).multiplyScalar(U),q.distance=G,q.coneCos=Math.cos(E.angle),q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),q.decay=E.decay,n.spot[x]=q;const $=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,$.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=$.matrix,E.castShadow){const F=e.get(E);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=W,y++}x++}else if(E.isRectAreaLight){const q=t.get(E);q.color.copy(N).multiplyScalar(U),q.halfWidth.set(E.width*.5,0,0),q.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=q,f++}else if(E.isPointLight){const q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),q.distance=E.distance,q.decay=E.decay,E.castShadow){const $=E.shadow,F=e.get(E);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=q,m++}else if(E.isHemisphereLight){const q=t.get(E);q.skyColor.copy(E.color).multiplyScalar(U),q.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=q,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==f||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==z)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=f,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=z,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=f,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=z,n.version=Cx++)}function c(l,h){let d=0,u=0,g=0,m=0,x=0;const f=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const v=l[p];if(v.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(v.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),g++}else if(v.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),r.identity(),o.copy(v.matrixWorld),o.premultiply(f),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),u++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function lh(i){const t=new Rx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Px(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new lh(i),t.set(s,[a])):o>=r.length?(a=new lh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Dx(i,t,e){let n=new Cc;const s=new yt,o=new yt,r=new ve,a=new sp({depthPacking:Md}),c=new op,l={},h=e.maxTextureSize,d={[yi]:Qe,[Qe]:yi,[de]:de},u=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Lx,fragmentShader:Ix}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const m=new Ge;m.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new D(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(C,z,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(di),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==Zn&&this.type===Zn,G=p===Zn&&this.type!==Zn;for(let W=0,q=C.length;W<q;W++){const $=C[W],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const B=F.getFrameExtents();if(s.multiply(B),o.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/B.x),s.x=o.x*B.x,F.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/B.y),s.y=o.y*B.y,F.mapSize.y=o.y)),F.map===null||U===!0||G===!0){const nt=this.type!==Zn?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new Oi(s.x,s.y,nt),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const Y=F.getViewportCount();for(let nt=0;nt<Y;nt++){const pt=F.getViewport(nt);r.set(o.x*pt.x,o.y*pt.y,o.x*pt.z,o.y*pt.w),N.viewport(r),F.updateMatrices($,nt),n=F.getFrustum(),y(z,P,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===Zn&&_(F,P),F.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(w,M,E)};function _(C,z){const P=t.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Oi(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(z,null,P,u,x,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(z,null,P,g,x,null)}function v(C,z,P,w){let M=null;const E=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)M=E;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const N=M.uuid,U=z.uuid;let G=l[N];G===void 0&&(G={},l[N]=G);let W=G[U];W===void 0&&(W=M.clone(),G[U]=W,z.addEventListener("dispose",A)),M=W}if(M.visible=z.visible,M.wireframe=z.wireframe,w===Zn?M.side=z.shadowSide!==null?z.shadowSide:z.side:M.side=z.shadowSide!==null?z.shadowSide:d[z.side],M.alphaMap=z.alphaMap,M.alphaTest=z.alphaTest,M.map=z.map,M.clipShadows=z.clipShadows,M.clippingPlanes=z.clippingPlanes,M.clipIntersection=z.clipIntersection,M.displacementMap=z.displacementMap,M.displacementScale=z.displacementScale,M.displacementBias=z.displacementBias,M.wireframeLinewidth=z.wireframeLinewidth,M.linewidth=z.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=P}return M}function y(C,z,P,w,M){if(C.visible===!1)return;if(C.layers.test(z.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Zn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const U=t.update(C),G=C.material;if(Array.isArray(G)){const W=U.groups;for(let q=0,$=W.length;q<$;q++){const F=W[q],B=G[F.materialIndex];if(B&&B.visible){const Y=v(C,B,w,M);C.onBeforeShadow(i,C,z,P,U,Y,F),i.renderBufferDirect(P,null,U,Y,C,F),C.onAfterShadow(i,C,z,P,U,Y,F)}}}else if(G.visible){const W=v(C,G,w,M);C.onBeforeShadow(i,C,z,P,U,W,null),i.renderBufferDirect(P,null,U,W,C,null),C.onAfterShadow(i,C,z,P,U,W,null)}}const N=C.children;for(let U=0,G=N.length;U<G;U++)y(N[U],z,P,w,M)}function A(C){C.target.removeEventListener("dispose",A);for(const P in l){const w=l[P],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Ux={[ba]:Ta,[Ea]:za,[Aa]:Ra,[ps]:Ca,[Ta]:ba,[za]:Ea,[Ra]:Aa,[Ca]:ps};function Nx(i,t){function e(){let O=!1;const Et=new ve;let j=null;const lt=new ve(0,0,0,0);return{setMask:function(zt){j!==zt&&!O&&(i.colorMask(zt,zt,zt,zt),j=zt)},setLocked:function(zt){O=zt},setClear:function(zt,Ct,Qt,Ee,He){He===!0&&(zt*=Ee,Ct*=Ee,Qt*=Ee),Et.set(zt,Ct,Qt,Ee),lt.equals(Et)===!1&&(i.clearColor(zt,Ct,Qt,Ee),lt.copy(Et))},reset:function(){O=!1,j=null,lt.set(-1,0,0,0)}}}function n(){let O=!1,Et=!1,j=null,lt=null,zt=null;return{setReversed:function(Ct){if(Et!==Ct){const Qt=t.get("EXT_clip_control");Et?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=zt;zt=null,this.setClear(Ee)}Et=Ct},getReversed:function(){return Et},setTest:function(Ct){Ct?it(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Ct){j!==Ct&&!O&&(i.depthMask(Ct),j=Ct)},setFunc:function(Ct){if(Et&&(Ct=Ux[Ct]),lt!==Ct){switch(Ct){case ba:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Ct}},setLocked:function(Ct){O=Ct},setClear:function(Ct){zt!==Ct&&(Et&&(Ct=1-Ct),i.clearDepth(Ct),zt=Ct)},reset:function(){O=!1,j=null,lt=null,zt=null,Et=!1}}}function s(){let O=!1,Et=null,j=null,lt=null,zt=null,Ct=null,Qt=null,Ee=null,He=null;return{setTest:function(ge){O||(ge?it(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ge){Et!==ge&&!O&&(i.stencilMask(ge),Et=ge)},setFunc:function(ge,wn,Vn){(j!==ge||lt!==wn||zt!==Vn)&&(i.stencilFunc(ge,wn,Vn),j=ge,lt=wn,zt=Vn)},setOp:function(ge,wn,Vn){(Ct!==ge||Qt!==wn||Ee!==Vn)&&(i.stencilOp(ge,wn,Vn),Ct=ge,Qt=wn,Ee=Vn)},setLocked:function(ge){O=ge},setClear:function(ge){He!==ge&&(i.clearStencil(ge),He=ge)},reset:function(){O=!1,Et=null,j=null,lt=null,zt=null,Ct=null,Qt=null,Ee=null,He=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,g=[],m=null,x=!1,f=null,p=null,_=null,v=null,y=null,A=null,C=null,z=new Gt(0,0,0),P=0,w=!1,M=null,E=null,N=null,U=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=$>=2);let B=null,Y={};const nt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),et=new ve().fromArray(nt),H=new ve().fromArray(pt);function ot(O,Et,j,lt){const zt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(O,Ct),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<j;Qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Et+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ct}const mt={};mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),it(i.DEPTH_TEST),r.setFunc(ps),tt(!1),_t(nl),it(i.CULL_FACE),b(di);function it(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ht(O,Et){return d[O]!==Et?(i.bindFramebuffer(O,Et),d[O]=Et,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function St(O,Et){let j=g,lt=!1;if(O){j=u.get(Et),j===void 0&&(j=[],u.set(Et,j));const zt=O.textures;if(j.length!==zt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Qt=zt.length;Ct<Qt;Ct++)j[Ct]=i.COLOR_ATTACHMENT0+Ct;j.length=zt.length,lt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,lt=!0);lt&&i.drawBuffers(j)}function $t(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const ht={[Ri]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};ht[$u]=i.MIN,ht[Ju]=i.MAX;const L={[ju]:i.ZERO,[Qu]:i.ONE,[td]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function b(O,Et,j,lt,zt,Ct,Qt,Ee,He,ge){if(O===di){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),O!==Yu){if(O!==f||ge!==w){if((p!==Ri||y!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,y=Ri),ge)switch(O){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,v=null,A=null,C=null,z.set(0,0,0),P=0,f=O,w=ge}return}zt=zt||Et,Ct=Ct||j,Qt=Qt||lt,(Et!==p||zt!==y)&&(i.blendEquationSeparate(ht[Et],ht[zt]),p=Et,y=zt),(j!==_||lt!==v||Ct!==A||Qt!==C)&&(i.blendFuncSeparate(L[j],L[lt],L[Ct],L[Qt]),_=j,v=lt,A=Ct,C=Qt),(Ee.equals(z)===!1||He!==P)&&(i.blendColor(Ee.r,Ee.g,Ee.b,He),z.copy(Ee),P=He),f=O,w=!1}function ct(O,Et){O.side===de?vt(i.CULL_FACE):it(i.CULL_FACE);let j=O.side===Qe;Et&&(j=!j),tt(j),O.blending===ls&&O.transparent===!1?b(di):b(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const lt=O.stencilWrite;a.setTest(lt),lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function _t(O){O!==Xu?(it(i.CULL_FACE),O!==E&&(O===nl?i.cullFace(i.BACK):O===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),E=O}function J(O){O!==N&&(q&&i.lineWidth(O),N=O)}function Q(O,Et,j){O?(it(i.POLYGON_OFFSET_FILL),(U!==Et||G!==j)&&(i.polygonOffset(Et,j),U=Et,G=j)):vt(i.POLYGON_OFFSET_FILL)}function ft(O){O?it(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function R(O){O===void 0&&(O=i.TEXTURE0+W-1),B!==O&&(i.activeTexture(O),B=O)}function S(O,Et,j){j===void 0&&(B===null?j=i.TEXTURE0+W-1:j=B);let lt=Y[j];lt===void 0&&(lt={type:void 0,texture:void 0},Y[j]=lt),(lt.type!==O||lt.texture!==Et)&&(B!==j&&(i.activeTexture(j),B=j),i.bindTexture(O,Et||mt[O]),lt.type=O,lt.texture=Et)}function X(){const O=Y[B];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(O){et.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function Ut(O){H.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),H.copy(O))}function ae(O,Et){let j=l.get(Et);j===void 0&&(j=new WeakMap,l.set(Et,j));let lt=j.get(O);lt===void 0&&(lt=i.getUniformBlockIndex(Et,O.name),j.set(O,lt))}function ne(O,Et){const lt=l.get(Et).get(O);c.get(Et)!==lt&&(i.uniformBlockBinding(Et,lt,O.__bindingPointIndex),c.set(Et,lt))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,Y={},d={},u=new WeakMap,g=[],m=null,x=!1,f=null,p=null,_=null,v=null,y=null,A=null,C=null,z=new Gt(0,0,0),P=0,w=!1,M=null,E=null,N=null,U=null,G=null,et.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:it,disable:vt,bindFramebuffer:Ht,drawBuffers:St,useProgram:$t,setBlending:b,setMaterial:ct,setFlipSided:tt,setCullFace:_t,setLineWidth:J,setPolygonOffset:Q,setScissorTest:ft,activeTexture:R,bindTexture:S,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ut,texImage2D:Dt,texImage3D:Yt,updateUBOMapping:ae,uniformBlockBinding:ne,texStorage2D:oe,texStorage3D:xt,texSubImage2D:rt,texSubImage3D:kt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Rt,scissor:Zt,viewport:Ut,reset:_e}}function Fx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let d;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):rr("canvas")}function x(R,S,X){let st=1;const ut=ft(R);if((ut.width>X||ut.height>X)&&(st=X/Math.max(ut.width,ut.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const rt=Math.floor(st*ut.width),kt=Math.floor(st*ut.height);d===void 0&&(d=m(rt,kt));const Tt=S?m(rt,kt):d;return Tt.width=rt,Tt.height=kt,Tt.getContext("2d").drawImage(R,0,0,rt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+kt+")."),Tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function f(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,X,st,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let rt=S;if(S===i.RED&&(X===i.FLOAT&&(rt=i.R32F),X===i.HALF_FLOAT&&(rt=i.R16F),X===i.UNSIGNED_BYTE&&(rt=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.R8UI),X===i.UNSIGNED_SHORT&&(rt=i.R16UI),X===i.UNSIGNED_INT&&(rt=i.R32UI),X===i.BYTE&&(rt=i.R8I),X===i.SHORT&&(rt=i.R16I),X===i.INT&&(rt=i.R32I)),S===i.RG&&(X===i.FLOAT&&(rt=i.RG32F),X===i.HALF_FLOAT&&(rt=i.RG16F),X===i.UNSIGNED_BYTE&&(rt=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RG8UI),X===i.UNSIGNED_SHORT&&(rt=i.RG16UI),X===i.UNSIGNED_INT&&(rt=i.RG32UI),X===i.BYTE&&(rt=i.RG8I),X===i.SHORT&&(rt=i.RG16I),X===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),X===i.UNSIGNED_INT&&(rt=i.RGB32UI),X===i.BYTE&&(rt=i.RGB8I),X===i.SHORT&&(rt=i.RGB16I),X===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),X===i.UNSIGNED_INT&&(rt=i.RGBA32UI),X===i.BYTE&&(rt=i.RGBA8I),X===i.SHORT&&(rt=i.RGBA16I),X===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),S===i.RGBA){const kt=ut?sr:ue.getTransfer(st);X===i.FLOAT&&(rt=i.RGBA32F),X===i.HALF_FLOAT&&(rt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(rt=kt===ye?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(R,S){let X;return R?S===null||S===Fi||S===xs?X=i.DEPTH24_STENCIL8:S===Jn?X=i.DEPTH32F_STENCIL8:S===Js&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fi||S===xs?X=i.DEPTH_COMPONENT24:S===Jn?X=i.DEPTH_COMPONENT32F:S===Js&&(X=i.DEPTH_COMPONENT16),X}function A(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Rn&&R.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){const S=R.target;S.removeEventListener("dispose",C),P(S),S.isVideoTexture&&h.delete(S)}function z(R){const S=R.target;S.removeEventListener("dispose",z),M(S)}function P(R){const S=n.get(R);if(S.__webglInit===void 0)return;const X=R.source,st=u.get(X);if(st){const ut=st[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(R),Object.keys(st).length===0&&u.delete(X)}n.remove(R)}function w(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const X=R.source,st=u.get(X);delete st[S.__cacheKey],r.memory.textures--}function M(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ut=0;ut<S.__webglFramebuffer[st].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[st][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=R.textures;for(let st=0,ut=X.length;st<ut;st++){const rt=n.get(X[st]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),r.memory.textures--),n.remove(X[st])}n.remove(R)}let E=0;function N(){E=0}function U(){const R=E;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function G(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function W(R,S){const X=n.get(R);if(R.isVideoTexture&&J(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const st=R.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(X,R,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function q(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){H(X,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function $(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){H(X,R,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function F(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){ot(X,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const B={[cn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},Y={[Rn]:i.NEAREST,[vd]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},nt={[Sd]:i.NEVER,[zd]:i.ALWAYS,[bd]:i.LESS,[kh]:i.LEQUAL,[Td]:i.EQUAL,[Cd]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function pt(R,S){if(S.type===Jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===Pr||S.magFilter===vo||S.magFilter===Ni||S.minFilter===Un||S.minFilter===Pr||S.minFilter===vo||S.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,B[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,B[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,B[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Y[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rn||S.minFilter!==vo&&S.minFilter!==Ni||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function et(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));const st=S.source;let ut=u.get(st);ut===void 0&&(ut={},u.set(st,ut));const rt=G(S);if(rt!==R.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ut[rt].usedTimes++;const kt=ut[R.__cacheKey];kt!==void 0&&(ut[R.__cacheKey].usedTimes--,kt.usedTimes===0&&w(S)),R.__cacheKey=rt,R.__webglTexture=ut[rt].texture}return X}function H(R,S,X){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);const ut=et(R,S),rt=S.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+X);const kt=n.get(rt);if(rt.version!==kt.__version||ut===!0){e.activeTexture(i.TEXTURE0+X);const Tt=ue.getPrimaries(ue.workingColorSpace),Rt=S.colorSpace===hi?null:ue.getPrimaries(S.colorSpace),oe=S.colorSpace===hi||Tt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let xt=x(S.image,!1,s.maxTextureSize);xt=Q(S,xt);const Dt=o.convert(S.format,S.colorSpace),Yt=o.convert(S.type);let Zt=v(S.internalFormat,Dt,Yt,S.colorSpace,S.isVideoTexture);pt(st,S);let Ut;const ae=S.mipmaps,ne=S.isVideoTexture!==!0,_e=kt.__version===void 0||ut===!0,O=rt.dataReady,Et=A(S,xt);if(S.isDepthTexture)Zt=y(S.format===ys,S.type),_e&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Zt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Dt,Yt,null));else if(S.isDataTexture)if(ae.length>0){ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,ae[0].width,ae[0].height);for(let j=0,lt=ae.length;j<lt;j++)Ut=ae[j],ne?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Dt,Yt,Ut.data):e.texImage2D(i.TEXTURE_2D,j,Zt,Ut.width,Ut.height,0,Dt,Yt,Ut.data);S.generateMipmaps=!1}else ne?(_e&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,xt.width,xt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Dt,Yt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Dt,Yt,xt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,ae[0].width,ae[0].height,xt.depth);for(let j=0,lt=ae.length;j<lt;j++)if(Ut=ae[j],S.format!==Cn)if(Dt!==null)if(ne){if(O)if(S.layerUpdates.size>0){const zt=Bl(Ut.width,Ut.height,S.format,S.type);for(const Ct of S.layerUpdates){const Qt=Ut.data.subarray(Ct*zt/Ut.data.BYTES_PER_ELEMENT,(Ct+1)*zt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ct,Ut.width,Ut.height,1,Dt,Qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ut.width,Ut.height,xt.depth,Dt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Zt,Ut.width,Ut.height,xt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ut.width,Ut.height,xt.depth,Dt,Yt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Zt,Ut.width,Ut.height,xt.depth,0,Dt,Yt,Ut.data)}else{ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,ae[0].width,ae[0].height);for(let j=0,lt=ae.length;j<lt;j++)Ut=ae[j],S.format!==Cn?Dt!==null?ne?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Dt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Zt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Dt,Yt,Ut.data):e.texImage2D(i.TEXTURE_2D,j,Zt,Ut.width,Ut.height,0,Dt,Yt,Ut.data)}else if(S.isDataArrayTexture)if(ne){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,xt.width,xt.height,xt.depth),O)if(S.layerUpdates.size>0){const j=Bl(xt.width,xt.height,S.format,S.type);for(const lt of S.layerUpdates){const zt=xt.data.subarray(lt*j/xt.data.BYTES_PER_ELEMENT,(lt+1)*j/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,xt.width,xt.height,1,Dt,Yt,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Dt,Yt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,xt.width,xt.height,xt.depth,0,Dt,Yt,xt.data);else if(S.isData3DTexture)ne?(_e&&e.texStorage3D(i.TEXTURE_3D,Et,Zt,xt.width,xt.height,xt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Dt,Yt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,xt.width,xt.height,xt.depth,0,Dt,Yt,xt.data);else if(S.isFramebufferTexture){if(_e)if(ne)e.texStorage2D(i.TEXTURE_2D,Et,Zt,xt.width,xt.height);else{let j=xt.width,lt=xt.height;for(let zt=0;zt<Et;zt++)e.texImage2D(i.TEXTURE_2D,zt,Zt,j,lt,0,Dt,Yt,null),j>>=1,lt>>=1}}else if(ae.length>0){if(ne&&_e){const j=ft(ae[0]);e.texStorage2D(i.TEXTURE_2D,Et,Zt,j.width,j.height)}for(let j=0,lt=ae.length;j<lt;j++)Ut=ae[j],ne?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Dt,Yt,Ut):e.texImage2D(i.TEXTURE_2D,j,Zt,Dt,Yt,Ut);S.generateMipmaps=!1}else if(ne){if(_e){const j=ft(xt);e.texStorage2D(i.TEXTURE_2D,Et,Zt,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Yt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Dt,Yt,xt);f(S)&&p(st),kt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ot(R,S,X){if(S.image.length!==6)return;const st=et(R,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);const rt=n.get(ut);if(ut.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+X);const kt=ue.getPrimaries(ue.workingColorSpace),Tt=S.colorSpace===hi?null:ue.getPrimaries(S.colorSpace),Rt=S.colorSpace===hi||kt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const oe=S.isCompressedTexture||S.image[0].isCompressedTexture,xt=S.image[0]&&S.image[0].isDataTexture,Dt=[];for(let lt=0;lt<6;lt++)!oe&&!xt?Dt[lt]=x(S.image[lt],!0,s.maxCubemapSize):Dt[lt]=xt?S.image[lt].image:S.image[lt],Dt[lt]=Q(S,Dt[lt]);const Yt=Dt[0],Zt=o.convert(S.format,S.colorSpace),Ut=o.convert(S.type),ae=v(S.internalFormat,Zt,Ut,S.colorSpace),ne=S.isVideoTexture!==!0,_e=rt.__version===void 0||st===!0,O=ut.dataReady;let Et=A(S,Yt);pt(i.TEXTURE_CUBE_MAP,S);let j;if(oe){ne&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ae,Yt.width,Yt.height);for(let lt=0;lt<6;lt++){j=Dt[lt].mipmaps;for(let zt=0;zt<j.length;zt++){const Ct=j[zt];S.format!==Cn?Zt!==null?ne?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Ct.width,Ct.height,Zt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,ae,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,0,0,Ct.width,Ct.height,Zt,Ut,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt,ae,Ct.width,Ct.height,0,Zt,Ut,Ct.data)}}}else{if(j=S.mipmaps,ne&&_e){j.length>0&&Et++;const lt=ft(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ae,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(xt){ne?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Dt[lt].width,Dt[lt].height,Zt,Ut,Dt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ae,Dt[lt].width,Dt[lt].height,0,Zt,Ut,Dt[lt].data);for(let zt=0;zt<j.length;zt++){const Qt=j[zt].image[lt].image;ne?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Qt.width,Qt.height,Zt,Ut,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,ae,Qt.width,Qt.height,0,Zt,Ut,Qt.data)}}else{ne?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Zt,Ut,Dt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ae,Zt,Ut,Dt[lt]);for(let zt=0;zt<j.length;zt++){const Ct=j[zt];ne?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,0,0,Zt,Ut,Ct.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,zt+1,ae,Zt,Ut,Ct.image[lt])}}}f(S)&&p(i.TEXTURE_CUBE_MAP),rt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function mt(R,S,X,st,ut,rt){const kt=o.convert(X.format,X.colorSpace),Tt=o.convert(X.type),Rt=v(X.internalFormat,kt,Tt,X.colorSpace),oe=n.get(S),xt=n.get(X);if(xt.__renderTarget=S,!oe.__hasExternalTextures){const Dt=Math.max(1,S.width>>rt),Yt=Math.max(1,S.height>>rt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Rt,Dt,Yt,S.depth,0,kt,Tt,null):e.texImage2D(ut,rt,Rt,Dt,Yt,0,kt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ut,xt.__webglTexture,0,tt(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ut,xt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const st=S.depthTexture,ut=st&&st.isDepthTexture?st.type:null,rt=y(S.stencilBuffer,ut),kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=tt(S);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,rt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,R)}else{const st=S.textures;for(let ut=0;ut<st.length;ut++){const rt=st[ut],kt=o.convert(rt.format,rt.colorSpace),Tt=o.convert(rt.type),Rt=v(rt.internalFormat,kt,Tt,rt.colorSpace),oe=tt(S);X&&_t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Rt,S.width,S.height):_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const ut=st.__webglTexture,rt=tt(S);if(S.depthTexture.format===hs)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(S.depthTexture.format===ys)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Ht(R){const S=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",ut)};st.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");vt(S.__webglFramebuffer,R)}else if(X){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),it(S.__webglDepthbuffer[st],R,!1);else{const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),it(S.__webglDepthbuffer,R,!1);else{const st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,S,X){const st=n.get(R);S!==void 0&&mt(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ht(R)}function $t(R){const S=R.texture,X=n.get(R),st=n.get(S);R.addEventListener("dispose",z);const ut=R.textures,rt=R.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,r.memory.textures++),rt){X.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Tt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)X.__webglFramebuffer[Tt][Rt]=i.createFramebuffer()}else X.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)X.__webglFramebuffer[Tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Tt=0,Rt=ut.length;Tt<Rt;Tt++){const oe=n.get(ut[Tt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&_t(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ut.length;Tt++){const Rt=ut[Tt];X.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt]);const oe=o.convert(Rt.format,Rt.colorSpace),xt=o.convert(Rt.type),Dt=v(Rt.internalFormat,oe,xt,Rt.colorSpace,R.isXRRenderTarget===!0),Yt=tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),it(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),pt(i.TEXTURE_CUBE_MAP,S);for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)mt(X.__webglFramebuffer[Tt][Rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Rt);else mt(X.__webglFramebuffer[Tt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);f(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Tt=0,Rt=ut.length;Tt<Rt;Tt++){const oe=ut[Tt],xt=n.get(oe);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),pt(i.TEXTURE_2D,oe),mt(X.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),f(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,st.__webglTexture),pt(Tt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)mt(X.__webglFramebuffer[Rt],R,S,i.COLOR_ATTACHMENT0,Tt,Rt);else mt(X.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Tt,0);f(S)&&p(Tt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function ht(R){const S=R.textures;for(let X=0,st=S.length;X<st;X++){const ut=S[X];if(f(ut)){const rt=_(R),kt=n.get(ut).__webglTexture;e.bindTexture(rt,kt),p(rt),e.unbindTexture()}}}const L=[],b=[];function ct(R){if(R.samples>0){if(_t(R)===!1){const S=R.textures,X=R.width,st=R.height;let ut=i.COLOR_BUFFER_BIT;const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(R),Tt=S.length>1;if(Tt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const oe=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,X,st,0,0,X,st,ut,i.NEAREST),c===!0&&(L.length=0,b.length=0,L.push(i.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(L.push(rt),b.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);const oe=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function tt(R){return Math.min(s.maxSamples,R.samples)}function _t(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(R){const S=r.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Q(R,S){const X=R.colorSpace,st=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==vs&&X!==hi&&(ue.getTransfer(X)===ye?(st!==Cn||ut!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=St,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t}function Ox(i,t){function e(n,s=hi){let o;const r=ue.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ao)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Cn)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Nh)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===Fh)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===$o||n===Jo||n===jo||n===Qo)if(r===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Da)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ba||n===ka)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Oa||n===Ba)return r===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ka)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===$a||n===Ja||n===ja||n===Qa||n===tc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ga)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return r===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===ec||n===nc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===tr)return r===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===ic||n===sc||n===oc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===tr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new tn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Bx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vx extends ws{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,g=null,m=null;const x=new Gx,f=e.getContextAttributes();let p=null,_=null;const v=[],y=[],A=new yt;let C=null;const z=new dn;z.viewport=new ve;const P=new dn;P.viewport=new ve;const w=[z,P],M=new lp;let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ot=v[H];return ot===void 0&&(ot=new Jr,v[H]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(H){let ot=v[H];return ot===void 0&&(ot=new Jr,v[H]=ot),ot.getGripSpace()},this.getHand=function(H){let ot=v[H];return ot===void 0&&(ot=new Jr,v[H]=ot),ot.getHandSpace()};function U(H){const ot=y.indexOf(H.inputSource);if(ot===-1)return;const mt=v[ot];mt!==void 0&&(mt.update(H.inputSource,H.frame,l||r),mt.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let H=0;H<v.length;H++){const ot=y[H];ot!==null&&(y[H]=null,v[H].disconnect(ot))}E=null,N=null,x.reset(),t.setRenderTarget(p),g=null,u=null,d=null,s=null,_=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),f.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,it=null,vt=null;f.depth&&(vt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=f.stencil?ys:hs,it=f.stencil?xs:Fi);const Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Oi(u.textureWidth,u.textureHeight,{format:Cn,type:ei,depthTexture:new jh(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const mt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Oi(g.framebufferWidth,g.framebufferHeight,{format:Cn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(H){for(let ot=0;ot<H.removed.length;ot++){const mt=H.removed[ot],it=y.indexOf(mt);it>=0&&(y[it]=null,v[it].disconnect(mt))}for(let ot=0;ot<H.added.length;ot++){const mt=H.added[ot];let it=y.indexOf(mt);if(it===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=y.length){y.push(mt),it=Ht;break}else if(y[Ht]===null){y[Ht]=mt,it=Ht;break}if(it===-1)break}const vt=v[it];vt&&vt.connect(mt)}}const q=new I,$=new I;function F(H,ot,mt){q.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(mt.matrixWorld);const it=q.distanceTo($),vt=ot.projectionMatrix.elements,Ht=mt.projectionMatrix.elements,St=vt[14]/(vt[10]-1),$t=vt[14]/(vt[10]+1),ht=(vt[9]+1)/vt[5],L=(vt[9]-1)/vt[5],b=(vt[8]-1)/vt[0],ct=(Ht[8]+1)/Ht[0],tt=St*b,_t=St*ct,J=it/(-b+ct),Q=J*-b;if(ot.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Q),H.translateZ(J),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),vt[10]===-1)H.projectionMatrix.copy(ot.projectionMatrix),H.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const ft=St+J,R=$t+J,S=tt-Q,X=_t+(it-Q),st=ht*$t/R*ft,ut=L*$t/R*ft;H.projectionMatrix.makePerspective(S,X,st,ut,ft,R),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function B(H,ot){ot===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ot.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ot=H.near,mt=H.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),M.near=P.near=z.near=ot,M.far=P.far=z.far=mt,(E!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,N=M.far),z.layers.mask=H.layers.mask|2,P.layers.mask=H.layers.mask|4,M.layers.mask=z.layers.mask|P.layers.mask;const it=H.parent,vt=M.cameras;B(M,it);for(let Ht=0;Ht<vt.length;Ht++)B(vt[Ht],it);vt.length===2?F(M,z,P):M.projectionMatrix.copy(z.projectionMatrix),Y(H,M,it)};function Y(H,ot,mt){mt===null?H.matrix.copy(ot.matrixWorld):(H.matrix.copy(mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(ot.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ot.projectionMatrix),H.projectionMatrixInverse.copy(ot.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=js*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let nt=null;function pt(H,ot){if(h=ot.getViewerPose(l||r),m=ot,h!==null){const mt=h.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let it=!1;mt.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let St=0;St<mt.length;St++){const $t=mt[St];let ht=null;if(g!==null)ht=g.getViewport($t);else{const b=d.getViewSubImage(u,$t);ht=b.viewport,St===0&&(t.setRenderTargetTextures(_,b.colorTexture,u.ignoreDepthValues?void 0:b.depthStencilTexture),t.setRenderTarget(_))}let L=w[St];L===void 0&&(L=new dn,L.layers.enable(St),L.viewport=new ve,w[St]=L),L.matrix.fromArray($t.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray($t.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(ht.x,ht.y,ht.width,ht.height),St===0&&(M.matrix.copy(L.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(L)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const St=d.getDepthInformation(mt[0]);St&&St.isValid&&St.texture&&x.init(t,St,s.renderState)}}for(let mt=0;mt<v.length;mt++){const it=y[mt],vt=v[mt];it!==null&&vt!==void 0&&vt.update(it,ot,l||r)}nt&&nt(H,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}const et=new cu;et.setAnimationLoop(pt),this.setAnimationLoop=function(H){nt=H},this.dispose=function(){}}}const Ei=new On,Hx=new Se;function Wx(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Zh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(f,p):p.isMeshToonMaterial?(o(f,p),d(f,p)):p.isMeshPhongMaterial?(o(f,p),h(f,p)):p.isMeshStandardMaterial?(o(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,y)):p.isMeshMatcapMaterial?(o(f,p),m(f,p)):p.isMeshDepthMaterial?o(f,p):p.isMeshDistanceMaterial?(o(f,p),x(f,p)):p.isMeshNormalMaterial?o(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,_,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Qe&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Qe&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(f.envMap.value=v,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Ei)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,_,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=v*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,_){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){const _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",f));const A=v.program;n.updateUBOMapping(_,A);const C=t.render.frame;o[_.id]!==C&&(u(_),o[_.id]=C)}function h(_){const v=d();_.__bindingPointIndex=v;const y=i.createBuffer(),A=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const v=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,z=y.length;C<z;C++){const P=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,M=P.length;w<M;w++){const E=P[w];if(g(E,C,w,A)===!0){const N=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let G=0;for(let W=0;W<U.length;W++){const q=U[W],$=x(q);typeof q=="number"||typeof q=="boolean"?(E.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,N+G,E.__data)):q.isMatrix3?(E.__data[0]=q.elements[0],E.__data[1]=q.elements[1],E.__data[2]=q.elements[2],E.__data[3]=0,E.__data[4]=q.elements[3],E.__data[5]=q.elements[4],E.__data[6]=q.elements[5],E.__data[7]=0,E.__data[8]=q.elements[6],E.__data[9]=q.elements[7],E.__data[10]=q.elements[8],E.__data[11]=0):(q.toArray(E.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(_,v,y,A){const C=_.value,z=v+"_"+y;if(A[z]===void 0)return typeof C=="number"||typeof C=="boolean"?A[z]=C:A[z]=C.clone(),!0;{const P=A[z];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[z]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function m(_){const v=_.uniforms;let y=0;const A=16;for(let z=0,P=v.length;z<P;z++){const w=Array.isArray(v[z])?v[z]:[v[z]];for(let M=0,E=w.length;M<E;M++){const N=w[M],U=Array.isArray(N.value)?N.value:[N.value];for(let G=0,W=U.length;G<W;G++){const q=U[G],$=x(q),F=y%A,B=F%$.boundary,Y=F+B;y+=B,Y!==0&&A-Y<$.storage&&(y+=A-Y),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=$.storage}}}const C=y%A;return C>0&&(y+=A-C),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function f(_){const v=_.target;v.removeEventListener("dispose",f);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class qx{constructor(t={}){const{canvas:e=qd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const m=new Uint32Array(4),x=new Int32Array(4);let f=null,p=null;const _=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=fi,this.toneMappingExposure=1;const y=this;let A=!1,C=0,z=0,P=null,w=-1,M=null;const E=new ve,N=new ve;let U=null;const G=new Gt(0);let W=0,q=e.width,$=e.height,F=1,B=null,Y=null;const nt=new ve(0,0,q,$),pt=new ve(0,0,q,$);let et=!1;const H=new Cc;let ot=!1,mt=!1;this.transmissionResolutionScale=1;const it=new Se,vt=new Se,Ht=new I,St=new ve,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function L(){return P===null?F:1}let b=n;function ct(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),b===null){const k="webgl2";if(b=ct(k,T),b===null)throw ct(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,_t,J,Q,ft,R,S,X,st,ut,rt,kt,Tt,Rt,oe,xt,Dt,Yt,Zt,Ut,ae,ne,_e,O;function Et(){tt=new ng(b),tt.init(),ne=new Ox(b,tt),_t=new Km(b,tt,t,ne),J=new Nx(b,tt),_t.reverseDepthBuffer&&u&&J.buffers.depth.setReversed(!0),Q=new og(b),ft=new Sx,R=new Fx(b,tt,J,ft,_t,ne,Q),S=new Jm(y),X=new eg(y),st=new up(b),_e=new Ym(b,st),ut=new ig(b,st,Q,_e),rt=new ag(b,ut,st,Q),Zt=new rg(b,_t,R),xt=new $m(ft),kt=new wx(y,S,X,tt,_t,_e,xt),Tt=new Wx(y,ft),Rt=new Tx,oe=new Px(tt),Yt=new qm(y,S,X,J,rt,g,c),Dt=new Dx(y,rt,_t),O=new Xx(b,Q,_t,J),Ut=new Zm(b,tt,Q),ae=new sg(b,tt,Q),Q.programs=kt.programs,y.capabilities=_t,y.extensions=tt,y.properties=ft,y.renderLists=Rt,y.shadowMap=Dt,y.state=J,y.info=Q}Et();const j=new Vx(y,b);this.xr=j,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(q,$,!1))},this.getSize=function(T){return T.set(q,$)},this.setSize=function(T,k,Z=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,$=k,e.width=Math.floor(T*F),e.height=Math.floor(k*F),Z===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(q*F,$*F).floor()},this.setDrawingBufferSize=function(T,k,Z){q=T,$=k,F=Z,e.width=Math.floor(T*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,k,Z,K){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,k,Z,K),J.viewport(E.copy(nt).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(pt)},this.setScissor=function(T,k,Z,K){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,k,Z,K),J.scissor(N.copy(pt).multiplyScalar(F).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){J.setScissorTest(et=T)},this.setOpaqueSort=function(T){B=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Z=!0){let K=0;if(T){let V=!1;if(P!==null){const gt=P.texture.format;V=gt===bc||gt===Sc||gt===wc}if(V){const gt=P.texture.type,At=gt===ei||gt===Fi||gt===Js||gt===xs||gt===_c||gt===Mc,Pt=Yt.getClearColor(),Nt=Yt.getClearAlpha(),Kt=Pt.r,Jt=Pt.g,Wt=Pt.b;At?(m[0]=Kt,m[1]=Jt,m[2]=Wt,m[3]=Nt,b.clearBufferuiv(b.COLOR,0,m)):(x[0]=Kt,x[1]=Jt,x[2]=Wt,x[3]=Nt,b.clearBufferiv(b.COLOR,0,x))}else K|=b.COLOR_BUFFER_BIT}k&&(K|=b.DEPTH_BUFFER_BIT),Z&&(K|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt.dispose(),Rt.dispose(),oe.dispose(),ft.dispose(),S.dispose(),X.dispose(),rt.dispose(),_e.dispose(),O.dispose(),kt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Kc),j.removeEventListener("sessionend",$c),vi.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Q.autoReset,k=Dt.enabled,Z=Dt.autoUpdate,K=Dt.needsUpdate,V=Dt.type;Et(),Q.autoReset=T,Dt.enabled=k,Dt.autoUpdate=Z,Dt.needsUpdate=K,Dt.type=V}function Ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qt(T){const k=T.target;k.removeEventListener("dispose",Qt),Ee(k)}function Ee(T){He(T),ft.remove(T)}function He(T){const k=ft.get(T).programs;k!==void 0&&(k.forEach(function(Z){kt.releaseProgram(Z)}),T.isShaderMaterial&&kt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Z,K,V,gt){k===null&&(k=$t);const At=V.isMesh&&V.matrixWorld.determinant()<0,Pt=Bu(T,k,Z,K,V);J.setMaterial(K,At);let Nt=Z.index,Kt=1;if(K.wireframe===!0){if(Nt=ut.getWireframeAttribute(Z),Nt===void 0)return;Kt=2}const Jt=Z.drawRange,Wt=Z.attributes.position;let le=Jt.start*Kt,pe=(Jt.start+Jt.count)*Kt;gt!==null&&(le=Math.max(le,gt.start*Kt),pe=Math.min(pe,(gt.start+gt.count)*Kt)),Nt!==null?(le=Math.max(le,0),pe=Math.min(pe,Nt.count)):Wt!=null&&(le=Math.max(le,0),pe=Math.min(pe,Wt.count));const Ie=pe-le;if(Ie<0||Ie===1/0)return;_e.setup(V,K,Pt,Z,Nt);let Ae,he=Ut;if(Nt!==null&&(Ae=st.get(Nt),he=ae,he.setIndex(Ae)),V.isMesh)K.wireframe===!0?(J.setLineWidth(K.wireframeLinewidth*L()),he.setMode(b.LINES)):he.setMode(b.TRIANGLES);else if(V.isLine){let Xt=K.linewidth;Xt===void 0&&(Xt=1),J.setLineWidth(Xt*L()),V.isLineSegments?he.setMode(b.LINES):V.isLineLoop?he.setMode(b.LINE_LOOP):he.setMode(b.LINE_STRIP)}else V.isPoints?he.setMode(b.POINTS):V.isSprite&&he.setMode(b.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))he.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Xt=V._multiDrawStarts,Ve=V._multiDrawCounts,me=V._multiDrawCount,Sn=Nt?st.get(Nt).bytesPerElement:1,Gi=ft.get(K).currentProgram.getUniforms();for(let ln=0;ln<me;ln++)Gi.setValue(b,"_gl_DrawID",ln),he.render(Xt[ln]/Sn,Ve[ln])}else if(V.isInstancedMesh)he.renderInstances(le,Ie,V.count);else if(Z.isInstancedBufferGeometry){const Xt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,Xt);he.renderInstances(le,Ie,Ve)}else he.render(le,Ie)};function ge(T,k,Z){T.transparent===!0&&T.side===de&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,yo(T,k,Z),T.side=yi,T.needsUpdate=!0,yo(T,k,Z),T.side=de):yo(T,k,Z)}this.compile=function(T,k,Z=null){Z===null&&(Z=T),p=oe.get(Z),p.init(k),v.push(p),Z.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==Z&&T.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){const Pt=gt[At];ge(Pt,Z,V),K.add(Pt)}else ge(gt,Z,V),K.add(gt)}),p=v.pop(),K},this.compileAsync=function(T,k,Z=null){const K=this.compile(T,k,Z);return new Promise(V=>{function gt(){if(K.forEach(function(At){ft.get(At).currentProgram.isReady()&&K.delete(At)}),K.size===0){V(T);return}setTimeout(gt,10)}tt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let wn=null;function Vn(T){wn&&wn(T)}function Kc(){vi.stop()}function $c(){vi.start()}const vi=new cu;vi.setAnimationLoop(Vn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){wn=T,j.setAnimationLoop(T),T===null?vi.stop():vi.start()},j.addEventListener("sessionstart",Kc),j.addEventListener("sessionend",$c),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,P),p=oe.get(T,v.length),p.init(k),v.push(p),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H.setFromProjectionMatrix(vt),mt=this.localClippingEnabled,ot=xt.init(this.clippingPlanes,mt),f=Rt.get(T,_.length),f.init(),_.push(f),j.enabled===!0&&j.isPresenting===!0){const gt=y.xr.getDepthSensingMesh();gt!==null&&zr(gt,k,-1/0,y.sortObjects)}zr(T,k,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(B,Y),ht=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ht&&Yt.addToRenderList(f,T),this.info.render.frame++,ot===!0&&xt.beginShadows();const Z=p.state.shadowsArray;Dt.render(Z,T,k),ot===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=f.opaque,V=f.transmissive;if(p.setupLights(),k.isArrayCamera){const gt=k.cameras;if(V.length>0)for(let At=0,Pt=gt.length;At<Pt;At++){const Nt=gt[At];jc(K,V,T,Nt)}ht&&Yt.render(T);for(let At=0,Pt=gt.length;At<Pt;At++){const Nt=gt[At];Jc(f,T,Nt,Nt.viewport)}}else V.length>0&&jc(K,V,T,k),ht&&Yt.render(T),Jc(f,T,k);P!==null&&z===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,k),_e.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&xt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?f=_[_.length-1]:f=null};function zr(T,k,Z,K){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){K&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);const At=rt.update(T),Pt=T.material;Pt.visible&&f.push(T,At,Pt,Z,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){const At=rt.update(T),Pt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),St.copy(At.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Pt)){const Nt=At.groups;for(let Kt=0,Jt=Nt.length;Kt<Jt;Kt++){const Wt=Nt[Kt],le=Pt[Wt.materialIndex];le&&le.visible&&f.push(T,At,le,Z,St.z,Wt)}}else Pt.visible&&f.push(T,At,Pt,Z,St.z,null)}}const gt=T.children;for(let At=0,Pt=gt.length;At<Pt;At++)zr(gt[At],k,Z,K)}function Jc(T,k,Z,K){const V=T.opaque,gt=T.transmissive,At=T.transparent;p.setupLightsView(Z),ot===!0&&xt.setGlobalState(y.clippingPlanes,Z),K&&J.viewport(E.copy(K)),V.length>0&&xo(V,k,Z),gt.length>0&&xo(gt,k,Z),At.length>0&&xo(At,k,Z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function jc(T,k,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Oi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ao:ei,minFilter:Ni,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const gt=p.state.transmissionRenderTarget[K.id],At=K.viewport||E;gt.setSize(At.z*y.transmissionResolutionScale,At.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor(G),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ht&&Yt.render(Z);const Nt=y.toneMapping;y.toneMapping=fi;const Kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ot===!0&&xt.setGlobalState(y.clippingPlanes,K),xo(T,Z,K),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Wt=0,le=k.length;Wt<le;Wt++){const pe=k[Wt],Ie=pe.object,Ae=pe.geometry,he=pe.material,Xt=pe.group;if(he.side===de&&Ie.layers.test(K.layers)){const Ve=he.side;he.side=Qe,he.needsUpdate=!0,Qc(Ie,Z,K,Ae,he,Xt),he.side=Ve,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}y.setRenderTarget(Pt),y.setClearColor(G,W),Kt!==void 0&&(K.viewport=Kt),y.toneMapping=Nt}function xo(T,k,Z){const K=k.isScene===!0?k.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){const At=T[V],Pt=At.object,Nt=At.geometry,Kt=K===null?At.material:K,Jt=At.group;Pt.layers.test(Z.layers)&&Qc(Pt,k,Z,Nt,Kt,Jt)}}function Qc(T,k,Z,K,V,gt){T.onBeforeRender(y,k,Z,K,V,gt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,k,Z,K,T,gt),V.transparent===!0&&V.side===de&&V.forceSinglePass===!1?(V.side=Qe,V.needsUpdate=!0,y.renderBufferDirect(Z,k,K,V,T,gt),V.side=yi,V.needsUpdate=!0,y.renderBufferDirect(Z,k,K,V,T,gt),V.side=de):y.renderBufferDirect(Z,k,K,V,T,gt),T.onAfterRender(y,k,Z,K,V,gt)}function yo(T,k,Z){k.isScene!==!0&&(k=$t);const K=ft.get(T),V=p.state.lights,gt=p.state.shadowsArray,At=V.state.version,Pt=kt.getParameters(T,V.state,gt,k,Z),Nt=kt.getProgramCacheKey(Pt);let Kt=K.programs;K.environment=T.isMeshStandardMaterial?k.environment:null,K.fog=k.fog,K.envMap=(T.isMeshStandardMaterial?X:S).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",Qt),Kt=new Map,K.programs=Kt);let Jt=Kt.get(Nt);if(Jt!==void 0){if(K.currentProgram===Jt&&K.lightsStateVersion===At)return el(T,Pt),Jt}else Pt.uniforms=kt.getUniforms(T),T.onBeforeCompile(Pt,y),Jt=kt.acquireProgram(Pt,Nt),Kt.set(Nt,Jt),K.uniforms=Pt.uniforms;const Wt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=xt.uniform),el(T,Pt),K.needsLights=Gu(T),K.lightsStateVersion=At,K.needsLights&&(Wt.ambientLightColor.value=V.state.ambient,Wt.lightProbe.value=V.state.probe,Wt.directionalLights.value=V.state.directional,Wt.directionalLightShadows.value=V.state.directionalShadow,Wt.spotLights.value=V.state.spot,Wt.spotLightShadows.value=V.state.spotShadow,Wt.rectAreaLights.value=V.state.rectArea,Wt.ltc_1.value=V.state.rectAreaLTC1,Wt.ltc_2.value=V.state.rectAreaLTC2,Wt.pointLights.value=V.state.point,Wt.pointLightShadows.value=V.state.pointShadow,Wt.hemisphereLights.value=V.state.hemi,Wt.directionalShadowMap.value=V.state.directionalShadowMap,Wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Wt.spotShadowMap.value=V.state.spotShadowMap,Wt.spotLightMatrix.value=V.state.spotLightMatrix,Wt.spotLightMap.value=V.state.spotLightMap,Wt.pointShadowMap.value=V.state.pointShadowMap,Wt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Jt,K.uniformsList=null,Jt}function tl(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function el(T,k){const Z=ft.get(T);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Bu(T,k,Z,K,V){k.isScene!==!0&&(k=$t),R.resetTextureUnits();const gt=k.fog,At=K.isMeshStandardMaterial?k.environment:null,Pt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vs,Nt=(K.isMeshStandardMaterial?X:S).get(K.envMap||At),Kt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Jt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Wt=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,pe=!!Z.morphAttributes.color;let Ie=fi;K.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ie=y.toneMapping);const Ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=Ae!==void 0?Ae.length:0,Xt=ft.get(K),Ve=p.state.lights;if(ot===!0&&(mt===!0||T!==M)){const $e=T===M&&K.id===w;xt.setState(K,T,$e)}let me=!1;K.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ve.state.version||Xt.outputColorSpace!==Pt||V.isBatchedMesh&&Xt.batching===!1||!V.isBatchedMesh&&Xt.batching===!0||V.isBatchedMesh&&Xt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Xt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Xt.instancing===!1||!V.isInstancedMesh&&Xt.instancing===!0||V.isSkinnedMesh&&Xt.skinning===!1||!V.isSkinnedMesh&&Xt.skinning===!0||V.isInstancedMesh&&Xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xt.instancingMorph===!1&&V.morphTexture!==null||Xt.envMap!==Nt||K.fog===!0&&Xt.fog!==gt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==xt.numPlanes||Xt.numIntersection!==xt.numIntersection)||Xt.vertexAlphas!==Kt||Xt.vertexTangents!==Jt||Xt.morphTargets!==Wt||Xt.morphNormals!==le||Xt.morphColors!==pe||Xt.toneMapping!==Ie||Xt.morphTargetsCount!==he)&&(me=!0):(me=!0,Xt.__version=K.version);let Sn=Xt.currentProgram;me===!0&&(Sn=yo(K,k,V));let Gi=!1,ln=!1,Rs=!1;const be=Sn.getUniforms(),mn=Xt.uniforms;if(J.useProgram(Sn.program)&&(Gi=!0,ln=!0,Rs=!0),K.id!==w&&(w=K.id,ln=!0),Gi||M!==T){J.buffers.depth.getReversed()?(it.copy(T.projectionMatrix),Zd(it),Kd(it),be.setValue(b,"projectionMatrix",it)):be.setValue(b,"projectionMatrix",T.projectionMatrix),be.setValue(b,"viewMatrix",T.matrixWorldInverse);const on=be.map.cameraPosition;on!==void 0&&on.setValue(b,Ht.setFromMatrixPosition(T.matrixWorld)),_t.logarithmicDepthBuffer&&be.setValue(b,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&be.setValue(b,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,ln=!0,Rs=!0)}if(V.isSkinnedMesh){be.setOptional(b,V,"bindMatrix"),be.setOptional(b,V,"bindMatrixInverse");const $e=V.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),be.setValue(b,"boneTexture",$e.boneTexture,R))}V.isBatchedMesh&&(be.setOptional(b,V,"batchingTexture"),be.setValue(b,"batchingTexture",V._matricesTexture,R),be.setOptional(b,V,"batchingIdTexture"),be.setValue(b,"batchingIdTexture",V._indirectTexture,R),be.setOptional(b,V,"batchingColorTexture"),V._colorsTexture!==null&&be.setValue(b,"batchingColorTexture",V._colorsTexture,R));const gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Zt.update(V,Z,Sn),(ln||Xt.receiveShadow!==V.receiveShadow)&&(Xt.receiveShadow=V.receiveShadow,be.setValue(b,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(mn.envMap.value=Nt,mn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),ln&&(be.setValue(b,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&ku(mn,Rs),gt&&K.fog===!0&&Tt.refreshFogUniforms(mn,gt),Tt.refreshMaterialUniforms(mn,K,F,$,p.state.transmissionRenderTarget[T.id]),er.upload(b,tl(Xt),mn,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(er.upload(b,tl(Xt),mn,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&be.setValue(b,"center",V.center),be.setValue(b,"modelViewMatrix",V.modelViewMatrix),be.setValue(b,"normalMatrix",V.normalMatrix),be.setValue(b,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const $e=K.uniformsGroups;for(let on=0,Rr=$e.length;on<Rr;on++){const _i=$e[on];O.update(_i,Sn),O.bind(_i,Sn)}}return Sn}function ku(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Gu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,k,Z){ft.get(T.texture).__webglTexture=k,ft.get(T.depthTexture).__webglTexture=Z;const K=ft.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){const Z=ft.get(T);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};const Vu=b.createFramebuffer();this.setRenderTarget=function(T,k=0,Z=0){P=T,C=k,z=Z;let K=!0,V=null,gt=!1,At=!1;if(T){const Nt=ft.get(T);if(Nt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(b.FRAMEBUFFER,null),K=!1;else if(Nt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Nt.__hasExternalTextures)R.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Wt=T.depthTexture;if(Nt.__boundDepthTexture!==Wt){if(Wt!==null&&ft.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(At=!0);const Jt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?V=Jt[k][Z]:V=Jt[k],gt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?V=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[Z]:V=Jt,E.copy(T.viewport),N.copy(T.scissor),U=T.scissorTest}else E.copy(nt).multiplyScalar(F).floor(),N.copy(pt).multiplyScalar(F).floor(),U=et;if(Z!==0&&(V=Vu),J.bindFramebuffer(b.FRAMEBUFFER,V)&&K&&J.drawBuffers(T,V),J.viewport(E),J.scissor(N),J.setScissorTest(U),gt){const Nt=ft.get(T.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+k,Nt.__webglTexture,Z)}else if(At){const Nt=ft.get(T.texture),Kt=k;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Nt.__webglTexture,Z,Kt)}else if(T!==null&&Z!==0){const Nt=ft.get(T.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Nt.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(T,k,Z,K,V,gt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){J.bindFramebuffer(b.FRAMEBUFFER,Pt);try{const Nt=T.texture,Kt=Nt.format,Jt=Nt.type;if(!_t.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-K&&Z>=0&&Z<=T.height-V&&b.readPixels(k,Z,K,V,ne.convert(Kt),ne.convert(Jt),gt)}finally{const Nt=P!==null?ft.get(P).__webglFramebuffer:null;J.bindFramebuffer(b.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Z,K,V,gt,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){const Nt=T.texture,Kt=Nt.format,Jt=Nt.type;if(!_t.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-K&&Z>=0&&Z<=T.height-V){J.bindFramebuffer(b.FRAMEBUFFER,Pt);const Wt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Wt),b.bufferData(b.PIXEL_PACK_BUFFER,gt.byteLength,b.STREAM_READ),b.readPixels(k,Z,K,V,ne.convert(Kt),ne.convert(Jt),0);const le=P!==null?ft.get(P).__webglFramebuffer:null;J.bindFramebuffer(b.FRAMEBUFFER,le);const pe=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Yd(b,pe,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Wt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,gt),b.deleteBuffer(Wt),b.deleteSync(pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,Z=0){T.isTexture!==!0&&(Ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);const K=Math.pow(2,-Z),V=Math.floor(T.image.width*K),gt=Math.floor(T.image.height*K),At=k!==null?k.x:0,Pt=k!==null?k.y:0;R.setTexture2D(T,0),b.copyTexSubImage2D(b.TEXTURE_2D,Z,0,0,At,Pt,V,gt),J.unbindTexture()};const Hu=b.createFramebuffer(),Wu=b.createFramebuffer();this.copyTextureToTexture=function(T,k,Z=null,K=null,V=0,gt=null){T.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],k=arguments[2],gt=arguments[3]||0,Z=null),gt===null&&(V!==0?(Ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=V,V=0):gt=0);let At,Pt,Nt,Kt,Jt,Wt,le,pe,Ie;const Ae=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(Z!==null)At=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Kt=Z.min.x,Jt=Z.min.y,Wt=Z.isBox3?Z.min.z:0;else{const gn=Math.pow(2,-V);At=Math.floor(Ae.width*gn),Pt=Math.floor(Ae.height*gn),T.isDataArrayTexture?Nt=Ae.depth:T.isData3DTexture?Nt=Math.floor(Ae.depth*gn):Nt=1,Kt=0,Jt=0,Wt=0}K!==null?(le=K.x,pe=K.y,Ie=K.z):(le=0,pe=0,Ie=0);const he=ne.convert(k.format),Xt=ne.convert(k.type);let Ve;k.isData3DTexture?(R.setTexture3D(k,0),Ve=b.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Ve=b.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Ve=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,k.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,k.unpackAlignment);const me=b.getParameter(b.UNPACK_ROW_LENGTH),Sn=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Gi=b.getParameter(b.UNPACK_SKIP_PIXELS),ln=b.getParameter(b.UNPACK_SKIP_ROWS),Rs=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,Ae.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ae.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Kt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Jt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Wt);const be=T.isDataArrayTexture||T.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const gn=ft.get(T),$e=ft.get(k),on=ft.get(gn.__renderTarget),Rr=ft.get($e.__renderTarget);J.bindFramebuffer(b.READ_FRAMEBUFFER,on.__webglFramebuffer),J.bindFramebuffer(b.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let _i=0;_i<Nt;_i++)be&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,V,Wt+_i),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ft.get(k).__webglTexture,gt,Ie+_i)),b.blitFramebuffer(Kt,Jt,At,Pt,le,pe,At,Pt,b.DEPTH_BUFFER_BIT,b.NEAREST);J.bindFramebuffer(b.READ_FRAMEBUFFER,null),J.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||ft.has(T)){const gn=ft.get(T),$e=ft.get(k);J.bindFramebuffer(b.READ_FRAMEBUFFER,Hu),J.bindFramebuffer(b.DRAW_FRAMEBUFFER,Wu);for(let on=0;on<Nt;on++)be?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,gn.__webglTexture,V,Wt+on):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,gn.__webglTexture,V),mn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,$e.__webglTexture,gt,Ie+on):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,$e.__webglTexture,gt),V!==0?b.blitFramebuffer(Kt,Jt,At,Pt,le,pe,At,Pt,b.COLOR_BUFFER_BIT,b.NEAREST):mn?b.copyTexSubImage3D(Ve,gt,le,pe,Ie+on,Kt,Jt,At,Pt):b.copyTexSubImage2D(Ve,gt,le,pe,Kt,Jt,At,Pt);J.bindFramebuffer(b.READ_FRAMEBUFFER,null),J.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?b.texSubImage3D(Ve,gt,le,pe,Ie,At,Pt,Nt,he,Xt,Ae.data):k.isCompressedArrayTexture?b.compressedTexSubImage3D(Ve,gt,le,pe,Ie,At,Pt,Nt,he,Ae.data):b.texSubImage3D(Ve,gt,le,pe,Ie,At,Pt,Nt,he,Xt,Ae):T.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,gt,le,pe,At,Pt,he,Xt,Ae.data):T.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,gt,le,pe,Ae.width,Ae.height,he,Ae.data):b.texSubImage2D(b.TEXTURE_2D,gt,le,pe,At,Pt,he,Xt,Ae);b.pixelStorei(b.UNPACK_ROW_LENGTH,me),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Sn),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Gi),b.pixelStorei(b.UNPACK_SKIP_ROWS,ln),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Rs),gt===0&&k.generateMipmaps&&b.generateMipmap(Ve),J.unbindTexture()},this.copyTextureToTexture3D=function(T,k,Z=null,K=null,V=0){return T.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,T=arguments[2],k=arguments[3],V=arguments[4]||0),Ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,Z,K,V)},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){C=0,z=0,P=null,J.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Re=[{id:1,name:"Smuggler's Cove",par:2,hint:"Pull back to set power • Slide left/right to aim • Release to shoot",tee:{x:0,y:0,z:4.1},cup:{x:0,y:0,z:-4,radius:.36},camera:{yaw:.22,pitch:.72,distance:13.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:4.6,rz:7.5,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:4.4,d:11.2,y0:0,y1:0,poly:[[-2.2,5.6],[2.2,5.6],[2.2,-2.6],[1.35,-5.6],[-1.35,-5.6],[-2.2,-2.6]]}],walls:[{x1:-2.2,z1:5.6,x2:-2.2,z2:-2.6,y:0},{x1:2.2,z1:5.6,x2:2.2,z2:-2.6,y:0},{x1:-2.2,z1:5.6,x2:2.2,z2:5.6,y:0},{x1:-2.2,z1:-2.6,x2:-1.35,z2:-5.6,y:0},{x1:2.2,z1:-2.6,x2:1.35,z2:-5.6,y:0},{x1:-1.35,z1:-5.6,x2:1.35,z2:-5.6,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-3.5,y:-.1,z:-4.1,scale:1.15,variant:0},{type:"palm",x:3.4,y:-.1,z:-3.2,scale:1,variant:1},{type:"barrel",x:-3.1,y:-.12,z:3.4,scale:1.05},{type:"torch",x:-2.6,y:-.1,z:-4.9,scale:.95},{type:"torch",x:2.6,y:-.1,z:4.5,scale:.95},{type:"bush",x:3.3,y:-.1,z:2.4,scale:1.05},{type:"anchor",x:-3.2,y:-.12,z:-.4,scale:.95,rot:.8}]},{id:2,name:"Cutlass Bend",par:3,hint:"Hit the glowing chest for a Curve Ball — or bank off the powder wall!",tee:{x:-3.2,y:0,z:4.5},cup:{x:4.5,y:0,z:-2.6,radius:.36},camera:{yaw:.32,pitch:.74,distance:15.8,target:[.3,.2,.5]},island:{cx:.4,cz:.6,rx:7.5,rz:7.4,baseY:-.22},surfaces:[{type:"green",x:-3.2,z:2.2,w:3.6,d:7.6,y0:0,y1:0},{type:"green",x:.6,z:-2.6,w:11.2,d:3.6,y0:0,y1:0}],walls:[{x1:-5,z1:6,x2:-1.4,z2:6,y:0},{x1:-5,z1:6,x2:-5,z2:-2,y:0},{x1:-5,z1:-2,x2:-2.6,z2:-4.4,y:0,bouncy:!0},{x1:-2.6,z1:-4.4,x2:6.2,z2:-4.4,y:0},{x1:6.2,z1:-4.4,x2:6.2,z2:-.8,y:0},{x1:6.2,z1:-.8,x2:-1.4,z2:-.8,y:0},{x1:-1.4,z1:-.8,x2:-1.4,z2:6,y:0}],bumpers:[{x:-2.9,y:0,z:-2.6,r:.42,bounce:1.15}],chests:[{x:-4.05,y:0,z:.4,r:.52,item:"curve",rot:.5}],movers:[],scenery:[{type:"palm",x:1.8,y:-.1,z:2.6,scale:1.2,variant:1},{type:"cannon",x:3.6,y:-.12,z:2.2,scale:1.1,rot:-2.5},{type:"shipwreck",x:-6.2,y:-.2,z:-3.6,scale:.95,rot:.4},{type:"barrel",x:.5,y:-.12,z:1,scale:1},{type:"skullRock",x:-6,y:-.15,z:3.2,scale:.95,rot:.9},{type:"bush",x:2.6,y:-.1,z:4.2,scale:1}]},{id:3,name:"Twin Sandbars",par:4,hint:"Roll over both Sun Switches in the sandbars to lower the stone barrier!",tee:{x:0,y:0,z:4.7},cup:{x:0,y:.9,z:-4.9,radius:.36},camera:{yaw:.24,pitch:.72,distance:15.6,target:[0,.45,-.3]},island:{cx:0,cz:-.3,rx:5.6,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:5.2,d:3.2,y0:0,y1:0},{type:"green",x:0,z:1.4,w:5.2,d:2.8,y0:.9,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.2,w:6.4,d:6.4,y0:.9,y1:.9},{type:"sand",x:-2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"sand",x:2.05,z:-2.1,w:2,d:2.7,y0:.9,y1:.9},{type:"fast",x:0,z:-2.1,w:1.45,d:2.7,y0:.9,y1:.9}],walls:[{x1:-2.6,z1:6,x2:2.6,z2:6,y:0},{x1:-2.6,z1:6,x2:-2.6,z2:2.8,y:0},{x1:2.6,z1:6,x2:2.6,z2:2.8,y:0},{x1:-2.6,z1:2.8,x2:-2.6,z2:0,y:0,h:1.38},{x1:2.6,z1:2.8,x2:2.6,z2:0,y:0,h:1.38},{x1:-2.6,z1:0,x2:-3.2,z2:0,y:.9},{x1:2.6,z1:0,x2:3.2,z2:0,y:.9},{x1:-3.2,z1:0,x2:-3.2,z2:-6.4,y:.9},{x1:3.2,z1:0,x2:3.2,z2:-6.4,y:.9},{x1:-3.2,z1:-6.4,x2:3.2,z2:-6.4,y:.9}],puzzleGates:[{id:"h3_barrier",kind:"barrier",x1:-3.1,z1:-3.7,x2:3.1,z2:-3.7,y:.9,h:.65}],puzzleNodes:[{kind:"floorSwitch",x:-2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}},{kind:"floorSwitch",x:2.05,y:.9,z:-2.1,r:.6,group:"h3_sun",action:{openGateIds:["h3_barrier"],message:"☀️ Sun Seals Activated! Stone Gate Lowered!"}}],runeLines:[{color:"#38bdf8",points:[[-2.05,.9,-2.1],[-2.05,.9,-3.7],[0,.9,-3.7]]},{color:"#38bdf8",points:[[2.05,.9,-2.1],[2.05,.9,-3.7],[0,.9,-3.7]]}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.4,z:-5.4,scale:1.2,variant:2},{type:"palm",x:4.3,y:.4,z:-4.5,scale:1.05,variant:0},{type:"palm",x:3.8,y:-.05,z:3.9,scale:.95,variant:1},{type:"skullRock",x:-4.2,y:.25,z:-1.4,scale:1,rot:.8},{type:"barrel",x:4.1,y:.25,z:-.8,scale:1},{type:"torch",x:-3.6,y:.45,z:-6.1,scale:.9},{type:"torch",x:3.6,y:.45,z:-6.1,scale:.9}]},{id:4,name:"Walk the Plank",par:3,hint:"Shoot straight down the ship plank — stay out of the lagoon!",hiddenCup:!0,tee:{x:0,y:0,z:5.1},cup:{x:0,y:0,z:-5.2,radius:.36},gems:[{x:-1.7,y:0,z:-3.7,r:.34,color:"#ff4d6d"},{x:1.7,y:0,z:-3.7,r:.34,color:"#4cc9f0"},{x:-1.9,y:0,z:-5.1,r:.34,color:"#2ec4b6"},{x:1.9,y:0,z:-5.1,r:.34,color:"#ffd166"},{x:-1.4,y:0,z:-6.3,r:.34,color:"#c77dff"},{x:1.4,y:0,z:-6.3,r:.34,color:"#ff9f1c"}],camera:{yaw:.28,pitch:.72,distance:16.5,target:[0,.1,-.2]},island:{cx:0,cz:-.2,rx:6.3,rz:9.1,baseY:-.78},surfaces:[{type:"water",x:0,z:.2,w:9.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:0,z:4.8,w:4.8,d:3.4,y0:0,y1:0},{type:"wood",x:0,z:.2,w:2.2,d:6,y0:0,y1:0},{type:"boost",x:0,z:1.7,w:1.4,d:1.7,y0:0,y1:0,boostDir:[0,-1],boostForce:9.5},{type:"green",x:0,z:-4.9,w:5.6,d:4.6,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.5,x2:2.4,z2:6.5,y:0},{x1:-2.4,z1:6.5,x2:-2.4,z2:3.1,y:0},{x1:2.4,z1:6.5,x2:2.4,z2:3.1,y:0},{x1:-2.4,z1:3.1,x2:-1.1,z2:3.1,y:0},{x1:2.4,z1:3.1,x2:1.1,z2:3.1,y:0},{x1:-1.1,z1:3.1,x2:-1.1,z2:1.1,y:0,h:.34},{x1:1.1,z1:3.1,x2:1.1,z2:1.1,y:0,h:.34},{x1:-1.1,z1:-1,x2:-1.1,z2:-2.6,y:0,h:.34},{x1:1.1,z1:-1,x2:1.1,z2:-2.6,y:0,h:.34},{x1:-2.8,z1:-2.6,x2:-1.1,z2:-2.6,y:0},{x1:2.8,z1:-2.6,x2:1.1,z2:-2.6,y:0},{x1:-2.8,z1:-2.6,x2:-2.8,z2:-7.2,y:0},{x1:2.8,z1:-2.6,x2:2.8,z2:-7.2,y:0},{x1:-2.8,z1:-7.2,x2:2.8,z2:-7.2,y:0}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.1,y:-.1,z:-5.8,scale:1.15,variant:0},{type:"palm",x:4.1,y:-.1,z:-4.4,scale:1,variant:2},{type:"shipwreck",x:-3.7,y:-.55,z:.3,scale:1,rot:.6},{type:"skullRock",x:3.6,y:-.48,z:-.5,scale:1.1,rot:-.8},{type:"cannon",x:-3.7,y:-.12,z:4.9,scale:1,rot:.5},{type:"barrel",x:3.5,y:-.12,z:5.1,scale:1}]},{id:5,name:"Galleon Mill",par:3,hint:"Hit the glowing chest for a Cannon Ball — or time the spinning mill sails!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:.75,z:-4.6,radius:.36},camera:{yaw:.28,pitch:.68,distance:15.8,target:[0,.55,-.3]},island:{cx:0,cz:-.2,rx:5.4,rz:8.3,baseY:-.22},surfaces:[{type:"green",x:0,z:4.2,w:4.8,d:4.4,y0:0,y1:0},{type:"green",x:0,z:.5,w:4.8,d:3,y0:.75,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-3.6,w:5.2,d:5.2,y0:.75,y1:.75}],walls:[{x1:-2.4,z1:6.4,x2:2.4,z2:6.4,y:0},{x1:-2.4,z1:6.4,x2:-2.4,z2:2,y:0},{x1:2.4,z1:6.4,x2:2.4,z2:2,y:0},{x1:-2.4,z1:2,x2:-2.4,z2:-1,y:0,h:1.25},{x1:2.4,z1:2,x2:2.4,z2:-1,y:0,h:1.25},{x1:-2.6,z1:-1,x2:-.95,z2:-1,y:.75,h:1.2},{x1:2.6,z1:-1,x2:.95,z2:-1,y:.75,h:1.2},{x1:-2.6,z1:-1,x2:-2.6,z2:-6.2,y:.75},{x1:2.6,z1:-1,x2:2.6,z2:-6.2,y:.75},{x1:-2.6,z1:-6.2,x2:2.6,z2:-6.2,y:.75}],bumpers:[],chests:[{x:1.55,y:0,z:3.1,r:.52,item:"cannon",rot:-.45}],movers:[{kind:"windmill",x:0,y:.75,z:-.85,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:1.15}],scenery:[{type:"palm",x:-4,y:.3,z:-4.2,scale:1.2,variant:1},{type:"palm",x:4,y:.3,z:-5,scale:1.1,variant:0},{type:"cannon",x:-3.6,y:-.05,z:3.8,scale:1,rot:.6},{type:"barrel",x:3.6,y:-.05,z:4.4,scale:1.05},{type:"torch",x:-3.2,y:.55,z:-1.3,scale:.95},{type:"torch",x:3.2,y:.55,z:-1.3,scale:.95}]},{id:6,name:"Powder Keg Alley",par:3,hint:"Hit a glowing Fuse Keg (or use a Cannon Ball) to blast open the Cracked Wall!",tee:{x:0,y:0,z:4.5},cup:{x:0,y:0,z:-4.4,radius:.36},camera:{yaw:.18,pitch:.76,distance:16,target:[0,.2,0]},island:{cx:0,cz:0,rx:5.9,rz:7.9,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:7.4,d:11.4,y0:0,y1:0,poly:[[-2.2,5.7],[2.2,5.7],[3.7,4],[3.7,-4],[2,-5.7],[-2,-5.7],[-3.7,-4],[-3.7,4]]},{type:"fast",x:0,z:-.2,w:4.6,d:5.2,y0:0,y1:0}],walls:[{x1:-2.2,z1:5.7,x2:2.2,z2:5.7,y:0},{x1:-3.7,z1:4,x2:-2.2,z2:5.7,y:0,bouncy:!0},{x1:3.7,z1:4,x2:2.2,z2:5.7,y:0,bouncy:!0},{x1:-3.7,z1:4,x2:-3.7,z2:-4,y:0},{x1:3.7,z1:4,x2:3.7,z2:-4,y:0},{x1:-3.7,z1:-4,x2:-2,z2:-5.7,y:0,bouncy:!0},{x1:3.7,z1:-4,x2:2,z2:-5.7,y:0,bouncy:!0},{x1:-2,z1:-5.7,x2:2,z2:-5.7,y:0}],bumpers:[{x:-1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:1.65,y:0,z:1.5,r:.46,bounce:1.32},{x:0,y:0,z:-.25,r:.54,bounce:1.38}],puzzleGates:[{id:"h6_cracked",kind:"crackedWall",x1:-3.55,z1:-3.3,x2:3.55,z2:-3.3,y:0,h:.72}],puzzleNodes:[{kind:"fuseKeg",x:-1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}},{kind:"fuseKeg",x:1.75,y:0,z:-2.2,r:.48,action:{openGateIds:["h6_cracked"],wallShatter:!0,message:"💥 Fuse Keg Detonated! Cracked Wall Shattered!"}}],runeLines:[{color:"#fb923c",points:[[-1.75,0,-2.2],[-1.75,0,-3.3],[0,0,-3.3]]},{color:"#fb923c",points:[[1.75,0,-2.2],[1.75,0,-3.3],[0,0,-3.3]]}],movers:[],scenery:[{type:"palm",x:-4.6,y:-.1,z:-4.6,scale:1.15,variant:0},{type:"palm",x:4.6,y:-.1,z:-4.4,scale:1.05,variant:2},{type:"cannon",x:-4.7,y:-.1,z:0,scale:1.05,rot:1.5},{type:"cannon",x:4.7,y:-.1,z:0,scale:1.05,rot:-1.5},{type:"barrel",x:-4.5,y:-.1,z:4.3,scale:1.05}]},{id:7,name:"Portcullis Passage",par:3,hint:"Strike the Crystal Switches to flip the Blue & Red Portcullis Gates!",tee:{x:-3,y:0,z:4.4},cup:{x:3,y:0,z:-4.4,radius:.36},camera:{yaw:.22,pitch:.76,distance:16.5,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.5,rz:8.1,baseY:-.22},surfaces:[{type:"green",x:-1.3,z:4.4,w:6,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:0,w:3.4,d:6,y0:0,y1:0},{type:"green",x:1.3,z:-4.4,w:6,d:3.2,y0:0,y1:0}],walls:[{x1:-4.3,z1:6,x2:1.7,z2:6,y:0},{x1:-4.3,z1:6,x2:-4.3,z2:2.8,y:0},{x1:-4.3,z1:2.8,x2:-1.7,z2:2.8,y:0},{x1:1.7,z1:6,x2:1.7,z2:-2.8,y:0},{x1:-1.7,z1:2.8,x2:-1.7,z2:-6,y:0},{x1:-1.7,z1:-6,x2:4.3,z2:-6,y:0},{x1:4.3,z1:-6,x2:4.3,z2:-2.8,y:0},{x1:4.3,z1:-2.8,x2:1.7,z2:-2.8,y:0}],bumpers:[{x:.9,y:0,z:5.1,r:.38,bounce:1.18},{x:-.9,y:0,z:-5.1,r:.38,bounce:1.18}],puzzleNodes:[{kind:"crystalSwitch",x:-1.1,y:0,z:3.45,r:.42},{kind:"crystalSwitch",x:1.15,y:0,z:0,r:.42}],runeLines:[{color:"#38bdf8",points:[[-1.1,0,3.45],[0,0,3.45],[0,0,1.25]]},{color:"#f43f5e",points:[[1.15,0,0],[0,0,0],[0,0,-1.25]]}],movers:[{kind:"gate",crystalColor:"blue",x1:-.85,z1:1.25,x2:.85,z2:1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:0},{kind:"gate",crystalColor:"red",x1:-.85,z1:-1.25,x2:.85,z2:-1.25,y:0,w:1.35,d:.38,h:.56,freq:1.35,phase:Math.PI}],scenery:[{type:"palm",x:-3.7,y:-.1,z:-1.6,scale:1.2,variant:2},{type:"palm",x:3.7,y:-.1,z:1.8,scale:1.15,variant:0},{type:"skullRock",x:-3.6,y:-.15,z:-4.2,scale:1.1,rot:.6},{type:"torch",x:-2.4,y:-.05,z:0,scale:.95},{type:"torch",x:2.4,y:-.05,z:0,scale:.95},{type:"barrel",x:3.4,y:-.1,z:4.1,scale:1.05},{type:"anchor",x:-3.6,y:-.1,z:.8,scale:1,rot:-.5}]},{id:8,name:"Cannonball Leap",par:4,hint:"Blast up the cursed-gold ramp to leap the lagoon — or take the side plank!",tee:{x:0,y:0,z:5.2},cup:{x:-.3,y:.5,z:-5.1,radius:.36},camera:{yaw:.34,pitch:.68,distance:17.5,target:[.4,.3,-.3]},island:{cx:.4,cz:-.2,rx:6.9,rz:9.3,baseY:-.78},surfaces:[{type:"water",x:.2,z:-.3,w:10.2,d:6.6,y0:-.52,y1:-.52},{type:"green",x:.6,z:5,w:6.4,d:3.6,y0:0,y1:0},{type:"green",x:-.4,z:1.8,w:2.6,d:2.8,y0:1.12,y1:0,slopeAxis:"z"},{type:"boost",x:-.4,z:1.9,w:1.8,d:2,y0:1,y1:.2,slopeAxis:"z",boostDir:[0,-1],boostForce:17.5},{type:"wood",x:2.95,z:.7,w:1.7,d:5,y0:.5,y1:0,slopeAxis:"z"},{type:"green",x:.6,z:-4.4,w:6.4,d:5.2,y0:.5,y1:.5},{type:"sand",x:-1.7,z:-3.2,w:1.6,d:2,y0:.5,y1:.5}],walls:[{x1:-2.6,z1:6.8,x2:3.8,z2:6.8,y:0},{x1:-2.6,z1:6.8,x2:-2.6,z2:3.2,y:0},{x1:3.8,z1:6.8,x2:3.8,z2:3.2,y:0},{x1:-2.6,z1:3.2,x2:-1.7,z2:3.2,y:0},{x1:.9,z1:3.2,x2:2.1,z2:3.2,y:0},{x1:-1.7,z1:3.2,x2:-1.7,z2:.4,y:0,h:1.48},{x1:.9,z1:3.2,x2:.9,z2:.4,y:0,h:1.48},{x1:3.8,z1:3.2,x2:3.8,z2:-1.8,y:0,h:.85},{x1:-2.6,z1:-1.8,x2:-2.6,z2:-7,y:.5},{x1:3.8,z1:-1.8,x2:3.8,z2:-7,y:.5},{x1:-2.6,z1:-7,x2:3.8,z2:-7,y:.5}],bumpers:[],movers:[],scenery:[{type:"palm",x:-4.2,y:.1,z:-5.8,scale:1.2,variant:1},{type:"palm",x:5,y:.1,z:-5.2,scale:1.1,variant:0},{type:"cannon",x:-3.7,y:-.05,z:4.8,scale:1.15,rot:2.9},{type:"shipwreck",x:-3.9,y:-.55,z:-.4,scale:1.05,rot:.9},{type:"torch",x:-3.2,y:.3,z:-2.2,scale:.95}]},{id:9,name:"Capstan Courtyard",par:5,hint:"Roll through the fire pit to ignite your ball, then light both unlit torches!",tee:{x:-3.2,y:0,z:5.4},cup:{x:2.3,y:.1,z:-7.6,radius:.36},camera:{yaw:.3,pitch:.72,distance:18.8,target:[-.3,.35,-1.2]},island:{cx:-.2,cz:-1.3,rx:7.5,rz:10.7,baseY:-.78},surfaces:[{type:"water",x:-1.8,z:-5.8,w:6,d:5.2,y0:-.52,y1:-.52},{type:"green",x:-3.2,z:5,w:3.8,d:3.4,y0:0,y1:0},{type:"green",x:-3.2,z:2.1,w:3.8,d:2.4,y0:.7,y1:0,slopeAxis:"z"},{type:"green",x:-.6,z:-1.5,w:9,d:4.8,y0:.7,y1:.7},{type:"sand",x:-.2,z:0,w:2.1,d:1.6,y0:.7,y1:.7},{type:"wood",x:2.3,z:-5,w:2.8,d:2.2,y0:.1,y1:.7,slopeAxis:"z"},{type:"green",x:2.3,z:-7.7,w:4.6,d:3.4,y0:.1,y1:.1}],walls:[{x1:-5.1,z1:6.7,x2:-1.3,z2:6.7,y:0},{x1:-5.1,z1:6.7,x2:-5.1,z2:3.3,y:0},{x1:-1.3,z1:6.7,x2:-1.3,z2:3.3,y:0},{x1:-5.1,z1:3.3,x2:-5.1,z2:.9,y:0,h:1.15},{x1:-1.3,z1:3.3,x2:-1.3,z2:.9,y:0,h:1.15},{x1:-5.1,z1:.9,x2:-5.1,z2:-2.3,y:.7},{x1:-5.1,z1:-2.3,x2:-3.5,z2:-3.9,y:.7,bouncy:!0},{x1:-3.5,z1:-3.9,x2:.9,z2:-3.9,y:.7},{x1:-1.3,z1:.9,x2:3.9,z2:.9,y:.7},{x1:3.9,z1:.9,x2:3.9,z2:-3.9,y:.7},{x1:3.9,z1:-3.9,x2:3.7,z2:-3.9,y:.7},{x1:.9,z1:-3.9,x2:.9,z2:-6.1,y:.1,h:.95},{x1:3.7,z1:-3.9,x2:3.7,z2:-6.1,y:.1,h:.95},{x1:0,z1:-6,x2:.9,z2:-6,y:.1},{x1:3.7,z1:-6,x2:4.6,z2:-6,y:.1},{x1:0,z1:-6,x2:0,z2:-9.4,y:.1},{x1:4.6,z1:-6,x2:4.6,z2:-9.4,y:.1},{x1:0,z1:-9.4,x2:4.6,z2:-9.4,y:.1}],bumpers:[{x:2.3,y:.7,z:-1.6,r:.44,bounce:1.22}],puzzleGates:[{id:"h9_barrier",kind:"barrier",x1:.95,z1:-6,x2:3.65,z2:-6,y:.1,h:.68}],puzzleNodes:[{kind:"firePit",x:-.2,y:.7,z:-2.55,r:.68},{kind:"brazier",x:2.85,y:.7,z:-.35,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}},{kind:"brazier",x:2.85,y:.7,z:-2.9,r:.55,lit:!1,group:"h9_fire",action:{openGateIds:["h9_barrier"],message:"🔥 All Torches Lit! Treasure Gate Opened!"}}],runeLines:[{color:"#ff922b",points:[[2.85,.7,-.35],[2.3,.7,-3.9],[2.3,.1,-6]]},{color:"#ff922b",points:[[2.85,.7,-2.9],[2.3,.7,-3.9]]}],movers:[{kind:"turnstile",x:-2.1,y:.7,z:-1.6,len:1.55,thick:.28,h:.55,omega:1.1}],scenery:[{type:"palm",x:1.4,y:-.05,z:3.8,scale:1.25,variant:0},{type:"palm",x:5.6,y:-.05,z:-8.2,scale:1.1,variant:1},{type:"skullRock",x:-3.2,y:-.42,z:-6.4,scale:1.25,rot:.5},{type:"cannon",x:-5.8,y:.2,z:-4.2,scale:1.1,rot:.8},{type:"barrel",x:5.1,y:.25,z:-1.4,scale:1.05},{type:"torch",x:-.5,y:.05,z:-9,scale:.95},{type:"torch",x:5.1,y:.05,z:-9,scale:.95}]},{id:10,name:"Anchor's Away",par:3,hint:"Time your drive under the swinging iron ship anchor!",tee:{x:0,y:0,z:4.9},cup:{x:0,y:0,z:-4.8,radius:.36},camera:{yaw:.28,pitch:.7,distance:15.8,target:[0,.35,-.1]},island:{cx:0,cz:0,rx:5.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:0,z:4.4,w:4.8,d:3.6,y0:0,y1:0},{type:"wood",x:0,z:.4,w:4.4,d:4.4,y0:0,y1:0},{type:"green",x:0,z:-4,w:5.6,d:4.4,y0:0,y1:0},{type:"sand",x:-1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0},{type:"sand",x:1.95,z:-3.5,w:1.4,d:2.2,y0:0,y1:0}],walls:[{x1:-2.4,z1:6.2,x2:2.4,z2:6.2,y:0},{x1:-2.4,z1:6.2,x2:-2.4,z2:2.6,y:0},{x1:2.4,z1:6.2,x2:2.4,z2:2.6,y:0},{x1:-2.4,z1:2.6,x2:-2.2,z2:2.6,y:0},{x1:2.4,z1:2.6,x2:2.2,z2:2.6,y:0},{x1:-2.2,z1:2.6,x2:-2.2,z2:-1.8,y:0},{x1:2.2,z1:2.6,x2:2.2,z2:-1.8,y:0},{x1:-2.2,z1:-1.8,x2:-2.8,z2:-1.8,y:0},{x1:2.2,z1:-1.8,x2:2.8,z2:-1.8,y:0},{x1:-2.8,z1:-1.8,x2:-2.8,z2:-6.2,y:0},{x1:2.8,z1:-1.8,x2:2.8,z2:-6.2,y:0},{x1:-2.8,z1:-6.2,x2:2.8,z2:-6.2,y:0}],bumpers:[],movers:[{kind:"pendulum",x:0,y:0,z:.4,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.85,freq:1.55,phase:0,frameSpan:2.35}],scenery:[{type:"palm",x:-3.9,y:-.1,z:-4.8,scale:1.2,variant:0},{type:"palm",x:3.9,y:-.1,z:-4.6,scale:1.1,variant:2},{type:"anchor",x:-3.4,y:-.1,z:3.8,scale:1.15,rot:.5},{type:"barrel",x:3.4,y:-.1,z:4.2,scale:1.05},{type:"torch",x:-3.2,y:-.05,z:-5.9,scale:.95}]},{id:11,name:"Ricochet Brig",par:4,hint:"Bank off the 45° crimson wall to strike the Golden Eye Switch and lower the brig gate!",tee:{x:2.8,y:0,z:4.8},cup:{x:-2.8,y:0,z:-4.8,radius:.36},camera:{yaw:-.22,pitch:.76,distance:16.8,target:[0,.2,0]},island:{cx:0,cz:0,rx:6.8,rz:8.2,baseY:-.22},surfaces:[{type:"green",x:0,z:0,w:9,d:12.4,y0:0,y1:0,poly:[[1.1,6.2],[4.5,6.2],[4.5,.1],[2.7,-1.7],[-1.1,-1.7],[-1.1,-6.2],[-4.5,-6.2],[-4.5,-.1],[-2.7,1.7],[1.1,1.7]]},{type:"fast",x:0,z:0,w:5,d:2.6,y0:0,y1:0}],walls:[{x1:1.1,z1:6.2,x2:4.5,z2:6.2,y:0},{x1:4.5,z1:6.2,x2:4.5,z2:.1,y:0},{x1:4.5,z1:.1,x2:2.7,z2:-1.7,y:0,bouncy:!0},{x1:2.7,z1:-1.7,x2:-1.1,z2:-1.7,y:0},{x1:-1.1,z1:-1.7,x2:-1.1,z2:-6.2,y:0},{x1:-1.1,z1:-6.2,x2:-4.5,z2:-6.2,y:0},{x1:-4.5,z1:-6.2,x2:-4.5,z2:-.1,y:0},{x1:-4.5,z1:-.1,x2:-2.7,z2:1.7,y:0,bouncy:!0},{x1:-2.7,z1:1.7,x2:1.1,z2:1.7,y:0},{x1:1.1,z1:1.7,x2:1.1,z2:6.2,y:0}],bumpers:[{x:.7,y:0,z:-.55,r:.4,bounce:1.25},{x:-.7,y:0,z:.55,r:.4,bounce:1.25}],chests:[{x:3.6,y:0,z:2,r:.52,item:"magic",rot:-.5}],puzzleGates:[{id:"h11_eye_gate",kind:"barrier",x1:-4.45,z1:-2.8,x2:-1.15,z2:-2.8,y:0,h:.68}],puzzleNodes:[{kind:"eyeSwitch",x:2.35,y:0,z:-1.05,r:.48,action:{openGateIds:["h11_eye_gate"],message:"👁️ Golden Eye Struck! Brig Gate Lowered!"}}],runeLines:[{color:"#fbbf24",points:[[2.35,0,-1.05],[-2.8,0,-1.05],[-2.8,0,-2.8]]}],movers:[],scenery:[{type:"palm",x:-3.2,y:-.1,z:4.2,scale:1.2,variant:1},{type:"palm",x:3.3,y:-.1,z:-4.2,scale:1.15,variant:0},{type:"cannon",x:-1.6,y:-.1,z:3.8,scale:1.05,rot:.4},{type:"skullRock",x:4.9,y:-.15,z:-3,scale:1,rot:-1},{type:"barrel",x:-4.9,y:-.12,z:3.1,scale:1},{type:"torch",x:.3,y:-.1,z:4.6,scale:.9},{type:"torch",x:-.3,y:-.1,z:-4.6,scale:.9}]},{id:12,name:"Dead Man's Split",par:3,hint:"Risk the narrow left boost plank at the flag, or time the right gate!",tee:{x:0,y:0,z:5.2},cup:{x:-1.6,y:0,z:-5.4,radius:.36},camera:{yaw:.24,pitch:.72,distance:17.2,target:[0,.1,-.2]},island:{cx:0,cz:-.1,rx:6.8,rz:9.4,baseY:-.78},surfaces:[{type:"water",x:0,z:0,w:10.6,d:6.4,y0:-.52,y1:-.52},{type:"green",x:0,z:5,w:6.6,d:3.6,y0:0,y1:0},{type:"wood",x:-2.1,z:0,w:1.7,d:6.6,y0:0,y1:0},{type:"boost",x:-2.1,z:1.2,w:1.15,d:2.2,y0:0,y1:0,boostDir:[0,-1],boostForce:11.5},{type:"wood",x:2,z:0,w:2.4,d:6.6,y0:0,y1:0},{type:"green",x:0,z:-5.1,w:6.6,d:3.8,y0:0,y1:0}],walls:[{x1:-3.3,z1:6.8,x2:3.3,z2:6.8,y:0},{x1:-3.3,z1:6.8,x2:-3.3,z2:3.2,y:0},{x1:3.3,z1:6.8,x2:3.3,z2:3.2,y:0},{x1:-3.3,z1:3.2,x2:-2.95,z2:3.2,y:0},{x1:-1.25,z1:3.2,x2:.8,z2:3.2,y:0},{x1:3.2,z1:3.2,x2:3.3,z2:3.2,y:0},{x1:-2.95,z1:3.2,x2:-2.95,z2:1.2,y:0,h:.34},{x1:-2.95,z1:-1.2,x2:-2.95,z2:-3.2,y:0,h:.34},{x1:.8,z1:3.2,x2:.8,z2:-3.2,y:0,h:.36},{x1:3.2,z1:3.2,x2:3.2,z2:-3.2,y:0,h:.36},{x1:-3.3,z1:-3.2,x2:-2.95,z2:-3.2,y:0},{x1:-1.25,z1:-3.2,x2:.8,z2:-3.2,y:0},{x1:3.2,z1:-3.2,x2:3.3,z2:-3.2,y:0},{x1:-3.3,z1:-3.2,x2:-3.3,z2:-7,y:0},{x1:-3.3,z1:-7,x2:1.5,z2:-7,y:0},{x1:1.5,z1:-7,x2:3.3,z2:-5.2,y:0,bouncy:!0},{x1:3.3,z1:-5.2,x2:3.3,z2:-3.2,y:0}],bumpers:[],chests:[{x:2.1,y:0,z:-4.4,r:.52,item:"empty",rot:-.55}],movers:[{kind:"gate",x1:1.38,z1:0,x2:2.62,z2:0,y:0,w:.96,d:.36,h:.52,freq:1.4,phase:0}],scenery:[{type:"palm",x:-4.8,y:-.1,z:-5.8,scale:1.2,variant:2},{type:"palm",x:4.8,y:-.1,z:5.4,scale:1.1,variant:0},{type:"skullRock",x:-.25,y:-.45,z:0,scale:1.05,rot:.1},{type:"shipwreck",x:-4.7,y:-.55,z:.4,scale:1,rot:.7},{type:"barrel",x:-4.4,y:-.1,z:5.5,scale:1}]},{id:13,name:"Crosswind Ramparts",par:4,hint:"Strike the Wind Vane on the east bastion to shift the gale & halt the 4-arm capstan!",tee:{x:-3.6,y:0,z:4.5},cup:{x:-2.4,y:.75,z:-4.1,radius:.36},camera:{yaw:.28,pitch:.74,distance:17.6,target:[.4,.4,.2]},island:{cx:.4,cz:.2,rx:7.4,rz:8.4,baseY:-.22},surfaces:[{type:"green",x:-3.6,z:4.5,w:3.4,d:3.6,y0:0,y1:0},{type:"wood",x:-.2,z:4.5,w:3.4,d:3.6,y0:0,y1:.75,slopeAxis:"x"},{type:"green",x:3.5,z:.2,w:4,d:12.2,y0:.75,y1:.75},{type:"sand",x:2.35,z:1.3,w:1.5,d:2.4,y0:.75,y1:.75},{type:"green",x:-1.2,z:-4.1,w:5.4,d:3.6,y0:.75,y1:.75}],walls:[{x1:-5.3,z1:6.3,x2:-5.3,z2:2.7,y:0},{x1:-5.3,z1:6.3,x2:-1.9,z2:6.3,y:0},{x1:-5.3,z1:2.7,x2:-1.9,z2:2.7,y:0},{x1:-1.9,z1:6.3,x2:1.5,z2:6.3,y:0,h:1.25},{x1:-1.9,z1:2.7,x2:1.5,z2:2.7,y:0,h:1.25},{x1:1.5,z1:6.3,x2:3.7,z2:6.3,y:.75},{x1:3.7,z1:6.3,x2:5.5,z2:4.5,y:.75,bouncy:!0},{x1:5.5,z1:4.5,x2:5.5,z2:-4.1,y:.75},{x1:5.5,z1:-4.1,x2:3.7,z2:-5.9,y:.75,bouncy:!0},{x1:3.7,z1:-5.9,x2:-3.9,z2:-5.9,y:.75},{x1:-3.9,z1:-5.9,x2:-3.9,z2:-2.3,y:.75},{x1:-3.9,z1:-2.3,x2:1.5,z2:-2.3,y:.75},{x1:1.5,z1:-2.3,x2:1.5,z2:2.7,y:.75}],bumpers:[],puzzleNodes:[{kind:"windVane",x:4.55,y:.75,z:3.6,r:.5,newWind:{x:-.92,z:-.38,mph:14},action:{freezeMoverIndices:[0],message:"🌬️ Wind Shifted! Tailwind & Capstan Halted!"}}],runeLines:[{color:"#38bdf8",points:[[4.55,.75,3.6],[4.55,.75,-1.6],[3.5,.75,-1.6]]}],movers:[{kind:"turnstile",x:3.5,y:.75,z:-1.6,len:1.55,thick:.24,h:.55,omega:1.05,arms:4}],scenery:[{type:"palm",x:-1.4,y:0,z:.2,scale:1.25,variant:1},{type:"cannon",x:-3.4,y:0,z:.3,scale:1.1,rot:1.6},{type:"palm",x:6.2,y:.25,z:-5.2,scale:1.1,variant:0},{type:"barrel",x:-4.8,y:.25,z:-4.8,scale:1.05},{type:"torch",x:6,y:.3,z:.2,scale:.95}]},{id:14,name:"Double-Deck Galleon",par:4,hint:"Climb to the upper ship deck, dodge the kegs & gate, then drop to the bow!",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.15,z:-7.5,radius:.36},camera:{yaw:.34,pitch:.68,distance:19.2,target:[0,.4,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.6,baseY:-.22},surfaces:[{type:"green",x:0,z:6.4,w:4.8,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:3.6,w:3.2,d:2.4,y0:.85,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-.2,w:5.6,d:5.2,y0:.85,y1:.85},{type:"wood",x:0,z:-3.9,w:3,d:2.2,y0:.15,y1:.85,slopeAxis:"z"},{type:"green",x:0,z:-7.1,w:5.2,d:4.2,y0:.15,y1:.15}],walls:[{x1:-2.4,z1:8,x2:2.4,z2:8,y:0},{x1:-2.4,z1:8,x2:-2.4,z2:4.8,y:0},{x1:2.4,z1:8,x2:2.4,z2:4.8,y:0},{x1:-2.4,z1:4.8,x2:-1.6,z2:4.8,y:0},{x1:2.4,z1:4.8,x2:1.6,z2:4.8,y:0},{x1:-1.6,z1:4.8,x2:-1.6,z2:2.4,y:0,h:1.32},{x1:1.6,z1:4.8,x2:1.6,z2:2.4,y:0,h:1.32},{x1:-2.8,z1:2.4,x2:-1.6,z2:2.4,y:.85},{x1:2.8,z1:2.4,x2:1.6,z2:2.4,y:.85},{x1:-2.8,z1:2.4,x2:-2.8,z2:-2.8,y:.85},{x1:2.8,z1:2.4,x2:2.8,z2:-2.8,y:.85},{x1:-2.8,z1:-2.8,x2:-1.5,z2:-2.8,y:.85},{x1:2.8,z1:-2.8,x2:1.5,z2:-2.8,y:.85},{x1:-1.5,z1:-2.8,x2:-1.5,z2:-5,y:.15,h:1.18},{x1:1.5,z1:-2.8,x2:1.5,z2:-5,y:.15,h:1.18},{x1:-2.6,z1:-5,x2:-1.5,z2:-5,y:.15},{x1:2.6,z1:-5,x2:1.5,z2:-5,y:.15},{x1:-2.6,z1:-5,x2:-2.6,z2:-9.2,y:.15},{x1:2.6,z1:-5,x2:2.6,z2:-9.2,y:.15},{x1:-2.6,z1:-9.2,x2:2.6,z2:-9.2,y:.15}],bumpers:[{x:-1.4,y:.85,z:.85,r:.44,bounce:1.25},{x:1.4,y:.85,z:.85,r:.44,bounce:1.25}],chests:[{x:1.55,y:0,z:5.5,r:.52,item:"empty",rot:-.5}],movers:[{kind:"gate",x1:-1.45,z1:-1.35,x2:1.45,z2:-1.35,y:.85,w:1.45,d:.36,h:.55,freq:1.4,phase:0}],scenery:[{type:"shipwreck",x:-4.2,y:.25,z:-.2,scale:1.15,rot:.2},{type:"cannon",x:4.1,y:.25,z:.4,scale:1.1,rot:-1.5},{type:"cannon",x:4.1,y:.25,z:-1.2,scale:1.1,rot:-1.5},{type:"palm",x:-3.9,y:-.1,z:-7.8,scale:1.15,variant:0},{type:"palm",x:3.9,y:-.1,z:6.4,scale:1.1,variant:2},{type:"barrel",x:-3.7,y:-.1,z:6.4,scale:1.05}]},{id:15,name:"Twin Anchors",par:4,hint:"Ring the Brass Bells in order (I → II → III) to lock the Twin Anchors high!",tee:{x:0,y:0,z:6},cup:{x:0,y:0,z:-6.8,radius:.36},camera:{yaw:.26,pitch:.7,distance:18.6,target:[0,.35,-.5]},island:{cx:0,cz:-.5,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.8,w:5,d:3.2,y0:0,y1:0},{type:"wood",x:0,z:.2,w:4.4,d:8,y0:0,y1:0},{type:"fast",x:0,z:.2,w:2,d:7.4,y0:0,y1:0},{type:"green",x:0,z:-6.2,w:6.4,d:4.8,y0:0,y1:0},{type:"sand",x:-2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0},{type:"sand",x:2.2,z:-5.1,w:1.6,d:2,y0:0,y1:0}],walls:[{x1:-2.5,z1:7.4,x2:2.5,z2:7.4,y:0},{x1:-2.5,z1:7.4,x2:-2.5,z2:4.2,y:0},{x1:2.5,z1:7.4,x2:2.5,z2:4.2,y:0},{x1:-2.5,z1:4.2,x2:-2.2,z2:4.2,y:0},{x1:2.5,z1:4.2,x2:2.2,z2:4.2,y:0},{x1:-2.2,z1:4.2,x2:-2.2,z2:-3.8,y:0},{x1:2.2,z1:4.2,x2:2.2,z2:-3.8,y:0},{x1:-2.2,z1:-3.8,x2:-3.2,z2:-3.8,y:0},{x1:2.2,z1:-3.8,x2:3.2,z2:-3.8,y:0},{x1:-3.2,z1:-3.8,x2:-3.2,z2:-8.6,y:0},{x1:3.2,z1:-3.8,x2:3.2,z2:-8.6,y:0},{x1:-3.2,z1:-8.6,x2:3.2,z2:-8.6,y:0}],bumpers:[],puzzleNodes:[{kind:"bell",x:-1.65,y:0,z:4.95,r:.44,order:1,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}},{kind:"bell",x:1.65,y:0,z:4.95,r:.44,order:2,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}},{kind:"bell",x:-1.55,y:0,z:3.25,r:.44,order:3,group:"h15_bells",action:{freezeMoverIndices:[0,1],message:"🔔 Melody Complete! Twin Anchors Locked High!"}}],runeLines:[{color:"#fbbf24",points:[[-1.65,0,4.95],[1.65,0,4.95],[-1.55,0,3.25],[0,0,2],[0,0,-1.6]]}],movers:[{kind:"pendulum",x:0,y:0,z:2,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:0,frameSpan:2.35},{kind:"pendulum",x:0,y:0,z:-1.6,axis:"x",pivotHeight:2.6,armLen:2.35,bobRadius:.42,maxAngle:.84,freq:1.5,phase:Math.PI,frameSpan:2.35}],scenery:[{type:"palm",x:-4.2,y:-.1,z:-7.4,scale:1.2,variant:1},{type:"palm",x:4.2,y:-.1,z:-7,scale:1.1,variant:0},{type:"anchor",x:-3.7,y:-.1,z:.2,scale:1.15,rot:.9},{type:"anchor",x:3.7,y:-.1,z:.2,scale:1.15,rot:-.9},{type:"torch",x:-3.5,y:-.05,z:4.8,scale:.95},{type:"torch",x:3.5,y:-.05,z:4.8,scale:.95},{type:"skullRock",x:-4.1,y:-.12,z:6.2,scale:1,rot:.7}]},{id:16,name:"Skull Lagoon",par:4,hint:"Launch straight across Skull Lagoon — or loop around the capstan boardwalk!",tee:{x:-2.4,y:0,z:5},cup:{x:-2.4,y:0,z:-5.4,radius:.36},camera:{yaw:.32,pitch:.72,distance:18.6,target:[.2,.2,-.2]},island:{cx:.2,cz:-.2,rx:7.4,rz:9.6,baseY:-.78},surfaces:[{type:"water",x:-.6,z:-.2,w:6.6,d:6.2,y0:-.52,y1:-.52},{type:"green",x:-.2,z:4.8,w:9.6,d:3.6,y0:0,y1:0},{type:"green",x:-2.4,z:1.7,w:2.4,d:2.6,y0:1.05,y1:0,slopeAxis:"z"},{type:"boost",x:-2.4,z:1.8,w:1.7,d:2,y0:.95,y1:.15,slopeAxis:"z",boostDir:[0,-1],boostForce:17},{type:"wood",x:3.2,z:0,w:3.2,d:6.4,y0:0,y1:0},{type:"green",x:-.2,z:-5,w:9.6,d:5,y0:0,y1:0},{type:"sand",x:.3,z:-4.2,w:1.8,d:2,y0:0,y1:0}],walls:[{x1:-5,z1:6.6,x2:3,z2:6.6,y:0},{x1:3,z1:6.6,x2:4.8,z2:4.8,y:0,bouncy:!0},{x1:-5,z1:6.6,x2:-5,z2:3,y:0},{x1:-5,z1:3,x2:-3.6,z2:3,y:0},{x1:-1.2,z1:3,x2:1.6,z2:3,y:0},{x1:-3.6,z1:3,x2:-3.6,z2:.4,y:0,h:1.42},{x1:-1.2,z1:3,x2:-1.2,z2:.4,y:0,h:1.42},{x1:4.8,z1:4.8,x2:4.8,z2:-5.7,y:0},{x1:1.6,z1:3,x2:1.6,z2:-2.5,y:0},{x1:4.8,z1:-5.7,x2:3,z2:-7.5,y:0,bouncy:!0},{x1:3,z1:-7.5,x2:-5,z2:-7.5,y:0},{x1:-5,z1:-7.5,x2:-5,z2:-2.5,y:0}],bumpers:[],movers:[{kind:"turnstile",x:3.2,y:0,z:.1,len:1.25,thick:.24,h:.52,omega:1.15}],scenery:[{type:"skullRock",x:.1,y:-.45,z:-.3,scale:1.35,rot:-.4},{type:"palm",x:-5.8,y:-.1,z:-6.4,scale:1.2,variant:0},{type:"palm",x:5.9,y:-.1,z:-5.6,scale:1.1,variant:2},{type:"palm",x:-5.8,y:-.1,z:5.6,scale:1.05,variant:1},{type:"shipwreck",x:-5.4,y:-.5,z:-.5,scale:1.05,rot:.5},{type:"torch",x:-4.4,y:-.05,z:-2.9,scale:.95}]},{id:17,name:"Bastion Windmill",par:4,hint:"",tee:{x:0,y:0,z:6.6},cup:{x:0,y:.8,z:-6.2,radius:.36},camera:{yaw:.28,pitch:.68,distance:18.8,target:[0,.55,-.4]},island:{cx:0,cz:-.2,rx:5.8,rz:10.2,baseY:-.22},surfaces:[{type:"green",x:0,z:5.2,w:5.2,d:5.6,y0:0,y1:0},{type:"wood",x:0,z:1,w:4.8,d:2.8,y0:.8,y1:0,slopeAxis:"z"},{type:"green",x:0,z:-4.2,w:5.6,d:7.6,y0:.8,y1:.8}],walls:[{x1:-2.6,z1:8,x2:2.6,z2:8,y:0},{x1:-2.6,z1:8,x2:-2.6,z2:2.4,y:0},{x1:2.6,z1:8,x2:2.6,z2:2.4,y:0},{x1:-2.6,z1:2.4,x2:-2.4,z2:2.4,y:0},{x1:2.6,z1:2.4,x2:2.4,z2:2.4,y:0},{x1:-2.4,z1:2.4,x2:-2.4,z2:-.4,y:0,h:1.3},{x1:2.4,z1:2.4,x2:2.4,z2:-.4,y:0,h:1.3},{x1:-2.8,z1:-.4,x2:-.95,z2:-.4,y:.8,h:1.2},{x1:2.8,z1:-.4,x2:.95,z2:-.4,y:.8,h:1.2},{x1:-2.8,z1:-.4,x2:-2.8,z2:-8,y:.8},{x1:2.8,z1:-.4,x2:2.8,z2:-8,y:.8},{x1:-2.8,z1:-8,x2:2.8,z2:-8,y:.8}],bumpers:[{x:-1.65,y:.8,z:-4,r:.44,bounce:1.25},{x:1.65,y:.8,z:-4,r:.44,bounce:1.25}],chests:[{x:0,y:.8,z:-4.8,r:.52,item:"wing",rot:0,dropOnAllPiratesKnocked:!0}],puzzleNodes:[{kind:"stormConduit",x:-1.85,y:0,z:5.2,r:.48,action:{freezeMoverIndices:[0,1],clearLightning:!0}}],runeLines:[{color:"#74c0fc",points:[[-1.85,0,5.2],[-1.85,0,2.4],[0,.8,-.4],[0,.8,-3.2]]}],movers:[{kind:"gate",x1:-1.45,z1:3.9,x2:1.45,z2:3.9,y:0,w:1.45,d:.36,h:.55,freq:1.3,phase:0},{kind:"windmill",x:0,y:.8,z:-.4,hubHeight:1.55,bladeLen:1.48,bladeWidth:.34,omega:-1.25}],scenery:[{type:"palm",x:-4.2,y:.35,z:-6.4,scale:1.2,variant:2},{type:"palm",x:4.2,y:.35,z:-6.6,scale:1.15,variant:0},{type:"cannon",x:-4,y:-.05,z:5.8,scale:1.1,rot:.5},{type:"cannon",x:4,y:-.05,z:5.8,scale:1.1,rot:-.5},{type:"torch",x:-3.5,y:.55,z:-1.2,scale:.95},{type:"torch",x:3.5,y:.55,z:-1.2,scale:.95},{type:"barrel",x:-4,y:.35,z:-3.5,scale:1.05}]},{id:18,name:"The Ghost Galleon",par:8,hauntedShip:!0,cupSealed:!0,hint:"Break all 4 emerald Cursed Seals across the haunted decks to unseal the Captain's Cup!",tee:{x:0,y:0,z:16.4},cup:{x:0,y:1.5,z:-17.8,radius:.36},camera:{yaw:.24,pitch:.72,distance:23,target:[0,.5,9.5]},island:{cx:0,cz:-.5,rx:6.8,rz:21.5,baseY:-.35},surfaces:[{type:"wood",x:0,z:14.75,w:6.4,d:6.5,y0:0,y1:0},{type:"water",x:0,z:8,w:2.2,d:7,y0:-.22,y1:-.22},{type:"wood",x:-2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"boost",x:-2.15,z:8,w:1.2,d:3.4,y0:0,y1:0,boostDir:[0,-1],boostForce:11},{type:"wood",x:2.15,z:8,w:2.1,d:7,y0:0,y1:0},{type:"sand",x:2.15,z:6.6,w:1.6,d:2.2,y0:0,y1:0},{type:"wood",x:0,z:.5,w:7.2,d:8,y0:0,y1:0},{type:"fast",x:0,z:.5,w:2.2,d:6.2,y0:0,y1:0},{type:"wood",x:0,z:-5,w:4.6,d:3,y0:.9,y1:0,slopeAxis:"z"},{type:"wood",x:0,z:-9.5,w:6.8,d:6,y0:.9,y1:.9},{type:"sand",x:-2.1,z:-8.2,w:1.7,d:2.2,y0:.9,y1:.9},{type:"wood",x:0,z:-13.5,w:3.8,d:2,y0:1.5,y1:.9,slopeAxis:"z"},{type:"green",x:0,z:-17,w:6.4,d:5,y0:1.5,y1:1.5,poly:[[-3.2,-14.5],[3.2,-14.5],[3.2,-17.5],[1.5,-19.5],[-1.5,-19.5],[-3.2,-17.5]]}],walls:[{x1:-3.2,z1:18,x2:3.2,z2:18,y:0},{x1:-3.2,z1:18,x2:-3.2,z2:4.5,y:0},{x1:3.2,z1:18,x2:3.2,z2:4.5,y:0},{x1:-3.2,z1:4.5,x2:-3.6,z2:4.5,y:0},{x1:3.2,z1:4.5,x2:3.6,z2:4.5,y:0},{x1:-3.6,z1:4.5,x2:-3.6,z2:-3.5,y:0},{x1:3.6,z1:4.5,x2:3.6,z2:-3.5,y:0},{x1:-3.6,z1:-3.5,x2:-2.3,z2:-3.5,y:0},{x1:3.6,z1:-3.5,x2:2.3,z2:-3.5,y:0},{x1:-2.3,z1:-3.5,x2:-2.3,z2:-6.5,y:0,h:1.4},{x1:2.3,z1:-3.5,x2:2.3,z2:-6.5,y:0,h:1.4},{x1:-3.4,z1:-6.5,x2:-2.3,z2:-6.5,y:.9},{x1:2.3,z1:-6.5,x2:3.4,z2:-6.5,y:.9},{x1:-3.4,z1:-6.5,x2:-3.4,z2:-12.5,y:.9},{x1:3.4,z1:-6.5,x2:3.4,z2:-12.5,y:.9},{x1:-3.4,z1:-12.5,x2:-1.9,z2:-12.5,y:.9},{x1:3.4,z1:-12.5,x2:1.9,z2:-12.5,y:.9},{x1:-1.9,z1:-12.5,x2:-1.9,z2:-14.5,y:.9,h:1.1},{x1:1.9,z1:-12.5,x2:1.9,z2:-14.5,y:.9,h:1.1},{x1:-3.2,z1:-14.5,x2:-1.9,z2:-14.5,y:1.5},{x1:1.9,z1:-14.5,x2:3.2,z2:-14.5,y:1.5},{x1:-3.2,z1:-14.5,x2:-3.2,z2:-17.5,y:1.5},{x1:3.2,z1:-14.5,x2:3.2,z2:-17.5,y:1.5},{x1:-3.2,z1:-17.5,x2:-1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:3.2,z1:-17.5,x2:1.5,z2:-19.5,y:1.5,bouncy:!0},{x1:-1.5,z1:-19.5,x2:1.5,z2:-19.5,y:1.5}],bumpers:[{x:-1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:1.35,y:0,z:13.8,r:.42,bounce:1.4},{x:2,y:.9,z:-11,r:.44,bounce:1.4},{x:-1.45,y:1.5,z:-16,r:.42,bounce:1.4},{x:1.45,y:1.5,z:-16,r:.42,bounce:1.4}],puzzleNodes:[{kind:"cursedSeal",x:-2.2,y:0,z:14.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.15,y:0,z:9.6,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:-2.6,y:0,z:.4,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}},{kind:"cursedSeal",x:2.4,y:.9,z:-8.2,r:.5,group:"h18_seals",action:{unsealCup:!0,message:"👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!"}}],runeLines:[{color:"#2dd4bf",points:[[-2.2,0,14.4],[0,0,12],[2.15,0,9.6],[2.15,0,4.5],[-2.6,0,.4],[0,0,-3.5],[0,.9,-6.5],[2.4,.9,-8.2],[0,.9,-12.5],[0,1.5,-14.5],[0,1.5,-17.8]]}],movers:[{kind:"gate",x1:-2,z1:2.2,x2:2,z2:2.2,y:0,w:1.45,d:.36,h:.56,freq:1.15,phase:0},{kind:"turnstile",x:0,y:0,z:-1.2,len:1.75,thick:.26,h:.55,omega:1.15},{kind:"pendulum",x:0,y:.9,z:-9.5,axis:"x",pivotHeight:2.65,armLen:2.38,bobRadius:.44,maxAngle:.88,freq:1.5,phase:.5,frameSpan:3.2}],fallingObstacles:[{kind:"barrel",label:"Rum Barrels",x:-1.1,y:0,z:12.2,r:.48},{kind:"beam",label:"Mast Beam",x1:.85,z1:3.8,x2:2.85,z2:2.8,y:0,thick:.34,h:.52},{kind:"crate",label:"Cursed Crate",x:-1.8,y:0,z:-2.4,w:1.2,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:1.2,y:.9,z:-7.2,r:.46,bounce:1.35},{kind:"beam",label:"Broken Spar",x1:-2.8,z1:-11.4,x2:-.9,z2:-10.5,y:.9,thick:.34,h:.52},{kind:"barrel",label:"Grog Barrels",x:0,y:1.5,z:-15.4,r:.46},{kind:"crate",label:"Cargo Crate",x:1.85,y:0,z:15.2,w:1.15,d:1,h:.72},{kind:"keg",label:"Powder Keg",x:-1.9,y:0,z:3.4,r:.46,bounce:1.35},{kind:"barrel",label:"Salt Barrels",x:2.2,y:0,z:-.4,r:.48},{kind:"crate",label:"Gunner Crate",x:-.95,y:.9,z:-7.1,w:1.1,d:.95,h:.72},{kind:"keg",label:"Powder Keg",x:1.7,y:0,z:12.4,r:.46,bounce:1.35},{kind:"beam",label:"Yardarm Timber",x1:.9,z1:-16.8,x2:2.55,z2:-17.4,y:1.5,thick:.32,h:.5}],scenery:[{type:"cannon",x:-4.2,y:.05,z:3,scale:1.05,rot:1.55},{type:"cannon",x:4.2,y:.05,z:-.6,scale:1.05,rot:-1.55},{type:"cannon",x:-4,y:.95,z:-8.6,scale:1,rot:1.55},{type:"cannon",x:4,y:.95,z:-10.6,scale:1,rot:-1.55},{type:"barrel",x:-4.1,y:0,z:14.8,scale:1.05},{type:"skullRock",x:0,y:1.5,z:-20.6,scale:.95,rot:0},{type:"shipwreck",x:-5,y:-.35,z:8.2,scale:1.1,rot:.3},{type:"shipwreck",x:5,y:-.35,z:-4.8,scale:1.05,rot:-.4}]}],hh={1:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},2:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},3:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},4:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},5:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},6:{timeOfDay:"morning",condition:"clear",icon:"☀️",label:"Sunlit Morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},7:{timeOfDay:"sunset",condition:"breezy",icon:"🌅",label:"Golden Sunset",rain:0,lightning:!1,wind:{x:.9,z:.35,mph:9}},8:{timeOfDay:"sunset",condition:"windy",icon:"🌅",label:"Sunset Gale",rain:0,lightning:!1,wind:{x:-1,z:-.2,mph:13}},9:{timeOfDay:"sunset",condition:"clear",icon:"🌅",label:"Amber Dusk",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},10:{timeOfDay:"morning",condition:"breezy",icon:"⛅",label:"Harbor Breeze",rain:0,lightning:!1,wind:{x:-.9,z:.3,mph:10}},11:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Thunder Squall",rain:.85,lightning:!0,wind:{x:.85,z:-.5,mph:9}},12:{timeOfDay:"overcast",condition:"storm",icon:"⛈️",label:"Stormy Reef",rain:.9,lightning:!0,wind:{x:-.95,z:-.25,mph:12}},13:{timeOfDay:"moonlit",condition:"windy",icon:"🌙",label:"Moonlit Gale",rain:0,lightning:!1,wind:{x:-.6,z:-.8,mph:14}},14:{timeOfDay:"moonlit",condition:"breezy",icon:"🌙",label:"Moonlit Galleon",rain:0,lightning:!1,wind:{x:.9,z:-.35,mph:8}},15:{timeOfDay:"moonlit",condition:"rain",icon:"🌙",label:"Midnight Drizzle",rain:.68,lightning:!1,wind:{x:-.85,z:-.45,mph:11}},16:{timeOfDay:"tempest",condition:"storm",icon:"⛈️",label:"Haunted Tempest",rain:.88,lightning:!0,wind:{x:.95,z:-.3,mph:13}},17:{timeOfDay:"tempest",condition:"storm",icon:"⚡",label:"Lightning Bastion",rain:.92,lightning:!0,wind:{x:0,z:0,mph:0},lightningSpot:{x:0,y:.8,z:-3.2,r:1.2}},18:{timeOfDay:"tempest",condition:"storm",icon:"👻",label:"Haunted Galleon",rain:0,lightning:!0,sheltered:!0,wind:{x:0,z:0,mph:0}}},Yx={10:[{x:1.3,y:0,z:-3.5,aggroRadius:7,speed:.82}],11:[{x:-1.6,y:0,z:-3.6,aggroRadius:7,speed:.85}],12:[{x:.4,y:0,z:-4.4,aggroRadius:7.2,speed:.85}],13:[{x:-.8,y:.75,z:-3.4,aggroRadius:7.2,speed:.85}],14:[{x:1.2,y:.15,z:-6.2,aggroRadius:7.5,speed:.88}],15:[{x:-1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.88},{x:1.4,y:0,z:-5.2,aggroRadius:7.5,speed:.84}],16:[{x:-.9,y:0,z:-4.2,aggroRadius:7.5,speed:.9},{x:1.6,y:0,z:-5.2,aggroRadius:7.5,speed:.85}],17:[{x:1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.9},{x:-1.4,y:.8,z:-5.2,aggroRadius:7.5,speed:.86}],18:[{x:1.8,y:0,z:.6,aggroRadius:7.2,speed:.88},{x:-1.3,y:.9,z:-10.4,aggroRadius:7.2,speed:.88},{x:1.1,y:1.5,z:-16.8,aggroRadius:7.5,speed:.92}]};Re.forEach(i=>{var s;const t=hh[i.id]||hh[1],e=!!((s=i.puzzleNodes)!=null&&s.some(o=>o.kind==="brazier"||o.kind==="firePit")),n=Math.hypot(t.wind.x,t.wind.z);i.weather={...t,rain:e?0:t.rain,wind:{x:n>.001?t.wind.x/n:0,z:n>.001?t.wind.z/n:0,mph:t.wind.mph}},i.pirates=Yx[i.id]||[]});const Mr=Re.reduce((i,t)=>i+t.par,0);function In(i=1337){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function uh(i="#49b563",t="#3ca055"){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),o=8,r=512/o;for(let l=0;l<o;l++){s.fillStyle=l%2===0?i:t,s.fillRect(l*r,0,r,512);const h=s.createLinearGradient(l*r,0,(l+1)*r,0);h.addColorStop(0,"rgba(255,250,220,0.06)"),h.addColorStop(.5,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,0.05)"),s.fillStyle=h,s.fillRect(l*r,0,r,512)}const a=In(42);for(let l=0;l<6500;l++){const h=a()*512,d=a()*512,u=a()>.5;s.fillStyle=u?"rgba(225,255,205,0.08)":"rgba(15,60,28,0.08)",s.fillRect(h,d,2,2)}const c=new pn(n);return c.colorSpace=Ce,c.wrapS=cn,c.wrapT=cn,c.anisotropy=8,c}function Zx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=e.createImageData(256,256),r=s.createImageData(256,256),a=In(99);for(let h=0;h<256;h++)for(let d=0;d<256;d++){const u=(h*256+d)*4,g=d/256*Math.PI*2,m=h/256*Math.PI*2,x=Math.sin(g*5+Math.sin(m*2)*.9)*.5+.5,f=(a()-.5)*16;o.data[u]=Math.min(255,Math.max(0,236+x*17+f)),o.data[u+1]=Math.min(255,Math.max(0,206+x*16+f*.8)),o.data[u+2]=Math.min(255,Math.max(0,142+x*15+f*.6)),o.data[u+3]=255;const p=Math.min(255,Math.max(0,95+x*130+f*1.4));r.data[u]=p,r.data[u+1]=p,r.data[u+2]=p,r.data[u+3]=255}e.putImageData(o,0,0),s.putImageData(r,0,0);const c=new pn(t);c.colorSpace=Ce,c.wrapS=c.wrapT=cn;const l=new pn(n);return l.wrapS=l.wrapT=cn,{map:c,bumpMap:l}}function Kx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#9c6b43",e.fillRect(0,0,256,256);const n=In(777);for(let o=0;o<256;o+=2){const r=(n()-.5)*18;e.fillStyle=r>0?`rgba(255,225,180,${r/110})`:`rgba(55,28,12,${-r/100})`,e.fillRect(0,o,256,2)}e.strokeStyle="rgba(48, 26, 12, 0.45)",e.lineWidth=3;for(let o=1;o<4;o++){const r=o*256/4;e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}for(let o=0;o<4;o++){const r=o*256/4;e.strokeStyle="rgba(42, 24, 12, 0.32)",e.lineWidth=2,e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.fillStyle="#3b3733";for(let a=0;a<4;a++){const c=(a+.5)*64;e.beginPath(),e.arc(r+10,c,3.2,0,Math.PI*2),e.fill()}}const s=new pn(t);return s.colorSpace=Ce,s.wrapS=s.wrapT=cn,s}function $x(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#bd814c",e.fillRect(0,0,256,256);const n=In(314),s=6,o=256/s;for(let a=0;a<s;a++){const c=(n()-.5)*20;e.fillStyle=c>0?`rgba(255,230,190,${c/140})`:`rgba(60,30,10,${-c/140})`,e.fillRect(a*o,0,o,256),e.strokeStyle="rgba(65, 36, 16, 0.42)",e.lineWidth=2,e.beginPath(),e.moveTo(a*o,0),e.lineTo(a*o,256),e.stroke()}for(let a=0;a<256;a+=3)e.fillStyle=n()>.5?"rgba(255,230,195,0.05)":"rgba(55,28,10,0.06)",e.fillRect(0,a,256,2);const r=new pn(t);return r.colorSpace=Ce,r.wrapS=r.wrapT=cn,r}function Jx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#0f8c82",e.fillRect(0,0,256,256),e.fillStyle="rgba(255, 212, 82, 0.35)",e.fillRect(0,0,14,256),e.fillRect(242,0,14,256),e.lineWidth=24,e.lineCap="round",e.lineJoin="round";for(let s=-1;s<3;s++){const o=s*96+48;e.strokeStyle="rgba(255, 224, 102, 0.96)",e.beginPath(),e.moveTo(36,o+42),e.lineTo(128,o-22),e.lineTo(220,o+42),e.stroke()}const n=new pn(t);return n.colorSpace=Ce,n.wrapS=n.wrapT=cn,n}function fu(){const e=document.createElement("canvas");e.width=256,e.height=144;const n=e.getContext("2d");n.fillStyle="#1b1d22",n.fillRect(0,0,256,144),n.fillStyle="#c92a2a",n.fillRect(0,0,256,14),n.fillRect(0,130,256,14),n.fillStyle="#ffd166",n.fillRect(0,14,256,4),n.fillRect(0,126,256,4);const s=256*.36,o=144*.5;n.save(),n.translate(s,o),n.strokeStyle="#f8f5ec",n.lineWidth=9,n.lineCap="round";for(const a of[-.48,.48]){n.save(),n.rotate(a),n.beginPath(),n.moveTo(-38,0),n.lineTo(38,0),n.stroke(),n.fillStyle="#f8f5ec";for(const c of[-38,38])n.beginPath(),n.arc(c,-5,5,0,Math.PI*2),n.arc(c,5,5,0,Math.PI*2),n.fill();n.restore()}n.fillStyle="#fcfaf2",n.beginPath(),n.arc(0,-6,22,0,Math.PI*2),n.fill(),n.fillRect(-12,8,24,14),n.fillStyle="#1b1d22",n.beginPath(),n.arc(-8,-6,5.5,0,Math.PI*2),n.arc(8,-6,5.5,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(0,1),n.lineTo(-3.5,8),n.lineTo(3.5,8),n.closePath(),n.fill(),n.strokeStyle="#1b1d22",n.lineWidth=2;for(const a of[-6,0,6])n.beginPath(),n.moveTo(a,13),n.lineTo(a,22),n.stroke();n.restore();const r=new pn(e);return r.colorSpace=Ce,r}function jx(){const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),s=n.createImageData(512,256),o=document.createElement("canvas");o.width=512,o.height=256;const r=o.getContext("2d");r.fillStyle="#fdfaf2",r.fillRect(0,0,512,256),r.fillStyle="#c92a2a",r.fillRect(0,256*.465,512,256*.07),r.fillStyle="#ffd166",r.fillRect(0,256*.488,512,256*.024);const a=14,c=28,l=[];for(let g=1;g<a;g++){const m=g/a,x=(m-.5)*Math.PI,f=Math.max(6,Math.round(c*Math.cos(x)));for(let p=0;p<f;p++){const _=(p+g%2*.5)/f;l.push({u:_,v:m,cosLat:Math.max(.25,Math.cos(x))})}}const h=.027;for(let g=0;g<256;g++){const m=g/256;for(let x=0;x<512;x++){const f=x/512;let p=0,_=0,v=1;for(let A=0;A<l.length;A++){const C=l[A];let z=f-C.u;z>.5&&(z-=1),z<-.5&&(z+=1);const P=z*C.cosLat*2,w=m-C.v,M=P*P+w*w,E=h*h;if(M<E){const U=Math.sqrt(M)/h*.72,G=Math.atan2(w,P);p=Math.cos(G)*U,_=Math.sin(G)*U,v=Math.sqrt(Math.max(.05,1-p*p-_*_));break}}const y=(g*512+x)*4;s.data[y]=Math.round((p*.5+.5)*255),s.data[y+1]=Math.round((_*.5+.5)*255),s.data[y+2]=Math.round((v*.5+.5)*255),s.data[y+3]=255}}n.putImageData(s,0,0);const d=new pn(e);d.wrapS=cn,d.wrapT=ui;const u=new pn(o);return u.colorSpace=Ce,u.wrapS=cn,{map:u,normalMap:d}}function Qx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);return n.addColorStop(0,"rgba(18, 22, 16, 0.58)"),n.addColorStop(.55,"rgba(18, 22, 16, 0.24)"),n.addColorStop(1,"rgba(18, 22, 16, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new pn(t)}function ty(){const i=new we(195,32,24),t=new Bn({side:Qe,depthWrite:!1,uniforms:{uTopColor:{value:new Gt("#165a96")},uMidColor:{value:new Gt("#4eb7dc")},uHorizonColor:{value:new Gt("#ffe0a8")},uBottomColor:{value:new Gt("#8cd3dc")},uSunDir:{value:new I(.58,.52,-.62).normalize()},uSunColor:{value:new Gt("#ffe8b3")},uSunGlow:{value:.52},uMoonMode:{value:0},uStarIntensity:{value:0},uFlash:{value:0},uTime:{value:0}},vertexShader:`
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
    `});return new D(i,t)}function ey(){return new Bn({transparent:!0,uniforms:{uTime:{value:0},uDeepColor:{value:new Gt("#0c6e8c")},uShallowColor:{value:new Gt("#2ad8c6")},uFoamColor:{value:new Gt("#eafffc")}},vertexShader:`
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
    `})}function ny(){const i=uh("#4eb865","#3ea356"),t=uh("#78de87","#63cb74"),e=Zx(),n=Kx(),s=$x(),o=Jx(),r=jx(),a=Qx(),c=fu();return{turfTex:i,fastTurfTex:t,boostTex:o,shadowTex:a,jollyRogerTex:c,green:new dt({map:i,roughness:.78,metalness:.02}),fastGreen:new dt({map:t,roughness:.34,metalness:.06}),roughBorder:new dt({color:"#2e884b",roughness:.86,metalness:0}),sand:new dt({map:e.map,bumpMap:e.bumpMap,bumpScale:.06,roughness:.94,metalness:0}),wall:new dt({map:n,roughness:.62,metalness:.05}),wallCap:new dt({color:"#d9b97e",roughness:.44,metalness:.14}),wood:new dt({map:s,roughness:.7,metalness:.04}),darkWood:new dt({color:"#5c361d",roughness:.78,metalness:.06}),iron:new dt({color:"#2f343a",roughness:.46,metalness:.68}),gold:new dt({color:"#ffd147",emissive:"#d48906",emissiveIntensity:.18,roughness:.26,metalness:.72}),islandSoil:new dt({color:"#d2a871",roughness:.88,flatShading:!0}),islandRock:new dt({color:"#6e635d",roughness:.92,flatShading:!0}),boost:new dt({map:o,emissive:new Gt("#0f8074"),emissiveIntensity:.4,roughness:.28}),bumperBase:new dt({color:"#b83227",emissive:new Gt("#801810"),emissiveIntensity:.18,roughness:.44,metalness:.14}),bumperRing:new dt({color:"#ffd55a",emissive:new Gt("#e09112"),emissiveIntensity:.26,roughness:.28,metalness:.58}),movingGate:new dt({color:"#703d22",roughness:.58,metalness:.12}),cupInner:new dt({color:"#14191d",roughness:.92,side:de}),cupRim:new dt({color:"#f2c96b",roughness:.26,metalness:.68}),ball:new dt({map:r.map,normalMap:r.normalMap,normalScale:new yt(.85,.85),roughness:.22,metalness:.06,clearcoat:.4}),curveBall:new dt({map:sy(),normalMap:r.normalMap,normalScale:new yt(.65,.65),emissive:new Gt("#7b2cbf"),emissiveIntensity:.36,roughness:.18,metalness:.28}),cannonBall:new dt({color:"#25292e",emissive:new Gt("#3b1408"),emissiveIntensity:.22,roughness:.42,metalness:.82}),magicBall:new dt({map:iy(),normalMap:r.normalMap,normalScale:new yt(.55,.55),emissive:new Gt("#10b981"),emissiveIntensity:.42,roughness:.15,metalness:.38}),wingBall:new dt({color:new Gt("#f0f9ff"),normalMap:r.normalMap,normalScale:new yt(.45,.45),emissive:new Gt("#38bdf8"),emissiveIntensity:.38,roughness:.14,metalness:.3}),water:ey()}}function iy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#059669"),n.addColorStop(.5,"#14b8a6"),n.addColorStop(1,"#f59e0b"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let r=0;r<6;r++)e.strokeStyle=r%2===0?"rgba(255, 243, 176, 0.78)":"rgba(167, 243, 208, 0.65)",e.lineWidth=r%2===0?10:6,e.beginPath(),e.moveTo(0,r*44),e.bezierCurveTo(256*.35,r*44+28,256*.65,r*44-24,256,r*44+14),e.stroke();const s=In(888);e.fillStyle="#fffbeb";for(let r=0;r<36;r++){const a=s()*256,c=s()*256,l=1.8+s()*2.6;e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}const o=new pn(t);return o.colorSpace=Ce,o.wrapS=o.wrapT=cn,o}function sy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#5a189a"),n.addColorStop(.5,"#7b2cbf"),n.addColorStop(1,"#3a0ca3"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let o=-2;o<8;o++)e.strokeStyle=o%2===0?"rgba(76, 201, 240, 0.85)":"rgba(255, 224, 102, 0.55)",e.lineWidth=o%2===0?18:8,e.beginPath(),e.moveTo(o*48-40,0),e.bezierCurveTo(o*48+30,256*.33,o*48-20,256*.66,o*48+56,256),e.stroke();const s=new pn(t);return s.colorSpace=Ce,s.wrapS=s.wrapT=cn,s}function oy(i){const t=new rp("#d6f3ff","#5c7c48",.98);t.position.set(0,30,0),i.add(t);const e=new Ol("#fff0cf",1.82);e.position.set(17,26,15),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.near=2,e.shadow.camera.far=85;const n=26;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.bias=-5e-4,e.shadow.normalBias=.03,i.add(e);const s=new Ol("#7fd8ff",.58);return s.position.set(-18,13,-16),i.add(s),{hemi:t,sun:e,rim:s,baseSunIntensity:1.82,baseHemiIntensity:.98}}const dh={morning:{skyTop:"#165a96",skyMid:"#4eb7dc",skyHorizon:"#ffe0a8",skyBottom:"#8cd3dc",sunDir:[.58,.52,-.62],sunColor:"#ffe8b3",sunGlow:1,moonMode:0,stars:0,fogColor:"#b2e0e8",hemiSky:"#d6f3ff",hemiGround:"#5c7c48",hemiInt:.98,sunLightColor:"#fff0cf",sunInt:1.82,sunPos:[17,26,15],rimColor:"#7fd8ff",rimInt:.58,cloudColor:"#fffaf0",cloudEmissive:"#ffe9c8",cloudEmissiveInt:.24,waterDeep:"#0c6e8c",waterShallow:"#2ad8c6",waterFoam:"#eafffc",exposure:1.08,moonlitBall:!1},afternoon:{skyTop:"#144c8a",skyMid:"#43a5d6",skyHorizon:"#ffd596",skyBottom:"#7ec7d8",sunDir:[.68,.44,-.58],sunColor:"#ffdc99",sunGlow:1.05,moonMode:0,stars:0,fogColor:"#a8d8e6",hemiSky:"#d4eeff",hemiGround:"#567545",hemiInt:.94,sunLightColor:"#ffe7ba",sunInt:1.86,sunPos:[20,23,14],rimColor:"#78d2ff",rimInt:.56,cloudColor:"#fff5e4",cloudEmissive:"#ffdca8",cloudEmissiveInt:.22,waterDeep:"#0a6585",waterShallow:"#24cfbe",waterFoam:"#e8fffb",exposure:1.07,moonlitBall:!1},sunset:{skyTop:"#2c1e54",skyMid:"#b84a62",skyHorizon:"#ff9652",skyBottom:"#7a4562",sunDir:[-.62,.16,-.76],sunColor:"#ff9d42",sunGlow:1.25,moonMode:0,stars:.22,fogColor:"#d98a6c",hemiSky:"#ffc299",hemiGround:"#4a3538",hemiInt:.86,sunLightColor:"#ff9e5e",sunInt:1.72,sunPos:[-20,14,-18],rimColor:"#9b72ff",rimInt:.65,cloudColor:"#ffd4b8",cloudEmissive:"#ff7b47",cloudEmissiveInt:.34,waterDeep:"#1b3b5c",waterShallow:"#cc6d5e",waterFoam:"#ffe5c8",exposure:1.04,moonlitBall:!1},overcast:{skyTop:"#1c2b38",skyMid:"#3d5668",skyHorizon:"#708a99",skyBottom:"#435866",sunDir:[.35,.65,-.5],sunColor:"#c4d8e6",sunGlow:.32,moonMode:0,stars:0,fogColor:"#667e8c",hemiSky:"#9db6c7",hemiGround:"#32423a",hemiInt:.82,sunLightColor:"#d6e5f0",sunInt:1.12,sunPos:[12,26,12],rimColor:"#6aa4c4",rimInt:.55,cloudColor:"#778a96",cloudEmissive:"#354857",cloudEmissiveInt:.22,waterDeep:"#0b384d",waterShallow:"#1f7082",waterFoam:"#cde5eb",exposure:.98,moonlitBall:!1},moonlit:{skyTop:"#050b1f",skyMid:"#102247",skyHorizon:"#23446e",skyBottom:"#0d2238",sunDir:[-.46,.5,-.73],sunColor:"#d9ecff",sunGlow:1.12,moonMode:1,stars:1,fogColor:"#152b47",hemiSky:"#7fb3eb",hemiGround:"#1b2b38",hemiInt:.78,sunLightColor:"#b5d8ff",sunInt:1.24,sunPos:[-16,24,-18],rimColor:"#48cae4",rimInt:.82,cloudColor:"#3a5373",cloudEmissive:"#1d3659",cloudEmissiveInt:.32,waterDeep:"#041f33",waterShallow:"#14b8a6",waterFoam:"#8ef9f3",exposure:1.02,moonlitBall:!0},tempest:{skyTop:"#040814",skyMid:"#101d33",skyHorizon:"#243a54",skyBottom:"#0c1829",sunDir:[-.42,.46,-.78],sunColor:"#bdd9ff",sunGlow:.72,moonMode:1,stars:.42,fogColor:"#162538",hemiSky:"#7198c2",hemiGround:"#172330",hemiInt:.72,sunLightColor:"#a6c8f5",sunInt:1.06,sunPos:[-15,22,-16],rimColor:"#4cc9f0",rimInt:.78,cloudColor:"#2a394d",cloudEmissive:"#142236",cloudEmissiveInt:.28,waterDeep:"#041929",waterShallow:"#0e8f8a",waterFoam:"#7de8e8",exposure:1,moonlitBall:!0}};function ry(i,t,e,n,s,o,r){const a=(r==null?void 0:r.timeOfDay)||"morning",c=dh[a]||dh.morning,l=(r==null?void 0:r.rain)||0,h=n.material.uniforms;h.uTopColor.value.set(c.skyTop),h.uMidColor.value.set(c.skyMid),h.uHorizonColor.value.set(c.skyHorizon),h.uBottomColor.value.set(c.skyBottom),h.uSunDir.value.set(c.sunDir[0],c.sunDir[1],c.sunDir[2]).normalize(),h.uSunColor.value.set(c.sunColor),h.uSunGlow.value=c.sunGlow,h.uMoonMode.value=c.moonMode,h.uStarIntensity.value=c.stars,h.uFlash.value=0,i.fog.color.set(c.fogColor),i.fog.near=l>.4?38:52,i.fog.far=l>.4?115:145,t.toneMappingExposure=c.exposure,e.hemi.color.set(c.hemiSky),e.hemi.groundColor.set(c.hemiGround),e.hemi.intensity=c.hemiInt,e.baseHemiIntensity=c.hemiInt,e.sun.color.set(c.sunLightColor),e.sun.intensity=c.sunInt,e.baseSunIntensity=c.sunInt,e.sun.position.set(c.sunPos[0],c.sunPos[1],c.sunPos[2]),e.rim.color.set(c.rimColor),e.rim.intensity=c.rimInt,s.userData.mat&&(s.userData.mat.color.set(c.cloudColor),s.userData.mat.emissive.set(c.cloudEmissive),s.userData.mat.emissiveIntensity=c.cloudEmissiveInt);const d=o.water.uniforms;d.uDeepColor.value.set(c.waterDeep),d.uShallowColor.value.set(c.waterShallow),d.uFoamColor.value.set(c.waterFoam);const u=Math.min(1,l);o.green.roughness=.78-u*.52,o.green.metalness=.02+u*.14,o.fastGreen.roughness=.34-u*.18,o.wood.roughness=.7-u*.42,o.wood.metalness=.04+u*.12,c.moonlitBall?(o.ball.emissive.set("#46688a"),o.ball.emissiveIntensity=.32):(o.ball.emissive.set("#000000"),o.ball.emissiveIntensity=0)}function ay(i=1,t=0){const e=new Mt,n=In(t*73+19),s=new dt({color:"#9c6e44",roughness:.86,flatShading:!0}),o=new dt({color:"#7f5532",roughness:.88,flatShading:!0}),r=["#3da854","#2e9552","#52b85b"],a=new dt({color:r[t%r.length],roughness:.68,flatShading:!0,side:de}),c=6,l=n()*Math.PI*2,h=.09+n()*.09;let d=0,u=0,g=0;for(let p=0;p<c;p++){const _=.16-p*.015,v=.145-p*.015,y=.42,A=new D(new Vt(v,_,y+.04,7),p%2===0?s:o),C=Math.pow((p+.5)/c,1.35)*h*5.2,z=Math.cos(l)*C,P=Math.sin(l)*C;A.position.set(z,u+y*.5,P),A.rotation.z=-Math.cos(l)*(p*.065),A.rotation.x=Math.sin(l)*(p*.065),A.castShadow=!0,A.receiveShadow=!0,e.add(A),d=z,u+=y*.94,g=P}const m=new Mt;m.position.set(d,u+.06,g);const x=new dt({color:"#5c3820",roughness:.82,flatShading:!0});for(let p=0;p<3;p++){const _=p/3*Math.PI*2+t,v=new D(new bs(.11,0),x);v.position.set(Math.cos(_)*.13,-.06,Math.sin(_)*.13),v.castShadow=!0,m.add(v)}const f=6+t%2;for(let p=0;p<f;p++){const _=new Mt;_.rotation.y=p/f*Math.PI*2+n()*.25;const v=new D(new nn(.24,.88,4),a);v.rotation.z=-Math.PI*.42,v.scale.set(.32,1,1),v.position.set(.42,.12,0),v.castShadow=!0,_.add(v);const y=new D(new nn(.18,.72,4),a);y.rotation.z=-Math.PI*.72,y.scale.set(.28,1,.95),y.position.set(.98,-.08,0),y.castShadow=!0,_.add(y),m.add(_)}return e.add(m),e.scale.setScalar(i),e}function cy(i=1,t=1){const e=In(t),n=new Mt,s=["#339b4e","#4ab85d","#247f45"];for(let r=0;r<3;r++){const a=new dt({color:s[r%s.length],roughness:.78,flatShading:!0}),c=.28+e()*.14,l=new D(new uo(c,1),a);l.position.set((e()-.5)*.36,c*.75,(e()-.5)*.36),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const o=["#ff595e","#ffd166","#ff85a1"];for(let r=0;r<3;r++){const a=new dt({color:o[Math.floor(e()*o.length)],roughness:.48,emissive:"#ffffff",emissiveIntensity:.1}),c=new D(new we(.06,6,6),a);c.position.set((e()-.5)*.42,.3+e()*.16,(e()-.5)*.42),n.add(c)}return n.scale.setScalar(i),n}function ly(i=1,t=1){const e=In(t),n=new bs(.42,0),s=n.attributes.position;for(let a=0;a<s.count;a++){const c=.85+e()*.35,l=.6+e()*.32,h=.85+e()*.35;s.setXYZ(a,s.getX(a)*c,s.getY(a)*l,s.getZ(a)*h)}n.computeVertexNormals();const o=new dt({color:e()>.5?"#8f8780":"#7a726c",roughness:.88,flatShading:!0}),r=new D(n,o);return r.scale.setScalar(i),r.castShadow=!0,r.receiveShadow=!0,r}function hy(i="curve",t=0){const e=new Mt,n=i==="empty",s=new dt({color:"#5c2e14",roughness:.62}),o=new dt({color:"#24140a",roughness:.92}),r=new dt({color:"#ffd859",emissive:"#d48906",emissiveIntensity:.34,roughness:.22,metalness:.82}),a=new dt({color:"#ffe066",emissive:"#f59f00",emissiveIntensity:.85,roughness:.16,metalness:.35}),c=new Mt;c.rotation.y=t,e.add(c);const l=new D(new Bt(.76,.42,.5),s);l.position.y=.21,l.castShadow=!0,l.receiveShadow=!0,c.add(l);for(const P of[-.31,.31]){const w=new D(new Bt(.075,.44,.54),r);w.position.set(P,.22,0),c.add(w)}const h=new D(new Bt(.16,.17,.08),r);h.position.set(0,.32,.26),c.add(h);const d=new D(new _n(.065,0),a);if(d.position.set(0,.32,.31),c.add(d),n){const P=new D(new Bt(.64,.04,.38),o);P.position.set(0,.415,0),c.add(P)}else{const P=new D(new we(.29,10,8),r);P.scale.set(1.12,.46,.7),P.position.set(0,.4,0),c.add(P)}const u=new Mt;u.position.set(0,.42,-.25);const g=new D(new Vt(.25,.25,.76,12,1,!1,0,Math.PI),s);g.rotation.z=Math.PI/2,g.rotation.y=Math.PI,g.position.set(0,0,.25),g.castShadow=!0,u.add(g);const m=new D(new Bt(.76,.04,.5),s);m.position.set(0,0,.25),u.add(m);for(const P of[-.31,.31]){const w=new D(new Me(.255,.032,6,12,Math.PI),r);w.rotation.y=Math.PI/2,w.position.set(P,0,.25),u.add(w)}c.add(u);const x=new jt({color:"#ffd166",transparent:!0,opacity:.72,side:de,depthWrite:!1}),f=new D(new sn(.52,.66,30),x);f.rotation.x=-Math.PI/2,f.position.y=.02,e.add(f);let p=!1,_=!1,v=0,y=0,A=!1,C=0;e.userData.setHidden=P=>{e.visible=!P},e.userData.dropIn=()=>{_||(e.visible=!0,A=!0,C=0,c.position.y=6.2,f.visible=!1)};const z=()=>{if(_)return;_=!0,e.visible=!1,e.parent&&e.parent.remove(e);const P=new Set,w=new Set;e.traverse(M=>{if(M.geometry&&!P.has(M.geometry)&&(P.add(M.geometry),M.geometry.dispose()),M.material){const E=Array.isArray(M.material)?M.material:[M.material];for(const N of E)w.has(N)||(w.add(N),N.dispose())}})};return e.userData.setOpened=(P,w=!1)=>{p=P,P&&(y=0),w&&P?z():w&&(v=0,u.rotation.x=0,f.visible=!0)},e.userData.update=(P,w=.016)=>{if(_||!e.visible)return;if(A){C+=w;const E=.42,N=.22;if(C<E){const U=C/E;c.position.y=6.2*(1-U*U),c.scale.set(1-U*.1,1+U*.18,1-U*.1)}else if(C<E+N){const U=(C-E)/N,G=Math.sin(U*Math.PI);c.position.y=0,c.scale.set(1+G*.22,1-G*.2,1+G*.22)}else A=!1,c.position.y=0,c.scale.set(1,1,1),f.visible=!p;return}if(v+=((p?-1.18:0)-v)*.16,u.rotation.x=v,p){f.visible=!1,y+=w;const E=.55,N=.28;if(y<E)c.scale.set(1,1,1);else{const U=Math.min(1,(y-E)/N),G=Math.max(.001,1-U*U);c.scale.setScalar(G),c.position.y=U*.22,U>=1&&z()}}else{const E=1+Math.sin(P*4.2)*.09;f.scale.setScalar(E),x.opacity=.45+Math.sin(P*4.2)*.28,c.scale.set(1+Math.sin(P*3.2)*.025,1-Math.sin(P*3.2)*.025,1+Math.sin(P*3.2)*.025)}},e}function uy(i=1,t=0){const e=new Mt,n=new dt({color:"#2b3036",roughness:.42,metalness:.72}),s=new dt({color:"#e6b84c",roughness:.3,metalness:.7}),o=new dt({color:"#784421",roughness:.76}),r=new D(new Bt(.54,.28,.84),o);r.position.set(0,.24,0),r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new Vt(.16,.16,.08,12);a.rotateZ(Math.PI/2);for(const[u,g]of[[-.3,-.26],[.3,-.26],[-.3,.26],[.3,.26]]){const m=new D(a,o);m.position.set(u,.16,g),m.castShadow=!0,e.add(m)}const c=new D(new Vt(.15,.22,1.32,14),n);c.rotation.x=Math.PI/2-.18,c.position.set(0,.54,.08),c.castShadow=!0,e.add(c);const l=new D(new Me(.155,.035,8,16),s);l.position.set(0,.65,.72),e.add(l);const h=new D(new we(.11,10,10),n);h.position.set(0,.42,-.62),e.add(h);const d=new we(.11,10,10);for(const[u,g,m]of[[.56,.11,.12],[.78,.11,.12],[.67,.11,-.07],[.67,.28,.05]]){const x=new D(d,n);x.position.set(u,g,m),x.castShadow=!0,e.add(x)}return e.rotation.y=t,e.scale.setScalar(i),e}function pu(i=1,t=1){const e=In(t*41),n=new Mt,s=new dt({color:"#875029",roughness:.76}),o=new dt({color:"#33373d",roughness:.48,metalness:.65}),r=()=>{const l=new Mt,h=new D(new Vt(.24,.24,.68,12),s);h.scale.set(1.08,1,1.08),h.position.y=.34,h.castShadow=!0,h.receiveShadow=!0,l.add(h);for(const d of[.16,.52]){const u=new D(new Me(.26,.024,6,14),o);u.rotation.x=Math.PI/2,u.position.y=d,l.add(u)}return l},a=r();a.position.set(-.2,0,.12),n.add(a);const c=r();if(c.position.set(.28,0,-.08),c.rotation.z=.06,n.add(c),e()>.35){const l=r();l.rotation.z=Math.PI/2,l.rotation.y=e()*Math.PI,l.position.set(.05,.26,.44),n.add(l)}return n.scale.setScalar(i),n}function dy(i=1,t=0){const e=new Mt,n=new dt({color:"#9c958c",roughness:.9,flatShading:!0}),s=new dt({color:"#1b1d20",roughness:.95}),o=new D(new bs(.68,1),n);o.position.y=.66,o.scale.set(1,1.08,.94),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const r=new D(new Bt(.62,.36,.52),n);r.position.set(0,.22,.18),r.castShadow=!0,e.add(r);for(const c of[-.22,.22]){const l=new D(new we(.16,8,8),s);l.position.set(c,.64,.54),l.scale.set(1,.85,.55),e.add(l)}const a=new D(new nn(.1,.18,4),s);return a.position.set(0,.44,.6),e.add(a),e.rotation.y=t,e.scale.setScalar(i),e}function fy(i=1,t=0){const e=new Mt,n=new dt({color:"#6b4022",roughness:.82}),s=new dt({color:"#f5ead6",roughness:.72,side:de}),o=new dt({color:"#c92a2a",roughness:.68,side:de}),r=new Mt;r.rotation.z=.16,r.rotation.x=-.08;const a=new D(new Vt(.09,.15,3.3,8),n);a.position.y=1.65,a.castShadow=!0,r.add(a);const c=new D(new Vt(.055,.055,1.9,8),n);c.rotation.z=Math.PI/2,c.position.y=2.1,c.castShadow=!0,r.add(c);const l=new Pn(1.65,1.15,8,4),h=l.attributes.position;for(let f=0;f<h.count;f++){const p=h.getX(f),_=h.getY(f),v=Math.cos(p/.85*1.1)*Math.cos(_/.6*1.1)*.28;h.setZ(f,v)}l.computeVertexNormals();const d=new D(l,s);d.position.set(0,1.54,.08),d.castShadow=!0,r.add(d);const u=new Pn(1.66,.2,8,1),g=u.attributes.position;for(let f=0;f<g.count;f++){const p=g.getX(f),_=Math.cos(p/.85*1.1)*.28+.015;g.setZ(f,_)}u.computeVertexNormals();const m=new D(u,o);m.position.set(0,1.54,.08),r.add(m);const x=new D(new Vt(.28,.2,.34,8),n);return x.position.y=2.85,x.castShadow=!0,r.add(x),e.add(r),e.rotation.y=t,e.scale.setScalar(i),e}function py(i=1){const t=new Mt,e=new dt({color:"#61381c",roughness:.82}),n=new dt({color:"#2b3036",roughness:.45,metalness:.65}),s=new dt({color:"#ff7b29",emissive:"#ff5500",emissiveIntensity:.9,roughness:.3}),o=new dt({color:"#fff08a",emissive:"#ffd000",emissiveIntensity:1,roughness:.2}),r=new D(new Vt(.07,.1,1.25,7),e);r.position.y=.62,r.castShadow=!0,t.add(r);const a=new D(new Vt(.18,.11,.24,8),n);a.position.y=1.28,t.add(a);const c=new D(new nn(.16,.42,7),s);c.position.y=1.56,t.add(c);const l=new D(new nn(.09,.25,6),o);return l.position.y=1.52,t.add(l),t.userData.flame=c,t.userData.core=l,t.scale.setScalar(i),t}function my(i=1,t=0){const e=new Mt,n=new dt({color:"#3b4249",roughness:.52,metalness:.68}),s=new dt({color:"#c49d68",roughness:.9}),o=new Mt;o.rotation.x=.35;const r=new D(new Vt(.055,.065,1.15,8),n);r.position.y=.62,r.castShadow=!0,o.add(r);const a=new D(new Bt(.68,.1,.1),s);a.position.y=1.02,o.add(a);const c=new D(new Me(.12,.032,6,14),n);c.position.y=1.26,o.add(c);const l=new D(new Me(.36,.055,7,14,Math.PI),n);return l.rotation.z=Math.PI,l.position.y=.42,l.castShadow=!0,o.add(l),e.add(o),e.rotation.y=t,e.scale.setScalar(i),e}function gy(){const i=new Mt,t=new dt({color:"#fffaf0",roughness:.9,emissive:"#ffe9c8",emissiveIntensity:.24,flatShading:!0}),e=In(2026),n=[];for(let s=0;s<10;s++){const o=new Mt,r=3+Math.floor(e()*3);for(let h=0;h<r;h++){const d=1.15+e()*1.15,u=new D(new uo(d,1),t);u.position.set((h-r/2)*1.25,(e()-.5)*.4,(e()-.5)*.7),u.scale.set(1.2,.65,.9),o.add(u)}const a=s/10*Math.PI*2+e()*.4,c=26+e()*18,l=-5+e()*14;o.position.set(Math.cos(a)*c,l,Math.sin(a)*c),o.userData={angle:a,dist:c,speed:.015+e()*.02,baseY:l,phase:e()*Math.PI*2},i.add(o),n.push(o)}return i.userData.mat=t,i.userData.update=s=>{for(const o of n){const r=o.userData,a=r.angle+s*r.speed;o.position.x=Math.cos(a)*r.dist,o.position.z=Math.sin(a)*r.dist,o.position.y=r.baseY+Math.sin(s*.6+r.phase)*.45,o.rotation.y=-a}},i}function xy(i=null){const t=new Mt,e=new dt({color:"#d8be8a",roughness:.36,metalness:.35}),n=new D(new Vt(.032,.038,2.4,10),e);n.position.y=1.2,n.castShadow=!0,t.add(n);const s=new D(new we(.078,12,12),new dt({color:"#ffd147",roughness:.24,metalness:.72}));s.position.y=2.44,t.add(s);const o=new Pn(1.08,.6,9,2);o.translate(.54,0,0);const r=o.attributes.position;for(let m=0;m<r.count;m++){const x=r.getX(m),f=r.getY(m),p=1-x/1.08*.42;r.setY(m,f*p)}o.computeVertexNormals();const a=new Float32Array(r.count),c=i||fu(),l=new dt({map:c,roughness:.58,side:de}),h=new Mt;h.position.set(0,2.08,0);const d=new D(o,l);d.position.set(.02,0,0),d.castShadow=!0,h.add(d),t.add(h);let u=0,g=0;return t.userData.update=(m,x,f=null)=>{const p=(f==null?void 0:f.mph)??0,_=4.6+p*.55,v=.065+Math.min(.14,p*.0085),y=o.attributes.position;for(let C=0;C<y.count;C++){const z=y.getX(C),P=Math.sin(m*_-z*4.8)*v*(z/1.08);y.setZ(C,a[C]+P)}if(y.needsUpdate=!0,o.computeVertexNormals(),f&&p>.5){let z=Math.atan2(-f.z,f.x)-g;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;g+=z*.14,h.rotation.y=g}const A=x<1.85?1.55:0;u+=(A-u)*.12,t.position.y=u,n.scale.y=x<1.3?.65:1},t}function yy(i="#4cc9f0",t=0){const e=new Mt,n=new Mt;n.position.y=.36;const s=new dt({color:i,emissive:i,emissiveIntensity:.42,roughness:.14,metalness:.28,flatShading:!0}),o=new D(new _n(.24,0),s);o.scale.set(.84,1.32,.84),o.castShadow=!0,n.add(o);const r=new jt({color:"#ffffff",transparent:!0,opacity:.55}),a=new D(new _n(.11,0),r);a.scale.set(.8,1.25,.8),n.add(a),e.add(n);const c=new jt({color:i,transparent:!0,opacity:.48,side:de,depthWrite:!1}),l=new D(new sn(.14,.24,22),c);l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l);let h=!1,d=0;return e.userData.collect=()=>{h||(h=!0,d=0)},e.userData.update=(u,g=.016)=>{if(!e.visible)return;if(h){d+=g;const x=Math.min(1,d/.24),f=x<.35?1+x/.35*.38:Math.max(.001,1.38*(1-(x-.35)/.65));n.scale.setScalar(f),n.position.y=.36+x*.65,n.rotation.y+=g*14,c.opacity=.48*(1-x),l.scale.setScalar(1+x*.9),x>=1&&(e.visible=!1);return}n.position.y=.36+Math.sin(u*2.8+t)*.08,n.rotation.y=u*1.9+t,n.rotation.z=Math.sin(u*1.6+t)*.1;const m=.92+Math.sin(u*3.4+t)*.12;l.scale.setScalar(m),c.opacity=.34+Math.sin(u*3.4+t)*.14},e}function vy(i=0){const t=new Mt,e=new Mt;t.add(e);const n=i%2===0?"#c92a2a":"#1d4ed8",s=i%2===0?"#e03131":"#7c3aed",o=new dt({color:"#ffddb8",roughness:.65}),r=new dt({color:n,roughness:.72}),a=new dt({color:"#1e293b",roughness:.78}),c=new dt({color:"#ffd43b",metalness:.65,roughness:.28}),l=new dt({color:s,roughness:.7}),h=new dt({color:"#f8fafc",roughness:.6}),d=new D(new Fn(.32,18),new jt({color:"#000000",transparent:!0,opacity:.28,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.014,t.add(d);const u=new we(.1,10,8);u.scale(1,.65,1.35);const g=new D(u,a);g.position.set(-.12,.07,.04),g.castShadow=!0,e.add(g);const m=new D(u,a);m.position.set(.12,.07,.04),m.castShadow=!0,e.add(m);const x=new D(new we(.28,16,14),r);x.position.y=.34,x.scale.set(1.04,.96,1),x.castShadow=!0,e.add(x);const f=new D(new Me(.275,.036,8,20),a);f.rotation.x=Math.PI/2,f.position.y=.28,e.add(f);const p=new D(new Bt(.1,.09,.05),c);p.position.set(0,.28,.28),e.add(p);const _=new D(new we(.21,14,12),o);_.position.set(0,.61,.02),_.castShadow=!0,e.add(_);const v=new D(new we(.032,8,8),a);v.position.set(.075,.63,.195),e.add(v);const y=new D(new Fn(.052,10),a);y.position.set(-.075,.63,.222),e.add(y);const A=new D(new we(.11,10,8),a);A.scale.set(1.15,.55,.65),A.position.set(0,.52,.17),e.add(A);const C=new D(new we(.222,14,10,0,Math.PI*2,0,Math.PI*.48),l);C.position.set(0,.63,.02),e.add(C);const z=new D(new Vt(.29,.31,.055,3),a);z.position.set(0,.78,.01),z.rotation.y=Math.PI,z.castShadow=!0,e.add(z);const P=new D(new Vt(.14,.18,.14,10),a);P.position.set(0,.85,.01),P.castShadow=!0,e.add(P);const w=new D(new we(.036,8,8),h);w.position.set(0,.85,.16),e.add(w);const M=new we(.085,10,8);M.scale(.85,1.25,.85);const E=new D(M,r);E.position.set(-.3,.38,.04),E.castShadow=!0,e.add(E);const N=new D(M,r);N.position.set(.3,.38,.04),N.castShadow=!0,e.add(N);let U=0,G=!1;return t.userData.sync=(W,q,$=.016)=>{if(G)return;if(W.state==="knocked"){U+=$;const nt=Math.min(1,U/.24);if(e.rotation.x=-nt*(Math.PI*.52),e.rotation.z=nt*.35,e.position.y=Math.sin(nt*Math.PI)*.28,U>.34){const pt=Math.min(1,(U-.34)/.26),et=Math.max(.001,1-pt*pt);t.scale.setScalar(et),pt>=1&&(G=!0,t.visible=!1,t.parent&&t.parent.remove(t))}return}t.position.set(W.x,W.y,W.z),t.rotation.y=W.yaw;const F=(W.curSpeed??W.speed??0)>.06,B=W.chasing?11.5:6.5,Y=F?Math.sin(q*B+i*1.7):0;if(W.throwAnim>0){const nt=Math.sin(W.throwAnim/.55*Math.PI);e.position.y=nt*.22,e.rotation.z=0,e.rotation.x=-nt*.28,E.position.y=.38+nt*.22,N.position.y=.38+nt*.22}else e.position.y=Math.abs(Y)*.065,e.rotation.z=Y*.14,e.rotation.x=W.chasing?.12:0,g.position.z=.04+Y*.08,m.position.z=.04-Y*.08,E.position.y=.38+(W.chasing?.08+Y*.06:Y*.04),N.position.y=.38+(W.chasing?.08-Y*.06:-Y*.04)},t}const wt=.19,_y=22,ua=1/240;function fh(i,t,e){const n=i.w*.5,s=i.d*.5;if(t<i.x-n||t>i.x+n||e<i.z-s||e>i.z+s)return null;let o=i.y0,r=0,a=1,c=0;if(i.slopeAxis==="z"&&i.y0!==i.y1){const l=(e-(i.z-s))/i.d;o=i.y0+(i.y1-i.y0)*l;const h=(i.y1-i.y0)/i.d,d=1/Math.sqrt(1+h*h);c=-h*d,a=d}else if(i.slopeAxis==="x"&&i.y0!==i.y1){const l=(t-(i.x-n))/i.w;o=i.y0+(i.y1-i.y0)*l;const h=(i.y1-i.y0)/i.w,d=1/Math.sqrt(1+h*h);r=-h*d,a=d}return{y:o,nx:r,ny:a,nz:c,surf:i}}function yn(i,t,e,n,s=null){let o=null,r=-1;const a=c=>c==="boost"?4:c==="sand"||c==="fast"?3:c==="wood"||c==="green"?2:c==="water"?1:0;for(let c=0;c<i.surfaces.length;c++){const l=i.surfaces[c],h=fh(l,t,n);if(!h||h.y>e+.36)continue;const d=a(l.type);o?(h.y>o.y+.08||Math.abs(h.y-o.y)<=.08&&d>r)&&(o=h,r=d):(o=h,r=d)}if(s&&i.puzzleGates&&i.puzzleGates.length>0)for(let c=0;c<i.puzzleGates.length;c++){const l=i.puzzleGates[c];if(l.kind!=="bridge"||!s.has(l.id))continue;const h={type:"wood",x:l.x,z:l.z,w:l.w,d:l.d,y0:l.y0??0,y1:l.y1??l.y0??0,slopeAxis:l.slopeAxis},d=fh(h,t,n);if(!d||d.y>e+.36)continue;const u=3;(!o||d.y>o.y+.08||Math.abs(d.y-o.y)<=.08&&u>r)&&(o=d,r=u)}return o}function Vs(i,t){if(i.kind==="gate"){const e=Math.sin(t*i.freq+(i.phase||0)),n=Math.cos(t*i.freq+(i.phase||0))*i.freq,s=.5+.5*e,o=.5*n,r=i.x1+(i.x2-i.x1)*s,a=i.z1+(i.z2-i.z1)*s,c=(i.x2-i.x1)*o,l=(i.z2-i.z1)*o;return{cx:r,cz:a,vx:c,vz:l}}if(i.kind==="turnstile")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="windmill")return{angle:t*i.omega+(i.phase||0),omega:i.omega};if(i.kind==="pendulum"){const e=i.maxAngle??.92,n=i.phase||0,s=i.freq??1.45,o=Math.sin(t*s+n)*e,r=Math.cos(t*s+n)*s*e,a=i.y+(i.pivotHeight??2.65),c=i.armLen??2.4,l=Math.sin(o),h=Math.cos(o),d=i.axis||"x",u=d==="x"?i.x+l*c:i.x,g=d==="z"?i.z+l*c:i.z,m=a-h*c,x=d==="x"?h*c*r:0,f=d==="z"?h*c*r:0,p=l*c*r;return{theta:o,dTheta:r,bobX:u,bobY:m,bobZ:g,bobVx:x,bobVy:p,bobVz:f}}return{}}class My{constructor(t={}){this.cb=t,this.course=null,this.pos=new I,this.vel=new I,this.quat=new pi,this.spinY=0,this.lastSafePos=new I,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor=new I,this.lastBarrierHitTime=-999,this.cupRattleCooldown=0,this.accumulator=0,this.courseTime=0,this.hazardTimer=0,this.sunkTimer=0,this.rollSoundSpeed=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set,this.hiddenChests=new Set,this.wingCruiseY=wt,this.collectedGems=new Set,this.cupRevealed=!0,this.cupSealed=!1,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates=new Set,this.activatedNodes=new Set,this.frozenMovers=new Set,this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups=new Set,this.destroyedBumpers=new Set,this.destroyedMovers=new Set,this.activeFallingObstacles=new Set,this.destroyedFallingObstacles=new Set,this.pirates=[],this.throwState=null,this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor=new I,this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents=[],this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}clearMechanismTracking(){this.mechPinchTimer=0,this.mechOverlapTimer=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),this.lastMoverHitTime=-999,this.lastMoverEventRecordedTime=-999,this.moverHitEvents.length=0,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.squishKnockCooldown=0}loadCourse(t,e=new Set){if(this.course=t,this.pos.set(t.tee.x,t.tee.y+wt,t.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.quat.identity(),this.spinY=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.accumulator=0,this.hazardTimer=0,this.sunkTimer=0,this.slowMoFactor=1,this.isSlowMo=!1,this.currentStroke=0,this.activeBallType="standard",this.openedChests=new Set(e),this.hiddenChests=new Set,this.wingCruiseY=t.tee.y+wt,t.chests&&t.chests.forEach((n,s)=>{n.dropOnAllPiratesKnocked&&!this.openedChests.has(s)&&this.hiddenChests.add(s)}),this.collectedGems.clear(),this.cupRevealed=!t.hiddenCup,this.cupSealed=!!t.cupSealed,this.ballElement=null,this.fireStrokesRemaining=0,this.openGates.clear(),t.puzzleGates)for(const n of t.puzzleGates)n.openInitially&&this.openGates.add(n.id);this.activatedNodes.clear(),t.puzzleNodes&&t.puzzleNodes.forEach((n,s)=>{n.kind==="brazier"&&n.lit&&this.activatedNodes.add(s)}),this.frozenMovers.clear(),this.crystalState="blue",this.crystalCooldown=0,this.bellProgress=0,this.bellCooldown=0,this.windOverride=null,this.solvedGroups.clear(),this.destroyedBumpers.clear(),this.destroyedMovers.clear(),this.activeFallingObstacles.clear(),this.destroyedFallingObstacles.clear(),this.throwState=null,this.pirates=(t.pirates||[]).map((n,s)=>({homeX:n.x,homeY:n.y??0,homeZ:n.z,x:n.x,y:n.y??0,z:n.z,r:n.r??.34,speed:n.speed??.85,aggroRadius:n.aggroRadius??7.2,yaw:0,curSpeed:0,chasing:!1,state:"active",throwCooldown:0,throwAnim:0,patrolPhase:s*2.1})),this.clearMechanismTracking()}activateFallingObstacle(t){this.destroyedFallingObstacles.has(t)||this.activeFallingObstacles.add(t)}strike(t,e,n=0,s=0,o=null,r="standard"){return this.state!=="ready"?!1:(this.currentStroke=o??this.currentStroke+1,this.activeBallType=r,this.ballElement==="fire"&&this.fireStrokesRemaining>0&&(this.fireStrokesRemaining-=1),this.lastSafePos.copy(this.pos),this.vel.set(t,s,e),this.spinY=n,this.state="moving",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.moverHitsThisShot=0,this.unpromptedMoverBumps=0,this.mechStallTimer=0,this.mechStallAnchor.copy(this.pos),!0)}recoverFromHazard(){var t,e;this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(e=(t=this.cb).onRecovered)==null||e.call(t)}resetBallManually(){if(!this.course)return null;const t=this.pos.clone();return this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.grounded=!0,this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.throwState=null,this.clearMechanismTracking(),{fromPos:t,toPos:this.pos.clone()}}resetFromStuckMechanism(){var e,n;if(!this.course)return;const t=this.pos.clone();this.pos.set(this.course.tee.x,this.course.tee.y+wt,this.course.tee.z),this.lastSafePos.copy(this.pos),this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement=null,this.fireStrokesRemaining=0,this.grounded=!0,this.surfaceType="green",this.state="ready",this.restTimer=0,this.restAnchor.copy(this.pos),this.lastBarrierHitTime=-999,this.clearMechanismTracking(),(n=(e=this.cb).onMechanismStuck)==null||n.call(e,t,this.pos.clone())}update(t){var r,a;if(!this.course)return 1;const e=Math.min(t,.05);this.updateSlowMo(e);const n=e*this.slowMoFactor;if(this.courseTime+=n,this.state==="hazard")return this.hazardTimer-=e,this.hazardTimer<=0&&this.recoverFromHazard(),this.slowMoFactor;if(this.state==="thrown"&&this.throwState){const c=this.throwState;c.elapsed+=e;const l=Math.min(1,c.elapsed/c.duration);return this.pos.lerpVectors(c.start,c.end,l),this.pos.y+=Math.sin(l*Math.PI)*c.arcHeight,this.rollSoundSpeed=0,this.updatePirates(n),l>=1&&(this.pos.copy(c.end),this.vel.set(0,0,0),this.spinY=0,this.grounded=!0,this.state="ready",this.lastSafePos.copy(c.end),this.restAnchor.copy(c.end),this.restTimer=0,this.throwState=null,(a=(r=this.cb).onRecovered)==null||a.call(r)),this.slowMoFactor}if(this.state==="sunk"){this.sunkTimer+=e;const c=this.course.cup,l=c.y-.34+wt;return this.pos.x+=(c.x-this.pos.x)*Math.min(1,e*8),this.pos.z+=(c.z-this.pos.z)*Math.min(1,e*8),this.pos.y+=(l-this.pos.y)*Math.min(1,e*12),this.rollSoundSpeed=0,this.slowMoFactor}this.accumulator+=n;let s=0;for(;this.accumulator>=ua&&s<14;)this.step(ua),this.accumulator-=ua,s++;const o=Math.hypot(this.vel.x,this.vel.z);return this.rollSoundSpeed=this.grounded&&this.state==="moving"?o:0,this.pirates.length>0&&(this.state==="ready"||this.state==="moving")&&this.updatePirates(n),this.slowMoFactor}updateSlowMo(t){var a,c;let e=!1;const n=this.course&&this.currentStroke>0&&(this.currentStroke===1||this.currentStroke<=this.course.par-2);if(this.state==="moving"&&n&&this.cupRevealed&&!this.cupSealed){const l=this.course.cup,h=l.x-this.pos.x,d=l.z-this.pos.z,u=Math.hypot(h,d),g=Math.hypot(this.vel.x,this.vel.z),m=Math.abs(this.pos.y-(l.y+wt));u<2.9&&u>.08&&m<.7&&g>.45&&g<9.5&&(this.vel.x*h+this.vel.z*d)/(g*u)>.84&&(e=!0)}const s=e?.3:1,o=e?7.5:5.5;this.slowMoFactor+=(s-this.slowMoFactor)*Math.min(1,t*o);const r=this.slowMoFactor<.65;r!==this.isSlowMo&&(this.isSlowMo=r,(c=(a=this.cb).onSlowMoChange)==null||c.call(a,r))}step(t){var P,w,M,E,N,U,G,W,q,$,F,B;if(this.cupRattleCooldown>0&&(this.cupRattleCooldown-=t),this.crystalCooldown>0&&(this.crystalCooldown-=t),this.bellCooldown>0&&(this.bellCooldown-=t),this.state==="ready"){const Y=this.resolveMovers(t),nt=Y.hitCount>0?this.resolveWalls():!1;return this.evaluateMechanismStuck(t,Y,nt,!1),void 0}const e=this.course,n=e.cup;if(this.vel.y-=_y*t,Math.abs(this.spinY)>.05){const Y=Math.hypot(this.vel.x,this.vel.z);if(Y>.25){const pt=-this.vel.z/Y,et=this.vel.x/Y,H=this.spinY*Math.min(Y,14)*.44;this.vel.x+=pt*H*t,this.vel.z+=et*H*t}const nt=this.grounded?1.55:.4;this.spinY*=Math.exp(-nt*t),Math.abs(this.spinY)<.04&&(this.spinY=0)}const s=this.windOverride||((P=e.weather)==null?void 0:P.wind);if(s&&s.mph>.5&&this.activeBallType!=="magic"){const Y=Math.hypot(this.vel.x,this.vel.z);if(!this.grounded||Y>.22){const nt=this.grounded?1:1.55,pt=this.activeBallType==="cannon"?.22:1,et=s.mph*.082*nt*pt;this.vel.x+=s.x*et*t,this.vel.z+=s.z*et*t}}const o=this.pos.x,r=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.y+=this.vel.y*t,this.pos.z+=this.vel.z*t;const a=this.pos.x-n.x,c=this.pos.z-n.z,l=Math.hypot(a,c),h=this.cupRevealed&&!this.cupSealed&&l<n.radius&&this.pos.y<=n.y+wt+.14;let d=!1;if(h){const Y=Math.hypot(this.vel.x,this.vel.z),nt=n.radius-wt*.2;if(this.pos.y<n.y+wt-.025||l<nt&&Y<6.4&&this.pos.y<=n.y+wt+.08){d=!0,this.grounded=!1,this.vel.x-=a*16*t,this.vel.z-=c*16*t,this.vel.x*=Math.exp(-3.8*t),this.vel.z*=Math.exp(-3.8*t);const et=n.radius-wt*.82;if(l>et&&this.pos.y<n.y+.05){const H=a/l,ot=c/l;this.pos.x=n.x+H*et,this.pos.z=n.z+ot*et;const mt=this.vel.x*H+this.vel.z*ot;mt>0&&(this.vel.x-=1.45*mt*H,this.vel.z-=1.45*mt*ot,this.cupRattleCooldown<=0&&(this.cupRattleCooldown=.09,(M=(w=this.cb).onCupRim)==null||M.call(w,Math.min(1,Y/6))))}if(this.pos.y<n.y-.08){this.state="sunk",this.sunkTimer=0,this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",(N=(E=this.cb).onHoleSunk)==null||N.call(E);return}}else if(l<n.radius&&this.pos.y<=n.y+wt+.06){const et=Y<1.2?14:7.5*(1-l/n.radius);this.vel.x-=a/(l+.001)*et*t,this.vel.z-=c/(l+.001)*et*t,this.cupRattleCooldown<=0&&Y>1.8&&(this.cupRattleCooldown=.16,(G=(U=this.cb).onCupRim)==null||G.call(U,Math.min(1,Y/8)))}}const u=yn(e,this.pos.x,this.pos.y-wt,this.pos.z,this.openGates);if(u&&!d){const Y=u.y+wt;if(u.surf.type==="water"){if(this.activeBallType==="wing"){const nt=Math.max(this.wingCruiseY+.35,Y+.45);this.pos.y+=(nt-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const pt=Math.hypot(this.vel.x,this.vel.z);if(pt>.05&&pt<2.6){const et=2.6/pt;this.vel.x*=et,this.vel.z*=et}this.grounded=!1}else if(this.pos.y<=Y+.05){this.triggerHazard("water");return}}else if(this.pos.y<=Y+.025){this.wingCruiseY=Y;const nt=this.vel.x*u.nx+this.vel.y*u.ny+this.vel.z*u.nz;if(this.pos.y=Y,nt<-1.8){const pt=u.surf.type==="sand"?.12:.34;this.vel.x-=(1+pt)*nt*u.nx,this.vel.y-=(1+pt)*nt*u.ny,this.vel.z-=(1+pt)*nt*u.nz,this.grounded=!1,(q=(W=this.cb).onGroundBounce)==null||q.call(W,Math.min(1,-nt/10),u.surf.type,this.pos.clone())}else{nt<0&&(this.vel.x-=nt*u.nx,this.vel.y-=nt*u.ny,this.vel.z-=nt*u.nz),this.grounded=!0,this.surfaceType=u.surf.type;let pt=1.08,et=.42;const H=this.activeBallType==="magic"?0:(($=e.weather)==null?void 0:$.rain)||0;if(u.surf.type==="sand")this.activeBallType==="cannon"?(pt=1.25,et=.48):(pt=5.4,et=2.8);else if(u.surf.type==="fast")pt=.42,et=.16,H>0&&(pt*=1-H*.28,et*=1-H*.3);else if(u.surf.type==="wood")pt=.85,et=.3,H>0&&(pt*=1-H*.5,et*=1-H*.52);else if(u.surf.type==="boost"){pt=.3,et=.1;const[mt,it]=u.surf.boostDir||[0,-1],vt=u.surf.boostForce||12;if(this.vel.x+=mt*vt*t,this.vel.z+=it*vt*t,u.surf.slopeAxis==="z"||u.surf.slopeAxis==="x"){const Ht=-(mt*u.nx+it*u.nz)/Math.max(.2,u.ny);this.vel.y+=Math.max(0,Ht)*vt*.95*t}}else H>0&&(pt*=1-H*.44,et*=1-H*.48);const ot=this.vel.length();if(ot>1e-4){const mt=Math.exp(-pt*t),vt=Math.max(0,ot*mt-et*t)/ot;this.vel.multiplyScalar(vt)}}}else this.grounded=!1}else if(!h){if(this.activeBallType==="wing"){const Y=e.island||{cx:0,cz:0,rx:12,rz:16};if(!(Math.hypot(this.pos.x-Y.cx,this.pos.z-Y.cz)>Math.max(Y.rx,Y.rz)+5.5)){const pt=this.wingCruiseY+.38;this.pos.y+=(pt-this.pos.y)*Math.min(1,t*10),this.vel.y=Math.max(0,this.vel.y*Math.exp(-8*t));const et=Math.hypot(this.vel.x,this.vel.z);if(et>.05&&et<2.6){const H=2.6/et;this.vel.x*=H,this.vel.z*=H}}}this.grounded=!1}if(this.pos.y<-3.2){this.triggerHazard("oob");return}const g=this.resolveWalls()||this.resolvePuzzleGates();this.resolveChests(),this.resolveGems();const m=this.resolvePuzzleNodes(),x=this.resolveBumpers(),f=this.resolveFallingObstacles();(g||m||f)&&(this.lastBarrierHitTime=this.courseTime);const p=this.resolveMovers(t);if(this.evaluateMechanismStuck(t,p,g,x))return;const _=this.pos.x-o,v=this.pos.z-r,y=Math.hypot(_,v);if(y>.015*t){const Y=new I(v/y,0,-_/y),nt=y/wt,pt=new pi().setFromAxisAngle(Y,nt);this.quat.premultiply(pt)}if(Math.abs(this.spinY)>.02){const Y=new pi().setFromAxisAngle(new I(0,1,0),this.spinY*t*2.5);this.quat.premultiply(Y)}const A=this.vel.length(),C=!u||u.ny>.985,z=!C&&this.courseTime-this.lastBarrierHitTime<.15;if(this.grounded&&(C||z)&&A<.14&&!h){this.restTimer===0&&this.restAnchor.copy(this.pos);const Y=Math.hypot(this.pos.x-this.restAnchor.x,this.pos.z-this.restAnchor.z);C||Y<.05?this.restTimer+=t:(this.restAnchor.copy(this.pos),this.restTimer=0);const nt=C?.22:.28;if(this.restTimer>nt){const pt=this.activeBallType;this.vel.set(0,0,0),this.spinY=0,this.activeBallType="standard",this.ballElement==="fire"?this.fireStrokesRemaining<=0&&(this.ballElement=null):this.ballElement=null,this.state="ready",this.restTimer=0,this.mechStallTimer=0,(B=(F=this.cb).onBallStopped)==null||B.call(F,pt)}}else this.restTimer=0}evaluateMechanismStuck(t,e,n,s){if(this.activeBallType==="cannon"||!(this.course&&this.course.movers&&this.course.movers.length>0))return!1;this.squishKnockCooldown>0&&(this.squishKnockCooldown=Math.max(0,this.squishKnockCooldown-t));const r=e.hitCount>0;return r?(this.mechOverlapTimer+=t,this.lastMoverHitTime=this.courseTime):this.mechOverlapTimer=Math.max(0,this.mechOverlapTimer-t*2),e.deepPenetration||e.hitCount>=2||r&&(n||s)?this.mechPinchTimer+=t:this.mechPinchTimer=Math.max(0,this.mechPinchTimer-t*2.5),this.squishKnockCooldown<=0&&(e.deepPenetration||this.mechPinchTimer>=.04||this.mechOverlapTimer>=.14)&&(this.knockOutOfSquish(e),this.mechPinchTimer=0,this.mechOverlapTimer=0,this.squishKnockCooldown=.25),!1}knockOutOfSquish(t){var h,d;const e=Math.hypot(t.pushX||0,t.pushZ||0),n=e>1e-4?t.pushX/e:0,s=e>1e-4?t.pushZ/e:0;let o=-1/0,r=n||1,a=s||0;const c=16;for(let u=0;u<c;u++){const g=u/c*Math.PI*2,m=Math.cos(g),x=Math.sin(g);let f=0;const p=yn(this.course,this.pos.x+m*.9,this.pos.y+.55,this.pos.z+x*.9,this.openGates),_=yn(this.course,this.pos.x+m*2,this.pos.y+.55,this.pos.z+x*2,this.openGates);p&&p.surf.type!=="water"?f+=3.2:f-=6,_&&_.surf.type!=="water"?f+=2.6:f-=2.2,e>1e-4&&(f+=(m*n+x*s)*2.2);const v=this.pos.x+m*.65,y=this.pos.z+x*.65;for(const A of this.course.bumpers||[])Math.hypot(v-A.x,y-A.z)<A.r+wt+.2&&(f-=3.5);for(const A of this.course.walls||[]){if(this.pos.y<(A.y??0)-.1||this.pos.y>(A.y??0)+(A.h??.55)+.25)continue;const C=A.x2-A.x1,z=A.z2-A.z1,P=C*C+z*z;if(P<1e-6)continue;const w=Math.max(0,Math.min(1,((v-A.x1)*C+(y-A.z1)*z)/P)),M=A.x1+C*w,E=A.z1+z*w;Math.hypot(v-M,y-E)<wt+.24&&(f-=4)}f+=(Math.random()-.5)*.35,f>o&&(o=f,r=m,a=x)}this.pos.x+=r*.22,this.pos.z+=a*.22;const l=4.6+Math.random()*1.4;this.vel.x=r*l,this.vel.z=a*l,this.vel.y=Math.max(this.vel.y,1.85+Math.random()*.55),this.grounded=!1,this.spinY=(Math.random()-.5)*3.5,this.state="moving",this.restTimer=0,(d=(h=this.cb).onWallHit)==null||d.call(h,l,!1,this.pos.clone())}triggerHazard(t){var e,n;this.state="hazard",this.hazardTimer=1.05,this.vel.set(0,0,0),this.spinY=0,(n=(e=this.cb).onHazard)==null||n.call(e,t,this.pos.clone())}resolveWalls(){var n,s;let t=!1;const e=this.course.walls;for(let o=0;o<e.length;o++){const r=e[o],a=r.h??.48,c=(r.thick??.22)*.5;if(this.pos.y+wt<r.y-.05||this.pos.y-wt>r.y+a)continue;const l=this.collideSegment2D(r.x1,r.z1,r.x2,r.z2,wt+c,r.bouncy?1.12:.78,0,0);l&&(t=!0,l.impactSpeed>.05&&((s=(n=this.cb).onWallHit)==null||s.call(n,l.impactSpeed,!!r.bouncy,this.pos.clone())))}return t}resolvePuzzleGates(){var s,o,r,a;const t=this.course.puzzleGates;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(let c=0;c<t.length;c++){const l=t[c];if(l.kind==="bridge"||this.openGates.has(l.id))continue;const h=l.h??.68,d=(l.thick??.28)*.5;if(this.pos.y+wt<l.y-.05||this.pos.y-wt>l.y+h)continue;if(l.kind==="crackedWall"&&n){const g=l.x2-l.x1,m=l.z2-l.z1,x=g*g+m*m,f=x>1e-6?Math.max(0,Math.min(1,((this.pos.x-l.x1)*g+(this.pos.z-l.z1)*m)/x)):0,p=l.x1+g*f,_=l.z1+m*f;if(Math.hypot(this.pos.x-p,this.pos.z-_)<wt+d){this.openGates.add(l.id),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onPuzzleSolved)==null||o.call(s,{openGateIds:[l.id],wallShatter:!0,message:"💥 Cracked Wall Blasted Open!"},new I(p,l.y+.35,_));continue}}const u=this.collideSegment2D(l.x1,l.z1,l.x2,l.z2,wt+d,.78,0,0);u&&(e=!0,u.impactSpeed>.05&&((a=(r=this.cb).onWallHit)==null||a.call(r,u.impactSpeed,!1,this.pos.clone())))}return e}resolvePuzzleNodes(){var a,c,l,h,d,u,g,m,x,f,p,_,v,y,A,C,z,P,w,M,E,N,U,G,W,q,$;const t=this.course.puzzleNodes;if(!t||t.length===0)return!1;let e=!1;const n=this.activeBallType==="magic",s=this.activeBallType==="cannon",o=n?1.7:1,r=(a=this.course.weather)==null?void 0:a.lightningSpot;if(r&&this.ballElement!=="electric"&&!this.solvedGroups.has("storm_conduit")){const F=Math.hypot(this.pos.x-r.x,this.pos.z-r.z),B=r.r??1.2;F<B+.35&&Math.abs(this.pos.y-(r.y+wt))<.4&&(this.ballElement="electric",(l=(c=this.cb).onBallElement)==null||l.call(c,"electric",this.pos.clone()))}for(let F=0;F<t.length;F++){const B=t[F],Y=B.y??0;if(this.pos.y<Y-.25||this.pos.y>Y+1.15)continue;const nt=this.pos.x-B.x,pt=this.pos.z-B.z,et=Math.hypot(nt,pt),H=B.r??.48,ot=H*o+wt,mt=(B.physR??H*.78)+wt,it=new I(B.x,Y+.35,B.z);if(B.kind==="floorSwitch")!this.activatedNodes.has(F)&&et<ot&&(this.activatedNodes.add(F),(d=(h=this.cb).onPuzzleNode)==null||d.call(h,F,B,it,{type:"floorSwitch"}),this.checkGroupComplete(B.group,"floorSwitch",B.action,it));else if(B.kind==="fuseKeg"){if(this.activatedNodes.has(F))continue;if(et<ot){if(this.activatedNodes.add(F),!s&&et>1e-4){const vt=nt/et,Ht=pt/et;this.pos.x=B.x+vt*ot,this.pos.z=B.z+Ht*ot;const St=5.2;this.vel.x+=vt*St,this.vel.z+=Ht*St}(g=(u=this.cb).onPuzzleNode)==null||g.call(u,F,B,it,{type:"fuseKeg"}),B.action&&this.triggerPuzzleAction(B.action,it)}}else if(B.kind==="crystalSwitch")et<ot&&(this.crystalCooldown<=0&&(this.crystalCooldown=.42,this.crystalState=this.crystalState==="blue"?"red":"blue",(x=(m=this.cb).onCrystalToggle)==null||x.call(m,this.crystalState,F,it)),et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.92)&&(e=!0));else if(B.kind==="firePit"){if(et<ot){const vt=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=2,vt||(p=(f=this.cb).onBallElement)==null||p.call(f,"fire",it)}}else if(B.kind==="brazier"){const vt=this.activatedNodes.has(F);if(et<ot)if(vt){const Ht=this.ballElement==="fire";this.ballElement="fire",this.fireStrokesRemaining=2,Ht||(v=(_=this.cb).onBallElement)==null||v.call(_,"fire",it)}else this.ballElement==="fire"&&(this.activatedNodes.add(F),(A=(y=this.cb).onPuzzleNode)==null||A.call(y,F,B,it,{type:"brazier"}),this.checkGroupComplete(B.group,"brazier",B.action,it));et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.72)&&(e=!0)}else if(B.kind==="eyeSwitch")et<ot&&(this.activatedNodes.has(F)||(this.activatedNodes.add(F),(z=(C=this.cb).onPuzzleNode)==null||z.call(C,F,B,it,{type:"eyeSwitch"}),B.action&&this.triggerPuzzleAction(B.action,it)),et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.85)&&(e=!0));else if(B.kind==="windVane"){if(et<ot){if(!this.activatedNodes.has(F)){if(this.activatedNodes.add(F),B.newWind){const vt=Math.hypot(B.newWind.x,B.newWind.z)||1;this.windOverride={x:B.newWind.x/vt,z:B.newWind.z/vt,mph:B.newWind.mph}}(w=(P=this.cb).onPuzzleNode)==null||w.call(P,F,B,it,{type:"windVane",newWind:this.windOverride}),B.action&&this.triggerPuzzleAction(B.action,it)}et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.85)&&(e=!0)}}else if(B.kind==="bell")et<ot&&(!(B.group&&this.solvedGroups.has(B.group))&&this.bellCooldown<=0&&(this.bellCooldown=.36,B.order===this.bellProgress+1?(this.bellProgress+=1,this.activatedNodes.add(F),(E=(M=this.cb).onBellRing)==null||E.call(M,F,B,!0,this.bellProgress,it),this.checkGroupComplete(B.group,"bell",B.action,it)):this.activatedNodes.has(F)||(this.bellProgress=0,t.forEach((Ht,St)=>{Ht.kind==="bell"&&Ht.group===B.group&&this.activatedNodes.delete(St)}),(U=(N=this.cb).onBellRing)==null||U.call(N,F,B,!1,0,it))),et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.88)&&(e=!0));else if(B.kind==="stormConduit"){if(et<ot){const vt=Math.hypot(this.vel.x,this.vel.z);!this.activatedNodes.has(F)&&(this.ballElement==="electric"||n||s||vt>1.8)&&(this.activatedNodes.add(F),this.solvedGroups.add("storm_conduit"),(W=(G=this.cb).onPuzzleNode)==null||W.call(G,F,B,it,{type:"stormConduit"}),B.action&&this.triggerPuzzleAction(B.action,it)),et<mt&&!s&&et>1e-4&&this.bounceOffCircle(B.x,B.z,mt,.85)&&(e=!0)}}else if(B.kind==="cursedSeal"&&!this.activatedNodes.has(F)&&et<ot){this.activatedNodes.add(F);const vt=t.filter(St=>St.kind==="cursedSeal"&&St.group===B.group),Ht=t.reduce((St,$t,ht)=>$t.kind==="cursedSeal"&&$t.group===B.group&&this.activatedNodes.has(ht)?St+1:St,0);($=(q=this.cb).onPuzzleNode)==null||$.call(q,F,B,it,{type:"cursedSeal",count:Ht,total:vt.length}),this.checkGroupComplete(B.group,"cursedSeal",B.action,it)}}return e}bounceOffCircle(t,e,n,s=.82){const o=this.pos.x-t,r=this.pos.z-e,a=Math.hypot(o,r);if(a<n&&a>1e-4){const c=o/a,l=r/a;this.pos.x=t+c*n,this.pos.z=e+l*n;const h=this.vel.x*c+this.vel.z*l;if(h<0){const d=s<=1&&-h<.35?0:s;this.vel.x-=(1+d)*h*c,this.vel.z-=(1+d)*h*l}return!0}return!1}checkGroupComplete(t,e,n,s){if(!t||this.solvedGroups.has(t))return;const o=this.course.puzzleNodes||[];let r=!0;for(let a=0;a<o.length;a++){const c=o[a];if(c.kind===e&&c.group===t&&!this.activatedNodes.has(a)){r=!1;break}}r&&(this.solvedGroups.add(t),n&&this.triggerPuzzleAction(n,s))}triggerPuzzleAction(t,e){var n,s;if(t){if(t.openGateIds)for(const o of t.openGateIds)this.openGates.add(o);if(t.freezeMoverIndices)for(const o of t.freezeMoverIndices)this.frozenMovers.add(o);t.unsealCup&&(this.cupSealed=!1),(s=(n=this.cb).onPuzzleSolved)==null||s.call(n,t,e)}}resolveChests(){var e,n;const t=this.course.chests;if(!(!t||t.length===0))for(let s=0;s<t.length;s++){if(this.openedChests.has(s)||this.hiddenChests.has(s))continue;const o=t[s];if(this.pos.y<o.y-.25||this.pos.y>o.y+.95)continue;const r=this.pos.x-o.x,a=this.pos.z-o.z,c=Math.hypot(r,a),l=(o.r??.52)+wt;if(c<l){if(this.openedChests.add(s),this.activeBallType!=="cannon"&&c>1e-4){const h=r/c,d=a/c;this.pos.x=o.x+h*l,this.pos.z=o.z+d*l;const u=this.vel.x*h+this.vel.z*d;u<0&&(this.vel.x-=1.45*u*h,this.vel.z-=1.45*u*d)}(n=(e=this.cb).onChestHit)==null||n.call(e,s,o,new I(o.x,o.y+.35,o.z))}}}resolveGems(){var e,n,s,o;const t=this.course.gems;if(!(!t||t.length===0))for(let r=0;r<t.length;r++){if(this.collectedGems.has(r))continue;const a=t[r];if(this.pos.y<a.y-.25||this.pos.y>a.y+.95)continue;const c=this.pos.x-a.x,l=this.pos.z-a.z,h=Math.hypot(c,l),d=(a.r??.34)+wt;if(h<d){this.collectedGems.add(r);const u=this.collectedGems.size,g=t.length;if((n=(e=this.cb).onGemCollect)==null||n.call(e,r,a,new I(a.x,a.y+.35,a.z),u,g),!this.cupRevealed&&u>=g){this.cupRevealed=!0;const m=this.course.cup;(o=(s=this.cb).onCupRevealed)==null||o.call(s,new I(m.x,m.y+.15,m.z))}}}}resolveBumpers(){var n,s,o,r;let t=!1;const e=this.course.bumpers;for(let a=0;a<e.length;a++){if(this.destroyedBumpers.has(a))continue;const c=e[a];if(this.pos.y<c.y-.2||this.pos.y>c.y+.9)continue;const l=this.pos.x-c.x,h=this.pos.z-c.z,d=Math.hypot(l,h),u=c.r+wt;if(d<u&&d>1e-4){if(this.activeBallType==="cannon"){this.destroyedBumpers.add(a),this.vel.x*=.94,this.vel.z*=.94,(s=(n=this.cb).onCannonSmash)==null||s.call(n,"bumper",a,new I(c.x,c.y+.35,c.z));continue}t=!0;const g=l/d,m=h/d;this.pos.x=c.x+g*u,this.pos.z=c.z+m*u;const x=this.vel.x*g+this.vel.z*m;if(x<0){const f=c.bounce??1.25,p=Math.max(-x*f,4.2);this.vel.x+=(p-x)*g,this.vel.z+=(p-x)*m,(r=(o=this.cb).onBumperHit)==null||r.call(o,a,Math.min(1,p/12),new I(c.x,c.y+.3,c.z))}}}return t}resolveFallingObstacles(){var s,o,r,a,c,l,h,d,u,g,m,x,f,p;const t=this.course.fallingObstacles;if(!t||this.activeFallingObstacles.size===0)return!1;let e=!1;const n=this.activeBallType==="cannon";for(const _ of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(_))continue;const v=t[_];if(!v)continue;const y=v.y??0,A=v.h??.85;if(!(this.pos.y<y-.2||this.pos.y>y+A+wt)){if(v.kind==="barrel"||v.kind==="keg"){const C=v.r??.5,z=this.pos.x-v.x,P=this.pos.z-v.z,w=Math.hypot(z,P),M=C+wt;if(w<M&&w>1e-4){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(o=(s=this.cb).onCannonSmash)==null||o.call(s,"falling",_,new I(v.x,y+.35,v.z));continue}const E=z/w,N=P/w;this.pos.x=v.x+E*M,this.pos.z=v.z+N*M,v.kind!=="keg"&&(e=!0);const U=this.vel.x*E+this.vel.z*N;if(U<0)if(v.kind==="keg"){const G=Math.max(-U*(v.bounce??1.32),4);this.vel.x+=(G-U)*E,this.vel.z+=(G-U)*N,(a=(r=this.cb).onWallHit)==null||a.call(r,G,!0,new I(v.x,y+.3,v.z))}else{const G=-U<.35?0:.72;this.vel.x-=(1+G)*U*E,this.vel.z-=(1+G)*U*N,(l=(c=this.cb).onWallHit)==null||l.call(c,Math.abs(U),!1,this.pos.clone())}}}else if(v.kind==="crate"){const C=(v.w??1.25)*.5,z=(v.d??1.05)*.5,P=Math.max(v.x-C,Math.min(this.pos.x,v.x+C)),w=Math.max(v.z-z,Math.min(this.pos.z,v.z+z)),M=this.pos.x-P,E=this.pos.z-w,N=Math.hypot(M,E);if(N<wt){if(n){this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(d=(h=this.cb).onCannonSmash)==null||d.call(h,"falling",_,new I(v.x,y+.35,v.z));continue}let U=0,G=0;N>1e-4?(U=M/N,G=E/N,this.pos.x=P+U*wt,this.pos.z=w+G*wt):(U=1,this.pos.x+=wt),e=!0;const W=this.vel.x*U+this.vel.z*G;if(W<0){const q=-W<.35?0:.74;this.vel.x-=(1+q)*W*U,this.vel.z-=(1+q)*W*G,(g=(u=this.cb).onWallHit)==null||g.call(u,Math.abs(W),!1,this.pos.clone())}}}else if(v.kind==="beam"){const C=wt+(v.thick??.34)*.5;if(n){const P=v.x2-v.x1,w=v.z2-v.z1,M=P*P+w*w,E=M>1e-6?Math.max(0,Math.min(1,((this.pos.x-v.x1)*P+(this.pos.z-v.z1)*w)/M)):0,N=v.x1+P*E,U=v.z1+w*E;Math.hypot(this.pos.x-N,this.pos.z-U)<C&&(this.destroyedFallingObstacles.add(_),this.vel.x*=.94,this.vel.z*=.94,(x=(m=this.cb).onCannonSmash)==null||x.call(m,"falling",_,new I(N,y+.35,U)));continue}const z=this.collideSegment2D(v.x1,v.z1,v.x2,v.z2,C,.78,0,0);z&&(e=!0,z.impactSpeed>.05&&((p=(f=this.cb).onWallHit)==null||p.call(f,z.impactSpeed,!1,this.pos.clone())))}}}return e}resolveMovers(t){var c,l,h,d,u,g,m,x,f,p,_,v,y,A,C,z,P,w;let e=0,n=!1,s=0,o=0;const r=this.course.movers,a=this.activeBallType==="cannon";for(let M=0;M<r.length;M++){if(this.destroyedMovers.has(M)||this.frozenMovers.has(M))continue;const E=r[M];if(E.crystalColor&&this.crystalState===E.crystalColor)continue;const N=Vs(E,this.courseTime);if(E.kind==="gate"){if(this.pos.y<E.y-.1||this.pos.y>E.y+E.h+wt)continue;const U=E.w*.5,G=E.d*.5,W=Math.max(N.cx-U,Math.min(this.pos.x,N.cx+U)),q=Math.max(N.cz-G,Math.min(this.pos.z,N.cz+G)),$=this.pos.x-W,F=this.pos.z-q,B=Math.hypot($,F);if(B<wt){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(l=(c=this.cb).onCannonSmash)==null||l.call(c,"gate",M,new I(N.cx,E.y+E.h*.5,N.cz));continue}e++,B<wt*.35&&(n=!0);let Y=0,nt=0;B>1e-4?(Y=$/B,nt=F/B,this.pos.x=W+Y*wt,this.pos.z=q+nt*wt):(Y=N.vx>=0?1:-1,this.pos.x+=Y*wt);const pt=(this.vel.x-N.vx)*Y+(this.vel.z-N.vz)*nt;s+=N.vx+Y*2,o+=N.vz+nt*2,pt<0&&(this.vel.x-=1.82*pt*Y,this.vel.z-=1.82*pt*nt,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(d=(h=this.cb).onWallHit)==null||d.call(h,Math.abs(pt),!1,this.pos.clone()))}}else if(E.kind==="turnstile"){if(this.pos.y<E.y-.1||this.pos.y>E.y+E.h+wt)continue;const U=this.pos.x-E.x,G=this.pos.z-E.z,W=Math.hypot(U,G),q=.28+wt;if(W<q){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(g=(u=this.cb).onCannonSmash)==null||g.call(u,"turnstile",M,new I(E.x,E.y+.4,E.z));continue}e++,W<q-wt*.5&&(n=!0);const B=W>1e-4?U/W:1,Y=W>1e-4?G/W:0;this.pos.x=E.x+B*q,this.pos.z=E.z+Y*q,s+=B*2.5,o+=Y*2.5}const $=E.arms===4?2:1;let F=!1;for(let B=0;B<$;B++){const Y=N.angle+B*Math.PI/2,nt=Math.cos(Y),pt=Math.sin(Y),et=E.x-nt*E.len,H=E.z-pt*E.len,ot=E.x+nt*E.len,mt=E.z+pt*E.len;if(a){const ht=ot-et,L=mt-H,b=ht*ht+L*L,ct=b>1e-6?Math.max(0,Math.min(1,((this.pos.x-et)*ht+(this.pos.z-H)*L)/b)):0,tt=et+ht*ct,_t=H+L*ct;if(Math.hypot(this.pos.x-tt,this.pos.z-_t)<wt+E.thick*.5){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(x=(m=this.cb).onCannonSmash)==null||x.call(m,"turnstile",M,new I(tt,E.y+.35,_t)),F=!0;break}continue}const it=this.pos.x-E.x,vt=this.pos.z-E.z,Ht=-N.omega*vt,St=N.omega*it,$t=this.collideSegment2D(et,H,ot,mt,wt+E.thick*.5,.85,Ht,St);$t&&(e++,s+=Ht,o+=St,$t.penetration>wt*.55&&(n=!0),$t.impactSpeed>.05&&(this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(p=(f=this.cb).onWallHit)==null||p.call(f,$t.impactSpeed,!1,this.pos.clone())))}if(F)continue}else if(E.kind==="windmill"){const U=E.z+.35;if(Math.abs(this.pos.z-U)>wt+.18)continue;const G=E.y+E.hubHeight;for(let W=0;W<4;W++){const q=N.angle+W*Math.PI/2,$=Math.cos(q)*E.bladeLen,F=Math.sin(q)*E.bladeLen,B=this.pos.x-E.x,Y=this.pos.y-G,nt=$*$+F*F,pt=Math.max(.18,Math.min(1,(B*$+Y*F)/nt)),et=E.x+$*pt,H=G+F*pt,ot=Math.hypot(this.pos.x-et,this.pos.y-H),mt=wt+E.bladeWidth*.55;if(ot<mt){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(v=(_=this.cb).onCannonSmash)==null||v.call(_,"windmill",M,new I(et,H,U));break}e++,ot<mt-wt*.55&&(n=!0);const it=this.pos.z>=U?1:-1;this.pos.z=U+it*(wt+.19);const vt=Math.max(3.2,Math.abs(this.vel.z)*.85+2);this.vel.z=it*vt,this.vel.x+=-Math.sin(q)*N.omega*1.4,s+=-Math.sin(q)*N.omega*1.4,o+=it*vt,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(A=(y=this.cb).onWallHit)==null||A.call(y,vt,!1,this.pos.clone());break}}}else if(E.kind==="pendulum"){const U=E.bobRadius??.42,G=this.pos.x-N.bobX,W=this.pos.y-N.bobY,q=this.pos.z-N.bobZ,$=Math.hypot(G,W,q),F=wt+U;if($<F&&$>1e-4){if(a){this.destroyedMovers.add(M),this.vel.x*=.95,this.vel.z*=.95,(z=(C=this.cb).onCannonSmash)==null||z.call(C,"pendulum",M,new I(N.bobX,N.bobY,N.bobZ));continue}e++,$<F-wt*.55&&(n=!0);let B=G,Y=q;const nt=Math.hypot(B,Y);nt>1e-4?(B/=nt,Y/=nt):(B=N.bobVx>=0?1:-1,Y=0);const pt=Math.sqrt(Math.max(.01,F*F-W*W*.5));this.pos.x=N.bobX+B*pt,this.pos.z=N.bobZ+Y*pt;const et=(this.vel.x-N.bobVx)*B+(this.vel.z-N.bobVz)*Y;if(s+=N.bobVx+B*2,o+=N.bobVz+Y*2,et<0){const H=Math.max(-et*1.85,3.6);this.vel.x+=H*B,this.vel.z+=H*Y,this.state==="ready"&&(this.state="moving",this.unpromptedMoverBumps+=1),(w=(P=this.cb).onWallHit)==null||w.call(P,Math.abs(et),!1,this.pos.clone())}}}}return{hitCount:e,deepPenetration:n,pushX:s,pushZ:o}}collideSegment2D(t,e,n,s,o,r,a=0,c=0){const l=n-t,h=s-e,d=l*l+h*h;if(d<1e-6)return null;const u=Math.max(0,Math.min(1,((this.pos.x-t)*l+(this.pos.z-e)*h)/d)),g=t+l*u,m=e+h*u,x=this.pos.x-g,f=this.pos.z-m,p=Math.hypot(x,f);if(p<o&&p>1e-5){const _=o-p,v=x/p,y=f/p;this.pos.x=g+v*o,this.pos.z=m+y*o;const A=this.vel.x-a,C=this.vel.z-c,z=A*v+C*y;if(z<0){const w=a===0&&c===0&&r<=1&&-z<.35?0:r;return this.vel.x-=(1+w)*z*v,this.vel.z-=(1+w)*z*y,this.spinY*=.72,{impactSpeed:Math.abs(z),penetration:_}}return{impactSpeed:0,penetration:_}}return null}findFarOnCoursePoint(){const t=this.course.cup,e=this.course.tee;let n=null,s=-1;for(const o of this.course.surfaces){if(o.type==="water")continue;const r=.65,a=o.w*.5-r,c=o.d*.5-r;if(a<=0||c<=0)continue;const l=.85;for(let h=o.x-a;h<=o.x+a;h+=l)for(let d=o.z-c;d<=o.z+c;d+=l){const u=yn(this.course,h,(o.y0+o.y1)*.5+wt,d,this.openGates);if(!u||u.surf.type==="water")continue;const g=.42,m=yn(this.course,h+g,u.y+wt,d,this.openGates),x=yn(this.course,h-g,u.y+wt,d,this.openGates),f=yn(this.course,h,u.y+wt,d+g,this.openGates),p=yn(this.course,h,u.y+wt,d-g,this.openGates);if(!m||m.surf.type==="water"||!x||x.surf.type==="water"||!f||f.surf.type==="water"||!p||p.surf.type==="water")continue;let _=!1;for(const C of this.course.bumpers||[])if(Math.hypot(h-C.x,d-C.z)<C.r+.5){_=!0;break}if(_)continue;const v=Math.hypot(h-t.x,d-t.z);if(Math.hypot(h-this.pos.x,d-this.pos.z)<2.2)continue;const A=v+Math.random()*1.1;A>s&&(s=A,n=new I(h,u.y+wt,d))}}return n||new I(e.x,e.y+wt,e.z)}updatePirates(t){var s,o,r,a,c,l,h;if(!this.pirates||this.pirates.length===0)return;const e=Math.hypot(this.vel.x,this.vel.z),n=this.course.cup;for(let d=0;d<this.pirates.length;d++){const u=this.pirates[d];if(u.state==="knocked")continue;u.throwCooldown>0&&(u.throwCooldown=Math.max(0,u.throwCooldown-t)),u.throwAnim>0&&(u.throwAnim=Math.max(0,u.throwAnim-t));const g=this.pos.x-u.x,m=this.pos.z-u.z,x=Math.hypot(g,m),f=Math.abs(this.pos.y-(u.y+wt)),p=u.r+wt;if(this.state==="moving"&&(e>.65||this.activeBallType==="cannon")&&x<p&&f<.78){if(u.state="knocked",u.curSpeed=0,this.activeBallType!=="cannon"&&x>1e-4&&this.bounceOffCircle(u.x,u.z,p,.55),(o=(s=this.cb).onPirateKnocked)==null||o.call(s,d,new I(u.x,u.y+.35,u.z)),this.hiddenChests.size>0&&this.pirates.every(w=>w.state==="knocked")){const w=Array.from(this.hiddenChests);for(const M of w){this.hiddenChests.delete(M);const E=(r=this.course.chests)==null?void 0:r[M];E&&((c=(a=this.cb).onChestDropped)==null||c.call(a,M,E))}}continue}if(u.throwCooldown<=0&&!this.throwState&&(this.state==="ready"||this.state==="moving"&&e<=.65)&&x<p+.1&&f<.68){const w=this.findFarOnCoursePoint(),M=this.pos.distanceTo(w);this.state="thrown",this.vel.set(0,0,0),this.spinY=0,this.throwState={start:this.pos.clone(),end:w.clone(),elapsed:0,duration:.92,arcHeight:Math.min(4.2,2.2+M*.15)},u.throwCooldown=2.8,u.throwAnim=.55,u.curSpeed=0,u.chasing=!1,u.yaw=Math.atan2(w.x-u.x,w.z-u.z),(h=(l=this.cb).onPirateThrow)==null||h.call(l,d,this.pos.clone(),w.clone());continue}const _=(this.state==="ready"||this.state==="moving")&&u.throwCooldown<=0&&x<u.aggroRadius&&f<1.1;u.chasing=_;let v,y,A;_?(v=this.pos.x,y=this.pos.z,A=u.speed):(u.patrolPhase+=t*.9,v=u.homeX+Math.cos(u.patrolPhase)*.65,y=u.homeZ+Math.sin(u.patrolPhase)*.65,A=.42);const C=v-u.x,z=y-u.z,P=Math.hypot(C,z);if(P>.06){const w=Math.min(P,A*t),M=C/P*w,E=z/P*w,N=(G,W)=>{var nt,pt;if(Math.hypot(G-n.x,W-n.z)<.56)return null;const q=u.baseY??u.homeY,$=yn(this.course,G,q+.3,W,this.openGates);if(!$||$.surf.type==="water"||Math.abs($.y-q)>.28)return null;const F=u.r*.65;for(const[et,H]of[[F,0],[-F,0],[0,F],[0,-F]]){const ot=yn(this.course,G+et,$.y+.3,W+H,this.openGates);if(!ot||ot.surf.type==="water"||Math.abs(ot.y-$.y)>.3)return null}const B=u.r+.08;for(const et of this.course.walls||[]){const H=et.y??0,ot=et.h??.55;if($.y+.55<H||$.y>H+ot+.1)continue;const mt=et.x2-et.x1,it=et.z2-et.z1,vt=mt*mt+it*it;if(vt<1e-6)continue;const Ht=Math.max(0,Math.min(1,((G-et.x1)*mt+(W-et.z1)*it)/vt)),St=et.x1+mt*Ht,$t=et.z1+it*Ht;if(Math.hypot(G-St,W-$t)<B)return null}let Y=$.y;for(let et=0;et<(((nt=this.course.bumpers)==null?void 0:nt.length)||0);et++){if(this.destroyedBumpers.has(et))continue;const H=this.course.bumpers[et];Math.abs((H.y??0)-$.y)<.4&&Math.hypot(G-H.x,W-H.z)<H.r+u.r*.65&&(Y=Math.max(Y,$.y+.52))}for(const et of this.activeFallingObstacles){if(this.destroyedFallingObstacles.has(et))continue;const H=(pt=this.course.fallingObstacles)==null?void 0:pt[et];!H||Math.abs((H.y??0)-$.y)>.4||(H.kind==="crate"?Math.abs(G-H.x)<H.w*.5+u.r*.5&&Math.abs(W-H.z)<H.d*.5+u.r*.5&&(Y=Math.max(Y,$.y+(H.h??.65))):H.r&&Math.hypot(G-H.x,W-H.z)<H.r+u.r*.5&&(Y=Math.max(Y,$.y+.52)))}return{groundY:$.y,displayY:Y}};let U=N(u.x+M,u.z+E);U!==null?(u.x+=M,u.z+=E,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A,u.yaw=Math.atan2(M,E)):(U=N(u.x+M,u.z))!==null?(u.x+=M,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A*.7,u.yaw=Math.atan2(M,0)):(U=N(u.x,u.z+E))!==null?(u.z+=E,u.baseY=U.groundY,u.y+=(U.displayY-u.y)*Math.min(1,t*12),u.curSpeed=A*.7,u.yaw=Math.atan2(0,E)):u.curSpeed=0}else u.curSpeed=0}}}function wy(i,t="#ffd166",e="#1e293b"){const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(8,8,112,112),s.fillStyle=t,s.font="bold 64px Georgia, serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,64,68);const o=new pn(n);return o.colorSpace=Ce,o}function Sy(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.56,n=new D(new Vt(e*1.08,e*1.15,.06,8),new dt({color:"#64748b",roughness:.85,flatShading:!0}));n.position.y=.03,n.receiveShadow=!0,t.add(n);const s=new dt({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.85,roughness:.35}),o=new D(new Vt(e*.86,e*.9,.09,8),s);o.position.y=.075,t.add(o);const r=new D(new Me(e*.52,.035,6,18),new dt({color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:.7}));return r.rotation.x=Math.PI/2,r.position.y=.125,t.add(r),{group:t,plate:o,plateMat:s,ring:r,activated:!1}}function by(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=i.r??.48,s=new dt({color:"#e03131",emissive:"#991b1b",emissiveIntensity:.55,roughness:.42}),o=new D(new Vt(n*.88,n*.96,.58,16),s);o.position.y=.29,o.castShadow=!0,e.add(o);for(const c of[.16,.44]){const l=new D(new Me(n*.94,.045,7,18),t.gold);l.rotation.x=Math.PI/2,l.position.y=c,e.add(l)}const r=new D(new Vt(.025,.03,.22,6),new dt({color:"#d4a373",roughness:.9}));r.position.set(0,.68,0),r.rotation.z=.25,e.add(r);const a=new D(new _n(.11,0),new jt({color:"#ffd43b"}));return a.position.set(.05,.8,0),e.add(a),{group:e,spark:a,kegMat:s,activated:!1}}function Ty(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.28,.36,.34,8),new dt({color:"#475569",roughness:.8,flatShading:!0}));n.position.y=.17,n.castShadow=!0,e.add(n);const s=new D(new Me(.32,.035,6,16),t.gold);s.rotation.x=Math.PI/2,s.position.y=.34,e.add(s);const o=new dt({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:1.15,roughness:.12,metalness:.25,flatShading:!0}),r=new D(new _n(.28,0),o);return r.scale.set(.85,1.45,.85),r.position.y=.72,r.castShadow=!0,e.add(r),{group:e,crystal:r,crystalMat:o,pulse:0}}function Ey(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.24,.34,.38,8),new dt({color:"#475569",roughness:.85,flatShading:!0}));n.position.y=.19,n.castShadow=!0,e.add(n);const s=new D(new Vt(.38,.24,.2,8),t.iron);s.position.y=.44,s.castShadow=!0,e.add(s);const o=new D(new Vt(.3,.26,.08,8),new dt({color:"#1e1b18",roughness:.95}));o.position.y=.52,e.add(o);const r=new Mt;r.position.y=.56;const a=new D(new nn(.24,.62,7),new jt({color:"#ff6b1a",transparent:!0,opacity:.92}));a.position.y=.3,r.add(a);const c=new D(new nn(.13,.42,6),new jt({color:"#fff3bf"}));c.position.y=.22,r.add(c);const l=new jt({color:i.lit?"#ff922b":"#94a3b8",transparent:!0,opacity:i.lit?.55:.35,side:de,depthWrite:!1}),h=new D(new sn(.46,.54,24),l);return h.rotation.x=-Math.PI/2,h.position.y=.015,e.add(h),r.visible=!!i.lit,e.add(r),{group:e,flameGroup:r,outerFlame:a,innerFlame:c,ringMat:l,activated:!!i.lit}}function Ay(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=i.r??.68,n=new dt({color:"#2b1208",emissive:"#ff4d00",emissiveIntensity:.9,roughness:.9}),s=new D(new Vt(e*.72,e*.82,.04,14),n);s.position.y=.02,t.add(s);const o=new dt({color:"#475569",roughness:.9,flatShading:!0});for(let g=0;g<8;g++){const m=g/8*Math.PI*2,x=new D(new bs(.09,0),o);x.position.set(Math.cos(m)*e*.82,.05,Math.sin(m)*e*.82),x.scale.set(1.1,.65,1),t.add(x)}const r=[],a=new jt({color:"#ff6b1a",transparent:!0,opacity:.88}),c=new jt({color:"#fff3bf",transparent:!0,opacity:.95}),l=[{x:0,z:0,rad:.24,h:.72,inner:!1,phase:0},{x:0,z:0,rad:.13,h:.48,inner:!0,phase:.6},{x:.2,z:.14,rad:.15,h:.46,inner:!1,phase:1.4},{x:-.22,z:.1,rad:.14,h:.42,inner:!1,phase:2.5},{x:.05,z:-.2,rad:.16,h:.5,inner:!1,phase:3.7}];for(const g of l){const m=new D(new nn(g.rad,g.h,7),g.inner?c:a);m.position.set(g.x,.04+g.h*.5,g.z),t.add(m),r.push({mesh:m,baseY:.04+g.h*.5,phase:g.phase})}const h=new jt({color:"#ff922b",transparent:!0,opacity:.62,side:de,depthWrite:!1}),d=new D(new sn(e*.88,e*1.02,28),h);d.rotation.x=-Math.PI/2,d.position.y=.015,t.add(d);const u=new Dc("#ff6b1a",2.4,7.5,1.5);return u.position.set(0,.65,0),t.add(u),{group:t,flames:r,ringMat:h,light:u,activated:!0}}function Cy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Bt(.56,.88,.56),new dt({color:"#cbd5e1",roughness:.78,flatShading:!0}));n.position.y=.44,n.castShadow=!0,e.add(n);const s=new D(new Bt(.64,.1,.64),t.gold);s.position.y=.9,e.add(s);const o=new dt({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:1,roughness:.2}),r=new D(new we(.24,14,12),o);r.position.y=.56,e.add(r);const a=new D(new Bt(.08,.26,.52),new jt({color:"#0f172a"}));a.position.y=.56,e.add(a);const c=new jt({color:"#fbbf24",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new sn(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,eyeBall:r,irisMat:o,ringMat:c,activated:!1}}function zy(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.11,.16,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new D(new Vt(.32,.38,.16,8),new dt({color:"#64748b",roughness:.8}));s.position.y=.08,e.add(s);const o=new Mt;o.position.y=1.18;const r=new dt({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.9,roughness:.25}),a=new D(new Bt(.08,.08,.95),t.gold);o.add(a);const c=new D(new nn(.18,.34,4),r);c.rotation.x=-Math.PI/2,c.position.z=-.52,o.add(c);const l=new D(new Bt(.04,.28,.26),r);l.position.z=.42,o.add(l),e.add(o);const h=new jt({color:"#38bdf8",transparent:!0,opacity:.5,side:de,depthWrite:!1}),d=new D(new sn(.4,.48,22),h);return d.rotation.x=-Math.PI/2,d.position.y=.015,e.add(d),{group:e,spinner:o,arrowMat:r,ringMat:h,activated:!1}}function Ry(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.08,.11,1.15,8),t.darkWood);n.position.y=.575,n.castShadow=!0,e.add(n);const s=new Mt;s.position.y=.98;const o=new dt({color:"#f59e0b",emissive:"#78350f",emissiveIntensity:.35,metalness:.72,roughness:.28}),r=new D(new Vt(.12,.28,.36,14),o);r.position.y=-.2,r.castShadow=!0,s.add(r);const a=new D(new we(.075,8,8),t.iron);a.position.y=-.38,s.add(a),e.add(s);const c=i.order===1?"I":i.order===2?"II":"III",l=wy(c,"#fde047","#1e293b"),h=new D(new Bt(.36,.36,.06),new jt({map:l}));h.position.y=1.32,e.add(h);const d=new jt({color:"#fbbf24",transparent:!0,opacity:.45,side:de,depthWrite:!1}),u=new D(new sn(.38,.46,20),d);return u.rotation.x=-Math.PI/2,u.position.y=.015,e.add(u),{group:e,bellPivot:s,bellMat:o,ringMat:d,swing:0,activated:!1}}function Py(i,t){const e=new Mt;e.position.set(i.x,i.y??0,i.z);const n=new D(new Vt(.32,.4,.22,8),new dt({color:"#334155",roughness:.8}));n.position.y=.11,e.add(n);const s=new dt({color:"#d97706",metalness:.78,roughness:.26}),o=new D(new Vt(.07,.11,1.35,8),s);o.position.y=.82,o.castShadow=!0,e.add(o);const r=new dt({color:"#74c0fc",emissive:"#3b82f6",emissiveIntensity:.9,roughness:.2});for(const h of[.55,.85,1.15]){const d=new D(new Me(.18,.032,6,16),r);d.rotation.x=Math.PI/2,d.position.y=h,e.add(d)}const a=new D(new _n(.2,0),r);a.position.y=1.56,e.add(a);const c=new jt({color:"#74c0fc",transparent:!0,opacity:.55,side:de,depthWrite:!1}),l=new D(new sn(.42,.5,22),c);return l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),{group:e,orb:a,coilMat:r,ringMat:c,activated:!1}}function Ly(i){const t=new Mt;t.position.set(i.x,i.y??0,i.z);const e=new dt({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.35,roughness:.15,flatShading:!0}),n=new D(new _n(.32,0),e);n.scale.set(.9,1.35,.9),n.position.y=.55,t.add(n);const s=new D(new Me(.44,.035,6,20),new jt({color:"#5eead4",transparent:!0,opacity:.75}));s.rotation.x=Math.PI/2,s.position.y=.55,t.add(s);const o=new D(new sn(.38,.48,22),new jt({color:"#2dd4bf",transparent:!0,opacity:.55,side:de,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.016,t.add(o),{group:t,crystal:n,halo:s,activated:!1}}function Iy(i,t){if(i.kind==="bridge"){const x=new Mt,f=new dt({color:"#eab308",emissive:"#ca8a04",emissiveIntensity:.55,roughness:.4,transparent:!0,opacity:.92}),p=new D(new Bt(i.w,.2,i.d),f);p.position.set(i.x,(i.y0??0)-.1,i.z),p.receiveShadow=!0,x.add(p);const _=!!i.openInitially;return x.visible=_,{def:i,group:x,open:_,anim:_?1:0}}const e=new Mt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.68,c=i.thick??.28,l=i.kind==="crackedWall",h=new dt({color:l?"#57534e":i.color||"#334155",emissive:l?"#7c2d12":"#0ea5e9",emissiveIntensity:l?.35:.28,roughness:.78,flatShading:!0}),d=new D(new Bt(c,a,o),h);d.position.set(0,a*.5,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new jt({color:l?"#fb923c":"#38bdf8"}),g=new D(new Bt(c+.04,.09,o*.94),u);if(g.position.set(0,a*.52,0),e.add(g),l)for(const x of[-o*.24,0,o*.24]){const f=new D(new Bt(c+.05,a*.7,.07),u);f.position.set(0,a*.5,x),f.rotation.x=.45,e.add(f)}else{const x=new D(new Bt(c+.06,.08,o+.06),t.gold);x.position.set(0,a+.02,0),e.add(x)}e.position.set((i.x1+i.x2)*.5,i.y??0,(i.z1+i.z2)*.5),e.rotation.y=r;const m=!!i.openInitially;return m&&(e.position.y=(i.y??0)-a-.15,e.visible=!1),{def:i,group:e,h:a,baseY:i.y??0,open:m,anim:m?1:0,isCracked:l}}function Dy(i){const t=new Mt;t.position.set(i.x,i.y+.03,i.z);const e=new dt({color:"#2dd4bf",emissive:"#0d9488",emissiveIntensity:1.25,roughness:.2}),n=new D(new Vt(i.radius+.08,i.radius+.12,.07,16),new dt({color:"#0f172a",emissive:"#134e4a",emissiveIntensity:.65,roughness:.5}));t.add(n);const s=new D(new Me(i.radius+.1,.045,8,24),e);s.rotation.x=Math.PI/2,s.position.y=.05,t.add(s);for(const o of[Math.PI/4,-Math.PI/4]){const r=new D(new Bt(i.radius*2.1,.06,.08),e);r.position.y=.08,r.rotation.y=o,t.add(r)}return{group:t,outerRing:s,ringMat:e,sealed:!0}}function Uy(i){const t=i.points||[];if(t.length<2)return null;const e=new Mt,n=new jt({color:i.color||"#38bdf8",transparent:!0,opacity:.52,depthWrite:!1});for(let s=0;s<t.length-1;s++){const[o,r,a]=t[s],[c,l,h]=t[s+1],d=c-o,u=l-r,g=h-a,m=Math.hypot(d,u,g);if(m<.01)continue;const x=new D(new Bt(.11,.014,m),n);x.position.set((o+c)*.5,(r+l)*.5+.016,(a+h)*.5),x.lookAt(c,l+.016,h),e.add(x)}return{group:e,mat:n,solved:!1,id:i.id}}function Ny(i,t){const e=new Mt,n=[],s=new Map,o=[];let r=null;if(i.runeLines)for(const m of i.runeLines){const x=Uy(m);x&&(e.add(x.group),o.push(x))}if(i.puzzleGates)for(const m of i.puzzleGates){const x=Iy(m,t);e.add(x.group),s.set(m.id,x)}if(i.puzzleNodes)for(const m of i.puzzleNodes){let x=null;m.kind==="floorSwitch"?x=Sy(m):m.kind==="fuseKeg"?x=by(m,t):m.kind==="crystalSwitch"?x=Ty(m,t):m.kind==="brazier"?x=Ey(m,t):m.kind==="firePit"?x=Ay(m):m.kind==="eyeSwitch"?x=Cy(m,t):m.kind==="windVane"?x=zy(m,t):m.kind==="bell"?x=Ry(m,t):m.kind==="stormConduit"?x=Py(m):m.kind==="cursedSeal"&&(x=Ly(m)),x?(x.kind=m.kind,x.def=m,e.add(x.group),n.push(x)):n.push(null)}return i.cupSealed&&(r=Dy(i.cup),e.add(r.group)),{root:e,update:(m,x=.016)=>{for(let f=0;f<n.length;f++){const p=n[f];if(p)if(p.kind==="fuseKeg"&&!p.activated){const _=.8+Math.sin(m*22+f)*.25;p.spark.scale.setScalar(_),p.spark.rotation.y=m*8}else if(p.kind==="crystalSwitch")p.crystal.rotation.y=m*2.2,p.crystal.position.y=.72+Math.sin(m*3.4+f)*.05,p.pulse>.01&&(p.pulse*=.86,p.crystal.scale.set(.85+p.pulse*.3,1.45+p.pulse*.3,.85+p.pulse*.3));else if(p.kind==="brazier"&&p.activated){const _=.88+Math.sin(m*15+f*2)*.16;p.outerFlame.scale.set(1,_,1),p.innerFlame.scale.set(1,.9+_*.15,1)}else if(p.kind==="firePit"){for(const _ of p.flames){const v=.84+Math.sin(m*16+_.phase)*.22,y=.92+Math.cos(m*11+_.phase)*.1;_.mesh.scale.set(y,v,y)}p.ringMat.opacity=.45+Math.sin(m*5+f)*.2,p.light.intensity=2.1+Math.sin(m*14+f)*.45}else if(p.kind==="eyeSwitch")p.eyeBall.position.y=.56+Math.sin(m*2.8)*.04;else if(p.kind==="windVane"){const _=p.activated?4.2:1.3;p.spinner.rotation.y+=x*_}else p.kind==="bell"?p.swing>.005?(p.swing*=Math.exp(-3.2*x),p.bellPivot.rotation.z=Math.sin(m*20)*p.swing*.45):p.bellPivot.rotation.z=Math.sin(m*2+f)*.04:p.kind==="stormConduit"?(p.orb.rotation.y=m*(p.activated?6.5:2),p.orb.position.y=1.56+Math.sin(m*4)*.05):p.kind==="cursedSeal"&&!p.activated&&(p.crystal.rotation.y=m*2.4+f,p.crystal.position.y=.55+Math.sin(m*3.2+f)*.08,p.halo.rotation.z=m*1.8)}for(const f of s.values())f.open&&!f.isCracked&&f.def.kind!=="bridge"&&f.anim<1&&(f.anim=Math.min(1,f.anim+x*2.4),f.group.position.y=f.baseY-f.anim*(f.h+.15),f.anim>=1&&(f.group.visible=!1));r&&r.sealed&&(r.outerRing.rotation.z=m*1.4,r.ringMat.emissiveIntensity=1+Math.sin(m*4)*.35);for(const f of o)f.solved||(f.mat.opacity=.35+Math.sin(m*3.2)*.18)},activateNode:(m,x={})=>{const f=n[m];f&&(f.activated=!0,f.kind==="floorSwitch"?(f.plate.position.y=.032,f.plateMat.color.set("#facc15"),f.plateMat.emissive.set("#ca8a04"),f.plateMat.emissiveIntensity=1.25):f.kind==="fuseKeg"?f.group.visible=!1:f.kind==="brazier"?(f.flameGroup.visible=!0,f.ringMat.color.set("#ff922b"),f.ringMat.opacity=.6):f.kind==="eyeSwitch"?(f.irisMat.color.set("#34d399"),f.irisMat.emissive.set("#059669"),f.ringMat.color.set("#34d399")):f.kind==="windVane"?(f.arrowMat.color.set("#34d399"),f.arrowMat.emissive.set("#10b981"),f.ringMat.color.set("#34d399")):f.kind==="bell"?(f.swing=1,f.bellMat.color.set("#34d399"),f.bellMat.emissive.set("#059669"),f.bellMat.emissiveIntensity=.8,f.ringMat.color.set("#34d399")):f.kind==="stormConduit"?(f.coilMat.color.set("#fde047"),f.coilMat.emissive.set("#eab308"),f.coilMat.emissiveIntensity=1.6,f.ringMat.color.set("#fde047")):f.kind==="cursedSeal"&&(f.group.visible=!1))},resetBells:m=>{for(const x of n)x&&x.kind==="bell"&&x.def.group===m&&(x.activated=!1,x.swing=.6,x.bellMat.color.set("#f59e0b"),x.bellMat.emissive.set("#78350f"),x.bellMat.emissiveIntensity=.35,x.ringMat.color.set("#fbbf24"))},setCrystalState:m=>{const x=m==="red";for(const f of n)f&&f.kind==="crystalSwitch"&&(f.pulse=1,f.crystalMat.color.set(x?"#f43f5e":"#38bdf8"),f.crystalMat.emissive.set(x?"#e11d48":"#0284c7"))},openGate:m=>{const x=s.get(m);x&&(x.open=!0,x.isCracked?x.group.visible=!1:x.def.kind==="bridge"&&(x.group.visible=!0))},unsealCup:()=>{r&&(r.sealed=!1,r.group.visible=!1)},markSolved:()=>{for(const m of o)m.solved=!0,m.mat.color.set("#fde047"),m.mat.opacity=.85}}}function Fy(i,t,e){const n=i.w*.5,s=i.d*.5,o=i.type==="green"&&i.y0===i.y1&&Math.abs(t.y-i.y0)<.05&&t.x>i.x-n+t.radius+.1&&t.x<i.x+n-t.radius-.1&&t.z>i.z-s+t.radius+.1&&t.z<i.z+s-t.radius-.1,r=.34,a=i.type==="fast"?e.fastGreen:i.type==="sand"?e.sand:i.type==="wood"?e.wood:i.type==="boost"?e.boost:e.green;if(i.slopeAxis&&i.y0!==i.y1){const m=new Bt(i.w,r,i.d,1,1,1),x=m.attributes.position;for(let p=0;p<x.count;p++){const _=x.getX(p),v=x.getY(p),y=x.getZ(p);let A=i.y0;if(i.slopeAxis==="z"){const C=(y+s)/i.d;A=i.y0+(i.y1-i.y0)*C}else{const C=(_+n)/i.w;A=i.y0+(i.y1-i.y0)*C}x.setY(p,v>0?A:Math.min(i.y0,i.y1)-r)}m.computeVertexNormals();const f=new D(m,a.clone());if(f.material.map)if(f.material.map=f.material.map.clone(),f.material.map.needsUpdate=!0,i.type==="boost"){f.material.map.repeat.set(1,Math.max(1,i.d/1.5));const[p,_]=i.boostDir||[0,-1];f.material.map.center.set(.5,.5),f.material.map.rotation=Math.atan2(p,-_)}else f.material.map.repeat.set(i.w/3.2,i.d/3.2);return f.position.set(i.x,i.type==="boost"?.018:0,i.z),f.receiveShadow=!0,f.castShadow=!0,f}if(o||i.poly){const m=new Ts;if(i.poly&&i.poly.length>=3){m.moveTo(i.poly[0][0]-i.x,-(i.poly[0][1]-i.z));for(let y=1;y<i.poly.length;y++)m.lineTo(i.poly[y][0]-i.x,-(i.poly[y][1]-i.z));m.closePath()}else m.moveTo(-n,-s),m.lineTo(n,-s),m.lineTo(n,s),m.lineTo(-n,s),m.closePath();if(o){const y=t.x-i.x,A=-(t.z-i.z),C=new lr;C.absarc(y,A,t.radius,0,Math.PI*2,!0),m.holes.push(C)}const x=new ho(m,{depth:r,bevelEnabled:!1,curveSegments:28});x.rotateX(-Math.PI/2),x.translate(0,-r,0);const f=x.attributes.uv,p=x.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,(p.getX(y)+n)/3.4,(p.getZ(y)+s)/3.4);f.needsUpdate=!0;const _=a.clone();_.map&&(_.map=_.map.clone(),_.map.needsUpdate=!0);const v=new D(x,_);return v.position.set(i.x,i.y0,i.z),v.receiveShadow=!0,v.castShadow=!0,v}const c=i.type==="sand"||i.type==="fast"||i.type==="boost",l=c?.035:r,h=new Bt(i.w,l,i.d),d=a.clone();if(d.map)if(d.map=d.map.clone(),d.map.needsUpdate=!0,i.type==="boost"){const[m,x]=i.boostDir||[0,-1],f=Math.abs(m)>Math.abs(x);d.map.repeat.set(1,Math.max(1,(f?i.w:i.d)/1.5)),d.map.center.set(.5,.5),d.map.rotation=Math.atan2(m,-x)}else d.map.repeat.set(i.w/3.4,i.d/3.4);const u=new D(h,d),g=c?i.y0+.004:i.y0-l*.5;if(u.position.set(i.x,g,i.z),u.receiveShadow=!0,u.castShadow=!c,i.type==="wood"){const m=new Mt;if(m.add(u),i.w>i.d*1.35){const f=Math.max(3,Math.floor(i.w/.55));for(let p=0;p<f;p++){const _=new D(new Bt(.045,.02,i.d+.04),e.darkWood),v=i.x-n+(p+.5)/f*i.w;_.position.set(v,i.y0+.004,i.z),_.receiveShadow=!0,m.add(_)}}else{const f=Math.max(3,Math.floor(i.d/.55));for(let p=0;p<f;p++){const _=new D(new Bt(i.w+.04,.02,.045),e.darkWood),v=i.z-s+(p+.5)/f*i.d;_.position.set(i.x,i.y0+.004,v),_.receiveShadow=!0,m.add(_)}}return m}return u}function Oy(i,t,e,n){const s=In(n*97+13),o=new Mt,r=new Ts;if(r.absellipse(0,0,i.rx*1.03,i.rz*1.03,0,Math.PI*2,!1,0),t&&t.y<i.baseY+.45){const x=new lr;x.absarc(t.x-i.cx,-(t.z-i.cz),t.radius+.03,0,Math.PI*2,!0),r.holes.push(x)}const a=new ho(r,{depth:.42,bevelEnabled:!1,curveSegments:24});a.rotateX(-Math.PI/2),a.translate(0,-.42,0);const c=new D(a,e.roughBorder);c.position.set(i.cx,i.baseY+.07,i.cz),c.receiveShadow=!0,c.castShadow=!0,o.add(c);const l=new Vt(.96,.72,1.38,14);l.scale(i.rx,1,i.rz);const h=l.attributes.position;for(let x=0;x<h.count;x++)if(h.getY(x)<0){const f=.88+s()*.24;h.setX(x,h.getX(x)*f),h.setZ(x,h.getZ(x)*f)}l.computeVertexNormals();const d=new D(l,e.islandSoil);d.position.set(i.cx,i.baseY-.96,i.cz),d.castShadow=!0,o.add(d);const u=new nn(.74,2.8,11);u.rotateX(Math.PI),u.scale(i.rx,1,i.rz);const g=u.attributes.position;for(let x=0;x<g.count;x++){const f=.85+s()*.3;g.setX(x,g.getX(x)*f),g.setZ(x,g.getZ(x)*f)}u.computeVertexNormals();const m=new D(u,e.islandRock);return m.position.set(i.cx,i.baseY-2.9,i.cz),o.add(m),o}function By(i,t){const e=new Mt,n=i.x2-i.x1,s=i.z2-i.z1,o=Math.hypot(n,s),r=Math.atan2(n,s),a=i.h??.48,c=i.thick??.22,l=i.bouncy?t.bumperBase:t.wall,h=i.bouncy?t.bumperRing:t.wallCap,d=new D(new Bt(c,a,o),l);d.position.set((i.x1+i.x2)*.5,i.y+a*.5,(i.z1+i.z2)*.5),d.rotation.y=r,d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new D(new Bt(c+.05,.075,o+.04),h);u.position.set((i.x1+i.x2)*.5,i.y+a+.02,(i.z1+i.z2)*.5),u.rotation.y=r,u.castShadow=!0,u.receiveShadow=!0,e.add(u);const g=new Vt(c*.56,c*.6,a+.08,10),m=i.bouncy?t.bumperRing:t.darkWood;for(const[x,f]of[[i.x1,i.z1],[i.x2,i.z2]]){const p=new D(g,m);p.position.set(x,i.y+(a+.06)*.5,f),p.castShadow=!0,p.receiveShadow=!0,e.add(p)}return e}function mu(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=new D(new Vt(i.r*.9,i.r*.98,.46,18),t.bumperBase);n.position.y=.23,n.castShadow=!0,n.receiveShadow=!0,e.add(n);for(const o of[.14,.36]){const r=new D(new Me(i.r*.94,.055,8,22),t.bumperRing);r.rotation.x=Math.PI/2,r.position.y=o,r.castShadow=!0,e.add(r)}const s=new D(new we(i.r*.72,16,10,0,Math.PI*2,0,Math.PI*.5),t.bumperRing);return s.position.y=.44,s.castShadow=!0,e.add(s),e.userData.pulse=0,e}function ky(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=new dt({color:"#d8cbb3",roughness:.8,flatShading:!0}),s=new dt({color:"#282c34",roughness:.62,flatShading:!0}),o=new dt({color:"#f7ebd2",roughness:.58,side:de}),r=new dt({color:"#c92a2a",roughness:.55});for(const x of[-1.18,1.18]){const f=new D(new Bt(.58,1.38,1.08),n);f.position.set(x,.69,0),f.castShadow=!0,f.receiveShadow=!0,e.add(f);const p=new D(new Bt(.62,.16,1.12),t.darkWood);p.position.set(x,.25,0),e.add(p)}const a=new D(new Bt(2.96,.46,1.12),t.darkWood);a.position.set(0,1.5,0),a.castShadow=!0,e.add(a);const c=new D(new Vt(.9,1.24,1.88,8),n);c.position.set(0,2.38,0),c.castShadow=!0,c.receiveShadow=!0,e.add(c);const l=new D(new Vt(.98,1.06,.34,8),r);l.position.set(0,2.9,0),e.add(l);const h=new D(new nn(1.24,1.18,8),s);h.position.set(0,3.82,0),h.castShadow=!0,e.add(h);const d=new D(new we(.16,10,10),t.gold);d.position.set(0,4.46,0),e.add(d);const u=new Mt;u.position.set(0,i.hubHeight,.35);const g=new D(new Vt(.2,.2,.44,12),t.gold);g.rotation.x=Math.PI/2,u.add(g);const m=new D(new Me(.45,.055,8,18),t.darkWood);m.position.z=.06,u.add(m);for(let x=0;x<4;x++){const f=new Mt;f.rotation.z=x*Math.PI/2;const p=new D(new Bt(i.bladeLen,.095,.085),t.darkWood);p.position.x=i.bladeLen*.5,p.castShadow=!0,f.add(p);const _=new D(new Bt(i.bladeLen*.76,i.bladeWidth,.03),o);_.position.set(i.bladeLen*.58,.08,.03),_.castShadow=!0,f.add(_);const v=new D(new Bt(i.bladeLen*.76,.08,.04),r);v.position.set(i.bladeLen*.58,-.06,.035),f.add(v),u.add(f)}return e.add(u),{root:e,hub:u}}function Gy(i,t){const e=new Mt;e.position.set(i.x,i.y,i.z);const n=i.pivotHeight??2.65,s=i.armLen??2.4,o=i.bobRadius??.42,r=i.axis||"x",a=i.frameSpan??2.35,c=new Mt;r==="z"&&(c.rotation.y=Math.PI/2);for(const p of[-a,a]){const _=new D(new Bt(.24,n+.25,.24),t.darkWood);_.position.set(p,(n+.25)*.5,0),_.castShadow=!0,_.receiveShadow=!0,c.add(_);const v=new D(new Bt(.28,.14,.28),t.iron);v.position.set(p,n-.12,0),c.add(v)}const l=new D(new Bt(a*2+.6,.24,.28),t.darkWood);l.position.set(0,n+.08,0),l.castShadow=!0,c.add(l);const h=new D(new Vt(.14,.14,.36,12),t.gold);h.rotation.x=Math.PI/2,h.position.set(0,n,0),c.add(h);const d=new Mt;d.position.set(0,n,0);const u=new D(new Vt(.045,.045,s,8),t.iron);u.position.y=-s*.5,u.castShadow=!0,d.add(u);const g=new Mt;g.position.y=-s;const m=new D(new we(o*.88,16,14),t.iron);m.castShadow=!0,g.add(m);const x=new D(new Me(o*.86,.055,8,20),t.gold);x.rotation.x=Math.PI/2,g.add(x);const f=new D(new Me(o*.92,.065,7,14,Math.PI),t.iron);return f.rotation.z=Math.PI,f.position.y=.08,f.castShadow=!0,g.add(f),d.add(g),c.add(d),e.add(c),{root:e,swingGroup:d,axis:r}}function Vy(i){const t=new Mt,e=new dt({color:"#2b1d16",roughness:.86,flatShading:!0}),n=new dt({color:"#3f2a1e",roughness:.82,flatShading:!0}),s=new dt({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:1.2,roughness:.2}),o=new Ts;o.moveTo(-4.35,-19),o.lineTo(4.35,-19),o.lineTo(4.75,-5),o.lineTo(4.75,12.8),o.lineTo(4.1,18.2),o.lineTo(0,22),o.lineTo(-4.1,18.2),o.lineTo(-4.75,12.8),o.lineTo(-4.75,-5),o.closePath();const r=new ho(o,{depth:1.55,bevelEnabled:!0,bevelThickness:.16,bevelSize:.14,bevelSegments:2});r.rotateX(-Math.PI/2),r.translate(0,-1.78,0);const a=new D(r,e);a.receiveShadow=!0,a.castShadow=!0,t.add(a);const c=new D(new Bt(1.15,1.4,38.5),e);c.position.set(0,-2.35,-.8),c.castShadow=!0,t.add(c);const l=new D(new Vt(.11,.24,5.8,8),n);l.rotation.x=Math.PI/2-.26,l.position.set(0,2.25,-22.8),l.castShadow=!0,t.add(l);const h=new D(new Bt(8,1.75,.45),n);h.position.set(0,.7,18.6),h.castShadow=!0,t.add(h);for(const m of[-2.4,-.8,.8,2.4]){const x=new D(new Bt(.76,.64,.52),s);x.position.set(m,.8,18.6),t.add(x)}const d=[16.2,12.2,8,3.8,-.4,-4.8,-8.8,-12.6,-16.6],u=[];let g=0;for(let m=0;m<d.length;m++){const x=d[m],f=x<-14?1.5:x<-5.8?.9:0,p=x<-16?3.55:Math.abs(x-.5)<4.5?4.12:3.92;for(const _ of[-1,1]){const v=new Mt;v.position.set(_*p,f,x);const y=new D(new Bt(.32,1.9,.34),n);y.position.set(0,.88,0),y.rotation.z=-_*.14,y.castShadow=!0,v.add(y);const A=new D(new Bt(.28,1.35,.3),e);A.position.set(-_*.38,2.22,0),A.rotation.z=_*.56,A.castShadow=!0,v.add(A);const C=new D(new Bt(.38,.16,.38),i.iron);if(C.position.set(-_*.08,1.68,0),v.add(C),m%2===0){const z=new Mt;z.position.set(-_*.65,2.48,0);const P=new D(new Vt(.02,.02,.45,5),i.iron);P.position.y=-.22,z.add(P);const w=new D(new Vt(.14,.11,.32,6),s);w.position.y=-.54,z.add(w);const M=new D(new nn(.18,.14,6),i.iron);if(M.position.y=-.35,z.add(M),g<2&&_===(m===0?-1:1)){const E=new Dc("#2dd4bf",2.6,13,1.5);E.position.set(0,-.6,0),z.add(E),g++}v.add(z),u.push({pivot:z,phase:m*1.4+_})}t.add(v)}}return{group:t,lanterns:u}}function Hy(i,t){const e=new Mt,n=i.y??0;if(i.kind==="barrel"){const l=pu(1.12,Math.round(Math.abs(i.x*17+i.z*31)));e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="keg"){const l=mu({x:0,y:0,z:0,r:i.r??.48},t);e.add(l),e.position.set(i.x,n,i.z)}else if(i.kind==="crate"){const l=i.w??1.25,h=i.d??1.05,d=i.h??.72,u=new D(new Bt(l,d,h),t.darkWood);u.position.y=d*.5,u.castShadow=!0,u.receiveShadow=!0,e.add(u);const g=new D(new Bt(l+.04,.11,h+.04),t.wallCap);g.position.y=d*.5,e.add(g);const m=new D(new Bt(l+.05,.09,h+.05),t.iron);m.position.y=d-.07,e.add(m);const x=new D(new _n(.1,0),new dt({color:"#5eead4",emissive:"#14b8a6",emissiveIntensity:.9,roughness:.2}));x.position.y=d+.08,e.add(x),e.position.set(i.x,n,i.z)}else if(i.kind==="beam"){const l=i.x2-i.x1,h=i.z2-i.z1,d=Math.hypot(l,h),u=i.thick??.34,g=i.h??.52,m=new D(new Bt(d,g,u),t.darkWood);m.position.y=g*.5,m.castShadow=!0,m.receiveShadow=!0,e.add(m);for(const x of[-.36,.36]){const f=new D(new Bt(.14,g+.04,u+.05),t.iron);f.position.set(d*x,g*.5,0),e.add(f)}e.position.set((i.x1+i.x2)*.5,n,(i.z1+i.z2)*.5),e.rotation.y=-Math.atan2(h,l)}const s=i.kind==="beam"?.95:i.kind==="crate"?.82:.62,o=new jt({color:"#070b12",transparent:!0,opacity:.55,depthWrite:!1}),r=new D(new Fn(s,20),o);r.rotation.x=-Math.PI/2;const a=i.kind==="beam"?(i.x1+i.x2)*.5:i.x,c=i.kind==="beam"?(i.z1+i.z2)*.5:i.z;return r.position.set(a,n+.025,c),r.visible=!1,e.visible=!1,{def:i,mesh:e,shadowDisc:r,shadowMat:o,baseY:n,state:"hidden",dropElapsed:0,squash:0,onLanded:null}}function Wy(i,t,e=new Set){var St,$t,ht;const n=new Mt,s=[],o=[],r=[],a=[],c=[],l=[],h=[],d=[];let u=[],g=null;if(i.hauntedShip){const L=Vy(t);n.add(L.group),u=L.lanterns}else n.add(Oy(i.island,i.cup,t,i.id));for(const L of i.surfaces)if(L.type==="water"){const b=new Pn(L.w,L.d,28,28),ct=new D(b,t.water);ct.rotation.x=-Math.PI/2,ct.position.set(L.x,L.y0,L.z),n.add(ct);const tt=new D(new Pn(L.w+.1,L.d+.1),new dt({color:"#073c54",roughness:.9}));tt.rotation.x=-Math.PI/2,tt.position.set(L.x,L.y0-.3,L.z),n.add(tt)}else{const b=Fy(L,i.cup,t);n.add(b),L.type==="green"&&L.y0===L.y1&&Math.abs(i.cup.y-L.y0)<.05&&i.cup.x>L.x-L.w*.5+i.cup.radius+.1&&i.cup.x<L.x+L.w*.5-i.cup.radius-.1&&i.cup.z>L.z-L.d*.5+i.cup.radius+.1&&i.cup.z<L.z+L.d*.5-i.cup.radius-.1&&(g=L),L.type==="boost"&&((St=b.material)!=null&&St.map)&&s.push(b)}const m=i.cup;let x=!i.hiddenCup,f=x?1:0;const p=new Mt;p.visible=x,n.add(p);const _=new D(new Vt(m.radius,m.radius*.96,.36,28,1,!0),t.cupInner);_.position.set(m.x,m.y-.18,m.z),p.add(_);const v=new D(new Fn(m.radius,24),t.cupInner);v.rotation.x=-Math.PI/2,v.position.set(m.x,m.y-.34,m.z),p.add(v);const y=new D(new Me(m.radius,.028,10,28),t.cupRim);y.rotation.x=Math.PI/2,y.position.set(m.x,m.y+.006,m.z),p.add(y);const A=new Mt;A.position.set(m.x,m.y,m.z);const C=xy(t.jollyRogerTex);A.add(C),p.add(A);let z=null;if(i.hiddenCup){const L=new Fn(m.radius+.025,32);L.rotateX(-Math.PI/2);const b=L.attributes.uv,ct=L.attributes.position,tt=g||{x:m.x,z:m.z,w:5.6,d:4.6},_t=tt.w*.5,J=tt.d*.5;for(let ft=0;ft<b.count;ft++){const R=m.x-tt.x+ct.getX(ft),S=m.z-tt.z+ct.getZ(ft);b.setXY(ft,(R+_t)/3.4,(S+J)/3.4)}b.needsUpdate=!0;const Q=t.green.clone();Q.map&&(Q.map=Q.map.clone(),Q.map.needsUpdate=!0),z=new D(L,Q),z.position.set(m.x,m.y+.001,m.z),z.receiveShadow=!0,n.add(z)}const P=new Mt,w=new D(new Vt(.42,.44,.025,24),t.darkWood);w.receiveShadow=!0,P.add(w);const M=new D(new Me(.38,.025,8,24),t.gold);M.rotation.x=Math.PI/2,M.position.y=.015,P.add(M),P.position.set(i.tee.x,i.tee.y+.005,i.tee.z),n.add(P);for(const L of i.walls)n.add(By(L,t));for(const L of i.bumpers){const b=mu(L,t);n.add(b),o.push(b)}i.chests&&i.chests.length>0&&i.chests.forEach((L,b)=>{if(e.has(b)){a.push(null);return}const ct=hy(L.item,L.rot??0);ct.position.set(L.x,L.y,L.z),L.dropOnAllPiratesKnocked&&ct.userData.setHidden(!0),n.add(ct),a.push(ct)}),i.gems&&i.gems.length>0&&i.gems.forEach((L,b)=>{const ct=yy(L.color,b*1.05);ct.position.set(L.x,L.y,L.z),n.add(ct),c.push(ct)}),i.pirates&&i.pirates.length>0&&i.pirates.forEach((L,b)=>{const ct=vy(b);ct.position.set(L.x,L.y??0,L.z),n.add(ct),l.push(ct)}),i.fallingObstacles&&i.fallingObstacles.length>0&&i.fallingObstacles.forEach(L=>{const b=Hy(L,t);n.add(b.mesh),n.add(b.shadowDisc),h.push(b)});const E=Ny(i,t);n.add(E.root);let N="blue";const U=new Set;for(const L of i.movers)if(L.kind==="gate"){const b=new Mt,ct=new D(new Bt(L.w,L.h,L.d),t.movingGate);ct.position.y=L.h*.5,ct.castShadow=!0,ct.receiveShadow=!0,b.add(ct);const tt=new D(new Bt(L.w+.03,.1,L.d+.03),t.gold);tt.position.y=L.h*.76,b.add(tt);const _t=Math.max(2,Math.round(L.w/.45));for(let R=0;R<_t;R++){const S=-L.w*.36+(_t>1?R/(_t-1)*(L.w*.72):0),X=new D(new Bt(.07,L.h+.04,L.d+.04),t.iron);X.position.set(S,L.h*.5,0),b.add(X)}const J=Math.hypot(L.x2-L.x1,L.z2-L.z1)+Math.max(L.w,L.d),Q=Math.atan2(L.x2-L.x1,L.z2-L.z1),ft=new D(new Bt(.14,.02,J),t.iron);ft.rotation.y=Q,ft.position.set((L.x1+L.x2)*.5,L.y+.01,(L.z1+L.z2)*.5),n.add(ft),b.position.set(L.x1,L.y,L.z1),n.add(b),r.push({def:L,mesh:b})}else if(L.kind==="turnstile"){const b=new Mt;b.position.set(L.x,L.y,L.z);const ct=new D(new Vt(.24,.3,L.h+.24,14),t.darkWood);ct.position.y=(L.h+.24)*.5,ct.castShadow=!0,b.add(ct);const tt=new D(new Vt(.28,.28,.1,14),t.gold);tt.position.y=L.h+.24,b.add(tt);const _t=L.arms===4?2:1;for(let J=0;J<_t;J++){const Q=new Mt;Q.rotation.y=J*Math.PI/2;const ft=new D(new Bt(L.len*2,L.h*.72,L.thick),t.movingGate);ft.position.y=L.h*.45,ft.castShadow=!0,ft.receiveShadow=!0,Q.add(ft);for(const R of[-1,1]){const S=new D(new Bt(.16,L.h*.78,L.thick+.04),t.gold);S.position.set(R*(L.len-.08),L.h*.45,0),Q.add(S)}b.add(Q)}n.add(b),r.push({def:L,mesh:b})}else if(L.kind==="windmill"){const b=ky(L,t);n.add(b.root),r.push({def:L,mesh:b.hub})}else if(L.kind==="pendulum"){const b=Gy(L,t);n.add(b.root),r.push({def:L,mesh:b.swingGroup,axis:b.axis})}const G=(($t=i.weather)==null?void 0:$t.timeOfDay)==="moonlit"||((ht=i.weather)==null?void 0:ht.timeOfDay)==="tempest";let W=0,q=i.id*100;for(const L of i.scenery){q++;let b;if(L.type==="tree"||L.type==="palm")b=ay(L.scale??1,L.variant??q);else if(L.type==="bush")b=cy(L.scale??1,q);else if(L.type==="cannon")b=uy(L.scale??1,L.rot??0);else if(L.type==="barrel")b=pu(L.scale??1,q);else if(L.type==="skullRock")b=dy(L.scale??1,L.rot??0);else if(L.type==="shipwreck")b=fy(L.scale??1,L.rot??0);else if(L.type==="torch"){if(b=py(L.scale??1),G&&W<2){const ct=new Dc("#ff8c38",2.4,10.5,1.6);ct.position.set(0,1.65,0),b.add(ct),b.userData.light=ct,W++}d.push({prop:b,phase:q*1.3})}else L.type==="anchor"?b=my(L.scale??1,L.rot??0):b=ly(L.scale??1,q);b.position.set(L.x,L.y,L.z),n.add(b)}return{root:n,update:(L,b,ct,tt=.016)=>{var _t;t.water.uniforms.uTime.value=b;for(const J of s)J.material.map.offset.y=-(b*1.45)%1;for(const J of u)J.pivot.rotation.z=Math.sin(b*1.9+J.phase)*.12,J.pivot.rotation.x=Math.cos(b*1.5+J.phase)*.08;for(let J=0;J<h.length;J++){const Q=h[J];if(Q.state==="falling"){Q.dropElapsed+=tt;const R=Math.min(1,Q.dropElapsed/.42),S=(1-R*R)*9.5;if(Q.mesh.position.y=Q.baseY+S,Q.shadowDisc.visible=!0,Q.shadowDisc.scale.setScalar(.35+R*.7),Q.shadowMat.opacity=.18+R*.48,R>=1){Q.state="landed",Q.mesh.position.y=Q.baseY,Q.shadowDisc.visible=!1,Q.squash=1;const X=Q.onLanded;Q.onLanded=null,X==null||X(J)}}else if(Q.state==="landed"&&Q.squash>.001){Q.squash*=.82;const ft=Q.squash;Q.mesh.scale.set(1+ft*.22,1-ft*.18,1+ft*.22),Q.squash<=.002&&(Q.squash=0,Q.mesh.scale.set(1,1,1))}}for(let J=0;J<r.length;J++){const Q=r[J];if(Q.smashed)continue;const ft=U.has(J),R=!!(Q.def.crystalColor&&N===Q.def.crystalColor);if(Q.def.kind==="gate"){const S=ft?{cx:Q.mesh.position.x,cz:Q.mesh.position.z}:Vs(Q.def,L),X=R||ft?Q.def.y-Q.def.h-.12:Q.def.y,st=Q.mesh.position.y+(X-Q.mesh.position.y)*Math.min(1,tt*10);Q.mesh.position.set(S.cx,st,S.cz)}else if(Q.def.kind==="turnstile"){if(!ft){const S=Vs(Q.def,L);Q.mesh.rotation.y=-S.angle}}else if(Q.def.kind==="windmill"){if(!ft){const S=Vs(Q.def,L);Q.mesh.rotation.z=S.angle}}else if(Q.def.kind==="pendulum")if(ft){const S=(Q.def.maxAngle??.84)*1.08,X=Q.axis==="z"?-S:S;Q.mesh.rotation.z+=(X-Q.mesh.rotation.z)*Math.min(1,tt*6)}else{const S=Vs(Q.def,L);Q.mesh.rotation.z=Q.axis==="z"?-S.theta:S.theta}}E.update(b,tt);for(const J of a)J&&J.userData.update(b,tt);for(const J of c)J.userData.update(b,tt);if(x&&f<1){f=Math.min(1,f+tt/.65);const J=f,Q=1.70158,R=1+(Q+1)*Math.pow(J-1,3)+Q*Math.pow(J-1,2);y.scale.setScalar(Math.max(.01,R)),A.position.y=m.y-(1-Math.min(1,R))*2.5,A.scale.setScalar(Math.max(.01,Math.min(1,J*1.4)))}for(const J of d){const Q=.9+Math.sin(b*13+J.phase)*.14+Math.cos(b*21+J.phase)*.08;J.prop.userData.flame&&J.prop.userData.flame.scale.set(1,Q,1),J.prop.userData.core&&J.prop.userData.core.scale.set(1,.85+Q*.2,1),J.prop.userData.light&&(J.prop.userData.light.intensity=2+Q*.9)}for(const J of o)if(J.userData.pulse>.001){J.userData.pulse*=.86;const Q=J.userData.pulse;J.scale.set(1+Q*.28,1-Q*.22,1+Q*.28)}else J.scale.set(1,1,1);if(x){const J=Math.hypot(ct.x-m.x,ct.z-m.z);C.userData.update(b,J,(_t=i.weather)==null?void 0:_t.wind)}},pulseBumper:L=>{o[L]&&o[L].visible&&(o[L].userData.pulse=1)},openChest:L=>{a[L]&&a[L].userData.setOpened(!0,!1)},dropChest:L=>{a[L]&&a[L].userData.dropIn()},collectGem:L=>{c[L]&&c[L].userData.collect()},revealCup:()=>{x||(x=!0,f=0,z&&(z.visible=!1),p.visible=!0,y.scale.setScalar(.01),A.position.y=m.y-2.5,A.scale.setScalar(.01))},smashBumper:L=>{o[L]&&(o[L].visible=!1)},smashMover:L=>{r[L]&&(r[L].smashed=!0,r[L].mesh.visible=!1)},dropFallingObstacle:(L,b)=>{const ct=h[L];return!ct||ct.state!=="hidden"?!1:(ct.state="falling",ct.dropElapsed=0,ct.onLanded=b,ct.mesh.visible=!0,ct.mesh.position.y=ct.baseY+9.5,ct.shadowDisc.visible=!0,!0)},smashFallingObstacle:L=>{const b=h[L];b&&(b.state="smashed",b.mesh.visible=!1,b.shadowDisc.visible=!1)},freezeMover:L=>{U.add(L)},setCrystalState:L=>{N=L,E.setCrystalState(L)},syncPirates:(L,b,ct=.016)=>{if(L)for(let tt=0;tt<l.length;tt++){const _t=l[tt],J=L[tt];_t&&J&&_t.userData.sync(J,b,ct)}},puzzleVis:E}}const da=18,Xy=195,fa=14,qy=2.85;class Yy{constructor(t,e,n,s={}){this.canvas=t,this.camera=e,this.scene=n,this.cb=s,this.enabled=!1,this.lookMode=!1,this.ballPos=new I,this.ballReady=!0,this.ballMode="standard",this.curveSpinNormalized=0,this.pointers=new Map,this.mode="none",this.aimPointerId=null,this.aimStart={x:0,y:0},this.aimCurrent={x:0,y:0},this.isAiming=!1,this.aimPower=0,this.aimDir=new yt(0,-1),this.lastTickBucket=0,this.prevOrbit={x:0,y:0},this.prevPinchDist=0,this.prevPinchCenter={x:0,y:0},this.showTutorialGhost=!1,this.buildVisuals(),this.bindEvents()}getMaxPullPx(){const t=Math.min(window.innerWidth,window.innerHeight);return rc.clamp(t*.34,130,Xy)}buildVisuals(){const t=new sn(.42,.56,32);t.rotateX(-Math.PI/2),this.haloMat=new jt({color:"#a8ffcf",transparent:!0,opacity:.55,side:de,depthWrite:!1}),this.readyHalo=new D(t,this.haloMat),this.scene.add(this.readyHalo),this.aimGroup=new Mt,this.aimGroup.visible=!1,this.scene.add(this.aimGroup),this.aimDots=[];const e=new we(.095,12,10);for(let a=0;a<fa;a++){const c=new dt({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.92}),l=new D(e,c);l.castShadow=!1,this.aimGroup.add(l),this.aimDots.push(l)}this.arrowMat=new dt({color:"#63e6be",emissive:"#63e6be",emissiveIntensity:.55,roughness:.25});const n=new nn(.22,.52,14);n.rotateX(Math.PI/2),this.arrowHead=new D(n,this.arrowMat),this.aimGroup.add(this.arrowHead),this.tetherMat=new dt({color:"#ffd166",emissive:"#ff922b",emissiveIntensity:.45,roughness:.3,transparent:!0,opacity:.85});const s=new Vt(.05,.07,1,10);s.rotateX(Math.PI/2),this.tetherMesh=new D(s,this.tetherMat),this.aimGroup.add(this.tetherMesh),this.handleKnob=new D(new Me(.22,.055,10,22),this.tetherMat),this.handleKnob.rotation.x=Math.PI/2,this.aimGroup.add(this.handleKnob),this.ghostGroup=new Mt;const o=new D(new we(.14,12,12),new jt({color:"#ffffff",transparent:!0,opacity:.85})),r=new D(new sn(.22,.32,20),new jt({color:"#ffe066",transparent:!0,opacity:.85,side:de}));r.rotation.x=-Math.PI/2,this.ghostGroup.add(o,r),this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup)}getCameraBasisXZ(){const t=new I;this.camera.getWorldDirection(t),t.y=0,t.lengthSq()<1e-5?t.set(0,0,-1):t.normalize();const e=new I(-t.z,0,t.x).normalize();return{forward:t,right:e}}getActiveSpinY(){return this.ballMode==="curve"?this.curveSpinNormalized*qy:0}buildAimCurvePoints(t,e,n,s,o,r,a){const c=[{x:t,z:e,dist:0,tx:n,tz:s}];let l=t,h=e,d=n*o,u=s*o,g=r,m=0;const x=.015;for(let f=0;f<110&&m<a;f++){const p=Math.hypot(d,u);if(p<.35)break;if(Math.abs(g)>.05){const C=-u/p,z=d/p,P=g*Math.min(p,14)*.44;d+=C*P*x,u+=z*P*x,g*=Math.exp(-1.55*x)}const _=Math.hypot(d,u);if(_>.001){const z=Math.max(0,_*Math.exp(-1.08*x)-.42*x)/_;d*=z,u*=z}const v=d*x,y=u*x,A=Math.hypot(v,y);if(A<1e-4)break;l+=v,h+=y,m+=A,c.push({x:l,z:h,dist:m,tx:v/A,tz:y/A})}return c}samplePolyline(t,e){if(t.length===1)return t[0];const n=t[t.length-1];if(e>=n.dist)return n;for(let s=1;s<t.length;s++)if(t[s].dist>=e){const o=t[s-1],r=t[s],a=Math.max(1e-5,r.dist-o.dist),c=(e-o.dist)/a;return{x:o.x+(r.x-o.x)*c,z:o.z+(r.z-o.z)*c,tx:r.tx,tz:r.tz}}return n}computeAimFromDrag(){var x,f,p,_,v,y;const t=this.aimCurrent.x-this.aimStart.x,e=this.aimCurrent.y-this.aimStart.y,n=Math.hypot(t,e);if(n<da){this.aimPower=0,this.lastTickBucket=0,(f=(x=this.cb).onAimUpdate)==null||f.call(x,{active:!0,cancelled:!0,power01:0,mph:0,spinY:this.getActiveSpinY(),ballMode:this.ballMode});return}const s=this.getMaxPullPx(),o=Math.min(1,(n-da)/(s-da)),r=Math.pow(o,1.08);this.aimPower=r;const{forward:a,right:c}=this.getCameraBasisXZ(),l=a.x*e-c.x*t,h=a.z*e-c.z*t,d=Math.hypot(l,h)||1;this.aimDir.set(l/d,h/d);const u=Math.floor(r*4);u!==this.lastTickBucket&&u>0&&(this.lastTickBucket=u,(_=(p=this.cb).onPowerTick)==null||_.call(p,r));const g=this.powerToBallSpeed(r),m=Math.max(3,Math.round(g*2.1));(y=(v=this.cb).onAimUpdate)==null||y.call(v,{active:!0,cancelled:!1,power01:r,mph:m,spinY:this.getActiveSpinY(),ballMode:this.ballMode})}powerToBallSpeed(t){return 1.35+Math.pow(t,1.12)*20.2}bindEvents(){this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("pointerdown",e=>{var n,s,o,r;if(this.enabled){if(this.canvas.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.pointers.size===2){this.cancelAim(),this.mode="pinch";const a=Array.from(this.pointers.values());this.prevPinchDist=Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y),this.prevPinchCenter={x:(a[0].x+a[1].x)*.5,y:(a[0].y+a[1].y)*.5};return}if(!(this.pointers.size>2)){if(e.button===2||e.button===1||this.lookMode||!this.ballReady){this.mode="orbit",this.prevOrbit={x:e.clientX,y:e.clientY};return}this.mode="aim",this.aimPointerId=e.pointerId,this.isAiming=!0,this.aimPower=0,this.lastTickBucket=0,this.aimStart={x:e.clientX,y:e.clientY},this.aimCurrent={x:e.clientX,y:e.clientY},(s=(n=this.cb).onSwingStart)==null||s.call(n),(r=(o=this.cb).onAimUpdate)==null||r.call(o,{active:!0,cancelled:!0,power01:0,mph:0})}}}),this.canvas.addEventListener("pointermove",e=>{var n,s,o,r,a,c;if(this.pointers.has(e.pointerId)){if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button}),this.mode==="pinch"&&this.pointers.size===2){const l=Array.from(this.pointers.values()),h=Math.hypot(l[1].x-l[0].x,l[1].y-l[0].y),d=(l[0].x+l[1].x)*.5,u=(l[0].y+l[1].y)*.5,g=h-this.prevPinchDist,m=d-this.prevPinchCenter.x,x=u-this.prevPinchCenter.y;(s=(n=this.cb).onOrbit)==null||s.call(n,m*.0085,x*.006),(r=(o=this.cb).onZoom)==null||r.call(o,-g*.045),this.prevPinchDist=h,this.prevPinchCenter={x:d,y:u};return}if(this.mode==="orbit"&&this.pointers.size===1){const l=e.clientX-this.prevOrbit.x,h=e.clientY-this.prevOrbit.y;this.prevOrbit={x:e.clientX,y:e.clientY},(c=(a=this.cb).onOrbit)==null||c.call(a,l*.0085,h*.0065);return}this.mode==="aim"&&e.pointerId===this.aimPointerId&&(this.aimCurrent={x:e.clientX,y:e.clientY},this.computeAimFromDrag())}});const t=e=>{var n,s;if(this.pointers.delete(e.pointerId),this.mode==="aim"&&e.pointerId===this.aimPointerId){const o=this.isAiming&&this.aimPower>0&&this.ballReady,r=this.aimPower,a=this.aimDir.x,c=this.aimDir.y;if(this.cancelAim(),this.mode="none",o){const l=this.powerToBallSpeed(r),h=r>.85?(r-.85)*2.8:0,d=this.getActiveSpinY(),u=this.ballMode;(s=(n=this.cb).onStrike)==null||s.call(n,{vx:a*l,vz:c*l,speed:l,power01:r,spinY:d,hopVy:h,ballType:u})}return}if(this.pointers.size===0)this.mode="none";else if(this.pointers.size===1){const o=Array.from(this.pointers.values())[0];this.prevOrbit={x:o.x,y:o.y},this.mode="orbit"}};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",e=>{this.pointers.delete(e.pointerId),e.pointerId===this.aimPointerId&&this.cancelAim(),this.pointers.size===0&&(this.mode="none")}),this.canvas.addEventListener("wheel",e=>{var n,s;this.enabled&&(e.preventDefault(),(s=(n=this.cb).onZoom)==null||s.call(n,e.deltaY*.012))},{passive:!1})}cancelAim(){var t,e;this.isAiming=!1,this.aimPower=0,this.aimPointerId=null,this.lastTickBucket=0,this.aimGroup.visible=!1,(e=(t=this.cb).onAimUpdate)==null||e.call(t,{active:!1,cancelled:!0,power01:0,mph:0})}update(t,e,n,s){if(this.ballPos.copy(e),this.ballReady=n,!n&&this.isAiming&&this.cancelAim(),this.readyHalo.visible=this.enabled&&n&&!this.lookMode&&!this.isAiming,this.readyHalo.visible){this.readyHalo.position.set(e.x,e.y-.16,e.z);const o=1+Math.sin(t*4.2)*.11;this.readyHalo.scale.setScalar(o),this.haloMat.opacity=.38+Math.sin(t*4.2)*.16,this.ballMode==="curve"?this.haloMat.color.set(this.curveSpinNormalized<-.05?"#4cc9f0":"#c77dff"):this.ballMode==="cannon"?this.haloMat.color.set("#ff6b35"):this.ballMode==="magic"?this.haloMat.color.set("#34d399"):this.haloMat.color.set("#a8ffcf")}if(this.enabled&&this.isAiming&&this.aimPower>0&&n){this.aimGroup.visible=!0;const o=this.aimPower,r=this.aimDir.x,a=this.aimDir.y,c=Math.atan2(r,a),l=this.getActiveSpinY(),h=this.ballMode==="curve"&&Math.abs(l)>.08;let d;this.ballMode==="curve"?d=new Gt(l<-.08?"#4cc9f0":l>.08?"#c77dff":"#b197fc"):this.ballMode==="cannon"?d=new Gt().setHSL(.06-o*.05,.96,.54):this.ballMode==="magic"?d=new Gt("#34d399").lerp(new Gt("#fde047"),o*.55):d=new Gt().setHSL(.43-o*.42,.92,.58),this.arrowMat.color.copy(d),this.arrowMat.emissive.copy(d),this.tetherMat.color.copy(d),this.tetherMat.emissive.copy(d);const u=1+o*(h?6.4:5.8),g=Math.max(3,Math.ceil(o*fa)),m=e.y+.04,x=this.ballMode==="cannon"?1.18:1;let f=null,p=u;if(h){const y=this.powerToBallSpeed(o);f=this.buildAimCurvePoints(e.x,e.z,r,a,y,l,u+.35),p=Math.max(.8,Math.min(u,f[f.length-1].dist-.15))}for(let y=0;y<fa;y++){const A=this.aimDots[y];if(y>=g){A.visible=!1;continue}A.visible=!0;const C=(y+.5+t*2.4%1*.5)/(g+.5),z=.42+C*Math.max(.35,p-.42);if(f){const w=this.samplePolyline(f,z);A.position.set(w.x,m,w.z)}else A.position.set(e.x+r*z,m,e.z+a*z);const P=(1.05-C*.45)*(.78+o*.38)*x;A.scale.setScalar(P),A.material.color.copy(d),A.material.emissive.copy(d),A.material.opacity=.95-C*.35}if(f){const y=this.samplePolyline(f,p+.2);this.arrowHead.position.set(y.x,m,y.z),this.arrowHead.rotation.y=Math.atan2(y.tx,y.tz)}else{const y=u+.25;this.arrowHead.position.set(e.x+r*y,m,e.z+a*y),this.arrowHead.rotation.y=c}const _=(.72+o*.55)*x;this.arrowHead.scale.setScalar(_);const v=.45+o*1.95;this.tetherMesh.position.set(e.x-r*(v*.5),m-.02,e.z-a*(v*.5)),this.tetherMesh.rotation.y=c,this.tetherMesh.scale.set(.8+o*.4,.8+o*.4,v),this.handleKnob.position.set(e.x-r*(v+.14),m-.02,e.z-a*(v+.14)),this.handleKnob.scale.setScalar(.85+o*.35)}else this.aimGroup.visible=!1;if(this.showTutorialGhost&&this.enabled&&n&&!this.lookMode&&!this.isAiming&&s){this.ghostGroup.visible=!0;const o=t*.65%1,r=s.x-e.x,a=s.z-e.z,c=Math.hypot(r,a)||1,l=r/c,h=a/c,u=-.35-(o<.72?Math.pow(o/.72,1.35):1)*1.85;this.ghostGroup.position.set(e.x+l*u,e.y+.08,e.z+h*u);const g=o<.15?o/.15:o>.72?Math.max(0,1-(o-.72)/.25):1;this.ghostGroup.scale.setScalar(.85+g*.25),this.ghostGroup.children.forEach(m=>{m.material&&(m.material.opacity=g*.82)})}else this.ghostGroup.visible=!1}}class Zy{constructor(){this.ctx=null,this.muted=!1,this.noiseBuffer=null,this.rollGain=null,this.rollFilter=null,this.slowMoGain=null,this.slowMoOsc=null,this.rainGain=null,this.windGain=null,this.windFilter=null,this.ambientWeather={rain:0,windMph:0}}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.sampleRate,n=e*2;this.noiseBuffer=this.ctx.createBuffer(1,n,e);const s=this.noiseBuffer.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.rollFilter=this.ctx.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=520,this.rollFilter.Q.value=1.6,this.rollGain=this.ctx.createGain(),this.rollGain.gain.value=0,o.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.ctx.destination),o.start(),this.slowMoOsc=this.ctx.createOscillator(),this.slowMoOsc.type="sine",this.slowMoOsc.frequency.value=293.66,this.slowMoGain=this.ctx.createGain(),this.slowMoGain.gain.value=0,this.slowMoOsc.connect(this.slowMoGain),this.slowMoGain.connect(this.ctx.destination),this.slowMoOsc.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1850,a.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(a),a.connect(this.rainGain),this.rainGain.connect(this.ctx.destination),r.start();const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=2.4,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,c.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ctx.destination),c.start(),this.applyAmbientWeather()}vibrate(t){if(!this.muted&&typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(t)}catch{}}setMuted(t){var e,n,s,o;this.muted=t,t&&this.ctx?((e=this.rollGain)==null||e.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(n=this.slowMoGain)==null||n.gain.setTargetAtTime(0,this.ctx.currentTime,.04),(s=this.rainGain)==null||s.gain.setTargetAtTime(0,this.ctx.currentTime,.06),(o=this.windGain)==null||o.gain.setTargetAtTime(0,this.ctx.currentTime,.06)):t||this.applyAmbientWeather()}setWeatherAmbience(t=0,e=0){this.ambientWeather={rain:t,windMph:e},this.applyAmbientWeather()}applyAmbientWeather(){var r,a;if(!this.ctx)return;const t=this.ctx.currentTime,{rain:e,windMph:n}=this.ambientWeather,s=this.muted?0:Math.min(1,e)*.042,o=this.muted?0:Math.min(1,n/16)*.036;(r=this.rainGain)==null||r.gain.setTargetAtTime(s,t,.25),(a=this.windGain)==null||a.gain.setTargetAtTime(o,t,.3),this.windFilter&&this.windFilter.frequency.setTargetAtTime(240+Math.min(16,n)*26,t,.3)}playStrike(t,e){if(this.vibrate(Math.round(10+t*24)),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1800+t*1800,o.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.18+t*.28,n),r.gain.exponentialRampToValueAtTime(.001,n+.045),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.05);const a=this.ctx.createOscillator();a.type="triangle";const c=190+t*150;a.frequency.setValueAtTime(c*1.45,n),a.frequency.exponentialRampToValueAtTime(c*.58,n+.09);const l=this.ctx.createGain();if(l.gain.setValueAtTime(.16+t*.25,n),l.gain.exponentialRampToValueAtTime(.001,n+.11),a.connect(l),l.connect(this.ctx.destination),a.start(n),a.stop(n+.12),e){const h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(520,n),h.frequency.exponentialRampToValueAtTime(980,n+.22);const d=this.ctx.createGain();d.gain.setValueAtTime(.09,n),d.gain.exponentialRampToValueAtTime(.001,n+.24),h.connect(d),d.connect(this.ctx.destination),h.start(n),h.stop(n+.25)}}updateRolling(t,e){if(!this.ctx||!this.rollGain||this.muted)return;const n=this.ctx.currentTime,s=Math.min(1,t/14),o=t>.2?s*(e==="sand"?.11:.045):0,r=e==="sand"?1100+s*600:380+s*480;this.rollGain.gain.setTargetAtTime(o,n,.05),this.rollFilter.frequency.setTargetAtTime(r,n,.05)}setSlowMo(t){if(!this.ctx||!this.slowMoGain||this.muted)return;const e=this.ctx.currentTime;this.slowMoGain.gain.setTargetAtTime(t?.055:0,e,.14),this.slowMoOsc.frequency.setTargetAtTime(t?440:293.66,e,.35)}playWallBounce(t,e=!1){const n=Math.min(1,t/12);if(n<.06||(n>.25&&this.vibrate(8),this.muted||!this.ctx))return;const s=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=e?"sine":"triangle";const r=e?340+n*220:260+n*180;o.frequency.setValueAtTime(r,s),o.frequency.exponentialRampToValueAtTime(e?r*1.4:r*.65,s+.08);const a=this.ctx.createGain();a.gain.setValueAtTime(.06+n*.18,s),a.gain.exponentialRampToValueAtTime(.001,s+.095),o.connect(a),a.connect(this.ctx.destination),o.start(s),o.stop(s+.1)}playBumper(t){if(this.vibrate(18),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(240,e),n.frequency.exponentialRampToValueAtTime(580+t*180,e+.08),n.frequency.exponentialRampToValueAtTime(320,e+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.24),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.25)}playCupRim(t){if(this.vibrate(10),this.muted||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(1150+t*320,e),n.frequency.exponentialRampToValueAtTime(760,e+.06);const s=this.ctx.createGain();s.gain.setValueAtTime(.12+t*.1,e),s.gain.exponentialRampToValueAtTime(.001,e+.075),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.08)}playSplash(){if(this.vibrate([15,25,20]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(320,t+.35);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.4);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.2),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.22)}playMechanismReset(){if(this.vibrate([12,20,12]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[440,330,523.25].forEach((n,s)=>{const o=t+s*.065,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.012),a.gain.exponentialRampToValueAtTime(.001,o+.22),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.24)})}playHoleSunk(t=!1,e=!1){if(this.vibrate(t?[20,40,25,40,60]:[18,35,45]),this.muted||!this.ctx)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(380,n),s.frequency.exponentialRampToValueAtTime(185,n+.11);const o=this.ctx.createGain();o.gain.setValueAtTime(.26,n),o.gain.exponentialRampToValueAtTime(.001,n+.13),s.connect(o),o.connect(this.ctx.destination),s.start(n),s.stop(n+.14),(t?[523.25,659.25,783.99,1046.5,1318.5]:e?[523.25,659.25,783.99,1046.5]:[440,554.37,659.25]).forEach((a,c)=>{const l=n+.12+c*.075,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(a,l);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(.16,l+.015),d.gain.exponentialRampToValueAtTime(.001,l+.55),h.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.58)})}playTreasureOpen(){if(this.vibrate([18,28,22,32]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(280,t),e.frequency.exponentialRampToValueAtTime(620,t+.07);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.1),[587.33,739.99,880,1174.66,1479.98].forEach((o,r)=>{const a=t+.06+r*.055,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(o,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.16,a+.014),l.gain.exponentialRampToValueAtTime(.001,a+.42),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.45)})}playCannonStrike(t){if(this.vibrate([30,20,40]),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(145+t*45,e),n.frequency.exponentialRampToValueAtTime(34,e+.34);const s=this.ctx.createGain();s.gain.setValueAtTime(.36+t*.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.38),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.4);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1600,e),r.frequency.exponentialRampToValueAtTime(220,e+.28);const a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.3),o.connect(r),r.connect(a),a.connect(this.ctx.destination),o.start(e),o.stop(e+.32)}playCannonSmash(){if(this.vibrate([25,18,35]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(840,t),n.frequency.exponentialRampToValueAtTime(190,t+.32),n.Q.value=.9;const s=this.ctx.createGain();s.gain.setValueAtTime(.34,t),s.gain.exponentialRampToValueAtTime(.001,t+.35),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.36);const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(130,t),o.frequency.exponentialRampToValueAtTime(42,t+.2);const r=this.ctx.createGain();r.gain.setValueAtTime(.22,t),r.gain.exponentialRampToValueAtTime(.001,t+.22),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.24)}playBallEquip(t){if(this.vibrate(10),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=t==="cannon"?"triangle":"sine",t==="curve"?(n.frequency.setValueAtTime(440,e),n.frequency.exponentialRampToValueAtTime(880,e+.14)):t==="cannon"?(n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(95,e+.12)):t==="magic"?(n.frequency.setValueAtTime(523.25,e),n.frequency.exponentialRampToValueAtTime(1046.5,e+.18)):(n.frequency.setValueAtTime(520,e),n.frequency.exponentialRampToValueAtTime(360,e+.08));const s=this.ctx.createGain();s.gain.setValueAtTime(.14,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.17)}playLightningCharge(){if(this.vibrate(10),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(160,t),e.frequency.exponentialRampToValueAtTime(740,t+1.35);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(2600,t+1.35),n.Q.value=3;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.065,t+1.25),s.gain.exponentialRampToValueAtTime(.001,t+1.45),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+1.48)}playThunder(t=!1){if(t&&this.vibrate([45,25,55]),this.muted||!this.ctx)return;const e=this.ctx.currentTime;if(t){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=950;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.24),r.connect(a),a.connect(c),c.connect(this.ctx.destination),r.start(e),r.stop(e+.26)}const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(t?260:165,e),s.frequency.exponentialRampToValueAtTime(68,e+(t?1.7:1.35));const o=this.ctx.createGain();o.gain.setValueAtTime(.001,e),o.gain.linearRampToValueAtTime(t?.34:.14,e+.08),o.gain.exponentialRampToValueAtTime(.001,e+(t?1.85:1.45)),n.connect(s),s.connect(o),o.connect(this.ctx.destination),n.start(e),n.stop(e+(t?1.9:1.5))}playLightningZap(){if(this.vibrate([50,20,60,20,70]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.setValueAtTime(1450,t),e.frequency.exponentialRampToValueAtTime(110,t+.28);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.32),this.playThunder(!0)}playEmptyChest(){if(this.vibrate([12,30,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[330,277.18,220].forEach((n,s)=>{const o=t+s*.11,r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.88,o+.12);const a=this.ctx.createGain();a.gain.setValueAtTime(.14,o),a.gain.exponentialRampToValueAtTime(.001,o+.16),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.18)})}playMagicShimmer(){if(this.vibrate([14,18,22]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[659.25,880,1174.66,1567.98].forEach((n,s)=>{const o=t+s*.045,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.12,o+.015),a.gain.exponentialRampToValueAtTime(.001,o+.36),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.38)})}playWreckageCrash(){if(this.vibrate([22,18,30]),this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(44,t+.22);const n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.25),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.26);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(720,t),o.frequency.exponentialRampToValueAtTime(240,t+.22),o.Q.value=1.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),s.connect(o),o.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.26)}playGemCollect(t=1,e=6){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=[523.25,587.33,659.25,783.99,880,1046.5],o=Math.max(0,Math.min(s.length-1,t-1)),r=s[o];[r,r*1.5,r*2].forEach((a,c)=>{const l=n+c*.032,h=this.ctx.createOscillator();h.type=c===0?"sine":"triangle",h.frequency.setValueAtTime(a,l);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(c===0?.16:.08,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+.36),h.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.38)})}playCupReveal(){if(this.vibrate([18,25,22,30,45]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[392,493.88,587.33,783.99,987.77,1174.66].forEach((n,s)=>{const o=t+s*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.14,o+.025),a.gain.exponentialRampToValueAtTime(.001,o+.72),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.75)})}playZeldaSecret(){if(this.vibrate([15,22,15,22,40]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=[783.99,739.99,622.25,440,415.3,659.25,830.61,1046.5];e.forEach((n,s)=>{const o=t+s*.088,r=s===e.length-1,a=r?.65:.22,c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(n,o);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(n*2,o);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(r?.2:.14,o+.012),h.gain.exponentialRampToValueAtTime(.001,o+a);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,o),d.gain.linearRampToValueAtTime(r?.08:.045,o+.012),d.gain.exponentialRampToValueAtTime(.001,o+a*.85),c.connect(h),l.connect(d),h.connect(this.ctx.destination),d.connect(this.ctx.destination),c.start(o),l.start(o),c.stop(o+a+.04),l.stop(o+a+.04)})}playSwitchClick(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(95,t+.09);const n=this.ctx.createGain();n.gain.setValueAtTime(.22,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.12);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(659.25,t+.03);const o=this.ctx.createGain();o.gain.setValueAtTime(.14,t+.03),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.03),s.stop(t+.34)}playCrystalToggle(t=!1){if(this.vibrate(12),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;(t?[587.33,880]:[659.25,987.77]).forEach((s,o)=>{const r=e+o*.045,a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(s,r);const c=this.ctx.createGain();c.gain.setValueAtTime(.15,r),c.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(c),c.connect(this.ctx.destination),a.start(r),a.stop(r+.32)})}playBrazierLight(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(1400,t+.22);const s=this.ctx.createGain();s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.3);const o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(523.25,t),o.frequency.exponentialRampToValueAtTime(783.99,t+.18);const r=this.ctx.createGain();r.gain.setValueAtTime(.12,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(r),r.connect(this.ctx.destination),o.start(t),o.stop(t+.36)}playBellNote(t=1){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,s=[523.25,659.25,783.99][Math.max(0,Math.min(2,t-1))];[s,s*2.02,s*3.01].forEach((o,r)=>{const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(o,e);const c=this.ctx.createGain();c.gain.setValueAtTime(r===0?.18:.06,e),c.gain.exponentialRampToValueAtTime(.001,e+(r===0?.65:.32)),a.connect(c),c.connect(this.ctx.destination),a.start(e),a.stop(e+.68)})}playBellWrong(){if(this.vibrate([18,25,18]),this.muted||!this.ctx)return;const t=this.ctx.currentTime;[220,207.65].forEach(e=>{const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*.82,t+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.14,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.3)})}playWindShift(){if(this.vibrate([12,20,18]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[440,587.33,659.25,880].forEach((n,s)=>{const o=t+s*.075,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(n,o);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.13,o+.02),a.gain.exponentialRampToValueAtTime(.001,o+.42),r.connect(a),a.connect(this.ctx.destination),r.start(o),r.stop(o+.44)})}playSealBreak(){if(this.vibrate([18,16,24]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[987.77,1318.5,1567.98].forEach((e,n)=>{const s=t+n*.035,o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(e,s),o.frequency.exponentialRampToValueAtTime(e*.72,s+.28);const r=this.ctx.createGain();r.gain.setValueAtTime(.15,s),r.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(r),r.connect(this.ctx.destination),o.start(s),o.stop(s+.32)})}playPirateBonk(){if(this.vibrate(14),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="triangle",e.frequency.setValueAtTime(340,t),e.frequency.exponentialRampToValueAtTime(110,t+.14);const n=this.ctx.createGain();n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.18);const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,t+.05),s.frequency.exponentialRampToValueAtTime(240,t+.3);const o=this.ctx.createGain();o.gain.setValueAtTime(.11,t+.05),o.gain.exponentialRampToValueAtTime(.001,t+.32),s.connect(o),o.connect(this.ctx.destination),s.start(t+.05),s.stop(t+.34)}playPirateThrow(){if(this.vibrate([16,20,16]),this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(880,t+.24);const n=this.ctx.createGain();n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3)}}class Ky{constructor(t){this.group=new Mt,t.add(this.group),this.particles=[],this.geos={box:new Bt(.11,.11,.11),confetti:new Bt(.15,.025,.09),sphere:new uo(.08,0)}}spawnBurst(t,{count:e=12,colors:n=["#ffffff"],speed:s=4,up:o=3,life:r=.65,shape:a="sphere",gravity:c=12,scale:l=1}){for(let h=0;h<e;h++){const d=n[h%n.length],u=new dt({color:d,roughness:.45,emissive:d,emissiveIntensity:.25,flatShading:!0}),g=new D(this.geos[a]||this.geos.sphere,u);g.position.copy(t);const m=Math.random()*Math.PI*2,x=(.35+Math.random()*.85)*s,f=new I(Math.cos(m)*x,(.45+Math.random()*.75)*o,Math.sin(m)*x),p=l*(.65+Math.random()*.75);g.scale.setScalar(p),this.group.add(g),this.particles.push({mesh:g,vel:f,rotVel:new I((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),life:r,maxLife:r,gravity:c,baseScale:p})}}emitStrike(t,e,n){const s=n?["#c77dff","#ffd166","#ffffff"]:e>.65?["#ff7b54","#ffd166","#ffffff"]:["#8ce99a","#d8f5a2","#ffffff"];this.spawnBurst(t,{count:Math.round(7+e*12),colors:s,speed:2.2+e*4.5,up:2+e*3,life:.48,shape:"sphere",gravity:11,scale:.75+e*.5})}emitSpinSparkle(t,e){this.spawnBurst(t,{count:1,colors:[e>0?"#c77dff":"#4cc9f0","#ffe066"],speed:.8,up:1,life:.38,shape:"sphere",gravity:1.5,scale:.65})}emitBumper(t){this.spawnBurst(t,{count:14,colors:["#ffd166","#ff6f52","#fff3bf"],speed:4.8,up:3.4,life:.55,shape:"box",gravity:12,scale:.9})}emitSand(t){this.spawnBurst(t,{count:7,colors:["#f0d399","#e2bc78","#fff0c8"],speed:2,up:2.4,life:.45,shape:"sphere",gravity:10,scale:.7})}emitSplash(t){this.spawnBurst(t,{count:22,colors:["#ffffff","#90f1ef","#48cae4"],speed:3.8,up:5.5,life:.78,shape:"sphere",gravity:14,scale:1.1})}emitReset(t){this.spawnBurst(t,{count:16,colors:["#ffd166","#4de0c8","#ffffff"],speed:3.4,up:3.8,life:.6,shape:"sphere",gravity:9,scale:.9})}emitConfetti(t,e=!1){this.spawnBurst(t,{count:e?65:36,colors:["#ff595e","#ffca3a","#8ac926","#1982c4","#c77dff","#ffffff"],speed:e?6.2:4.5,up:e?8.8:6.8,life:1.85,shape:"confetti",gravity:6.5,scale:e?1.35:1.05})}emitTreasureOpen(t,e="curve"){if(e==="empty"){this.spawnBurst(t,{count:16,colors:["#868e96","#adb5bd","#495057"],speed:2.2,up:2.8,life:.72,shape:"sphere",gravity:4.5,scale:.95});return}const n=e==="curve"?["#ffd859","#c77dff","#4cc9f0","#fff3bf"]:e==="magic"?["#34d399","#fde047","#6ee7b7","#ffffff"]:["#ffd859","#ff6b35","#ff922b","#fff3bf"];this.spawnBurst(t,{count:34,colors:n,speed:4.8,up:6.4,life:1.05,shape:"box",gravity:11,scale:1.05})}emitMagicSparkle(t){this.spawnBurst(t,{count:2,colors:["#34d399","#fde047","#ffffff"],speed:1,up:1.4,life:.48,shape:"sphere",gravity:1.2,scale:.65})}emitGemCollect(t,e="#4cc9f0"){this.spawnBurst(t,{count:18,colors:[e,"#ffffff","#fff3bf"],speed:3.6,up:4.4,life:.68,shape:"box",gravity:9.5,scale:.85})}emitCupReveal(t){this.spawnBurst(t,{count:38,colors:["#ffd166","#34d399","#4cc9f0","#ffffff","#c77dff"],speed:4.8,up:6.8,life:1.15,shape:"box",gravity:9,scale:1.05})}emitWreckageCrash(t){this.spawnBurst(t,{count:20,colors:["#5c361d","#3b2416","#8c6239"],speed:4.4,up:4.8,life:.78,shape:"box",gravity:13,scale:1.05}),this.spawnBurst(t,{count:10,colors:["#5eead4","#94a3b8","#cbd5e1"],speed:2.6,up:2.4,life:.65,shape:"sphere",gravity:3.5,scale:.9})}emitCannonSmoke(t){this.spawnBurst(t,{count:2,colors:["#343a40","#5c636a","#ff7b29"],speed:1.1,up:1.6,life:.42,shape:"sphere",gravity:1.8,scale:.82})}emitCannonSmash(t){this.spawnBurst(t,{count:24,colors:["#ff5e3a","#ff922b","#ffd166","#495057"],speed:6.4,up:5.8,life:.85,shape:"box",gravity:13,scale:1.2}),this.spawnBurst(t,{count:14,colors:["#704022","#4d2c18","#2f343a"],speed:5.2,up:6.6,life:.95,shape:"confetti",gravity:15,scale:1.35})}emitRainRipple(t){this.spawnBurst(t,{count:2,colors:["#d0ebff","#ffffff"],speed:.7,up:1.15,life:.24,shape:"sphere",gravity:9.5,scale:.36})}emitLightningStrike(t,e=!1){this.spawnBurst(t,{count:e?42:24,colors:["#ffffff","#74c0fc","#a5f3fc","#ffd43b"],speed:e?7.2:5.4,up:e?7.5:5.2,life:.85,shape:"box",gravity:12,scale:e?1.15:.9}),e&&this.spawnBurst(t,{count:16,colors:["#212529","#495057","#74c0fc"],speed:3.4,up:4.5,life:.95,shape:"sphere",gravity:3.5,scale:1.15})}emitFireTrail(t){this.spawnBurst(t,{count:2,colors:["#ff6b1a","#ff922b","#fff3bf"],speed:1.1,up:2,life:.38,shape:"sphere",gravity:-2,scale:.72})}emitElectricTrail(t){this.spawnBurst(t,{count:2,colors:["#74c0fc","#e7f5ff","#fde047"],speed:1.6,up:1.8,life:.3,shape:"box",gravity:2,scale:.62})}emitPuzzleBurst(t,e="#fde047"){this.spawnBurst(t,{count:22,colors:[e,"#ffffff","#fde047"],speed:4.2,up:5.2,life:.78,shape:"box",gravity:9.5,scale:.95})}emitWallShatter(t){this.spawnBurst(t,{count:28,colors:["#78716c","#57534e","#fb923c","#fde047"],speed:6.2,up:6.4,life:.95,shape:"box",gravity:14,scale:1.2})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.group.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const s=n.life/n.maxLife;n.mesh.scale.setScalar(n.baseScale*Math.min(1,s*1.4))}}clear(){for(const t of this.particles)this.group.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0}}const Xo=320,$y=28,ph=.85,mh=1.85;class Jy{constructor(t,e={}){this.scene=t,this.cb=e,this.course=null,this.weather={timeOfDay:"morning",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}},this.center=new I(0,0,0),this.spanX=12,this.spanZ=14,this.flashIntensity=0,this.rainSplashAcc=0,this.craterSparkAcc=0,this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.boltTimer=0,this.distantFlashTimer=6.5,this.root=new Mt,this.scene.add(this.root),this.buildRain(),this.buildWindStreaks(),this.buildLightningVisuals()}buildRain(){this.rainDrops=[];const t=new Float32Array(Xo*2*3);for(let e=0;e<Xo;e++)this.rainDrops.push({x:(Math.random()-.5)*24,y:Math.random()*14,z:(Math.random()-.5)*28,speed:14.5+Math.random()*5.5});this.rainGeo=new Ge,this.rainGeo.setAttribute("position",new vn(t,3)),this.rainMat=new zc({color:"#cfe9ff",transparent:!0,opacity:.42,depthWrite:!1}),this.rainLines=new bf(this.rainGeo,this.rainMat),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.root.add(this.rainLines)}buildWindStreaks(){this.windGroup=new Mt,this.windStreaks=[];const t=new Pn(.11,1.85);t.rotateX(-Math.PI/2);for(let e=0;e<$y;e++){const n=new jt({color:"#e8fbff",transparent:!0,opacity:0,side:de,depthWrite:!1}),s=new D(t,n);this.windGroup.add(s),this.windStreaks.push({mesh:s,mat:n,progress:Math.random(),lateral:(Math.random()-.5)*16,height:.65+Math.random()*3.1,speedMul:.78+Math.random()*.45,lenMul:.75+Math.random()*.65,wavePhase:Math.random()*Math.PI*2})}this.windGroup.visible=!1,this.root.add(this.windGroup)}buildLightningVisuals(){this.craterGroup=new Mt,this.craterGroup.visible=!1,this.scorchMat=new jt({color:"#11161f",transparent:!0,opacity:.72,side:de,depthWrite:!1}),this.scorchDisc=new D(new Fn(.86,28),this.scorchMat),this.scorchDisc.rotation.x=-Math.PI/2,this.craterGroup.add(this.scorchDisc),this.craterGlowMat=new jt({color:"#4dabf7",transparent:!0,opacity:.24,side:de,depthWrite:!1}),this.craterGlow=new D(new Fn(1,32),this.craterGlowMat),this.craterGlow.rotation.x=-Math.PI/2,this.craterGlow.position.y=.008,this.craterGroup.add(this.craterGlow),this.craterOuterMat=new jt({color:"#74c0fc",transparent:!0,opacity:.9,side:de,depthWrite:!1}),this.craterOuter=new D(new sn(.9,1,36),this.craterOuterMat),this.craterOuter.rotation.x=-Math.PI/2,this.craterOuter.position.y=.015,this.craterGroup.add(this.craterOuter),this.craterPulseMat=new jt({color:"#e7f5ff",transparent:!0,opacity:.75,side:de,depthWrite:!1}),this.craterPulse=new D(new sn(.24,.31,24),this.craterPulseMat),this.craterPulse.rotation.x=-Math.PI/2,this.craterPulse.position.y=.022,this.craterGroup.add(this.craterPulse),this.root.add(this.craterGroup),this.boltGroup=new Mt,this.boltGroup.visible=!1,this.boltCoreMat=new jt({color:"#e7f5ff",transparent:!0,opacity:.96,depthWrite:!1}),this.boltHaloMat=new jt({color:"#4dabf7",transparent:!0,opacity:.5,depthWrite:!1}),this.boltSegments=[],this.boltBranches=[];const t=new Vt(.085,.085,1,6),e=new Vt(.24,.24,1,6),n=new Vt(.045,.025,1,5);for(let s=0;s<12;s++){const o=new D(t,this.boltCoreMat),r=new D(e,this.boltHaloMat);this.boltGroup.add(o,r),this.boltSegments.push({core:o,halo:r})}for(let s=0;s<6;s++){const o=new D(n,this.boltCoreMat);this.boltGroup.add(o),this.boltBranches.push(o)}this.impactDisc=new D(new Fn(1.35,24),this.boltHaloMat),this.impactDisc.rotation.x=-Math.PI/2,this.impactDisc.position.y=.04,this.boltGroup.add(this.impactDisc),this.root.add(this.boltGroup)}loadCourse(t){var a;this.course=t,this.weather=t.weather||{timeOfDay:"morning",condition:"clear",rain:0,lightning:!1,wind:{x:0,z:0,mph:0}};const e=t.island||{cx:0,cz:0,rx:7,rz:9};this.center.set(e.cx,0,e.cz),this.spanX=Math.max(10,e.rx*1.75),this.spanZ=Math.max(12,e.rz*1.75),this.boltGroup.visible=!1,this.boltTimer=0,this.flashIntensity=0,this.distantFlashTimer=5.5+Math.random()*5;const n=this.weather.lightningSpot;if(n){this.introStrikePending=!0,this.introChargeActive=!0,this.introStrikeTimer=mh,this.craterActive=!1,this.craterGroup.visible=!0,this.scorchDisc.visible=!1,this.craterGroup.position.set(n.x,n.y+.025,n.z);const c=n.r??1.2;this.craterGroup.scale.set(c,1,c)}else this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!1,this.craterGroup.visible=!1;const s=this.weather.rain||0;this.rainLines.visible=s>.01,this.rainMat.opacity=.22+s*.36;const o=this.weather.timeOfDay==="moonlit"||this.weather.timeOfDay==="tempest";this.rainMat.color.set(o?"#a5d8ff":"#e3f2fd");const r=((a=this.weather.wind)==null?void 0:a.mph)||0;this.windGroup.visible=r>.5;for(const c of this.windStreaks)c.mat.color.set(this.weather.timeOfDay==="sunset"?"#ffe8cc":o?"#a5f3fc":"#ffffff")}setWindOverride(t){t&&(this.weather={...this.weather,wind:{...t}},this.windGroup.visible=(t.mph||0)>.5)}clearLightningCrater(){this.craterActive=!1,this.introStrikePending=!1,this.introChargeActive=!1,this.craterGroup.visible=!1}completeIntroStrikeImmediately(){var t;!this.introStrikePending||!((t=this.weather)!=null&&t.lightningSpot)||(this.introStrikePending=!1,this.introChargeActive=!1,this.introStrikeTimer=0,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0)}orientSegment(t,e,n){const s=new I().addVectors(e,n).multiplyScalar(.5),o=new I().subVectors(n,e),r=o.length();t.position.copy(s),t.scale.set(1,Math.max(.01,r),1),r>1e-4&&t.quaternion.setFromUnitVectors(new I(0,1,0),o.normalize())}buildBoltGeometry(t){const e=t.y+21,n=this.boltSegments.length,s=[];for(let a=0;a<=n;a++){const c=a/n,l=e+(t.y-e)*c,h=c===1?0:(1-c*.55)*1.45;s.push(new I(t.x+(Math.random()-.5)*2*h,l,t.z+(Math.random()-.5)*2*h))}for(let a=0;a<n;a++)this.orientSegment(this.boltSegments[a].core,s[a],s[a+1]),this.orientSegment(this.boltSegments[a].halo,s[a],s[a+1]);const o=[3,6];let r=0;for(const a of o){let c=s[a].clone();const l=(Math.random()>.5?1:-1)*(1.1+Math.random()*1.2),h=(Math.random()-.5)*2;for(let d=0;d<3&&r<this.boltBranches.length;d++){const u=c.clone().add(new I(l*.75+(Math.random()-.5)*.6,-(1.6+Math.random()*1.1),h*.75+(Math.random()-.5)*.6));this.orientSegment(this.boltBranches[r],c,u),c=u,r++}}this.impactDisc.position.set(t.x,t.y+.05,t.z)}fireBoltAt(t){this.buildBoltGeometry(t),this.boltGroup.visible=!0,this.boltTimer=ph,this.flashIntensity=1}isBallInLightningZone(t){var o;const e=(o=this.weather)==null?void 0:o.lightningSpot;if(!e||!this.craterActive)return!1;const n=Math.hypot(t.x-e.x,t.z-e.z),s=Math.abs(t.y-(e.y+.19));return n<=(e.r??1.2)&&s<.75}strikeBall(t){var n,s;const e=new I(t.x,Math.max(0,t.y-.19),t.z);this.fireBoltAt(e),(s=(n=this.cb).onLightningBallZap)==null||s.call(n,e.clone())}update(t,e,{isPlaying:n=!1}={}){var r,a,c,l,h,d,u,g;const s=this.weather.rain||0,o=this.weather.wind||{x:0,z:0,mph:0};if(this.flashIntensity>.001&&(this.flashIntensity=Math.max(0,this.flashIntensity-t*3.1)),this.boltTimer>0){this.boltTimer-=t;const m=Math.max(0,this.boltTimer/ph);this.boltCoreMat.opacity=m,this.boltHaloMat.opacity=m*.52,this.boltTimer<=0&&(this.boltGroup.visible=!1)}if(s>.01){const m=this.rainGeo.attributes.position,x=m.array,f=Math.floor(Xo*(.35+s*.65)),p=o.x*o.mph*.22,_=o.z*o.mph*.22,v=.55+s*.35;for(let y=0;y<Xo;y++){const A=this.rainDrops[y];if(y>=f){x[y*6+1]=-999,x[y*6+4]=-999;continue}A.y-=A.speed*t,A.x+=p*t,A.z+=_*t,A.y<-.6&&(A.y=11.5+Math.random()*4,A.x=this.center.x+(Math.random()-.5)*this.spanX*2,A.z=this.center.z+(Math.random()-.5)*this.spanZ*2);const C=y*6;x[C]=A.x,x[C+1]=A.y,x[C+2]=A.z,x[C+3]=A.x-p*.04,x[C+4]=A.y+v,x[C+5]=A.z-_*.04}if(m.needsUpdate=!0,this.rainSplashAcc+=t*s,this.rainSplashAcc>.22&&this.course){this.rainSplashAcc=0;const y=this.center.x+(Math.random()-.5)*this.spanX*.9,A=this.center.z+(Math.random()-.5)*this.spanZ*.9,C=yn(this.course,y,2.5,A);C&&((a=(r=this.cb).onRainDrop)==null||a.call(r,new I(y,C.y+.02,A)))}}if(o.mph>.5){const m=Math.atan2(o.x,o.z),x=-o.z,f=o.x,p=Math.max(this.spanX,this.spanZ)*1.65,_=.16+o.mph/15*.42,v=Math.min(.52,.16+o.mph/15*.34);for(const y of this.windStreaks){y.progress+=t*_*y.speedMul,y.progress>1&&(y.progress-=1,y.lateral=(Math.random()-.5)*Math.min(this.spanX,this.spanZ)*1.4,y.height=.55+Math.random()*2.9);const A=(y.progress-.5)*p,C=Math.sin(e*3.2+y.wavePhase)*.22,z=this.center.x+o.x*A+x*(y.lateral+C),P=this.center.z+o.z*A+f*(y.lateral+C),w=y.height+Math.sin(e*2.4+y.wavePhase)*.18;y.mesh.position.set(z,w,P),y.mesh.rotation.y=m;const M=(.65+o.mph/15*.95)*y.lenMul;y.mesh.scale.set(1,1,M),y.mat.opacity=Math.sin(y.progress*Math.PI)*v}}if(this.introStrikePending&&n&&this.weather.lightningSpot){this.introStrikeTimer-=t;const m=1-Math.max(0,this.introStrikeTimer)/mh,x=.55+.45*Math.sin(e*(12+m*20));this.craterOuterMat.opacity=.35+x*.55,this.craterOuterMat.color.set(m>.7?"#ffffff":"#74c0fc"),this.craterGlowMat.opacity=.1+m*.32;const f=1-e*2.4%1;if(this.craterPulse.scale.setScalar(Math.max(.15,f*3.2)),this.craterPulseMat.opacity=f*.9,this.introStrikeTimer<=0){this.introStrikePending=!1,this.introChargeActive=!1,this.craterActive=!0,this.scorchDisc.visible=!0,this.craterGroup.visible=!0;const p=this.weather.lightningSpot,_=new I(p.x,p.y,p.z);this.fireBoltAt(_),(l=(c=this.cb).onIntroLightningStrike)==null||l.call(c,_)}}if(this.craterActive&&this.weather.lightningSpot){const m=.55+.45*Math.sin(e*7.5);this.craterOuterMat.opacity=.55+m*.4,this.craterOuterMat.color.set(m>.8?"#e7f5ff":"#74c0fc"),this.craterGlowMat.opacity=.14+m*.18;const x=e*.95%1;if(this.craterPulse.scale.setScalar(.25+x*2.85),this.craterPulseMat.opacity=(1-x)*.75,this.craterSparkAcc+=t,this.craterSparkAcc>.48){this.craterSparkAcc=0;const f=this.weather.lightningSpot,p=Math.random()*Math.PI*2,_=Math.random()*(f.r??1.2)*.7;(d=(h=this.cb).onCraterSpark)==null||d.call(h,new I(f.x+Math.cos(p)*_,f.y+.08,f.z+Math.sin(p)*_))}}this.weather.lightning&&n&&(this.distantFlashTimer-=t,this.distantFlashTimer<=0&&this.boltTimer<=0&&(this.distantFlashTimer=6.5+Math.random()*6.5,this.flashIntensity=Math.max(this.flashIntensity,.44),(g=(u=this.cb).onDistantThunder)==null||g.call(u)))}getState(){return{timeOfDay:this.weather.timeOfDay,condition:this.weather.condition,label:this.weather.label,rain:this.weather.rain,lightning:this.weather.lightning,lightningSpot:this.weather.lightningSpot?{...this.weather.lightningSpot}:null,craterActive:this.craterActive,wind:{...this.weather.wind}}}}const gu="finger_golf_pirate_18_v1";function jy(){try{const i=localStorage.getItem(gu);if(i)return JSON.parse(i)}catch{}return{bestRound:null,bestHoles:{}}}function no(i){try{localStorage.setItem(gu,JSON.stringify(i))}catch{}}function fo(i){return i===0?"E":i>0?`+${i}`:`${i}`}function Qy(i,t){if(i===1)return"HOLE IN ONE!";const e=i-t;return e<=-3?"ALBATROSS!":e===-2?"EAGLE!":e===-1?"BIRDIE!":e===0?"PAR":e===1?"BOGEY":e===2?"DOUBLE BOGEY":`+${e} FINISH`}const Nc=document.getElementById("game-canvas"),xu=document.getElementById("hud"),uc=document.getElementById("slowmo-vignette"),t1=document.getElementById("lightning-flash"),Fs=document.getElementById("weather-pill"),e1=document.getElementById("wp-icon"),n1=document.getElementById("wp-label"),qo=document.getElementById("wp-tags"),i1=document.getElementById("wp-wind-box"),yu=document.getElementById("wind-arrow"),s1=document.getElementById("wp-wind-mph"),o1=document.getElementById("hud-hole-num"),r1=document.getElementById("hud-hole-name"),a1=document.getElementById("hud-par"),c1=document.getElementById("hud-total"),l1=document.getElementById("hud-strokes"),ns=document.getElementById("toast"),gh=document.getElementById("power-meter"),Yo=document.getElementById("power-tier"),xh=document.getElementById("power-pct"),yh=document.getElementById("power-fill"),rs=document.getElementById("bottom-hint"),pa=document.getElementById("hint-text"),vu=document.getElementById("title-screen"),nr=document.getElementById("btn-continue"),Hs=document.getElementById("btn-play"),ma=document.getElementById("best-score-banner"),wr=document.getElementById("hole-complete"),h1=document.getElementById("complete-kicker"),u1=document.getElementById("complete-verdict"),d1=document.getElementById("complete-strokes"),f1=document.getElementById("complete-par"),p1=document.getElementById("complete-total"),_u=document.getElementById("btn-next-hole"),Ln=document.getElementById("holes-modal"),vh=document.getElementById("hole-grid"),m1=document.getElementById("sc-par"),g1=document.getElementById("sc-total"),Fc=document.getElementById("round-complete"),x1=document.getElementById("round-title"),y1=document.getElementById("round-strokes"),v1=document.getElementById("round-vspar"),_1=document.getElementById("round-best"),M1=document.getElementById("round-breakdown"),_h=document.getElementById("btn-camera"),w1=document.getElementById("icon-sound-on"),S1=document.getElementById("icon-sound-off"),Oc=document.getElementById("curve-dock");document.getElementById("curve-controls");const kn=document.getElementById("curve-slider"),is=document.getElementById("curve-readout"),b1=document.getElementById("btn-spin-left"),T1=document.getElementById("btn-spin-right"),Bc=document.getElementById("ball-inventory"),E1=document.getElementById("ball-inventory-drawer"),Ws=document.getElementById("btn-ball-inventory"),A1=document.getElementById("btn-close-inventory"),Os=document.getElementById("inv-toggle-orb"),Bs=document.getElementById("inv-toggle-label"),ks=document.getElementById("inv-toggle-sub"),Mh=document.getElementById("inv-count-badge"),C1=document.getElementById("inv-empty-state"),Mu=document.getElementById("btn-ball-curve"),z1=document.getElementById("status-ball-curve"),wu=document.getElementById("btn-ball-cannon"),R1=document.getElementById("status-ball-cannon"),Su=document.getElementById("btn-ball-magic"),P1=document.getElementById("status-ball-magic"),bu=document.getElementById("btn-ball-wing"),L1=document.getElementById("status-ball-wing"),po=document.getElementById("unlock-modal"),Sr=document.getElementById("pause-modal"),I1=document.getElementById("unlock-orb"),Zo=document.getElementById("unlock-title"),Ko=document.getElementById("unlock-summary"),dc=document.getElementById("btn-unlock-equip"),fc=document.getElementById("btn-unlock-save"),ii=new qx({canvas:Nc,antialias:!0,powerPreference:"high-performance"});ii.setPixelRatio(Math.min(window.devicePixelRatio,2));ii.setSize(window.innerWidth,window.innerHeight);ii.shadowMap.enabled=!0;ii.shadowMap.type=Th;ii.toneMapping=Ah;ii.toneMappingExposure=1.08;const Ue=new Mf;Ue.fog=new Ac("#b2e0e8",52,145);const ds=new dn(42,window.innerWidth/window.innerHeight,.1,240),Xs=oy(Ue),hr=ty();Ue.add(hr);const kc=gy();Ue.add(kc);const Kn=ny(),qt=new Ky(Ue),Ft=new Zy,rn=new D(new we(wt,32,24),Kn.ball);rn.castShadow=!0;rn.receiveShadow=!0;Ue.add(rn);const gi=new Mt,Gc=new D(new Vt(.024,.03,.17,7),new dt({color:"#c49d68",roughness:.9}));Gc.position.set(.02,wt+.06,0);Gc.rotation.z=-.28;gi.add(Gc);const io=new D(new _n(.068,0),new jt({color:"#ff922b"}));io.position.set(.055,wt+.16,0);gi.add(io);const Vc=new D(new _n(.038,0),new jt({color:"#fff3b0"}));Vc.position.copy(io.position);gi.add(Vc);gi.visible=!1;Ue.add(gi);const Tu=new jt({color:"#4cc9f0",transparent:!0,opacity:.85}),Li=new D(new Me(wt*1.48,.024,8,28),Tu);Li.visible=!1;Ue.add(Li);const fs=new Mt,pc=new D(new Me(wt*1.52,.022,8,28),new jt({color:"#34d399",transparent:!0,opacity:.88})),ur=new D(new Me(wt*1.32,.018,8,24),new jt({color:"#fde047",transparent:!0,opacity:.85}));ur.rotation.x=Math.PI*.5;fs.add(pc,ur);fs.visible=!1;Ue.add(fs);const $n=new Mt,Eu=new dt({color:"#f8fafc",emissive:"#7dd3fc",emissiveIntensity:.45,roughness:.25,side:de}),mo=new Ts;mo.moveTo(0,0);mo.quadraticCurveTo(.14,.16,.3,.1);mo.quadraticCurveTo(.24,-.02,.12,-.06);mo.closePath();const Au=new Lc(mo),br=new Mt;br.position.set(-wt*.85,.03,0);const Cu=new D(Au,Eu);Cu.scale.x=-1;br.add(Cu);$n.add(br);const Tr=new Mt;Tr.position.set(wt*.85,.03,0);const D1=new D(Au,Eu);Tr.add(D1);$n.add(Tr);$n.visible=!1;Ue.add($n);const Ii=new D(new Me(wt*1.44,.032,8,24),new jt({color:"#ff7b29",transparent:!0,opacity:.9}));Ii.visible=!1;Ue.add(Ii);const Di=new D(new Me(wt*1.46,.028,8,24),new jt({color:"#74c0fc",transparent:!0,opacity:.92}));Di.visible=!1;Ue.add(Di);const Ui=new D(new Pn(wt*2.7,wt*2.7),new jt({map:Kn.shadowTex,transparent:!0,opacity:.72,depthWrite:!1}));Ui.rotation.x=-Math.PI/2;Ue.add(Ui);const mc=26,an=[],Hc=new Ge,ir=new Float32Array(mc*3);Hc.setAttribute("position",new vn(ir,3));const qs=new zc({color:"#fff6cc",transparent:!0,opacity:.65}),dr=new Jh(Hc,qs);dr.frustumCulled=!1;Ue.add(dr);let Pe=jy(),ce="title",Le=0,It=Re[0],Ot=null,qe=0,en=new Array(Re.length).fill(null),go=!1,wh=null,ga=0,xa=0,ya=0,va=0,ss=0,re=0,Ze={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},xi={},xe=null,fn=!1,Nn=null,Ke=!1,Ye=!1,Ms=!1,fr=null;const gc=4.6,_a=1.15;let zn=!1,pr=null,Ne=0,so=!1,xc=new Set;const Lt={yaw:.25,pitch:.72,distance:14,targetYaw:.25,targetPitch:.72,targetDistance:14,targetLook:new I,currentLook:new I};function mr(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.85?1+(.85-i)*.95:1}function Er(i,t=!1){const e=mr();Lt.targetYaw=i.camera.yaw,Lt.targetPitch=i.camera.pitch,Lt.targetDistance=i.camera.distance*e,Lt.targetLook.set(i.camera.target[0],i.camera.target[1],i.camera.target[2]),t&&(Lt.yaw=Lt.targetYaw,Lt.pitch=Lt.targetPitch,Lt.distance=Lt.targetDistance,Lt.currentLook.copy(Lt.targetLook))}function U1(i,t=1500,e="danger"){ns.textContent=i,ns.classList.toggle("toast-info",e==="info"),ns.classList.toggle("toast-gold",e==="gold"),ns.classList.toggle("toast-lightning",e==="lightning"),ns.classList.remove("hidden"),clearTimeout(wh),wh=setTimeout(()=>ns.classList.add("hidden"),t)}function Mn(){if(ce!=="playing"||Ye||ee.isAiming){rs.classList.add("hidden");return}if(Ne>0){pa.textContent="Tap anywhere to skip",rs.classList.remove("hidden");return}if(ee.lookMode){pa.textContent="Drag to orbit",rs.classList.remove("hidden");return}if(!go){pa.textContent="Pull back to aim • Release to shoot",rs.classList.remove("hidden");return}rs.classList.add("hidden")}function zu(){Ne<=0||(Qn.completeIntroStrikeImmediately(),Ne=0,so=!0,Er(It,!1),Mn(),ze(),requestAnimationFrame(()=>{ce==="playing"&&!Ye&&!Ke&&!zn&&Ne<=0&&Ln.classList.contains("hidden")&&(ee.enabled=!0)}))}function Ar(){var s,o;const i=It==null?void 0:It.weather,t=!!i&&(i.rain>0||((s=i.wind)==null?void 0:s.mph)>0||i.lightning||i.lightningSpot||i.sheltered);if(ce!=="playing"||!t){Fs.classList.add("hidden");return}Fs.classList.remove("hidden"),Fs.classList.toggle("is-storm",!!(i.lightning||i.lightningSpot)),Fs.classList.toggle("is-rain",!i.lightning&&!i.lightningSpot&&i.rain>0),Fs.classList.toggle("is-moonlit",i.timeOfDay==="moonlit"||i.timeOfDay==="tempest"),e1.textContent=i.icon||"☀️",n1.textContent=i.label||"Sunlit Cove";const e=[];i.sheltered?e.push("FALLING DEBRIS"):(i.rain>0&&e.push("SLIPPERY"),i.lightningSpot?e.push("⚡ STRIKE ZONE"):i.lightning&&e.push("STORM")),qo.textContent=e.join(" · "),qo.classList.toggle("hidden",e.length===0),qo.classList.toggle("danger",!!(i.lightningSpot||i.sheltered)),qo.classList.toggle("warn",!i.lightningSpot&&!i.sheltered&&(i.rain>0||i.lightning));const n=((o=i.wind)==null?void 0:o.mph)||0;i1.classList.toggle("hidden",n<=0),n>0&&(s1.textContent=`${n} MPH`,yu.style.opacity="1")}function Ru(){var h;const i=(at==null?void 0:at.windOverride)||((h=It==null?void 0:It.weather)==null?void 0:h.wind);if(!i||!i.mph)return;const t=Math.sin(Lt.yaw),e=Math.cos(Lt.yaw),n=-t,s=-e,o=e,r=-t,a=i.x*o+i.z*r,c=i.x*n+i.z*s,l=Math.atan2(a,c)*180/Math.PI;yu.style.transform=`rotate(${l.toFixed(1)}deg)`}const Qn=new Jy(Ue,{onRainDrop(i){qt.emitRainRipple(i)},onCraterSpark(i){qt.emitSpinSparkle(i,-1)},onDistantThunder(){ce==="playing"&&Ft.playThunder(!1)},onIntroLightningStrike(i){qt.emitLightningStrike(i,!1),ce==="playing"&&(Ft.playThunder(!0),re=.34)},onLightningBallZap(i){qt.emitLightningStrike(i,!0),ce==="playing"&&at.state!=="sunk"&&!zn&&(zn=!0,ee.cancelAim(),ee.enabled=!1,Ft.playLightningZap(),re=.44,an.length=0,clearTimeout(pr),pr=setTimeout(()=>{zn=!1,ce==="playing"&&(Cr(Le,!1),ee.enabled=!0)},1150))}});function Wc(i){return xi[i]||(xi[i]=new Set),xi[i]}function Xc(){Ze={curve:"locked",cannon:"locked",magic:"locked",wing:"locked"},xi={},xe=null,fn=!1,Nn=null,Ke=!1,Ms=!1,fr=null,ee.ballMode="standard",ee.curveSpinNormalized=.6,kn.value="60",As(),po.classList.add("hidden"),ze()}function As(){const i=Number(kn.value);ee.curveSpinNormalized=i/100,i===0?(is.textContent="STRAIGHT · 0%",is.style.color="#e2e8f0"):i<0?(is.textContent=`↺ HOOK ${Math.abs(i)}%`,is.style.color="#4cc9f0"):(is.textContent=`SLICE ↻ ${i}%`,is.style.color="#e0aaff")}function Cs(i){return Ze[i]==="ready"||Ze[i]==="active"}function Pu(){for(const i of["curve","cannon","magic","wing"])Ze[i]==="active"&&(Ze[i]="used",xe===i&&(xe=null,ee.ballMode="standard"))}function zs(i,{silent:t=!1}={}){i!==null&&!Cs(i)||(xe=i,fn=!1,ee.ballMode=xe||"standard",xe==="curve"&&(Math.abs(Number(kn.value))<10&&(kn.value="60"),As()),t||Ft.playBallEquip(xe||"standard"),ze(),Mn())}function ze(){const i=ce==="playing"&&!Ye&&!Ke&&!ee.isAiming;Bc.classList.toggle("hidden",!i),i||(fn=!1),E1.classList.toggle("hidden",!i||!fn);const t=Object.values(Ze).filter(r=>r==="ready"||r==="active").length;Mh.textContent=String(t),Mh.classList.toggle("hidden",t===0),Ws.classList.toggle("armed-curve",xe==="curve"),Ws.classList.toggle("armed-cannon",xe==="cannon"),Ws.classList.toggle("armed-magic",xe==="magic"),Ws.classList.toggle("armed-wing",xe==="wing");const e=xe&&Ze[xe]==="active"?"THIS HOLE":"ARMED";xe==="curve"?(Os.className="sp-orb sp-orb-curve",Bs.textContent="CURVE",ks.textContent=e):xe==="cannon"?(Os.className="sp-orb sp-orb-cannon",Bs.textContent="CANNON",ks.textContent=e):xe==="magic"?(Os.className="sp-orb sp-orb-magic",Bs.textContent="MAGIC",ks.textContent=e):xe==="wing"?(Os.className="sp-orb sp-orb-wing",Bs.textContent="WING",ks.textContent=e):(Os.className="sp-orb sp-orb-bag",Bs.textContent="BALLS",ks.textContent=t>0?`${t} READY`:"INVENTORY");const n=[{key:"curve",btn:Mu,badge:z1},{key:"cannon",btn:wu,badge:R1},{key:"magic",btn:Su,badge:P1},{key:"wing",btn:bu,badge:L1}];let s=0;for(const{key:r,btn:a,badge:c}of n){const l=Ze[r],h=l==="locked",d=l==="used",u=l==="active",g=l==="ready"||u,m=xe===r&&g;a.classList.toggle("hidden",h),h||s++,a.classList.toggle("used",d),a.classList.toggle("ready",g&&!m),a.classList.toggle("armed",m),a.disabled=!g,c.textContent=d?"USED":m?u?"THIS HOLE":"ARMED":u?"THIS HOLE":"1 HOLE"}C1.classList.toggle("hidden",s>0);const o=i&&!fn&&xe==="curve"&&at.state==="ready";Oc.classList.toggle("hidden",!o)}function Lu(i,t=!1){Ke=!0,fn=!1,fr=i,ee.cancelAim(),ee.enabled=!1,I1.className=`unlock-orb ${i}`,i==="curve"?(Zo.textContent="CURVE BALL",Ko.textContent="Slide the Hook / Slice bar to bend your shot around corners, bumpers, and hazards."):i==="magic"?(Zo.textContent="MAGIC BALL",Ko.textContent="Defies wind, rain, and lightning while auto-triggering nearby braziers, switches, and seals."):i==="wing"?(Zo.textContent="WING BALL",Ko.textContent="Flies over water and gaps without falling in — and still drops cleanly into the cup."):(Zo.textContent="CANNON BALL",Ko.textContent="Blasts straight through bumpers, cracked walls, windmills, gates, anchors, and sand."),t?(dc.textContent="CONTINUE",fc.classList.add("hidden")):(dc.textContent="EQUIP",fc.classList.remove("hidden")),ze(),po.classList.remove("hidden")}function Iu(i){const t=fr;if(Ke=!1,fr=null,po.classList.add("hidden"),Ms){Ms=!1,Nu();return}ce==="playing"&&(ee.enabled=!0,i&&t&&Ze[t]==="ready"?zs(t):ze())}function Ma(){if(Nn&&ce==="playing"){const i=Nn;return Nn=null,Lu(i,!1),!0}return!1}function N1(){const i=It==null?void 0:It.fallingObstacles;if(!i||i.length===0)return;let t=-1;for(let r=0;r<i.length;r++){if(xc.has(r))continue;const a=i[r],c=a.kind==="beam"?(a.x1+a.x2)*.5:a.x,l=a.kind==="beam"?(a.z1+a.z2)*.5:a.z,h=a.kind==="beam"?1.8:1.45;if(Math.hypot(at.pos.x-c,at.pos.z-l)>=h){t=r;break}}if(t===-1)return;xc.add(t);const e=i[t],n=e.kind==="beam"?(e.x1+e.x2)*.5:e.x,s=e.kind==="beam"?(e.z1+e.z2)*.5:e.z,o=new I(n,(e.y??0)+.25,s);Ot==null||Ot.dropFallingObstacle(t,()=>{at.activateFallingObstacle(t),Ft.playWreckageCrash(),qt.emitWreckageCrash(o),re=Math.max(re,.24)})}const at=new My({onWallHit(i,t,e){Ft.playWallBounce(i,t),i>4.5&&(re=Math.min(.18,i*.012)),t&&qt.emitBumper(e)},onBumperHit(i,t,e){Ot==null||Ot.pulseBumper(i),Ft.playBumper(t),qt.emitBumper(e),re=Math.min(.24,.08+t*.14)},onChestHit(i,t,e){if(Wc(It.id).add(i),Ot==null||Ot.openChest(i),qt.emitTreasureOpen(e,t.item),t.item==="empty"){Ft.playEmptyChest();return}Ft.playTreasureOpen(),re=.16,Ze[t.item]==="locked"&&(Ze[t.item]="ready",Nn=t.item),ze(),ro(Le)},onChestDropped(i,t){Ot==null||Ot.dropChest(i),Ft.playZeldaSecret(),qt.emitPuzzleBurst(new I(t.x,(t.y??0)+.35,t.z),"#fde047"),re=Math.max(re,.16)},onGemCollect(i,t,e,n,s){Ot==null||Ot.collectGem(i),qt.emitGemCollect(e,t.color),Ft.playGemCollect(n,s)},onCupRevealed(i){Ot==null||Ot.revealCup(),qt.emitCupReveal(i),Ft.playCupReveal(),Ft.playZeldaSecret(),re=Math.max(re,.22)},onPuzzleNode(i,t,e,n){var s;(s=Ot==null?void 0:Ot.puzzleVis)==null||s.activateNode(i,n),n.type==="floorSwitch"?(Ft.playSwitchClick(),qt.emitPuzzleBurst(e,"#fde047")):n.type==="fuseKeg"?(Ft.playCannonSmash(),qt.emitCannonSmash(e),re=Math.max(re,.34)):n.type==="brazier"?(Ft.playBrazierLight(),qt.emitPuzzleBurst(e,"#ff922b")):n.type==="eyeSwitch"?(Ft.playSwitchClick(),qt.emitPuzzleBurst(e,"#34d399")):n.type==="windVane"?(Ft.playWindShift(),qt.emitPuzzleBurst(e,"#38bdf8"),n.newWind&&(Qn.setWindOverride(n.newWind),Ru())):n.type==="stormConduit"?(Ft.playLightningZap(),qt.emitLightningStrike(e,!1),re=Math.max(re,.28)):n.type==="cursedSeal"&&(Ft.playSealBreak(),qt.emitPuzzleBurst(e,"#2dd4bf"),re=Math.max(re,.2))},onCrystalToggle(i,t,e){Ot==null||Ot.setCrystalState(i),Ft.playCrystalToggle(i==="red"),qt.emitPuzzleBurst(e,i==="red"?"#f43f5e":"#38bdf8")},onBellRing(i,t,e,n,s){var o,r;e?((o=Ot==null?void 0:Ot.puzzleVis)==null||o.activateNode(i),Ft.playBellNote(t.order),qt.emitPuzzleBurst(s,"#fde047")):((r=Ot==null?void 0:Ot.puzzleVis)==null||r.resetBells(t.group),Ft.playBellWrong())},onBallElement(i,t){i==="fire"?(Ft.playBrazierLight(),qt.emitFireTrail(t)):i==="electric"&&(Ft.playLightningCharge(),qt.emitElectricTrail(t))},onPuzzleSolved(i,t){var e,n,s;if(Ft.playZeldaSecret(),(e=Ot==null?void 0:Ot.puzzleVis)==null||e.markSolved(),i.openGateIds){for(const o of i.openGateIds)(n=Ot==null?void 0:Ot.puzzleVis)==null||n.openGate(o);i.wallShatter?(Ft.playCannonSmash(),qt.emitWallShatter(t),re=Math.max(re,.36)):(qt.emitPuzzleBurst(t,"#fde047"),re=Math.max(re,.18))}if(i.freezeMoverIndices)for(const o of i.freezeMoverIndices)Ot==null||Ot.freezeMover(o);if(i.unsealCup){(s=Ot==null?void 0:Ot.puzzleVis)==null||s.unsealCup();const o=It.cup;qt.emitCupReveal(new I(o.x,o.y+.2,o.z)),re=Math.max(re,.25)}i.clearLightning&&Qn.clearLightningCrater()},onCannonSmash(i,t,e){i==="bumper"?Ot==null||Ot.smashBumper(t):i==="falling"?Ot==null||Ot.smashFallingObstacle(t):Ot==null||Ot.smashMover(t),Ft.playCannonSmash(),qt.emitCannonSmash(e),re=.34},onGroundBounce(i,t,e){t==="sand"&&qt.emitSand(e),Ft.playWallBounce(i*5.5,!1)},onCupRim(i){Ft.playCupRim(i)},onSlowMoChange(i){uc.classList.toggle("hidden",!i),Ft.setSlowMo(i)},onPirateKnocked(i,t){Ft.playPirateBonk(),qt.emitBumper(t),re=Math.max(re,.1)},onPirateThrow(i,t){Ft.playPirateThrow(),qt.emitBumper(t),ee.cancelAim(),an.length=0,re=Math.max(re,.12)},onHazard(i,t){qe+=1,oo(),Ft.playSplash(),i==="water"&&qt.emitSplash(t)},onMechanismStuck(i,t){Ft.playMechanismReset(),qt.emitReset(i),qt.emitReset(t),an.length=0,ee.cancelAim(),Ma()||ze()},onRecovered(){an.length=0,Ma()||ze()},onBallStopped(i="standard"){var t;if(an.length=0,Qn.isBallInLightningZone(at.pos)&&ce==="playing"&&!zn)if(i==="magic")Ft.playMagicShimmer(),qt.emitTreasureOpen(at.pos,"magic");else{Qn.strikeBall(at.pos);return}ce==="playing"&&((t=It.fallingObstacles)==null?void 0:t.length)>0&&N1(),Ma()||ze()},onHoleSunk(){Pu();const i=qe===1,t=qe<It.par;Ft.playHoleSunk(i,t),Ft.setSlowMo(!1),uc.classList.add("hidden"),qt.emitConfetti(new I(It.cup.x,It.cup.y+.35,It.cup.z),i),en[Le]=qe;const e=Pe.bestHoles[It.id];(!e||qe<e)&&(Pe.bestHoles[It.id]=qe,no(Pe)),oo();const n=Le<Re.length-1?Le+1:Le;ro(n),setTimeout(()=>{if(ce==="playing")if(Nn){const s=Nn;Nn=null,Ms=!0,Lu(s,!0)}else Nu()},950)}}),ee=new Yy(Nc,ds,Ue,{onSwingStart(){Ft.unlock(),fn&&(fn=!1,ze())},onPowerTick(){Ft.vibrate(6)},onAimUpdate({active:i,cancelled:t,power01:e,mph:n,spinY:s=0,ballMode:o="standard"}){if(!i){gh.classList.add("hidden"),Mn(),ze();return}if(rs.classList.add("hidden"),Bc.classList.add("hidden"),Oc.classList.add("hidden"),gh.classList.remove("hidden"),t){Yo.textContent="PULL BACK · RELEASE TO CANCEL",Yo.style.color="#cbd5e1",xh.textContent="0%",yh.style.width="0%";return}const r=Math.round(e*100);let a="SOFT PUTT",c="#63e6be";o==="cannon"?(a="CANNON BLAST",c="#ff6b35"):o==="magic"?(a="✨ MAGIC SHOT",c="#34d399"):o==="wing"?(a="🪽 WING SHOT",c="#7dd3fc"):o==="curve"?(a=s<-.1?"↺ HOOK CURVE":s>.1?"↻ SLICE CURVE":"CURVE BALL",c=s<-.1?"#4cc9f0":"#c77dff"):e>.8?(a="MAX POWER!",c="#ff7b54"):e>.5?(a="CRISP DRIVE",c="#ffd43b"):e>.25&&(a="SMOOTH APPROACH",c="#a9e34b"),Yo.textContent=`${a} · ${n} MPH`,Yo.style.color=c,xh.textContent=`${r}%`,yh.style.width=`${r}%`},onOrbit(i,t){Lt.targetYaw-=i,Lt.targetPitch=rc.clamp(Lt.targetPitch+t,.28,1.38)},onZoom(i){Lt.targetDistance=rc.clamp(Lt.targetDistance+i,6.5,28)},onStrike({vx:i,vz:t,speed:e,power01:n,spinY:s,hopVy:o,ballType:r="standard"}){if(ce!=="playing"||!at.strike(i,t,s,o,qe+1,r))return;qe+=1,go=!0,ee.showTutorialGhost=!1,(r==="curve"||r==="cannon"||r==="magic"||r==="wing")&&(Ze[r]="active",fn=!1),oo(),ro(Le),ze(),Mn();const a=Math.abs(s)>.25;r==="cannon"?(Ft.playCannonStrike(n),qt.emitCannonSmash(at.pos),re=Math.min(.28,.14+n*.14),qs.color.set("#ff6b35")):r==="magic"?(Ft.playStrike(n,!1),Ft.playMagicShimmer(),qt.emitTreasureOpen(at.pos,"magic"),re=Math.min(.16,n*.12),qs.color.set("#34d399")):r==="wing"?(Ft.playStrike(n,!1),Ft.playMagicShimmer(),qt.emitSpinSparkle(at.pos,-1),re=Math.min(.14,n*.1),qs.color.set("#7dd3fc")):(Ft.playStrike(n,a),qt.emitStrike(at.pos,n,a),re=Math.min(.16,n*.14),qs.color.set(r==="curve"?s<-.1?"#4cc9f0":"#d094ff":n>.65?"#ff9f68":"#fff7d6")),an.length=0}});function qc(){let i=0,t=0;for(let e=0;e<Re.length;e++)en[e]!==null&&(i+=en[e],t+=Re[e].par);return{playedStrokes:i,playedPar:t,diff:i-t}}function oo(){o1.textContent=`${It.id}/${Re.length}`,r1.textContent=It.name,a1.textContent=It.par,l1.textContent=qe;const{diff:i}=qc();c1.textContent=fo(i)}function F1(){const i={};for(const[t,e]of Object.entries(xi))e&&e.size>0&&(i[t]=Array.from(e));return i}function ro(i=null){if(en.every(o=>o!==null)){Pe.inProgress=null,no(Pe),gr();return}const e=i!==null?i:Le,n=en.some(o=>o!==null),s=Object.values(xi).some(o=>o&&o.size>0);!n&&e===0&&!s&&qe===0||(Pe.inProgress={currentHoleIdx:Math.max(0,Math.min(Re.length-1,e)),roundScores:[...en],specialBalls:{...Ze},armedBall:xe,openedChestsByHole:F1(),hasStartedPlaying:go},no(Pe),gr())}function Yc(){Pe.inProgress=null,no(Pe),gr()}function O1(){var t,e,n,s;const i=Pe.inProgress;if(!i||!Array.isArray(i.roundScores)||i.roundScores.length!==Re.length)return!1;if(en=i.roundScores.map(o=>typeof o=="number"?o:null),Ze={curve:((t=i.specialBalls)==null?void 0:t.curve)||"locked",cannon:((e=i.specialBalls)==null?void 0:e.cannon)||"locked",magic:((n=i.specialBalls)==null?void 0:n.magic)||"locked",wing:((s=i.specialBalls)==null?void 0:s.wing)||"locked"},xi={},i.openedChestsByHole&&typeof i.openedChestsByHole=="object")for(const[o,r]of Object.entries(i.openedChestsByHole))Array.isArray(r)&&(xi[o]=new Set(r));return xe=i.armedBall&&Cs(i.armedBall)?i.armedBall:null,ee.ballMode=xe||"standard",go=!!i.hasStartedPlaying,Le=Math.max(0,Math.min(Re.length-1,Number(i.currentHoleIdx)||0)),!0}function gr(){const i=Pe.inProgress;if(i&&Array.isArray(i.roundScores)){const t=Math.max(1,Math.min(Re.length,(Number(i.currentHoleIdx)||0)+1));nr.textContent=`CONTINUE · HOLE ${t}`,nr.classList.remove("hidden"),Hs.textContent="NEW ROUND",Hs.className="secondary-btn"}else nr.classList.add("hidden"),Hs.textContent="PLAY 18 HOLES",Hs.className="primary-btn"}function Du(){if(Pe.bestRound!==null){const i=Pe.bestRound-Mr;ma.textContent=`Personal Best 18-Hole Voyage: ${Pe.bestRound} (${fo(i)})`,ma.classList.remove("hidden")}else ma.classList.add("hidden")}function Cr(i,t=!1){var n,s,o,r;i!==Le&&Pu(),Le=i,It=Re[i],qe=0,Nn=null,Ms=!1,zn=!1,Ne=0,so=!1,xc=new Set,clearTimeout(pr),ee.cancelAim(),ry(Ue,ii,Xs,hr,kc,Kn,It.weather),Qn.loadCourse(It),Ft.setWeatherAmbience(((n=It.weather)==null?void 0:n.rain)||0,((o=(s=It.weather)==null?void 0:s.wind)==null?void 0:o.mph)||0),Ot&&Ue.remove(Ot.root),qt.clear();const e=Wc(It.id);Ot=Wy(It,Kn,e),Ue.add(Ot.root),at.loadCourse(It,e),an.length=0,Er(It,t),ce==="playing"&&((r=It.weather)!=null&&r.lightningSpot)&&(Lt.currentLook.set(It.tee.x,It.tee.y+.2,It.tee.z),Lt.targetLook.copy(Lt.currentLook),Lt.yaw=It.camera.yaw,Lt.targetYaw=It.camera.yaw,Lt.pitch=.58,Lt.targetPitch=.58,Lt.distance=15.5*mr(),Lt.targetDistance=Lt.distance,Ne=gc,so=!1,ee.enabled=!1,Ft.playLightningCharge()),ee.showTutorialGhost=!go&&i===0,oo(),ze(),Ar(),Mn()}function ni(i=0){Ft.unlock(),vu.classList.add("hidden"),Sr.classList.add("hidden"),wr.classList.add("hidden"),Ln.classList.add("hidden"),Fc.classList.add("hidden"),po.classList.add("hidden"),Ke=!1,Ye=!1,xu.classList.remove("hidden"),ce="playing",ee.enabled=!0,Cr(i,!1),ro(i)}function Uu(){ce!=="playing"||Ye||(Ye=!0,ee.cancelAim(),ee.enabled=!1,Ft.updateRolling(0,"green"),Sr.classList.remove("hidden"),ze(),Mn())}function Zc(){Ye&&(Ye=!1,Sr.classList.add("hidden"),ce==="playing"&&!Ke&&Ne<=0&&Ln.classList.contains("hidden")&&(ee.enabled=!0),ze(),Mn())}function B1(){ro(Le),Ye=!1,Ke=!1,Nn=null,Ms=!1,zn=!1,Ne=0,clearTimeout(pr),ce="title",ee.cancelAim(),ee.enabled=!1,Ft.updateRolling(0,"green"),Ft.setWeatherAmbience(0,0),Sr.classList.add("hidden"),xu.classList.add("hidden"),wr.classList.add("hidden"),Ln.classList.add("hidden"),Fc.classList.add("hidden"),po.classList.add("hidden"),uc.classList.add("hidden"),vu.classList.remove("hidden"),ze(),Ar(),Mn()}function Nu(){ce="holeComplete",ee.enabled=!1,ze(),Ar(),Mn();const i=Le===Re.length-1,t=en.every(n=>n!==null);h1.textContent=`HOLE ${It.id} COMPLETE`,u1.textContent=Qy(qe,It.par),d1.textContent=qe,f1.textContent=It.par;const{diff:e}=qc();p1.textContent=fo(e),_u.textContent=i&&t?"VIEW SCORECARD →":i?"FINISH ROUND →":"NEXT HOLE →",wr.classList.remove("hidden")}function k1(){ce="roundComplete",ee.enabled=!1,wr.classList.add("hidden"),ze(),Ar(),Mn();const i=en.reduce((n,s)=>n+(s??0),0),t=i-Mr;en.every(n=>n!==null)&&(Pe.bestRound===null||i<Pe.bestRound)&&(Pe.bestRound=i,no(Pe),Du()),x1.textContent=t<=-4?"PIRATE KING!":t<=0?"CAPTAIN UNDER PAR!":"VOYAGE COMPLETE!",y1.textContent=i,v1.textContent=fo(t),_1.textContent=Pe.bestRound??i,M1.innerHTML=Re.map((n,s)=>{const o=en[s],r=o===null?"—":`${o} (Par ${n.par})`;return`<div class="rb-item"><div>Hole ${n.id}</div><strong>${r}</strong></div>`}).join(""),Fc.classList.remove("hidden")}function Fu(){m1.textContent=Mr;const{diff:i}=qc();g1.textContent=fo(i);const t=(e,n)=>{var d;const s=en[n],o=Pe.bestHoles[e.id],r=s!==null?`Scored <strong>${s}</strong>`:o?`Best <strong>${o}</strong> · Par ${e.par}`:`Par <strong>${e.par}</strong>`,a=Wc(e.id),l=e.chests&&e.chests.some((u,g)=>!a.has(g))?'<span class="ht-loot">★ TREASURE CHEST</span>':"",h=((d=e.weather)==null?void 0:d.icon)||"☀️";return`
      <button class="hole-tile ${n===Le?"current":""}" data-hole="${n}">
        <span class="ht-num">HOLE ${e.id} · ${h}</span>
        <span class="ht-name">${e.name}</span>
        <span class="ht-score">${r}</span>
        ${l}
      </button>
    `};vh.innerHTML=`<div class="hole-section-label">FRONT 9 · BUCCANEER'S HARBOR</div>`+Re.slice(0,9).map((e,n)=>t(e,n)).join("")+'<div class="hole-section-label">BACK 9 · SKULL REEF &amp; FORTRESS</div>'+Re.slice(9).map((e,n)=>t(e,n+9)).join(""),vh.querySelectorAll(".hole-tile").forEach(e=>{e.addEventListener("click",()=>{const n=Number(e.dataset.hole);ni(n)})}),ee.cancelAim(),ee.enabled=!1,Ln.classList.remove("hidden")}nr.addEventListener("click",()=>{var t;const i=((t=Pe.inProgress)==null?void 0:t.currentHoleIdx)??Le;ni(i)});Hs.addEventListener("click",()=>{en=new Array(Re.length).fill(null),Xc(),Yc(),ni(0)});document.getElementById("btn-title-holes").addEventListener("click",()=>{Ft.unlock(),Fu()});document.getElementById("btn-holes").addEventListener("click",()=>{Fu()});document.getElementById("btn-close-holes").addEventListener("click",()=>{Ln.classList.add("hidden"),ce==="playing"&&!Ke&&Ne<=0&&(ee.enabled=!0)});document.getElementById("btn-reset-round").addEventListener("click",()=>{en=new Array(Re.length).fill(null),Xc(),Yc(),ni(0)});_u.addEventListener("click",()=>{Le<Re.length-1?ni(Le+1):k1()});document.getElementById("btn-replay-hole").addEventListener("click",()=>{ni(Le)});document.getElementById("btn-play-again").addEventListener("click",()=>{en=new Array(Re.length).fill(null),Xc(),Yc(),ni(0)});Ws.addEventListener("click",()=>{ce!=="playing"||Ke||(Ft.unlock(),fn=!fn,ze())});A1.addEventListener("click",()=>{fn=!1,ze()});Mu.addEventListener("click",()=>{at.state!=="ready"||!Cs("curve")||zs(xe==="curve"?null:"curve")});wu.addEventListener("click",()=>{at.state!=="ready"||!Cs("cannon")||zs(xe==="cannon"?null:"cannon")});Su.addEventListener("click",()=>{at.state!=="ready"||!Cs("magic")||zs(xe==="magic"?null:"magic")});bu.addEventListener("click",()=>{at.state!=="ready"||!Cs("wing")||zs(xe==="wing"?null:"wing")});kn.addEventListener("input",()=>{As()});b1.addEventListener("click",()=>{const i=Number(kn.value);kn.value=String(Math.max(-100,i>0?-65:i-25)),As(),Ft.vibrate(6)});T1.addEventListener("click",()=>{const i=Number(kn.value);kn.value=String(Math.min(100,i<0?65:i+25)),As(),Ft.vibrate(6)});Bc.addEventListener("pointerdown",i=>i.stopPropagation());Oc.addEventListener("pointerdown",i=>i.stopPropagation());dc.addEventListener("click",()=>{Iu(!0)});fc.addEventListener("click",()=>{Iu(!1)});document.getElementById("btn-restart").addEventListener("click",()=>{ce==="playing"&&Cr(Le,!1)});document.getElementById("btn-recenter").addEventListener("click",()=>{Er(It,!1)});_h.addEventListener("click",()=>{ee.lookMode=!ee.lookMode,_h.classList.toggle("active",ee.lookMode),Mn()});document.getElementById("btn-sound").addEventListener("click",()=>{Ft.setMuted(!Ft.muted),w1.classList.toggle("hidden",Ft.muted),S1.classList.toggle("hidden",!Ft.muted)});document.getElementById("btn-pause").addEventListener("click",()=>{Uu()});document.getElementById("btn-resume").addEventListener("click",()=>{Zc()});document.getElementById("btn-reset-ball").addEventListener("click",()=>{if(ce!=="playing")return;const i=at.resetBallManually();i&&(Ft.playMechanismReset(),qt.emitReset(i.fromPos),qt.emitReset(i.toPos),an.length=0,ee.cancelAim(),U1("Ball Reset")),Zc()});document.getElementById("btn-main-menu").addEventListener("click",()=>{B1()});Nc.addEventListener("pointerdown",()=>{Ne>0&&ce==="playing"&&!Ye&&!Ke&&Ln.classList.contains("hidden")&&zu()});window.addEventListener("keydown",i=>{if((i.key===" "||i.key==="Enter")&&Ne>0&&ce==="playing"&&!Ye&&!Ke&&Ln.classList.contains("hidden")){i.preventDefault(),zu();return}i.key==="Escape"&&ce==="playing"&&(Ye?Zc():!Ke&&Ln.classList.contains("hidden")&&Uu())});window.addEventListener("resize",()=>{ds.aspect=window.innerWidth/window.innerHeight,ds.updateProjectionMatrix(),ii.setSize(window.innerWidth,window.innerHeight)});const G1=O1();Cr(G1?Le:0,!0);Du();gr();let Sh=performance.now();function Ou(i){var x;requestAnimationFrame(Ou);const t=Math.min(.05,(i-Sh)/1e3);Sh=i;const e=i/1e3,n=ce==="playing"&&!Ye&&!zn?at.update(t):1;rn.position.copy(at.pos),rn.quaternion.copy(at.quat),rn.visible=at.state!=="hazard"&&!zn;const s=at.state==="moving"?at.activeBallType:xe||"standard",o=s==="curve"?Kn.curveBall:s==="cannon"?Kn.cannonBall:s==="magic"?Kn.magicBall:s==="wing"?Kn.wingBall:Kn.ball;if(rn.material!==o&&(rn.material=o),gi.visible=rn.visible&&s==="cannon",gi.visible){gi.position.copy(at.pos);const f=.8+Math.sin(e*28)*.28+Math.cos(e*41)*.16;io.scale.setScalar(f),io.rotation.y=e*9,Vc.scale.setScalar(f*.85)}if(Li.visible=rn.visible&&s==="curve",Li.visible){Li.position.copy(at.pos),Li.rotation.x=Math.PI*.36+Math.sin(e*2.4)*.18,Li.rotation.y=e*3.2;const f=at.state==="moving"?at.spinY<-.05:ee.curveSpinNormalized<-.05;Tu.color.set(f?"#4cc9f0":"#c77dff")}if(fs.visible=rn.visible&&s==="magic",fs.visible&&(fs.position.copy(at.pos),pc.rotation.x=Math.PI*.38+Math.sin(e*2.6)*.2,pc.rotation.y=e*2.8,ur.rotation.y=-e*3.6,ur.rotation.z=e*1.9),$n.visible=rn.visible&&s==="wing",$n.visible){$n.position.copy(at.pos);const f=at.state==="moving"?18:6.5,p=at.state==="moving"?.58:.22,_=Math.sin(e*f)*p;br.rotation.z=-_,Tr.rotation.z=_,at.state==="moving"&&Math.hypot(at.vel.x,at.vel.z)>.2?$n.rotation.y=Math.atan2(at.vel.x,at.vel.z):$n.rotation.y=Lt.yaw}Ii.visible=rn.visible&&at.ballElement==="fire",Ii.visible&&(Ii.position.copy(at.pos),Ii.rotation.x=Math.PI*.4+Math.sin(e*8)*.3,Ii.rotation.y=e*6.5),Di.visible=rn.visible&&at.ballElement==="electric",Di.visible&&(Di.position.copy(at.pos),Di.rotation.x=Math.PI*.35+Math.cos(e*12)*.35,Di.rotation.y=-e*8);const r=yn(It,at.pos.x,at.pos.y-wt,at.pos.z,at.openGates);if(r&&r.surf.type!=="water"&&at.state!=="hazard"&&at.state!=="sunk"){const f=Math.max(0,at.pos.y-wt-r.y);Ui.visible=!0,Ui.position.set(at.pos.x,r.y+.012,at.pos.z);const p=Math.max(.45,1-f*.25);Ui.scale.setScalar(p),Ui.material.opacity=Math.max(.15,.72-f*.22)}else Ui.visible=!1;if(Ft.updateRolling(Ye?0:at.rollSoundSpeed,at.surfaceType),at.state==="moving"?(an.push(at.pos.clone()),an.length>mc&&an.shift(),Math.abs(at.spinY)>.25&&(ga+=t*n,ga>.035&&(ga=0,qt.emitSpinSparkle(at.pos,Math.sign(at.spinY)))),at.activeBallType==="cannon"&&(ya+=t*n,ya>.045&&(ya=0,qt.emitCannonSmoke(at.pos))),at.activeBallType==="magic"&&(va+=t*n,va>.04&&(va=0,qt.emitMagicSparkle(at.pos))),(at.ballElement==="fire"||at.ballElement==="electric")&&(ss+=t*n,ss>.035&&(ss=0,at.ballElement==="fire"?qt.emitFireTrail(at.pos):qt.emitElectricTrail(at.pos))),at.grounded&&at.surfaceType==="sand"&&at.rollSoundSpeed>.8&&(xa+=t*n,xa>.06&&(xa=0,qt.emitSand(at.pos)))):at.state==="ready"&&at.ballElement==="fire"&&(ss+=t,ss>.09&&(ss=0,qt.emitFireTrail(at.pos))),an.length>=2){dr.visible=!0;for(let f=0;f<mc;f++){const p=an[Math.min(f,an.length-1)];ir[f*3]=p.x,ir[f*3+1]=p.y,ir[f*3+2]=p.z}Hc.attributes.position.needsUpdate=!0}else dr.visible=!1;Ot==null||Ot.update(at.courseTime,e,at.pos,t),Ot==null||Ot.syncPirates(at.pirates,e,t),kc.userData.update(e),hr.material.uniforms.uTime.value=e;const a=ce==="playing"&&!Ye&&!Ke&&Ln.classList.contains("hidden");Qn.update(t,e,{isPlaying:a});const c=Qn.flashIntensity;if(hr.material.uniforms.uFlash.value=c,Xs.sun.intensity=Xs.baseSunIntensity+c*2.4,Xs.hemi.intensity=Xs.baseHemiIntensity+c*1.3,t1.style.opacity=(c*.42).toFixed(3),Ne>0&&ce==="playing"&&!Ye&&Ln.classList.contains("hidden")&&(Ne=Math.max(0,Ne-t),Ne<=_a&&!so&&(so=!0,Er(It,!1)),Ne<=0&&(!Ke&&!zn&&(ee.enabled=!0),Mn(),ze())),qt.update(t*n),ee.update(e,at.pos,at.state==="ready"&&!zn&&Ne<=0,It.cup),Ru(),ce==="title")Lt.targetYaw=e*.22,Lt.targetPitch=.62,Lt.targetDistance=14.5*mr(),Lt.targetLook.set(0,.2,0);else if(Ne>_a&&((x=It.weather)!=null&&x.lightningSpot)){const f=It.weather.lightningSpot,p=gc-Ne,_=Math.min(1,p/1.7),v=_*_*(3-2*_),y=Math.max(0,Math.min(1,(p-1.7)/(gc-_a-1.7))),A=It.camera.yaw,C=1.18,z=.52;Lt.targetYaw=p<=1.7?A+(C-A)*v:C+(z-C)*y,Lt.targetPitch=.58+(.4-.58)*v,Lt.targetDistance=(15.5+(11.6-15.5)*v)*mr(),Lt.targetLook.set(It.tee.x+(f.x-It.tee.x)*v,It.tee.y+.2+(f.y+.85-(It.tee.y+.2))*v,It.tee.z+(f.z-It.tee.z)*v)}else if(at.isSlowMo)Lt.targetLook.set((at.pos.x+It.cup.x)*.5,It.cup.y+.15,(at.pos.z+It.cup.z)*.5);else if(at.state==="moving")Lt.targetLook.lerp(new I(at.pos.x,Math.max(0,at.pos.y),at.pos.z),Math.min(1,t*4.5));else if(at.state==="ready"){const f=at.pos.x*.72+It.cup.x*.28,p=at.pos.z*.72+It.cup.z*.28;Lt.targetLook.lerp(new I(f,Math.max(0,at.pos.y)+.1,p),Math.min(1,t*3.5))}const l=1-Math.exp(-7.5*t);Lt.yaw+=(Lt.targetYaw-Lt.yaw)*l;const h=at.isSlowMo?Math.min(Lt.targetPitch,.48):Lt.targetPitch,d=at.isSlowMo?Math.min(Lt.targetDistance,7.6):Lt.targetDistance;Lt.pitch+=(h-Lt.pitch)*l,Lt.distance+=(d-Lt.distance)*l,Lt.currentLook.lerp(Lt.targetLook,l);let u=0,g=0;re>.002&&(u=(Math.random()-.5)*re,g=(Math.random()-.5)*re,re*=Math.exp(-14*t));const m=Math.cos(Lt.pitch)*Lt.distance;ds.position.set(Lt.currentLook.x+Math.sin(Lt.yaw)*m+u,Lt.currentLook.y+Math.sin(Lt.pitch)*Lt.distance+g,Lt.currentLook.z+Math.cos(Lt.yaw)*m),ds.lookAt(Lt.currentLook),ii.render(Ue,ds)}requestAnimationFrame(Ou);window.__fingerGolf={getState:()=>{var i;return{mode:ce,totalHoles:Re.length,totalPar:Mr,holeId:It.id,holeName:It.name,par:It.par,strokes:qe,ballState:at.state,ballPos:{x:at.pos.x,y:at.pos.y,z:at.pos.z},teePos:It.tee,cupPos:It.cup,cupRevealed:at.cupRevealed,cupSealed:at.cupSealed,ballElement:at.ballElement,openGates:Array.from(at.openGates),activatedNodes:Array.from(at.activatedNodes),frozenMovers:Array.from(at.frozenMovers),crystalState:at.crystalState,bellProgress:at.bellProgress,collectedGems:Array.from(at.collectedGems),totalGems:((i=It.gems)==null?void 0:i.length)||0,slowMo:at.isSlowMo,specialBalls:{...Ze},armedBall:xe,activeBallType:at.activeBallType,isUnlockModalOpen:Ke,destroyedBumpers:Array.from(at.destroyedBumpers),destroyedMovers:Array.from(at.destroyedMovers),weather:Qn.getState()}},loadHole:i=>ni(i),armBall:i=>zs(i),setCurveSpin:i=>{kn.value=String(i),As()},strikeDirect:(i,t,e=null,n=null)=>{ce!=="playing"&&ni(Le);const s=n||xe||"standard",o=e!==null?e:s==="curve"?ee.getActiveSpinY():0;at.strike(i,t,o,0,qe+1,s)&&((s==="curve"||s==="cannon"||s==="magic")&&(Ze[s]="active",fn=!1),qe+=1,oo(),ze())}};
