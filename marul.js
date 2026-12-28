globalThis.__marulLite=!0;(function(){"use strict";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rr="160",ln="",we="srgb",Pn="srgb-linear",Cr="display-p3",Ts="display-p3-linear",ws="linear",ce="srgb",Rs="rec709",Cs="p3",Da="300 es";class Ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ps=Math.PI/180,Ls=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Wl(i,t){return(i%t+t)%t}function Pr(i,t,e){return(1-e)*i+e*t}function Ua(i){return(i&i-1)===0&&i!==0}function Lr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=s[0],p=s[3],A=s[6],v=s[1],_=s[4],x=s[7],w=s[2],y=s[5],S=s[8];return r[0]=o*m+a*v+l*w,r[3]=o*p+a*_+l*y,r[6]=o*A+a*x+l*S,r[1]=c*m+h*v+u*w,r[4]=c*p+h*_+u*y,r[7]=c*A+h*x+u*S,r[2]=f*m+d*v+g*w,r[5]=f*p+d*_+g*y,r[8]=f*A+d*x+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(s*c-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ir.makeScale(t,e)),this}rotate(t){return this.premultiply(Ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ir=new jt;function Na(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xl(){const i=Is("canvas");return i.style.display="block",i}const Fa={};function $i(i){i in Fa||(Fa[i]=!0,console.warn(i))}const Oa=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ba=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ds={[Pn]:{transfer:ws,primaries:Rs,toReference:i=>i,fromReference:i=>i},[we]:{transfer:ce,primaries:Rs,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ts]:{transfer:ws,primaries:Cs,toReference:i=>i.applyMatrix3(Ba),fromReference:i=>i.applyMatrix3(Oa)},[Cr]:{transfer:ce,primaries:Cs,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ba),fromReference:i=>i.applyMatrix3(Oa).convertLinearToSRGB()}},ql=new Set([Pn,Ts]),ie={enabled:!0,_workingColorSpace:Pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ql.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ds[t].toReference,s=Ds[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ds[i].primaries},getTransfer:function(i){return i===ln?ws:Ds[i].transfer}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _i;class za{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_i===void 0&&(_i=Is("canvas")),_i.width=t.width,_i.height=t.height;const n=_i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Is("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yl=0;class Ga{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yl++}),this.uuid=mi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ur(s[o].image)):r.push(Ur(s[o]))}else r=Ur(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ur(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zl=0;class Ze extends Ai{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=Ze.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=mi(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===3001?we:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===we?3001:3e3}set encoding(t){$i("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===3001?we:ln}}Ze.DEFAULT_IMAGE=null,Ze.DEFAULT_MAPPING=300,Ze.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],m=l[2],p=l[6],A=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,w=(A+1)/2,y=(h+f)/4,S=(u+m)/4,C=(g+p)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=S/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+A-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jl extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&($i("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===3001?we:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ga(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ka extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==g){let p=1-a;const A=l*f+c*d+h*g+u*m,v=A>=0?1:-1,_=1-A*A;if(_>Number.EPSILON){const w=Math.sqrt(_),y=Math.atan2(w,A*v);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w}const x=a*v;if(l=l*p+f*x,c=c*p+d*x,h=h*p+g*x,u=u*p+m*x,p===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ha.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ha.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nr.copy(this).projectOnVector(t),this.sub(Nr)}reflect(t){return this.sub(Nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nr=new P,Ha=new vi;class ei{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Ns.subVectors(this.max,ts),xi.subVectors(t.a,ts),Mi.subVectors(t.b,ts),yi.subVectors(t.c,ts),Wn.subVectors(Mi,xi),Xn.subVectors(yi,Mi),ni.subVectors(xi,yi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ni.z,ni.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ni.z,0,-ni.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ni.y,ni.x,0];return!Fr(e,xi,Mi,yi,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,xi,Mi,yi,Ns))?!1:(Fs.crossVectors(Wn,Xn),e=[Fs.x,Fs.y,Fs.z],Fr(e,xi,Mi,yi,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new P,new P,new P,new P,new P,new P,new P,new P],An=new P,Us=new ei,xi=new P,Mi=new P,yi=new P,Wn=new P,Xn=new P,ni=new P,ts=new P,Ns=new P,Fs=new P,ii=new P;function Fr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kl=new ei,es=new P,Or=new P;class Si{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Or)),this.expandByPoint(es.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new P,Br=new P,Os=new P,qn=new P,zr=new P,Bs=new P,Gr=new P;class Va{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Br.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(Br);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=qn.dot(this.direction),l=-qn.dot(Os),c=qn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Br).addScaledVector(Os,f),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){zr.subVectors(e,t),Bs.subVectors(n,t),Gr.crossVectors(zr,Bs);let o=this.direction.dot(Gr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);const l=a*this.direction.dot(Bs.crossVectors(qn,Bs));if(l<0)return null;const c=a*this.direction.dot(zr.cross(qn));if(c<0||l+c>o)return null;const h=-a*qn.dot(Gr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,m,p){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,m,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,m,p){const A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=l,A[2]=c,A[6]=h,A[10]=u,A[14]=f,A[3]=d,A[7]=g,A[11]=m,A[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,m=c*u;e[0]=f+m*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,m=c*u;e[0]=f-m*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ql,t,$l)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Yn.crossVectors(n,$e),Yn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Yn.crossVectors(n,$e)),Yn.normalize(),zs.crossVectors($e,Yn),s[0]=Yn.x,s[4]=zs.x,s[8]=$e.x,s[1]=Yn.y,s[5]=zs.y,s[9]=$e.y,s[2]=Yn.z,s[6]=zs.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],p=n[10],A=n[14],v=n[3],_=n[7],x=n[11],w=n[15],y=s[0],S=s[4],C=s[8],M=s[12],b=s[1],I=s[5],H=s[9],K=s[13],L=s[2],O=s[6],W=s[10],et=s[14],$=s[3],Q=s[7],N=s[11],z=s[15];return r[0]=o*y+a*b+l*L+c*$,r[4]=o*S+a*I+l*O+c*Q,r[8]=o*C+a*H+l*W+c*N,r[12]=o*M+a*K+l*et+c*z,r[1]=h*y+u*b+f*L+d*$,r[5]=h*S+u*I+f*O+d*Q,r[9]=h*C+u*H+f*W+d*N,r[13]=h*M+u*K+f*et+d*z,r[2]=g*y+m*b+p*L+A*$,r[6]=g*S+m*I+p*O+A*Q,r[10]=g*C+m*H+p*W+A*N,r[14]=g*M+m*K+p*et+A*z,r[3]=v*y+_*b+x*L+w*$,r[7]=v*S+_*I+x*O+w*Q,r[11]=v*C+_*H+x*W+w*N,r[15]=v*M+_*K+x*et+w*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],p=t[11],A=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+m*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+A*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],p=t[14],A=t[15],v=u*p*c-m*f*c+m*l*d-a*p*d-u*l*A+a*f*A,_=g*f*c-h*p*c-g*l*d+o*p*d+h*l*A-o*f*A,x=h*m*c-g*u*c+g*a*d-o*m*d-h*a*A+o*u*A,w=g*u*l-h*m*l-g*a*f+o*m*f+h*a*p-o*u*p,y=e*v+n*_+s*x+r*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return t[0]=v*S,t[1]=(m*f*r-u*p*r-m*s*d+n*p*d+u*s*A-n*f*A)*S,t[2]=(a*p*r-m*l*r+m*s*c-n*p*c-a*s*A+n*l*A)*S,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*S,t[4]=_*S,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*A+e*f*A)*S,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*A-e*l*A)*S,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*S,t[8]=x*S,t[9]=(g*u*r-h*m*r-g*n*d+e*m*d+h*n*A-e*u*A)*S,t[10]=(o*m*r-g*a*r+g*n*c-e*m*c-o*n*A+e*a*A)*S,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*S,t[12]=w*S,t[13]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*S,t[14]=(g*a*s-o*m*s-g*n*l+e*m*l+o*n*p-e*a*p)*S,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,m=o*h,p=o*u,A=a*u,v=l*c,_=l*h,x=l*u,w=n.x,y=n.y,S=n.z;return s[0]=(1-(m+A))*w,s[1]=(d+x)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(d-x)*y,s[5]=(1-(f+A))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(g+_)*S,s[9]=(p-v)*S,s[10]=(1-(f+m))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ei.set(s[0],s[1],s[2]).length();const o=Ei.set(s[4],s[5],s[6]).length(),a=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=2e3){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===2e3)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===2001)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=2e3){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h;let g,m;if(a===2e3)g=(o+r)*u,m=-2*u;else if(a===2001)g=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new P,mn=new ue,Ql=new P(0,0,0),$l=new P(1,1,1),Yn=new P,zs=new P,$e=new P,Wa=new ue,Xa=new vi;class Gs{constructor(t=0,e=0,n=0,s=Gs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xa.setFromEuler(this),this.setFromQuaternion(Xa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gs.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tc=0;const Ya=new P,bi=new vi,Dn=new ue,ks=new P,ns=new P,ec=new P,nc=new vi,Za=new P(1,0,0),ja=new P(0,1,0),Ja=new P(0,0,1),ic={type:"added"},sc={type:"removed"};class se extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=se.DEFAULT_UP.clone();const t=new P,e=new Gs,n=new vi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new jt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Za,t)}rotateY(t){return this.rotateOnAxis(ja,t)}rotateZ(t){return this.rotateOnAxis(Ja,t)}translateOnAxis(t,e){return Ya.copy(t).applyQuaternion(this.quaternion),this.position.add(Ya.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Za,t)}translateY(t){return this.translateOnAxis(ja,t)}translateZ(t){return this.translateOnAxis(Ja,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ns,ks,this.up):Dn.lookAt(ks,ns,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Dn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ic)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sc)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,ec),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,nc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}se.DEFAULT_UP=new P(0,1,0),se.DEFAULT_MATRIX_AUTO_UPDATE=!0,se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new P,Un=new P,kr=new P,Nn=new P,Ti=new P,wi=new P,Ka=new P,Hr=new P,Vr=new P,Wr=new P;let Hs=!1;class cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Un.subVectors(n,e),kr.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(Un),l=gn.dot(kr),c=Un.dot(Un),h=Un.dot(kr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getUV(t,e,n,s,r,o,a,l){return Hs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hs=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Un.subVectors(t,e),gn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Hs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hs=!0),cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ti.subVectors(s,n),wi.subVectors(r,n),Hr.subVectors(t,n);const l=Ti.dot(Hr),c=wi.dot(Hr);if(l<=0&&c<=0)return e.copy(n);Vr.subVectors(t,s);const h=Ti.dot(Vr),u=wi.dot(Vr);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ti,o);Wr.subVectors(t,r);const d=Ti.dot(Wr),g=wi.dot(Wr);if(g>=0&&d<=g)return e.copy(r);const m=d*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(wi,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Ka.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ka,a);const A=1/(p+m+f);return o=m*A,a=f*A,e.copy(n).addScaledVector(Ti,o).addScaledVector(wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Xr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Wl(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xr(o,r,t+1/3),this.g=Xr(o,r,t),this.b=Xr(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Qa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ie.fromWorkingColorSpace(ze.copy(this),t),Math.round(Re(ze.r*255,0,255))*65536+Math.round(Re(ze.g*255,0,255))*256+Math.round(Re(ze.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=we){ie.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(Vs);const n=Pr(Zn.h,Vs.h,e),s=Pr(Zn.s,Vs.s,e),r=Pr(Zn.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ct;Ct.NAMES=Qa;let rc=0;class Ri extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new P,Ws=new ot;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class $a extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class to extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ac=0;const hn=new ue,qr=new se,Ci=new P,tn=new ei,is=new ei,Ce=new P;class ge extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Na(t)?to:$a)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return qr.lookAt(t),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];is.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(tn.min,is.min),tn.expandByPoint(Ce),Ce.addVectors(tn.max,is.max),tn.expandByPoint(Ce)):(tn.expandByPoint(is.min),tn.expandByPoint(is.max))}tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Ci.fromBufferAttribute(t,c),Ce.add(Ci)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new P,h[b]=new P;const u=new P,f=new P,d=new P,g=new ot,m=new ot,p=new ot,A=new P,v=new P;function _(b,I,H){u.fromArray(s,b*3),f.fromArray(s,I*3),d.fromArray(s,H*3),g.fromArray(o,b*2),m.fromArray(o,I*2),p.fromArray(o,H*2),f.sub(u),d.sub(u),m.sub(g),p.sub(g);const K=1/(m.x*p.y-p.x*m.y);isFinite(K)&&(A.copy(f).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(K),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(K),c[b].add(A),c[I].add(A),c[H].add(A),h[b].add(v),h[I].add(v),h[H].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let b=0,I=x.length;b<I;++b){const H=x[b],K=H.start,L=H.count;for(let O=K,W=K+L;O<W;O+=3)_(n[O+0],n[O+1],n[O+2])}const w=new P,y=new P,S=new P,C=new P;function M(b){S.fromArray(r,b*3),C.copy(S);const I=c[b];w.copy(I),w.sub(S.multiplyScalar(S.dot(I))).normalize(),y.crossVectors(C,I);const K=y.dot(h[b])<0?-1:1;l[b*4]=w.x,l[b*4+1]=w.y,l[b*4+2]=w.z,l[b*4+3]=K}for(let b=0,I=x.length;b<I;++b){const H=x[b],K=H.start,L=H.count;for(let O=K,W=K+L;O<W;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let A=0;A<h;A++)f[g++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eo=new ue,si=new Va,Xs=new Si,no=new P,Pi=new P,Li=new P,Ii=new P,Yr=new P,qs=new P,Ys=new ot,Zs=new ot,js=new ot,io=new P,so=new P,ro=new P,Js=new P,Ks=new P;class Pe extends se{constructor(t=new ge,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Yr.fromBufferAttribute(u,t),o?qs.addScaledVector(Yr,h):qs.addScaledVector(Yr.sub(e),h))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Xs.containsPoint(si.origin)===!1&&(si.intersectSphere(Xs,no)===null||si.origin.distanceToSquared(no)>(t.far-t.near)**2))&&(eo.copy(r).invert(),si.copy(t.ray).applyMatrix4(eo),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const p=f[g],A=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){const y=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);s=Qs(this,A,t,n,c,h,u,y,S,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let p=g,A=m;p<A;p+=3){const v=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);s=Qs(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const p=f[g],A=o[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){const y=x,S=x+1,C=x+2;s=Qs(this,A,t,n,c,h,u,y,S,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let p=g,A=m;p<A;p+=3){const v=p,_=p+1,x=p+2;s=Qs(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function oc(i,t,e,n,s,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===0,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function Qs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Pi),i.getVertexPosition(l,Li),i.getVertexPosition(c,Ii);const h=oc(i,t,e,n,Pi,Li,Ii,Js);if(h){s&&(Ys.fromBufferAttribute(s,a),Zs.fromBufferAttribute(s,l),js.fromBufferAttribute(s,c),h.uv=cn.getInterpolation(Js,Pi,Li,Ii,Ys,Zs,js,new ot)),r&&(Ys.fromBufferAttribute(r,a),Zs.fromBufferAttribute(r,l),js.fromBufferAttribute(r,c),h.uv1=cn.getInterpolation(Js,Pi,Li,Ii,Ys,Zs,js,new ot),h.uv2=h.uv1),o&&(io.fromBufferAttribute(o,a),so.fromBufferAttribute(o,l),ro.fromBufferAttribute(o,c),h.normal=cn.getInterpolation(Js,Pi,Li,Ii,io,so,ro,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new P,materialIndex:0};cn.getNormal(Pi,Li,Ii,u.normal),h.face=u}return h}class ri extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(m,p,A,v,_,x,w,y,S,C,M){const b=x/S,I=w/C,H=x/2,K=w/2,L=y/2,O=S+1,W=C+1;let et=0,$=0;const Q=new P;for(let N=0;N<W;N++){const z=N*I-K;for(let V=0;V<O;V++){const B=V*b-H;Q[m]=B*v,Q[p]=z*_,Q[A]=L,c.push(Q.x,Q.y,Q.z),Q[m]=0,Q[p]=0,Q[A]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(V/S),u.push(1-N/C),et+=1}}for(let N=0;N<C;N++)for(let z=0;z<S;z++){const V=f+z+O*N,B=f+z+O*(N+1),j=f+(z+1)+O*(N+1),ct=f+(z+1)+O*N;l.push(V,B,ct),l.push(B,j,ct),$+=6}a.addGroup(d,$,M),d+=$,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Di(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Di(i[e]);for(const s in n)t[s]=n[s]}return t}function lc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ao(i){return i.getRenderTarget()===null?i.outputColorSpace:ie.workingColorSpace}const cc={clone:Di,merge:We};var hc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hc,this.fragmentShader=uc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=lc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class oo extends se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Je extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Ni=1;class fc extends se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Ui,Ni,t,e);s.layers=this.layers,this.add(s);const r=new Je(Ui,Ni,t,e);r.layers=this.layers,this.add(r);const o=new Je(Ui,Ni,t,e);o.layers=this.layers,this.add(o);const a=new Je(Ui,Ni,t,e);a.layers=this.layers,this.add(a);const l=new Je(Ui,Ni,t,e);l.layers=this.layers,this.add(l);const c=new Je(Ui,Ni,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lo extends Ze{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dc extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&($i("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===3001?we:ln),this.texture=new lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new Pe(s,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Zr=new P,pc=new P,Ac=new jt;class jn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zr.subVectors(n,e).cross(pc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ac.getNormalMatrix(t),s=this.coplanarPoint(Zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Si,$s=new P;class jr{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],m=s[10],p=s[11],A=s[12],v=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,p-d,x-A).normalize(),n[1].setComponents(l+r,f+c,p+d,x+A).normalize(),n[2].setComponents(l+o,f+h,p+g,x+v).normalize(),n[3].setComponents(l-o,f-h,p-g,x-v).normalize(),n[4].setComponents(l-a,f-u,p-m,x-_).normalize(),e===2e3)n[5].setComponents(l+a,f+u,p+m,x+_).normalize();else if(e===2001)n[5].setComponents(a,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($s.x=s.normal.x>0?t.max.x:t.min.x,$s.y=s.normal.y>0?t.max.y:t.min.y,$s.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function co(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mc(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)m=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){const f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let m=0,p=g.length;m<p;m++){const A=g[m];e?i.bufferSubData(u,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count):i.bufferSubData(u,A.start*f.BYTES_PER_ELEMENT,f.subarray(A.start,A.start+A.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class Le extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],m=[],p=[];for(let A=0;A<h;A++){const v=A*f-o;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-v,0),m.push(0,0,1),p.push(_/a),p.push(1-A/l)}}for(let A=0;A<l;A++)for(let v=0;v<a;v++){const _=v+c*A,x=v+c*(A+1),w=v+1+c*(A+1),y=v+1+c*A;d.push(_,x,y),d.push(x,w,y)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}var gc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_c=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mc=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sc=`#ifdef USE_AOMAP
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
#endif`,Ec=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bc=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pc=`#ifdef USE_IRIDESCENCE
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
#endif`,Lc=`#ifdef USE_BUMPMAP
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
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gc=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,kc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hc=`vec3 transformedNormal = objectNormal;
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
#endif`,Vc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zc=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,jc=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sh=`#ifdef USE_GRADIENTMAP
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
}`,rh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ch=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,hh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ah=`PhysicalMaterial material;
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
#endif`,mh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,gh=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,_h=`#if defined( RE_IndirectDiffuse )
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
#endif`,vh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Eh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Th=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wh=`#if defined( USE_POINTS_UV )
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
#endif`,Rh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ch=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ph=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ih=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Dh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zh=`#ifdef USE_NORMALMAP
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
#endif`,Gh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,$h=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,nu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iu=`#ifdef USE_SKINNING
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
#endif`,su=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,au=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ou=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cu=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hu=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uu=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Au=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qt={alphahash_fragment:gc,alphahash_pars_fragment:_c,alphamap_fragment:vc,alphamap_pars_fragment:xc,alphatest_fragment:Mc,alphatest_pars_fragment:yc,aomap_fragment:Sc,aomap_pars_fragment:Ec,batching_pars_vertex:bc,batching_vertex:Tc,begin_vertex:wc,beginnormal_vertex:Rc,bsdfs:Cc,iridescence_fragment:Pc,bumpmap_pars_fragment:Lc,clipping_planes_fragment:Ic,clipping_planes_pars_fragment:Dc,clipping_planes_pars_vertex:Uc,clipping_planes_vertex:Nc,color_fragment:Fc,color_pars_fragment:Oc,color_pars_vertex:Bc,color_vertex:zc,common:Gc,cube_uv_reflection_fragment:kc,defaultnormal_vertex:Hc,displacementmap_pars_vertex:Vc,displacementmap_vertex:Wc,emissivemap_fragment:Xc,emissivemap_pars_fragment:qc,colorspace_fragment:Yc,colorspace_pars_fragment:Zc,envmap_fragment:jc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:Kc,envmap_pars_vertex:Qc,envmap_physical_pars_fragment:hh,envmap_vertex:$c,fog_vertex:th,fog_pars_vertex:eh,fog_fragment:nh,fog_pars_fragment:ih,gradientmap_pars_fragment:sh,lightmap_fragment:rh,lightmap_pars_fragment:ah,lights_lambert_fragment:oh,lights_lambert_pars_fragment:lh,lights_pars_begin:ch,lights_toon_fragment:uh,lights_toon_pars_fragment:fh,lights_phong_fragment:dh,lights_phong_pars_fragment:ph,lights_physical_fragment:Ah,lights_physical_pars_fragment:mh,lights_fragment_begin:gh,lights_fragment_maps:_h,lights_fragment_end:vh,logdepthbuf_fragment:xh,logdepthbuf_pars_fragment:Mh,logdepthbuf_pars_vertex:yh,logdepthbuf_vertex:Sh,map_fragment:Eh,map_pars_fragment:bh,map_particle_fragment:Th,map_particle_pars_fragment:wh,metalnessmap_fragment:Rh,metalnessmap_pars_fragment:Ch,morphcolor_vertex:Ph,morphnormal_vertex:Lh,morphtarget_pars_vertex:Ih,morphtarget_vertex:Dh,normal_fragment_begin:Uh,normal_fragment_maps:Nh,normal_pars_fragment:Fh,normal_pars_vertex:Oh,normal_vertex:Bh,normalmap_pars_fragment:zh,clearcoat_normal_fragment_begin:Gh,clearcoat_normal_fragment_maps:kh,clearcoat_pars_fragment:Hh,iridescence_pars_fragment:Vh,opaque_fragment:Wh,packing:Xh,premultiplied_alpha_fragment:qh,project_vertex:Yh,dithering_fragment:Zh,dithering_pars_fragment:jh,roughnessmap_fragment:Jh,roughnessmap_pars_fragment:Kh,shadowmap_pars_fragment:Qh,shadowmap_pars_vertex:$h,shadowmap_vertex:tu,shadowmask_pars_fragment:eu,skinbase_vertex:nu,skinning_pars_vertex:iu,skinning_vertex:su,skinnormal_vertex:ru,specularmap_fragment:au,specularmap_pars_fragment:ou,tonemapping_fragment:lu,tonemapping_pars_fragment:cu,transmission_fragment:hu,transmission_pars_fragment:uu,uv_pars_fragment:fu,uv_pars_vertex:du,uv_vertex:pu,worldpos_vertex:Au,background_vert:`varying vec2 vUv;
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
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},ft={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},yn={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ct(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};yn.physical={uniforms:We([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const tr={r:0,b:0,g:0};function mu(i,t,e,n,s,r,o){const a=new Ct(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,A){let v=!1,_=A.isScene===!0?A.background:null;_&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_===null?m(a,l):_&&_.isColor&&(m(_,1),v=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(h===void 0&&(h=new Pe(new ri(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Di(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pe(new Le(2,2),new _n({name:"BackgroundMaterial",uniforms:Di(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function m(p,A){p.getRGB(tr,ao(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(p,A=1){a.set(p),l=A,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,m(a,l)},render:g}}function gu(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(L,O,W,et,$){let Q=!1;if(o){const N=m(et,W,O);c!==N&&(c=N,d(c.object)),Q=A(L,et,W,$),Q&&v(L,et,W,$)}else{const N=O.wireframe===!0;(c.geometry!==et.id||c.program!==W.id||c.wireframe!==N)&&(c.geometry=et.id,c.program=W.id,c.wireframe=N,Q=!0)}$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,C(L,O,W,et),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function m(L,O,W){const et=W.wireframe===!0;let $=a[L.id];$===void 0&&($={},a[L.id]=$);let Q=$[O.id];Q===void 0&&(Q={},$[O.id]=Q);let N=Q[et];return N===void 0&&(N=p(f()),Q[et]=N),N}function p(L){const O=[],W=[],et=[];for(let $=0;$<s;$++)O[$]=0,W[$]=0,et[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:et,object:L,attributes:{},index:null}}function A(L,O,W,et){const $=c.attributes,Q=O.attributes;let N=0;const z=W.getAttributes();for(const V in z)if(z[V].location>=0){const j=$[V];let ct=Q[V];if(ct===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor)),j===void 0||j.attribute!==ct||ct&&j.data!==ct.data)return!0;N++}return c.attributesNum!==N||c.index!==et}function v(L,O,W,et){const $={},Q=O.attributes;let N=0;const z=W.getAttributes();for(const V in z)if(z[V].location>=0){let j=Q[V];j===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));const ct={};ct.attribute=j,j&&j.data&&(ct.data=j.data),$[V]=ct,N++}c.attributes=$,c.attributesNum=N,c.index=et}function _(){const L=c.newAttributes;for(let O=0,W=L.length;O<W;O++)L[O]=0}function x(L){w(L,0)}function w(L,O){const W=c.newAttributes,et=c.enabledAttributes,$=c.attributeDivisors;W[L]=1,et[L]===0&&(i.enableVertexAttribArray(L),et[L]=1),$[L]!==O&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),$[L]=O)}function y(){const L=c.newAttributes,O=c.enabledAttributes;for(let W=0,et=O.length;W<et;W++)O[W]!==L[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function S(L,O,W,et,$,Q,N){N===!0?i.vertexAttribIPointer(L,O,W,$,Q):i.vertexAttribPointer(L,O,W,et,$,Q)}function C(L,O,W,et){if(n.isWebGL2===!1&&(L.isInstancedMesh||et.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const $=et.attributes,Q=W.getAttributes(),N=O.defaultAttributeValues;for(const z in Q){const V=Q[z];if(V.location>=0){let B=$[z];if(B===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){const j=B.normalized,ct=B.itemSize,it=e.get(B);if(it===void 0)continue;const pt=it.buffer,vt=it.type,bt=it.bytesPerElement,Mt=n.isWebGL2===!0&&(vt===i.INT||vt===i.UNSIGNED_INT||B.gpuType===1013);if(B.isInterleavedBufferAttribute){const Ut=B.data,D=Ut.stride,ut=B.offset;if(Ut.isInstancedInterleavedBuffer){for(let tt=0;tt<V.locationSize;tt++)w(V.location+tt,Ut.meshPerAttribute);L.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let tt=0;tt<V.locationSize;tt++)x(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let tt=0;tt<V.locationSize;tt++)S(V.location+tt,ct/V.locationSize,vt,j,D*bt,(ut+ct/V.locationSize*tt)*bt,Mt)}else{if(B.isInstancedBufferAttribute){for(let Ut=0;Ut<V.locationSize;Ut++)w(V.location+Ut,B.meshPerAttribute);L.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ut=0;Ut<V.locationSize;Ut++)x(V.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Ut=0;Ut<V.locationSize;Ut++)S(V.location+Ut,ct/V.locationSize,vt,j,ct*bt,ct/V.locationSize*Ut*bt,Mt)}}else if(N!==void 0){const j=N[z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}y()}function M(){H();for(const L in a){const O=a[L];for(const W in O){const et=O[W];for(const $ in et)g(et[$].object),delete et[$];delete O[W]}delete a[L]}}function b(L){if(a[L.id]===void 0)return;const O=a[L.id];for(const W in O){const et=O[W];for(const $ in et)g(et[$].object),delete et[$];delete O[W]}delete a[L.id]}function I(L){for(const O in a){const W=a[O];if(W[L.id]===void 0)continue;const et=W[L.id];for(const $ in et)g(et[$].object),delete et[$];delete W[L.id]}}function H(){K(),h=!0,c!==l&&(c=l,d(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:K,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function _u(i,t,e,n){const s=n.isWebGL2;let r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function vu(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,x=o||t.has("OES_texture_float"),w=_&&x,y=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:x,floatVertexTextures:w,maxSamples:y}}function xu(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new jn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,A=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,_=v*4;let x=A.clippingState||null;l.value=x,x=h(g,f,_,d);for(let w=0;w!==_;++w)x[w]=e[w];A.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let p=null;if(m!==0){if(p=l.value,g!==!0||p===null){const A=d+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<A)&&(p=new Float32Array(A));for(let _=0,x=d;_!==m;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Mu(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dc(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ho extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fi=4,uo=[.125,.215,.35,.446,.526,.582],oi=20,Jr=new ho,fo=new Ct;let Kr=null,Qr=0,$r=0;const li=(1+Math.sqrt(5))/2,Oi=1/li,po=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,li,Oi),new P(0,li,-Oi),new P(Oi,0,li),new P(-Oi,0,li),new P(li,Oi,0),new P(-li,Oi,0)];class ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=go(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kr,Qr,$r),t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Pn,depthBuffer:!1},s=Ao(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ao(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yu(r)),this._blurMaterial=Su(r,t,e)}return s}_compileMaterial(t){const e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Jr)}_sceneToCubeUV(t,e,n,s){const a=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(fo),h.toneMapping=0,h.autoClear=!1;const d=new je({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Pe(new ri,d);let m=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,m=!0):(d.color.copy(fo),m=!0);for(let A=0;A<6;A++){const v=A%3;v===0?(a.up.set(0,l[A],0),a.lookAt(c[A],0,0)):v===1?(a.up.set(0,0,l[A]),a.lookAt(0,c[A],0)):(a.up.set(0,l[A],0),a.lookAt(0,0,c[A]));const _=this._cubeSize;er(s,v*_,A>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===301||t.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=go()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mo());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Jr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=po[(s-1)%po.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*oi-1),m=r/g,p=isFinite(r)?1+Math.floor(h*m):oi;p>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const A=[];let v=0;for(let S=0;S<oi;++S){const C=S/m,M=Math.exp(-C*C/2);A.push(M),S===0?v+=M:S<p&&(v+=2*M)}for(let S=0;S<A.length;S++)A[S]=A[S]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=A,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[s],w=3*x*(s>_-Fi?s-_+Fi:0),y=4*(this._cubeSize-x);er(e,w,y,3*x,2*x),l.setRenderTarget(e),l.render(u,Jr)}}function yu(i){const t=[],e=[],n=[];let s=i;const r=i-Fi+1+uo.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Fi?l=uo[o-i+Fi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,p=2,A=1,v=new Float32Array(m*g*d),_=new Float32Array(p*g*d),x=new Float32Array(A*g*d);for(let y=0;y<d;y++){const S=y%3*2/3-1,C=y>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];v.set(M,m*g*y),_.set(f,p*g*y);const b=[y,y,y,y,y,y];x.set(b,A*g*y)}const w=new ge;w.setAttribute("position",new Ve(v,m)),w.setAttribute("uv",new Ve(_,p)),w.setAttribute("faceIndex",new Ve(x,A)),t.push(w),s>Fi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ao(i,t,e){const n=new ti(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Su(i,t,e){const n=new Float32Array(oi),s=new P(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ea(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mo(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ea(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ea(){return`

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
	`}function Eu(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ta(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ta(i));const f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bu(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tu(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const m=f.morphAttributes[g];for(let p=0,A=m.length;p<A;p++)t.remove(m[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const m=d[g];for(let p=0,A=m.length;p<A;p++)t.update(m[p],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const v=d.array;m=d.version;for(let _=0,x=v.length;_<x;_+=3){const w=v[_+0],y=v[_+1],S=v[_+2];f.push(w,y,y,S,S,w)}}else if(g!==void 0){const v=g.array;m=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){const w=_+0,y=_+1,S=_+2;f.push(w,y,y,S,S,w)}}else return;const p=new(Na(f)?to:$a)(f,1);p.version=m;const A=r.get(u);A&&t.remove(A),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wu(i,t,e,n){const s=n.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),e.update(g,r,1)}function u(d,g,m){if(m===0)return;let p,A;if(s)p=i,A="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),A="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[A](r,g,a,d*l,m),e.update(g,r,m)}function f(d,g,m){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let A=0;A<m;A++)this.render(d[A]/l,g[A]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,m);let A=0;for(let v=0;v<m;v++)A+=g[v];e.update(A,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Ru(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cu(i,t){return i[0]-t[0]}function Pu(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Lu(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,o=new he,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0;let m=r.get(h);if(m===void 0||m.count!==g){let L=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",L)};m!==void 0&&m.texture.dispose();const v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],S=h.morphAttributes.color||[];let C=0;v===!0&&(C=1),_===!0&&(C=2),x===!0&&(C=3);let M=h.attributes.position.count*C,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const I=new Float32Array(M*b*4*g),H=new ka(I,M,b,g);H.type=1015,H.needsUpdate=!0;const K=C*4;for(let O=0;O<g;O++){const W=w[O],et=y[O],$=S[O],Q=M*b*4*O;for(let N=0;N<W.count;N++){const z=N*K;v===!0&&(o.fromBufferAttribute(W,N),I[Q+z+0]=o.x,I[Q+z+1]=o.y,I[Q+z+2]=o.z,I[Q+z+3]=0),_===!0&&(o.fromBufferAttribute(et,N),I[Q+z+4]=o.x,I[Q+z+5]=o.y,I[Q+z+6]=o.z,I[Q+z+7]=0),x===!0&&(o.fromBufferAttribute($,N),I[Q+z+8]=o.x,I[Q+z+9]=o.y,I[Q+z+10]=o.z,I[Q+z+11]=$.itemSize===4?o.w:1)}}m={count:g,texture:H,size:new ot(M,b)},r.set(h,m),h.addEventListener("dispose",L)}let p=0;for(let v=0;v<f.length;v++)p+=f[v];const A=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",A),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{const d=f===void 0?0:f.length;let g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<d;_++){const x=g[_];x[0]=_,x[1]=f[_]}g.sort(Pu);for(let _=0;_<8;_++)_<d&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Cu);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let A=0;for(let _=0;_<8;_++){const x=a[_],w=x[0],y=x[1];w!==Number.MAX_SAFE_INTEGER&&y?(m&&h.getAttribute("morphTarget"+_)!==m[w]&&h.setAttribute("morphTarget"+_,m[w]),p&&h.getAttribute("morphNormal"+_)!==p[w]&&h.setAttribute("morphNormal"+_,p[w]),s[_]=y,A+=y):(m&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}const v=h.morphTargetsRelative?1:1-A;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Iu(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class _o extends Ze{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:1026,h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const vo=new Ze,xo=new _o(1,1);xo.compareFunction=515;const Mo=new ka,yo=new Jl,So=new lo,Eo=[],bo=[],To=new Float32Array(16),wo=new Float32Array(9),Ro=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Eo[s];if(r===void 0&&(r=new Float32Array(s),Eo[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nr(i,t){let e=bo[t];e===void 0&&(e=new Int32Array(t),bo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Du(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Nu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Fu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Ou(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;Ro.set(n),i.uniformMatrix2fv(this.addr,!1,Ro),be(e,n)}}function Bu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;wo.set(n),i.uniformMatrix3fv(this.addr,!1,wo),be(e,n)}}function zu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;To.set(n),i.uniformMatrix4fv(this.addr,!1,To),be(e,n)}}function Gu(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ku(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Hu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Vu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Wu(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function qu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Yu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Zu(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?xo:vo;e.setTexture2D(t||r,s)}function ju(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yo,s)}function Ju(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||So,s)}function Ku(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mo,s)}function Qu(i){switch(i){case 5126:return Du;case 35664:return Uu;case 35665:return Nu;case 35666:return Fu;case 35674:return Ou;case 35675:return Bu;case 35676:return zu;case 5124:case 35670:return Gu;case 35667:case 35671:return ku;case 35668:case 35672:return Hu;case 35669:case 35673:return Vu;case 5125:return Wu;case 36294:return Xu;case 36295:return qu;case 36296:return Yu;case 35678:case 36198:case 36298:case 36306:case 35682:return Zu;case 35679:case 36299:case 36307:return ju;case 35680:case 36300:case 36308:case 36293:return Ju;case 36289:case 36303:case 36311:case 36292:return Ku}}function $u(i,t){i.uniform1fv(this.addr,t)}function tf(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function ef(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function nf(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function sf(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rf(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function af(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function of(i,t){i.uniform1iv(this.addr,t)}function lf(i,t){i.uniform2iv(this.addr,t)}function cf(i,t){i.uniform3iv(this.addr,t)}function hf(i,t){i.uniform4iv(this.addr,t)}function uf(i,t){i.uniform1uiv(this.addr,t)}function ff(i,t){i.uniform2uiv(this.addr,t)}function df(i,t){i.uniform3uiv(this.addr,t)}function pf(i,t){i.uniform4uiv(this.addr,t)}function Af(i,t,e){const n=this.cache,s=t.length,r=nr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vo,r[o])}function mf(i,t,e){const n=this.cache,s=t.length,r=nr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yo,r[o])}function gf(i,t,e){const n=this.cache,s=t.length,r=nr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||So,r[o])}function _f(i,t,e){const n=this.cache,s=t.length,r=nr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mo,r[o])}function vf(i){switch(i){case 5126:return $u;case 35664:return tf;case 35665:return ef;case 35666:return nf;case 35674:return sf;case 35675:return rf;case 35676:return af;case 5124:case 35670:return of;case 35667:case 35671:return lf;case 35668:case 35672:return cf;case 35669:case 35673:return hf;case 5125:return uf;case 36294:return ff;case 36295:return df;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return gf;case 36289:case 36303:case 36311:case 36292:return _f}}class xf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qu(e.type)}}class Mf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vf(e.type)}}class yf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Co(i,t){i.seq.push(t),i.map[t.id]=t}function Sf(i,t,e){const n=i.name,s=n.length;for(na.lastIndex=0;;){const r=na.exec(n),o=na.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Co(e,c===void 0?new xf(a,i,t):new Mf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yf(a),Co(e,u)),e=u}}}class ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sf(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Po(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ef=37297;let bf=0;function Tf(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function wf(i){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(i);let n;switch(t===e?n="":t===Cs&&e===Rs?n="LinearDisplayP3ToLinearSRGB":t===Rs&&e===Cs&&(n="LinearSRGBToLinearDisplayP3"),i){case Pn:case Ts:return[n,"LinearTransferOETF"];case we:case Cr:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Lo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tf(i.getShaderSource(t),o)}else return s}function Rf(i,t){const e=wf(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Cf(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="OptimizedCineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Pf(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)}function Lf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zi).join(`
`)}function If(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Df(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zi(i){return i!==""}function Io(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Do(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Uf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(i){return i.replace(Uf,Ff)}const Nf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ff(i,t){let e=qt[t];if(e===void 0){const n=Nf.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}const Of=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uo(i){return i.replace(Of,Bf)}function Bf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function No(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Gf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Hf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Vf(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wf(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=zf(e),c=Gf(e),h=kf(e),u=Hf(e),f=Vf(e),d=e.isWebGL2?"":Pf(e),g=Lf(e),m=If(r),p=s.createProgram();let A,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zi).join(`
`),A.length>0&&(A+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zi).join(`
`),v.length>0&&(v+=`
`)):(A=[No(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),v=[d,No(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?qt.tonemapping_pars_fragment:"",e.toneMapping!==0?Cf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Rf("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zi).join(`
`)),o=ia(o),o=Io(o,e),o=Do(o,e),a=ia(a),a=Io(a,e),a=Do(a,e),o=Uo(o),a=Uo(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,A=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Da?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const x=_+A+o,w=_+v+a,y=Po(s,s.VERTEX_SHADER,x),S=Po(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(H){if(i.debug.checkShaderErrors){const K=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(y).trim(),O=s.getShaderInfoLog(S).trim();let W=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{const $=Lo(s,y,"vertex"),Q=Lo(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+$+`
`+Q)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(L===""||O==="")&&(et=!1);et&&(H.diagnostics={runnable:W,programLog:K,vertexShader:{log:L,prefix:A},fragmentShader:{log:O,prefix:v}})}s.deleteShader(y),s.deleteShader(S),M=new ir(s,p),b=Df(s,p)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Ef)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bf++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}let Xf=0;class qf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yf(t),e.set(t,n)),n}}class Yf{constructor(t){this.id=Xf++,this.code=t,this.usedTimes=0}}function Zf(i,t,e,n,s,r,o){const a=new qa,l=new qf,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return M===0?"uv":`uv${M}`}function p(M,b,I,H,K){const L=H.fog,O=K.geometry,W=M.isMeshStandardMaterial?H.environment:null,et=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),$=et&&et.mapping===306?et.image.height:null,Q=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const N=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,z=N!==void 0?N.length:0;let V=0;O.morphAttributes.position!==void 0&&(V=1),O.morphAttributes.normal!==void 0&&(V=2),O.morphAttributes.color!==void 0&&(V=3);let B,j,ct,it;if(Q){const Xe=yn[Q];B=Xe.vertexShader,j=Xe.fragmentShader}else B=M.vertexShader,j=M.fragmentShader,l.update(M),ct=l.getVertexShaderID(M),it=l.getFragmentShaderID(M);const pt=i.getRenderTarget(),vt=K.isInstancedMesh===!0,bt=K.isBatchedMesh===!0,Mt=!!M.map,Ut=!!M.matcap,D=!!et,ut=!!M.aoMap,tt=!!M.lightMap,ht=!!M.bumpMap,J=!!M.normalMap,Tt=!!M.displacementMap,_t=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,G=M.anisotropy>0,at=M.clearcoat>0,st=M.iridescence>0,nt=M.sheen>0,wt=M.transmission>0,At=G&&!!M.anisotropyMap,yt=at&&!!M.clearcoatMap,Lt=at&&!!M.clearcoatNormalMap,Wt=at&&!!M.clearcoatRoughnessMap,rt=st&&!!M.iridescenceMap,ee=st&&!!M.iridescenceThicknessMap,$t=nt&&!!M.sheenColorMap,Gt=nt&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,Et=!!M.specularColorMap,Yt=!!M.specularIntensityMap,ne=wt&&!!M.transmissionMap,_e=wt&&!!M.thicknessMap,Kt=!!M.gradientMap,dt=!!M.alphaMap,U=M.alphaTest>0,mt=!!M.alphaHash,gt=!!M.extensions,Nt=!!O.attributes.uv1,It=!!O.attributes.uv2,ae=!!O.attributes.uv3;let oe=0;return M.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(oe=i.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:B,fragmentShader:j,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:it,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:bt,instancing:vt,instancingColor:vt&&K.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Pn,map:Mt,matcap:Ut,envMap:D,envMapMode:D&&et.mapping,envMapCubeUVHeight:$,aoMap:ut,lightMap:tt,bumpMap:ht,normalMap:J,displacementMap:f&&Tt,emissiveMap:_t,normalMapObjectSpace:J&&M.normalMapType===1,normalMapTangentSpace:J&&M.normalMapType===0,metalnessMap:T,roughnessMap:E,anisotropy:G,anisotropyMap:At,clearcoat:at,clearcoatMap:yt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Wt,iridescence:st,iridescenceMap:rt,iridescenceThicknessMap:ee,sheen:nt,sheenColorMap:$t,sheenRoughnessMap:Gt,specularMap:Pt,specularColorMap:Et,specularIntensityMap:Yt,transmission:wt,transmissionMap:ne,thicknessMap:_e,gradientMap:Kt,opaque:M.transparent===!1&&M.blending===1,alphaMap:dt,alphaTest:U,alphaHash:mt,combine:M.combine,mapUv:Mt&&m(M.map.channel),aoMapUv:ut&&m(M.aoMap.channel),lightMapUv:tt&&m(M.lightMap.channel),bumpMapUv:ht&&m(M.bumpMap.channel),normalMapUv:J&&m(M.normalMap.channel),displacementMapUv:Tt&&m(M.displacementMap.channel),emissiveMapUv:_t&&m(M.emissiveMap.channel),metalnessMapUv:T&&m(M.metalnessMap.channel),roughnessMapUv:E&&m(M.roughnessMap.channel),anisotropyMapUv:At&&m(M.anisotropyMap.channel),clearcoatMapUv:yt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(M.sheenRoughnessMap.channel),specularMapUv:Pt&&m(M.specularMap.channel),specularColorMapUv:Et&&m(M.specularColorMap.channel),specularIntensityMapUv:Yt&&m(M.specularIntensityMap.channel),transmissionMapUv:ne&&m(M.transmissionMap.channel),thicknessMapUv:_e&&m(M.thicknessMap.channel),alphaMapUv:dt&&m(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(J||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Nt,vertexUv2s:It,vertexUv3s:ae,pointsUvs:K.isPoints===!0&&!!O.attributes.uv&&(Mt||dt),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:gt&&M.extensions.derivatives===!0,extensionFragDepth:gt&&M.extensions.fragDepth===!0,extensionDrawBuffers:gt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function A(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){const b=g[M.type];let I;if(b){const H=yn[b];I=cc.clone(H.uniforms)}else I=M.uniforms;return I}function w(M,b){let I;for(let H=0,K=c.length;H<K;H++){const L=c[H];if(L.cacheKey===b){I=L,++I.usedTimes;break}}return I===void 0&&(I=new Wf(i,b,M,r),c.push(I)),I}function y(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function S(M){l.remove(M)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:A,getUniforms:x,acquireProgram:w,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:C}}function jf(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oo(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,m,p){let A=i[t];return A===void 0?(A={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},i[t]=A):(A.id=u.id,A.object=u,A.geometry=f,A.material=d,A.groupOrder=g,A.renderOrder=u.renderOrder,A.z=m,A.group=p),t++,A}function a(u,f,d,g,m,p){const A=o(u,f,d,g,m,p);d.transmission>0?n.push(A):d.transparent===!0?s.push(A):e.push(A)}function l(u,f,d,g,m,p){const A=o(u,f,d,g,m,p);d.transmission>0?n.unshift(A):d.transparent===!0?s.unshift(A):e.unshift(A)}function c(u,f){e.length>1&&e.sort(u||Jf),n.length>1&&n.sort(f||Fo),s.length>1&&s.sort(f||Fo)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Kf(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Oo,i.set(n,[o])):s>=r.length?(o=new Oo,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qf(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function $f(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let td=0;function ed(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nd(i,t){const e=new Qf,n=$f(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);const r=new P,o=new ue,a=new ue;function l(h,u){let f=0,d=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let m=0,p=0,A=0,v=0,_=0,x=0,w=0,y=0,S=0,C=0,M=0;h.sort(ed);const b=u===!0?Math.PI:1;for(let H=0,K=h.length;H<K;H++){const L=h[H],O=L.color,W=L.intensity,et=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=O.r*W*b,d+=O.g*W*b,g+=O.b*W*b;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(L.sh.coefficients[Q],W);M++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity*b),L.castShadow){const N=L.shadow,z=n.get(L);z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,s.directionalShadow[m]=z,s.directionalShadowMap[m]=$,s.directionalShadowMatrix[m]=L.shadow.matrix,x++}s.directional[m]=Q,m++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(O).multiplyScalar(W*b),Q.distance=et,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,s.spot[A]=Q;const N=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,N.updateMatrices(L),L.castShadow&&C++),s.spotLightMatrix[A]=N.matrix,L.castShadow){const z=n.get(L);z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,s.spotShadow[A]=z,s.spotShadowMap[A]=$,y++}A++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(O).multiplyScalar(W),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=Q,v++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity*b),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const N=L.shadow,z=n.get(L);z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,s.pointShadow[p]=z,s.pointShadowMap[p]=$,s.pointShadowMatrix[p]=L.shadow.matrix,w++}s.point[p]=Q,p++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(W*b),Q.groundColor.copy(L.groundColor).multiplyScalar(W*b),s.hemi[_]=Q,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;const I=s.hash;(I.directionalLength!==m||I.pointLength!==p||I.spotLength!==A||I.rectAreaLength!==v||I.hemiLength!==_||I.numDirectionalShadows!==x||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==M)&&(s.directional.length=m,s.spot.length=A,s.rectArea.length=v,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=y,s.spotShadowMap.length=y,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=y+S-C,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=M,I.directionalLength=m,I.pointLength=p,I.spotLength=A,I.rectAreaLength=v,I.hemiLength=_,I.numDirectionalShadows=x,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=M,s.version=td++)}function c(h,u){let f=0,d=0,g=0,m=0,p=0;const A=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){const x=h[v];if(x.isDirectionalLight){const w=s.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(A),f++}else if(x.isSpotLight){const w=s.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(A),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(A),g++}else if(x.isRectAreaLight){const w=s.rectArea[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(A),a.identity(),o.copy(x.matrixWorld),o.premultiply(A),a.extractRotation(o),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const w=s.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(A),d++}else if(x.isHemisphereLight){const w=s.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(A),p++}}}return{setup:l,setupView:c,state:s}}function Bo(i,t){const e=new nd(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function id(i,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new Bo(i,t),e.set(r,[l])):o>=a.length?(l=new Bo(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class sd extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rd extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ad=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,od=`uniform sampler2D shadow_pass;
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
}`;function ld(i,t,e){let n=new jr;const s=new ot,r=new ot,o=new he,a=new sd({depthPacking:3201}),l=new rd,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:ad,fragmentShader:od}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Pe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let A=this.type;this.render=function(y,S,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const K=A!==3&&this.type===3,L=A===3&&this.type!==3;for(let O=0,W=y.length;O<W;O++){const et=y[O],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const Q=$.getFrameExtents();if(s.multiply(Q),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,$.mapSize.y=r.y)),$.map===null||K===!0||L===!0){const z=this.type!==3?{minFilter:1003,magFilter:1003}:{};$.map!==null&&$.map.dispose(),$.map=new ti(s.x,s.y,z),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const N=$.getViewportCount();for(let z=0;z<N;z++){const V=$.getViewport(z);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),H.viewport(o),$.updateMatrices(et,z),n=$.getFrustum(),x(S,C,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===3&&v($,C),$.needsUpdate=!1}A=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,I)};function v(y,S){const C=t.update(m);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,m,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,C,d,m,null)}function _(y,S,C,M){let b=null;const I=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const H=b.uuid,K=S.uuid;let L=c[H];L===void 0&&(L={},c[H]=L);let O=L[K];O===void 0&&(O=b.clone(),L[K]=O,S.addEventListener("dispose",w)),b=O}if(b.visible=S.visible,b.wireframe=S.wireframe,M===3?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=i.properties.get(b);H.light=C}return b}function x(y,S,C,M,b){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===3)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const K=t.update(y),L=y.material;if(Array.isArray(L)){const O=K.groups;for(let W=0,et=O.length;W<et;W++){const $=O[W],Q=L[$.materialIndex];if(Q&&Q.visible){const N=_(y,Q,M,b);y.onBeforeShadow(i,y,S,C,K,N,$),i.renderBufferDirect(C,null,K,N,y,$),y.onAfterShadow(i,y,S,C,K,N,$)}}}else if(L.visible){const O=_(y,L,M,b);y.onBeforeShadow(i,y,S,C,K,O,null),i.renderBufferDirect(C,null,K,O,y,null),y.onAfterShadow(i,y,S,C,K,O,null)}}const H=y.children;for(let K=0,L=H.length;K<L;K++)x(H[K],S,C,M,b)}function w(y){y.target.removeEventListener("dispose",w);for(const C in c){const M=c[C],b=y.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function cd(i,t,e){const n=e.isWebGL2;function s(){let U=!1;const mt=new he;let gt=null;const Nt=new he(0,0,0,0);return{setMask:function(It){gt!==It&&!U&&(i.colorMask(It,It,It,It),gt=It)},setLocked:function(It){U=It},setClear:function(It,ae,oe,Ue,Xe){Xe===!0&&(It*=Ue,ae*=Ue,oe*=Ue),mt.set(It,ae,oe,Ue),Nt.equals(mt)===!1&&(i.clearColor(It,ae,oe,Ue),Nt.copy(mt))},reset:function(){U=!1,gt=null,Nt.set(-1,0,0,0)}}}function r(){let U=!1,mt=null,gt=null,Nt=null;return{setTest:function(It){It?bt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(It){mt!==It&&!U&&(i.depthMask(It),mt=It)},setFunc:function(It){if(gt!==It){switch(It){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=It}},setLocked:function(It){U=It},setClear:function(It){Nt!==It&&(i.clearDepth(It),Nt=It)},reset:function(){U=!1,mt=null,gt=null,Nt=null}}}function o(){let U=!1,mt=null,gt=null,Nt=null,It=null,ae=null,oe=null,Ue=null,Xe=null;return{setTest:function(le){U||(le?bt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(le){mt!==le&&!U&&(i.stencilMask(le),mt=le)},setFunc:function(le,qe,Cn){(gt!==le||Nt!==qe||It!==Cn)&&(i.stencilFunc(le,qe,Cn),gt=le,Nt=qe,It=Cn)},setOp:function(le,qe,Cn){(ae!==le||oe!==qe||Ue!==Cn)&&(i.stencilOp(le,qe,Cn),ae=le,oe=qe,Ue=Cn)},setLocked:function(le){U=le},setClear:function(le){Xe!==le&&(i.clearStencil(le),Xe=le)},reset:function(){U=!1,mt=null,gt=null,Nt=null,It=null,ae=null,oe=null,Ue=null,Xe=null}}}const a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let f={},d={},g=new WeakMap,m=[],p=null,A=!1,v=null,_=null,x=null,w=null,y=null,S=null,C=null,M=new Ct(0,0,0),b=0,I=!1,H=null,K=null,L=null,O=null,W=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),$=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),$=Q>=2);let z=null,V={};const B=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),ct=new he().fromArray(B),it=new he().fromArray(j);function pt(U,mt,gt,Nt){const It=new Uint8Array(4),ae=i.createTexture();i.bindTexture(U,ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<gt;oe++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(mt+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return ae}const vt={};vt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(vt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),bt(i.DEPTH_TEST),l.setFunc(3),_t(!1),T(1),bt(i.CULL_FACE),J(0);function bt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function Mt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Ut(U,mt){return d[U]!==mt?(i.bindFramebuffer(U,mt),d[U]=mt,n&&(U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function D(U,mt){let gt=m,Nt=!1;if(U)if(gt=g.get(mt),gt===void 0&&(gt=[],g.set(mt,gt)),U.isWebGLMultipleRenderTargets){const It=U.texture;if(gt.length!==It.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,oe=It.length;ae<oe;ae++)gt[ae]=i.COLOR_ATTACHMENT0+ae;gt.length=It.length,Nt=!0}}else gt[0]!==i.COLOR_ATTACHMENT0&&(gt[0]=i.COLOR_ATTACHMENT0,Nt=!0);else gt[0]!==i.BACK&&(gt[0]=i.BACK,Nt=!0);Nt&&(e.isWebGL2?i.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function ut(U){return p!==U?(i.useProgram(U),p=U,!0):!1}const tt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)tt[103]=i.MIN,tt[104]=i.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(tt[103]=U.MIN_EXT,tt[104]=U.MAX_EXT)}const ht={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function J(U,mt,gt,Nt,It,ae,oe,Ue,Xe,le){if(U===0){A===!0&&(Mt(i.BLEND),A=!1);return}if(A===!1&&(bt(i.BLEND),A=!0),U!==5){if(U!==v||le!==I){if((_!==100||y!==100)&&(i.blendEquation(i.FUNC_ADD),_=100,y=100),le)switch(U){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,w=null,S=null,C=null,M.set(0,0,0),b=0,v=U,I=le}return}It=It||mt,ae=ae||gt,oe=oe||Nt,(mt!==_||It!==y)&&(i.blendEquationSeparate(tt[mt],tt[It]),_=mt,y=It),(gt!==x||Nt!==w||ae!==S||oe!==C)&&(i.blendFuncSeparate(ht[gt],ht[Nt],ht[ae],ht[oe]),x=gt,w=Nt,S=ae,C=oe),(Ue.equals(M)===!1||Xe!==b)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Xe),M.copy(Ue),b=Xe),v=U,I=!1}function Tt(U,mt){U.side===2?Mt(i.CULL_FACE):bt(i.CULL_FACE);let gt=U.side===1;mt&&(gt=!gt),_t(gt),U.blending===1&&U.transparent===!1?J(0):J(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const Nt=U.stencilWrite;c.setTest(Nt),Nt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),G(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(U){H!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),H=U)}function T(U){U!==0?(bt(i.CULL_FACE),U!==K&&(U===1?i.cullFace(i.BACK):U===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),K=U}function E(U){U!==L&&($&&i.lineWidth(U),L=U)}function G(U,mt,gt){U?(bt(i.POLYGON_OFFSET_FILL),(O!==mt||W!==gt)&&(i.polygonOffset(mt,gt),O=mt,W=gt)):Mt(i.POLYGON_OFFSET_FILL)}function at(U){U?bt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function st(U){U===void 0&&(U=i.TEXTURE0+et-1),z!==U&&(i.activeTexture(U),z=U)}function nt(U,mt,gt){gt===void 0&&(z===null?gt=i.TEXTURE0+et-1:gt=z);let Nt=V[gt];Nt===void 0&&(Nt={type:void 0,texture:void 0},V[gt]=Nt),(Nt.type!==U||Nt.texture!==mt)&&(z!==gt&&(i.activeTexture(gt),z=gt),i.bindTexture(U,mt||vt[U]),Nt.type=U,Nt.texture=mt)}function wt(){const U=V[z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function ne(U){it.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function _e(U,mt){let gt=u.get(mt);gt===void 0&&(gt=new WeakMap,u.set(mt,gt));let Nt=gt.get(U);Nt===void 0&&(Nt=i.getUniformBlockIndex(mt,U.name),gt.set(U,Nt))}function Kt(U,mt){const Nt=u.get(mt).get(U);h.get(mt)!==Nt&&(i.uniformBlockBinding(mt,Nt,U.__bindingPointIndex),h.set(mt,Nt))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},z=null,V={},d={},g=new WeakMap,m=[],p=null,A=!1,v=null,_=null,x=null,w=null,y=null,S=null,C=null,M=new Ct(0,0,0),b=0,I=!1,H=null,K=null,L=null,O=null,W=null,ct.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:bt,disable:Mt,bindFramebuffer:Ut,drawBuffers:D,useProgram:ut,setBlending:J,setMaterial:Tt,setFlipSided:_t,setCullFace:T,setLineWidth:E,setPolygonOffset:G,setScissorTest:at,activeTexture:st,bindTexture:nt,unbindTexture:wt,compressedTexImage2D:At,compressedTexImage3D:yt,texImage2D:Pt,texImage3D:Et,updateUBOMapping:_e,uniformBlockBinding:Kt,texStorage2D:$t,texStorage3D:Gt,texSubImage2D:Lt,texSubImage3D:Wt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ee,scissor:Yt,viewport:ne,reset:dt}}function hd(i,t,e,n,s,r,o){const a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return d?new OffscreenCanvas(T,E):Is("canvas")}function m(T,E,G,at){let st=1;if((T.width>at||T.height>at)&&(st=at/Math.max(T.width,T.height)),st<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const nt=E?Lr:Math.floor,wt=nt(st*T.width),At=nt(st*T.height);u===void 0&&(u=g(wt,At));const yt=G?g(wt,At):u;return yt.width=wt,yt.height=At,yt.getContext("2d").drawImage(T,0,0,wt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+wt+"x"+At+")."),yt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return Ua(T.width)&&Ua(T.height)}function A(T){return a?!1:T.wrapS!==1001||T.wrapT!==1001||T.minFilter!==1003&&T.minFilter!==1006}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==1003&&T.minFilter!==1006}function _(T){i.generateMipmap(T)}function x(T,E,G,at,st=!1){if(a===!1)return E;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let nt=E;if(E===i.RED&&(G===i.FLOAT&&(nt=i.R32F),G===i.HALF_FLOAT&&(nt=i.R16F),G===i.UNSIGNED_BYTE&&(nt=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(nt=i.R8UI),G===i.UNSIGNED_SHORT&&(nt=i.R16UI),G===i.UNSIGNED_INT&&(nt=i.R32UI),G===i.BYTE&&(nt=i.R8I),G===i.SHORT&&(nt=i.R16I),G===i.INT&&(nt=i.R32I)),E===i.RG&&(G===i.FLOAT&&(nt=i.RG32F),G===i.HALF_FLOAT&&(nt=i.RG16F),G===i.UNSIGNED_BYTE&&(nt=i.RG8)),E===i.RGBA){const wt=st?ws:ie.getTransfer(at);G===i.FLOAT&&(nt=i.RGBA32F),G===i.HALF_FLOAT&&(nt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(nt=wt===ce?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function w(T,E,G){return v(T,G)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function y(T){return T===1003||T===1004||T===1005?i.NEAREST:i.LINEAR}function S(T){const E=T.target;E.removeEventListener("dispose",S),M(E),E.isVideoTexture&&h.delete(E)}function C(T){const E=T.target;E.removeEventListener("dispose",C),I(E)}function M(T){const E=n.get(T);if(E.__webglInit===void 0)return;const G=T.source,at=f.get(G);if(at){const st=at[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(T),Object.keys(at).length===0&&f.delete(G)}n.remove(T)}function b(T){const E=n.get(T);i.deleteTexture(E.__webglTexture);const G=T.source,at=f.get(G);delete at[E.__cacheKey],o.memory.textures--}function I(T){const E=T.texture,G=n.get(T),at=n.get(E);if(at.__webglTexture!==void 0&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(G.__webglFramebuffer[st]))for(let nt=0;nt<G.__webglFramebuffer[st].length;nt++)i.deleteFramebuffer(G.__webglFramebuffer[st][nt]);else i.deleteFramebuffer(G.__webglFramebuffer[st]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[st])}else{if(Array.isArray(G.__webglFramebuffer))for(let st=0;st<G.__webglFramebuffer.length;st++)i.deleteFramebuffer(G.__webglFramebuffer[st]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let st=0;st<G.__webglColorRenderbuffer.length;st++)G.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[st]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let st=0,nt=E.length;st<nt;st++){const wt=n.get(E[st]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(E[st])}n.remove(E),n.remove(T)}let H=0;function K(){H=0}function L(){const T=H;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),H+=1,T}function O(T){const E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function W(T,E){const G=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){const at=T.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,T,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function et(T,E){const G=n.get(T);if(T.version>0&&G.__version!==T.version){ct(G,T,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function $(T,E){const G=n.get(T);if(T.version>0&&G.__version!==T.version){ct(G,T,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function Q(T,E){const G=n.get(T);if(T.version>0&&G.__version!==T.version){it(G,T,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const N={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},z={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},V={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function B(T,E,G){if(G?(i.texParameteri(T,i.TEXTURE_WRAP_S,N[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,N[E.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,N[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,z[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,z[E.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==1001||E.wrapT!==1001)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,y(E.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,y(E.minFilter)),E.minFilter!==1003&&E.minFilter!==1006&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,V[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const at=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===1003||E.minFilter!==1005&&E.minFilter!==1008||E.type===1015&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===1016&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(T,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function j(T,E){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",S));const at=E.source;let st=f.get(at);st===void 0&&(st={},f.set(at,st));const nt=O(E);if(nt!==T.__cacheKey){st[nt]===void 0&&(st[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[nt].usedTimes++;const wt=st[T.__cacheKey];wt!==void 0&&(st[T.__cacheKey].usedTimes--,wt.usedTimes===0&&b(E)),T.__cacheKey=nt,T.__webglTexture=st[nt].texture}return G}function ct(T,E,G){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);const st=j(T,E),nt=E.source;e.bindTexture(at,T.__webglTexture,i.TEXTURE0+G);const wt=n.get(nt);if(nt.version!==wt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);const At=ie.getPrimaries(ie.workingColorSpace),yt=E.colorSpace===ln?null:ie.getPrimaries(E.colorSpace),Lt=E.colorSpace===ln||At===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Wt=A(E)&&p(E.image)===!1;let rt=m(E.image,Wt,!1,s.maxTextureSize);rt=_t(E,rt);const ee=p(rt)||a,$t=r.convert(E.format,E.colorSpace);let Gt=r.convert(E.type),Pt=x(E.internalFormat,$t,Gt,E.colorSpace,E.isVideoTexture);B(at,E,ee);let Et;const Yt=E.mipmaps,ne=a&&E.isVideoTexture!==!0&&Pt!==36196,_e=wt.__version===void 0||st===!0,Kt=w(E,rt,ee);if(E.isDepthTexture)Pt=i.DEPTH_COMPONENT,a?E.type===1015?Pt=i.DEPTH_COMPONENT32F:E.type===1014?Pt=i.DEPTH_COMPONENT24:E.type===1020?Pt=i.DEPTH24_STENCIL8:Pt=i.DEPTH_COMPONENT16:E.type===1015&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===1026&&Pt===i.DEPTH_COMPONENT&&E.type!==1012&&E.type!==1014&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=1014,Gt=r.convert(E.type)),E.format===1027&&Pt===i.DEPTH_COMPONENT&&(Pt=i.DEPTH_STENCIL,E.type!==1020&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=1020,Gt=r.convert(E.type))),_e&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Pt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,rt.width,rt.height,0,$t,Gt,null));else if(E.isDataTexture)if(Yt.length>0&&ee){ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Kt,Pt,Yt[0].width,Yt[0].height);for(let dt=0,U=Yt.length;dt<U;dt++)Et=Yt[dt],ne?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,$t,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,dt,Pt,Et.width,Et.height,0,$t,Gt,Et.data);E.generateMipmaps=!1}else ne?(_e&&e.texStorage2D(i.TEXTURE_2D,Kt,Pt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,$t,Gt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,rt.width,rt.height,0,$t,Gt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Pt,Yt[0].width,Yt[0].height,rt.depth);for(let dt=0,U=Yt.length;dt<U;dt++)Et=Yt[dt],E.format!==1023?$t!==null?ne?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,rt.depth,$t,Et.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Pt,Et.width,Et.height,rt.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,rt.depth,$t,Gt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Pt,Et.width,Et.height,rt.depth,0,$t,Gt,Et.data)}else{ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Kt,Pt,Yt[0].width,Yt[0].height);for(let dt=0,U=Yt.length;dt<U;dt++)Et=Yt[dt],E.format!==1023?$t!==null?ne?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,$t,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Pt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,$t,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,dt,Pt,Et.width,Et.height,0,$t,Gt,Et.data)}else if(E.isDataArrayTexture)ne?(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Pt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,$t,Gt,rt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,$t,Gt,rt.data);else if(E.isData3DTexture)ne?(_e&&e.texStorage3D(i.TEXTURE_3D,Kt,Pt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,$t,Gt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,$t,Gt,rt.data);else if(E.isFramebufferTexture){if(_e)if(ne)e.texStorage2D(i.TEXTURE_2D,Kt,Pt,rt.width,rt.height);else{let dt=rt.width,U=rt.height;for(let mt=0;mt<Kt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Pt,dt,U,0,$t,Gt,null),dt>>=1,U>>=1}}else if(Yt.length>0&&ee){ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Kt,Pt,Yt[0].width,Yt[0].height);for(let dt=0,U=Yt.length;dt<U;dt++)Et=Yt[dt],ne?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,$t,Gt,Et):e.texImage2D(i.TEXTURE_2D,dt,Pt,$t,Gt,Et);E.generateMipmaps=!1}else ne?(_e&&e.texStorage2D(i.TEXTURE_2D,Kt,Pt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,Gt,rt)):e.texImage2D(i.TEXTURE_2D,0,Pt,$t,Gt,rt);v(E,ee)&&_(at),wt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function it(T,E,G){if(E.image.length!==6)return;const at=j(T,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const nt=n.get(st);if(st.version!==nt.__version||at===!0){e.activeTexture(i.TEXTURE0+G);const wt=ie.getPrimaries(ie.workingColorSpace),At=E.colorSpace===ln?null:ie.getPrimaries(E.colorSpace),yt=E.colorSpace===ln||wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,Wt=E.image[0]&&E.image[0].isDataTexture,rt=[];for(let dt=0;dt<6;dt++)!Lt&&!Wt?rt[dt]=m(E.image[dt],!1,!0,s.maxCubemapSize):rt[dt]=Wt?E.image[dt].image:E.image[dt],rt[dt]=_t(E,rt[dt]);const ee=rt[0],$t=p(ee)||a,Gt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),Et=x(E.internalFormat,Gt,Pt,E.colorSpace),Yt=a&&E.isVideoTexture!==!0,ne=nt.__version===void 0||at===!0;let _e=w(E,ee,$t);B(i.TEXTURE_CUBE_MAP,E,$t);let Kt;if(Lt){Yt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Et,ee.width,ee.height);for(let dt=0;dt<6;dt++){Kt=rt[dt].mipmaps;for(let U=0;U<Kt.length;U++){const mt=Kt[U];E.format!==1023?Gt!==null?Yt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,mt.width,mt.height,Gt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,Et,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,0,0,mt.width,mt.height,Gt,Pt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U,Et,mt.width,mt.height,0,Gt,Pt,mt.data)}}}else{Kt=E.mipmaps,Yt&&ne&&(Kt.length>0&&_e++,e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Et,rt[0].width,rt[0].height));for(let dt=0;dt<6;dt++)if(Wt){Yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,rt[dt].width,rt[dt].height,Gt,Pt,rt[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Et,rt[dt].width,rt[dt].height,0,Gt,Pt,rt[dt].data);for(let U=0;U<Kt.length;U++){const gt=Kt[U].image[dt].image;Yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,gt.width,gt.height,Gt,Pt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,Et,gt.width,gt.height,0,Gt,Pt,gt.data)}}else{Yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Gt,Pt,rt[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Et,Gt,Pt,rt[dt]);for(let U=0;U<Kt.length;U++){const mt=Kt[U];Yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,0,0,Gt,Pt,mt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,U+1,Et,Gt,Pt,mt.image[dt])}}}v(E,$t)&&_(i.TEXTURE_CUBE_MAP),nt.__version=st.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function pt(T,E,G,at,st,nt){const wt=r.convert(G.format,G.colorSpace),At=r.convert(G.type),yt=x(G.internalFormat,wt,At,G.colorSpace);if(!n.get(E).__hasExternalTextures){const Wt=Math.max(1,E.width>>nt),rt=Math.max(1,E.height>>nt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,nt,yt,Wt,rt,E.depth,0,wt,At,null):e.texImage2D(st,nt,yt,Wt,rt,0,wt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),J(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,n.get(G).__webglTexture,0,ht(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,n.get(G).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(T,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let at=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(G||J(E)){const st=E.depthTexture;st&&st.isDepthTexture&&(st.type===1015?at=i.DEPTH_COMPONENT32F:st.type===1014&&(at=i.DEPTH_COMPONENT24));const nt=ht(E);J(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,at,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){const at=ht(E);G&&J(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,E.width,E.height):J(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{const at=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let st=0;st<at.length;st++){const nt=at[st],wt=r.convert(nt.format,nt.colorSpace),At=r.convert(nt.type),yt=x(nt.internalFormat,wt,At,nt.colorSpace),Lt=ht(E);G&&J(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,yt,E.width,E.height):J(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const at=n.get(E.depthTexture).__webglTexture,st=ht(E);if(E.depthTexture.format===1026)J(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(E.depthTexture.format===1027)J(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Mt(T){const E=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");bt(E.__webglFramebuffer,T)}else if(G){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]=i.createRenderbuffer(),vt(E.__webglDepthbuffer[at],T,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),vt(E.__webglDepthbuffer,T,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(T,E,G){const at=n.get(T);E!==void 0&&pt(at.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Mt(T)}function D(T){const E=T.texture,G=n.get(T),at=n.get(E);T.addEventListener("dispose",C),T.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,o.memory.textures++);const st=T.isWebGLCubeRenderTarget===!0,nt=T.isWebGLMultipleRenderTargets===!0,wt=p(T)||a;if(st){G.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[At]=[];for(let yt=0;yt<E.mipmaps.length;yt++)G.__webglFramebuffer[At][yt]=i.createFramebuffer()}else G.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let At=0;At<E.mipmaps.length;At++)G.__webglFramebuffer[At]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(nt)if(s.drawBuffers){const At=T.texture;for(let yt=0,Lt=At.length;yt<Lt;yt++){const Wt=n.get(At[yt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&J(T)===!1){const At=nt?E:[E];G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<At.length;yt++){const Lt=At[yt];G.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);const Wt=r.convert(Lt.format,Lt.colorSpace),rt=r.convert(Lt.type),ee=x(Lt.internalFormat,Wt,rt,Lt.colorSpace,T.isXRRenderTarget===!0),$t=ht(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),B(i.TEXTURE_CUBE_MAP,E,wt);for(let At=0;At<6;At++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)pt(G.__webglFramebuffer[At][yt],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,yt);else pt(G.__webglFramebuffer[At],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);v(E,wt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){const At=T.texture;for(let yt=0,Lt=At.length;yt<Lt;yt++){const Wt=At[yt],rt=n.get(Wt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),B(i.TEXTURE_2D,Wt,wt),pt(G.__webglFramebuffer,T,Wt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(Wt,wt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?At=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,at.__webglTexture),B(At,E,wt),a&&E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)pt(G.__webglFramebuffer[yt],T,E,i.COLOR_ATTACHMENT0,At,yt);else pt(G.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,At,0);v(E,wt)&&_(At),e.unbindTexture()}T.depthBuffer&&Mt(T)}function ut(T){const E=p(T)||a,G=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let at=0,st=G.length;at<st;at++){const nt=G[at];if(v(nt,E)){const wt=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(nt).__webglTexture;e.bindTexture(wt,At),_(wt),e.unbindTexture()}}}function tt(T){if(a&&T.samples>0&&J(T)===!1){const E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],G=T.width,at=T.height;let st=i.COLOR_BUFFER_BIT;const nt=[],wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),yt=T.isWebGLMultipleRenderTargets===!0;if(yt)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){nt.push(i.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&nt.push(wt);const Wt=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(Wt===!1&&(T.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]),Wt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[wt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[wt])),yt){const rt=n.get(E[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,G,at,0,0,G,at,st,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);const Wt=n.get(E[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function ht(T){return Math.min(s.maxSamples,T.samples)}function J(T){const E=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(T){const E=o.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function _t(T,E){const G=T.colorSpace,at=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===1035||G!==Pn&&G!==ln&&(ie.getTransfer(G)===ce?a===!1?t.has("EXT_sRGB")===!0&&at===1023?(T.format=1035,T.minFilter=1006,T.generateMipmaps=!1):E=za.sRGBToLinear(E):(at!==1023||st!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}this.allocateTextureUnit=L,this.resetTextureUnits=K,this.setTexture2D=W,this.setTexture2DArray=et,this.setTexture3D=$,this.setTextureCube=Q,this.rebindTextures=Ut,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=J}function ud(i,t,e){const n=e.isWebGL2;function s(r,o=ln){let a;const l=ie.getTransfer(o);if(r===1009)return i.UNSIGNED_BYTE;if(r===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===1012)return i.UNSIGNED_SHORT;if(r===1013)return i.INT;if(r===1014)return i.UNSIGNED_INT;if(r===1015)return i.FLOAT;if(r===1016)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===1023)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===1026)return i.DEPTH_COMPONENT;if(r===1027)return i.DEPTH_STENCIL;if(r===1035)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===1029)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===1031)return i.RG_INTEGER;if(r===1033)return i.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(l===ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===37492||r===37496)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===37492)return l===ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===37808)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===36492)return l===ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class fd extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class de extends se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dd={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const m of t.hand.values()){const p=e.getJointPose(m,n),A=this._getHandJoint(c,m);p!==null&&(A.matrix.fromArray(p.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=p.radius),A.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pd extends Ai{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const m=e.getContextAttributes();let p=null,A=null;const v=[],_=[],x=new ot;let w=null;const y=new Je;y.layers.enable(1),y.viewport=new he;const S=new Je;S.layers.enable(2),S.viewport=new he;const C=[y,S],M=new fd;M.layers.enable(1),M.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=v[B];return j===void 0&&(j=new sa,v[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=v[B];return j===void 0&&(j=new sa,v[B]=j),j.getGripSpace()},this.getHand=function(B){let j=v[B];return j===void 0&&(j=new sa,v[B]=j),j.getHandSpace()};function H(B){const j=_.indexOf(B.inputSource);if(j===-1)return;const ct=v[j];ct!==void 0&&(ct.update(B.inputSource,B.frame,c||o),ct.dispatchEvent({type:B.type,data:B.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",L);for(let B=0;B<v.length;B++){const j=_[B];j!==null&&(_[B]=null,v[B].disconnect(j))}b=null,I=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,A=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const j={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new ti(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ct=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?1027:1026,ct=m.stencil?1020:1014);const pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new ti(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new _o(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});const vt=t.properties.get(A);vt.__ignoreDepthValues=f.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(B){for(let j=0;j<B.removed.length;j++){const ct=B.removed[j],it=_.indexOf(ct);it>=0&&(_[it]=null,v[it].disconnect(ct))}for(let j=0;j<B.added.length;j++){const ct=B.added[j];let it=_.indexOf(ct);if(it===-1){for(let vt=0;vt<v.length;vt++)if(vt>=_.length){_.push(ct),it=vt;break}else if(_[vt]===null){_[vt]=ct,it=vt;break}if(it===-1)break}const pt=v[it];pt&&pt.connect(ct)}}const O=new P,W=new P;function et(B,j,ct){O.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(ct.matrixWorld);const it=O.distanceTo(W),pt=j.projectionMatrix.elements,vt=ct.projectionMatrix.elements,bt=pt[14]/(pt[10]-1),Mt=pt[14]/(pt[10]+1),Ut=(pt[9]+1)/pt[5],D=(pt[9]-1)/pt[5],ut=(pt[8]-1)/pt[0],tt=(vt[8]+1)/vt[0],ht=bt*ut,J=bt*tt,Tt=it/(-ut+tt),_t=Tt*-ut;j.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(_t),B.translateZ(Tt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();const T=bt+Tt,E=Mt+Tt,G=ht-_t,at=J+(it-_t),st=Ut*Mt/E*T,nt=D*Mt/E*T;B.projectionMatrix.makePerspective(G,at,st,nt,T,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function $(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;M.near=S.near=y.near=B.near,M.far=S.far=y.far=B.far,(b!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,I=M.far);const j=B.parent,ct=M.cameras;$(M,j);for(let it=0;it<ct.length;it++)$(ct[it],j);ct.length===2?et(M,y,S):M.projectionMatrix.copy(y.projectionMatrix),Q(B,M,j)};function Q(B,j,ct){ct===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(ct.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ls*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let N=null;function z(B,j){if(h=j.getViewerPose(c||o),g=j,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let it=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let pt=0;pt<ct.length;pt++){const vt=ct[pt];let bt=null;if(d!==null)bt=d.getViewport(vt);else{const Ut=u.getViewSubImage(f,vt);bt=Ut.viewport,pt===0&&(t.setRenderTargetTextures(A,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(A))}let Mt=C[pt];Mt===void 0&&(Mt=new Je,Mt.layers.enable(pt),Mt.viewport=new he,C[pt]=Mt),Mt.matrix.fromArray(vt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(vt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(bt.x,bt.y,bt.width,bt.height),pt===0&&(M.matrix.copy(Mt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(Mt)}}for(let ct=0;ct<v.length;ct++){const it=_[ct],pt=v[ct];it!==null&&pt!==void 0&&pt.update(it,j,c||o)}N&&N(B,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const V=new co;V.setAnimationLoop(z),this.setAnimationLoop=function(B){N=B},this.dispose=function(){}}}function Ad(i,t){function e(p,A){p.matrixAutoUpdate===!0&&p.updateMatrix(),A.value.copy(p.matrix)}function n(p,A){A.color.getRGB(p.fogColor.value,ao(i)),A.isFog?(p.fogNear.value=A.near,p.fogFar.value=A.far):A.isFogExp2&&(p.fogDensity.value=A.density)}function s(p,A,v,_,x){A.isMeshBasicMaterial||A.isMeshLambertMaterial?r(p,A):A.isMeshToonMaterial?(r(p,A),u(p,A)):A.isMeshPhongMaterial?(r(p,A),h(p,A)):A.isMeshStandardMaterial?(r(p,A),f(p,A),A.isMeshPhysicalMaterial&&d(p,A,x)):A.isMeshMatcapMaterial?(r(p,A),g(p,A)):A.isMeshDepthMaterial?r(p,A):A.isMeshDistanceMaterial?(r(p,A),m(p,A)):A.isMeshNormalMaterial?r(p,A):A.isLineBasicMaterial?(o(p,A),A.isLineDashedMaterial&&a(p,A)):A.isPointsMaterial?l(p,A,v,_):A.isSpriteMaterial?c(p,A):A.isShadowMaterial?(p.color.value.copy(A.color),p.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(p,A){p.opacity.value=A.opacity,A.color&&p.diffuse.value.copy(A.color),A.emissive&&p.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.bumpMap&&(p.bumpMap.value=A.bumpMap,e(A.bumpMap,p.bumpMapTransform),p.bumpScale.value=A.bumpScale,A.side===1&&(p.bumpScale.value*=-1)),A.normalMap&&(p.normalMap.value=A.normalMap,e(A.normalMap,p.normalMapTransform),p.normalScale.value.copy(A.normalScale),A.side===1&&p.normalScale.value.negate()),A.displacementMap&&(p.displacementMap.value=A.displacementMap,e(A.displacementMap,p.displacementMapTransform),p.displacementScale.value=A.displacementScale,p.displacementBias.value=A.displacementBias),A.emissiveMap&&(p.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,p.emissiveMapTransform)),A.specularMap&&(p.specularMap.value=A.specularMap,e(A.specularMap,p.specularMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest);const v=t.get(A).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=A.reflectivity,p.ior.value=A.ior,p.refractionRatio.value=A.refractionRatio),A.lightMap){p.lightMap.value=A.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=A.lightMapIntensity*_,e(A.lightMap,p.lightMapTransform)}A.aoMap&&(p.aoMap.value=A.aoMap,p.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,p.aoMapTransform))}function o(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform))}function a(p,A){p.dashSize.value=A.dashSize,p.totalSize.value=A.dashSize+A.gapSize,p.scale.value=A.scale}function l(p,A,v,_){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.size.value=A.size*v,p.scale.value=_*.5,A.map&&(p.map.value=A.map,e(A.map,p.uvTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function c(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.rotation.value=A.rotation,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function h(p,A){p.specular.value.copy(A.specular),p.shininess.value=Math.max(A.shininess,1e-4)}function u(p,A){A.gradientMap&&(p.gradientMap.value=A.gradientMap)}function f(p,A){p.metalness.value=A.metalness,A.metalnessMap&&(p.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,p.metalnessMapTransform)),p.roughness.value=A.roughness,A.roughnessMap&&(p.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,p.roughnessMapTransform)),t.get(A).envMap&&(p.envMapIntensity.value=A.envMapIntensity)}function d(p,A,v){p.ior.value=A.ior,A.sheen>0&&(p.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),p.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(p.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,p.sheenColorMapTransform)),A.sheenRoughnessMap&&(p.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,p.sheenRoughnessMapTransform))),A.clearcoat>0&&(p.clearcoat.value=A.clearcoat,p.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(p.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,p.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(p.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===1&&p.clearcoatNormalScale.value.negate())),A.iridescence>0&&(p.iridescence.value=A.iridescence,p.iridescenceIOR.value=A.iridescenceIOR,p.iridescenceThicknessMinimum.value=A.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=A.iridescenceThicknessRange[1],A.iridescenceMap&&(p.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,p.iridescenceMapTransform)),A.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),A.transmission>0&&(p.transmission.value=A.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),A.transmissionMap&&(p.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,p.transmissionMapTransform)),p.thickness.value=A.thickness,A.thicknessMap&&(p.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=A.attenuationDistance,p.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(p.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(p.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=A.specularIntensity,p.specularColor.value.copy(A.specularColor),A.specularColorMap&&(p.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,p.specularColorMapTransform)),A.specularIntensityMap&&(p.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,A){A.matcap&&(p.matcap.value=A.matcap)}function m(p,A){const v=t.get(A).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function md(i,t,e,n){let s={},r={},o=[];const a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){const x=_.program;n.uniformBlockBinding(v,x)}function c(v,_){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",p));const w=_.program;n.updateUBOMapping(v,w);const y=t.render.frame;r[v.id]!==y&&(f(v),r[v.id]=y)}function h(v){const _=u();v.__bindingPointIndex=_;const x=i.createBuffer(),w=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const _=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,S=x.length;y<S;y++){const C=Array.isArray(x[y])?x[y]:[x[y]];for(let M=0,b=C.length;M<b;M++){const I=C[M];if(d(I,y,M,w)===!0){const H=I.__offset,K=Array.isArray(I.value)?I.value:[I.value];let L=0;for(let O=0;O<K.length;O++){const W=K[O],et=m(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+L,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,L),L+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,x,w){const y=v.value,S=_+"_"+x;if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:w[S]=y.clone(),!0;{const C=w[S];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[S]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function g(v){const _=v.uniforms;let x=0;const w=16;for(let S=0,C=_.length;S<C;S++){const M=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,I=M.length;b<I;b++){const H=M[b],K=Array.isArray(H.value)?H.value:[H.value];for(let L=0,O=K.length;L<O;L++){const W=K[L],et=m(W),$=x%w;$!==0&&w-$<et.boundary&&(x+=w-$),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=et.storage}}}const y=x%w;return y>0&&(x+=w-y),v.__size=x,v.__cache={},this}function m(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){const _=v.target;_.removeEventListener("dispose",p);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function A(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:A}}class zo{constructor(t={}){const{canvas:e=Xl(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;const d=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const A=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;const _=this;let x=!1,w=0,y=0,S=null,C=-1,M=null;const b=new he,I=new he;let H=null;const K=new Ct(0);let L=0,O=e.width,W=e.height,et=1,$=null,Q=null;const N=new he(0,0,O,W),z=new he(0,0,O,W);let V=!1;const B=new jr;let j=!1,ct=!1,it=null;const pt=new ue,vt=new ot,bt=new P,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ut(){return S===null?et:1}let D=n;function ut(R,k){for(let q=0;q<R.length;q++){const Y=R[q],X=e.getContext(Y,k);if(X!==null)return X}return null}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rr}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const k=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&k.shift(),D=ut(k,R),D===null)throw ut(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let tt,ht,J,Tt,_t,T,E,G,at,st,nt,wt,At,yt,Lt,Wt,rt,ee,$t,Gt,Pt,Et,Yt,ne;function _e(){tt=new bu(D),ht=new vu(D,tt,t),tt.init(ht),Et=new ud(D,tt,ht),J=new cd(D,tt,ht),Tt=new Ru(D),_t=new jf,T=new hd(D,tt,J,_t,ht,Et,Tt),E=new Mu(_),G=new Eu(_),at=new mc(D,ht),Yt=new gu(D,tt,at,ht),st=new Tu(D,at,Tt,Yt),nt=new Iu(D,st,at,Tt),$t=new Lu(D,ht,T),Wt=new xu(_t),wt=new Zf(_,E,G,tt,ht,Yt,Wt),At=new Ad(_,_t),yt=new Kf,Lt=new id(tt,ht),ee=new mu(_,E,G,J,nt,f,l),rt=new ld(_,nt,ht),ne=new md(D,Tt,ht,J),Gt=new _u(D,tt,Tt,ht),Pt=new wu(D,tt,Tt,ht),Tt.programs=wt.programs,_.capabilities=ht,_.extensions=tt,_.properties=_t,_.renderLists=yt,_.shadowMap=rt,_.state=J,_.info=Tt}_e();const Kt=new pd(_,D);this.xr=Kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(R){R!==void 0&&(et=R,this.setSize(O,W,!1))},this.getSize=function(R){return R.set(O,W)},this.setSize=function(R,k,q=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,W=k,e.width=Math.floor(R*et),e.height=Math.floor(k*et),q===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(O*et,W*et).floor()},this.setDrawingBufferSize=function(R,k,q){O=R,W=k,et=q,e.width=Math.floor(R*q),e.height=Math.floor(k*q),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(N)},this.setViewport=function(R,k,q,Y){R.isVector4?N.set(R.x,R.y,R.z,R.w):N.set(R,k,q,Y),J.viewport(b.copy(N).multiplyScalar(et).floor())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,k,q,Y){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,k,q,Y),J.scissor(I.copy(z).multiplyScalar(et).floor())},this.getScissorTest=function(){return V},this.setScissorTest=function(R){J.setScissorTest(V=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(R=!0,k=!0,q=!0){let Y=0;if(R){let X=!1;if(S!==null){const xt=S.texture.format;X=xt===1033||xt===1031||xt===1029}if(X){const xt=S.texture.type,Rt=xt===1009||xt===1014||xt===1012||xt===1020||xt===1017||xt===1018,Dt=ee.getClearColor(),Ot=ee.getClearAlpha(),Zt=Dt.r,Vt=Dt.g,Xt=Dt.b;Rt?(d[0]=Zt,d[1]=Vt,d[2]=Xt,d[3]=Ot,D.clearBufferuiv(D.COLOR,0,d)):(g[0]=Zt,g[1]=Vt,g[2]=Xt,g[3]=Ot,D.clearBufferiv(D.COLOR,0,g))}else Y|=D.COLOR_BUFFER_BIT}k&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),Lt.dispose(),_t.dispose(),E.dispose(),G.dispose(),nt.dispose(),Yt.dispose(),ne.dispose(),wt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",Xe),Kt.removeEventListener("sessionend",le),it&&(it.dispose(),it=null),qe.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const R=Tt.autoReset,k=rt.enabled,q=rt.autoUpdate,Y=rt.needsUpdate,X=rt.type;_e(),Tt.autoReset=R,rt.enabled=k,rt.autoUpdate=q,rt.needsUpdate=Y,rt.type=X}function mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){const k=R.target;k.removeEventListener("dispose",gt),Nt(k)}function Nt(R){It(R),_t.remove(R)}function It(R){const k=_t.get(R).programs;k!==void 0&&(k.forEach(function(q){wt.releaseProgram(q)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,q,Y,X,xt){k===null&&(k=Mt);const Rt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=rA(R,k,q,Y,X);J.setMaterial(Y,Rt);let Ot=q.index,Zt=1;if(Y.wireframe===!0){if(Ot=st.getWireframeAttribute(q),Ot===void 0)return;Zt=2}const Vt=q.drawRange,Xt=q.attributes.position;let Me=Vt.start*Zt,on=(Vt.start+Vt.count)*Zt;xt!==null&&(Me=Math.max(Me,xt.start*Zt),on=Math.min(on,(xt.start+xt.count)*Zt)),Ot!==null?(Me=Math.max(Me,0),on=Math.min(on,Ot.count)):Xt!=null&&(Me=Math.max(Me,0),on=Math.min(on,Xt.count));const Ne=on-Me;if(Ne<0||Ne===1/0)return;Yt.setup(X,Y,Dt,q,Ot);let Vn,me=Gt;if(Ot!==null&&(Vn=at.get(Ot),me=Pt,me.setIndex(Vn)),X.isMesh)Y.wireframe===!0?(J.setLineWidth(Y.wireframeLinewidth*Ut()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(X.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),J.setLineWidth(Qt*Ut()),X.isLineSegments?me.setMode(D.LINES):X.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else X.isPoints?me.setMode(D.POINTS):X.isSprite&&me.setMode(D.TRIANGLES);if(X.isBatchedMesh)me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)me.renderInstances(Me,Ne,X.count);else if(q.isInstancedBufferGeometry){const Qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ca=Math.min(q.instanceCount,Qt);me.renderInstances(Me,Ne,Ca)}else me.render(Me,Ne)};function ae(R,k,q){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,wr(R,k,q),R.side=0,R.needsUpdate=!0,wr(R,k,q),R.side=2):wr(R,k,q)}this.compile=function(R,k,q=null){q===null&&(q=R),p=Lt.get(q),p.init(),v.push(p),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==q&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights(_._useLegacyLights);const Y=new Set;return R.traverse(function(X){const xt=X.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){const Dt=xt[Rt];ae(Dt,q,X),Y.add(Dt)}else ae(xt,q,X),Y.add(xt)}),v.pop(),p=null,Y},this.compileAsync=function(R,k,q=null){const Y=this.compile(R,k,q);return new Promise(X=>{function xt(){if(Y.forEach(function(Rt){_t.get(Rt).currentProgram.isReady()&&Y.delete(Rt)}),Y.size===0){X(R);return}setTimeout(xt,10)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let oe=null;function Ue(R){oe&&oe(R)}function Xe(){qe.stop()}function le(){qe.start()}const qe=new co;qe.setAnimationLoop(Ue),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){oe=R,Kt.setAnimationLoop(R),R===null?qe.stop():qe.start()},Kt.addEventListener("sessionstart",Xe),Kt.addEventListener("sessionend",le),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(k),k=Kt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,S),p=Lt.get(R,v.length),p.init(),v.push(p),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B.setFromProjectionMatrix(pt),ct=this.localClippingEnabled,j=Wt.init(this.clippingPlanes,ct),m=yt.get(R,A.length),m.init(),A.push(m),Cn(R,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,Q),this.info.render.frame++,j===!0&&Wt.beginShadows();const q=p.state.shadowsArray;if(rt.render(q,R,k),j===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(m,R),p.setupLights(_._useLegacyLights),k.isArrayCamera){const Y=k.cameras;for(let X=0,xt=Y.length;X<xt;X++){const Rt=Y[X];Bl(m,R,Rt,Rt.viewport)}}else Bl(m,R,k);S!==null&&(T.updateMultisampleRenderTarget(S),T.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,k),Yt.resetDefaultState(),C=-1,M=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Cn(R,k,q,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){Y&&bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);const Rt=nt.update(R),Dt=R.material;Dt.visible&&m.push(R,Rt,Dt,q,bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){const Rt=nt.update(R),Dt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),bt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),bt.copy(Rt.boundingSphere.center)),bt.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Dt)){const Ot=Rt.groups;for(let Zt=0,Vt=Ot.length;Zt<Vt;Zt++){const Xt=Ot[Zt],Me=Dt[Xt.materialIndex];Me&&Me.visible&&m.push(R,Rt,Me,q,bt.z,Xt)}}else Dt.visible&&m.push(R,Rt,Dt,q,bt.z,null)}}const xt=R.children;for(let Rt=0,Dt=xt.length;Rt<Dt;Rt++)Cn(xt[Rt],k,q,Y)}function Bl(R,k,q,Y){const X=R.opaque,xt=R.transmissive,Rt=R.transparent;p.setupLightsView(q),j===!0&&Wt.setGlobalState(_.clippingPlanes,q),xt.length>0&&sA(X,xt,k,q),Y&&J.viewport(b.copy(Y)),X.length>0&&Tr(X,k,q),xt.length>0&&Tr(xt,k,q),Rt.length>0&&Tr(Rt,k,q),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function sA(R,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;const xt=ht.isWebGL2;it===null&&(it=new ti(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?1016:1009,minFilter:1008,samples:xt?4:0})),_.getDrawingBufferSize(vt),xt?it.setSize(vt.x,vt.y):it.setSize(Lr(vt.x),Lr(vt.y));const Rt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(K),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();const Dt=_.toneMapping;_.toneMapping=0,Tr(R,q,Y),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it);let Ot=!1;for(let Zt=0,Vt=k.length;Zt<Vt;Zt++){const Xt=k[Zt],Me=Xt.object,on=Xt.geometry,Ne=Xt.material,Vn=Xt.group;if(Ne.side===2&&Me.layers.test(Y.layers)){const me=Ne.side;Ne.side=1,Ne.needsUpdate=!0,zl(Me,q,Y,on,Ne,Vn),Ne.side=me,Ne.needsUpdate=!0,Ot=!0}}Ot===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it)),_.setRenderTarget(Rt),_.setClearColor(K,L),_.toneMapping=Dt}function Tr(R,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let X=0,xt=R.length;X<xt;X++){const Rt=R[X],Dt=Rt.object,Ot=Rt.geometry,Zt=Y===null?Rt.material:Y,Vt=Rt.group;Dt.layers.test(q.layers)&&zl(Dt,k,q,Ot,Zt,Vt)}}function zl(R,k,q,Y,X,xt){R.onBeforeRender(_,k,q,Y,X,xt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,k,q,Y,R,xt),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,_.renderBufferDirect(q,k,Y,X,R,xt),X.side=0,X.needsUpdate=!0,_.renderBufferDirect(q,k,Y,X,R,xt),X.side=2):_.renderBufferDirect(q,k,Y,X,R,xt),R.onAfterRender(_,k,q,Y,X,xt)}function wr(R,k,q){k.isScene!==!0&&(k=Mt);const Y=_t.get(R),X=p.state.lights,xt=p.state.shadowsArray,Rt=X.state.version,Dt=wt.getParameters(R,X.state,xt,k,q),Ot=wt.getProgramCacheKey(Dt);let Zt=Y.programs;Y.environment=R.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(R.isMeshStandardMaterial?G:E).get(R.envMap||Y.environment),Zt===void 0&&(R.addEventListener("dispose",gt),Zt=new Map,Y.programs=Zt);let Vt=Zt.get(Ot);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===Rt)return kl(R,Dt),Vt}else Dt.uniforms=wt.getUniforms(R),R.onBuild(q,Dt,_),R.onBeforeCompile(Dt,_),Vt=wt.acquireProgram(Dt,Ot),Zt.set(Ot,Vt),Y.uniforms=Dt.uniforms;const Xt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=Wt.uniform),kl(R,Dt),Y.needsLights=oA(R),Y.lightsStateVersion=Rt,Y.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function Gl(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=ir.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function kl(R,k){const q=_t.get(R);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function rA(R,k,q,Y,X){k.isScene!==!0&&(k=Mt),T.resetTextureUnits();const xt=k.fog,Rt=Y.isMeshStandardMaterial?k.environment:null,Dt=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Pn,Ot=(Y.isMeshStandardMaterial?G:E).get(Y.envMap||Rt),Zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xt=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,on=!!q.morphAttributes.color;let Ne=0;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ne=_.toneMapping);const Vn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=Vn!==void 0?Vn.length:0,Qt=_t.get(Y),Ca=p.state.lights;if(j===!0&&(ct===!0||R!==M)){const pn=R===M&&Y.id===C;Wt.setState(Y,R,pn)}let ve=!1;Y.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ca.state.version||Qt.outputColorSpace!==Dt||X.isBatchedMesh&&Qt.batching===!1||!X.isBatchedMesh&&Qt.batching===!0||X.isInstancedMesh&&Qt.instancing===!1||!X.isInstancedMesh&&Qt.instancing===!0||X.isSkinnedMesh&&Qt.skinning===!1||!X.isSkinnedMesh&&Qt.skinning===!0||X.isInstancedMesh&&Qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Qt.instancingColor===!1&&X.instanceColor!==null||Qt.envMap!==Ot||Y.fog===!0&&Qt.fog!==xt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Wt.numPlanes||Qt.numIntersection!==Wt.numIntersection)||Qt.vertexAlphas!==Zt||Qt.vertexTangents!==Vt||Qt.morphTargets!==Xt||Qt.morphNormals!==Me||Qt.morphColors!==on||Qt.toneMapping!==Ne||ht.isWebGL2===!0&&Qt.morphTargetsCount!==me)&&(ve=!0):(ve=!0,Qt.__version=Y.version);let di=Qt.currentProgram;ve===!0&&(di=wr(Y,k,X));let Hl=!1,bs=!1,Pa=!1;const He=di.getUniforms(),pi=Qt.uniforms;if(J.useProgram(di.program)&&(Hl=!0,bs=!0,Pa=!0),Y.id!==C&&(C=Y.id,bs=!0),Hl||M!==R){He.setValue(D,"projectionMatrix",R.projectionMatrix),He.setValue(D,"viewMatrix",R.matrixWorldInverse);const pn=He.map.cameraPosition;pn!==void 0&&pn.setValue(D,bt.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&He.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,bs=!0,Pa=!0)}if(X.isSkinnedMesh){He.setOptional(D,X,"bindMatrix"),He.setOptional(D,X,"bindMatrixInverse");const pn=X.skeleton;pn&&(ht.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),He.setValue(D,"boneTexture",pn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(He.setOptional(D,X,"batchingTexture"),He.setValue(D,"batchingTexture",X._matricesTexture,T));const La=q.morphAttributes;if((La.position!==void 0||La.normal!==void 0||La.color!==void 0&&ht.isWebGL2===!0)&&$t.update(X,q,di),(bs||Qt.receiveShadow!==X.receiveShadow)&&(Qt.receiveShadow=X.receiveShadow,He.setValue(D,"receiveShadow",X.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(pi.envMap.value=Ot,pi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),bs&&(He.setValue(D,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&aA(pi,Pa),xt&&Y.fog===!0&&At.refreshFogUniforms(pi,xt),At.refreshMaterialUniforms(pi,Y,et,W,it),ir.upload(D,Gl(Qt),pi,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ir.upload(D,Gl(Qt),pi,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&He.setValue(D,"center",X.center),He.setValue(D,"modelViewMatrix",X.modelViewMatrix),He.setValue(D,"normalMatrix",X.normalMatrix),He.setValue(D,"modelMatrix",X.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const pn=Y.uniformsGroups;for(let Ia=0,lA=pn.length;Ia<lA;Ia++)if(ht.isWebGL2){const Vl=pn[Ia];ne.update(Vl,di),ne.bind(Vl,di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return di}function aA(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function oA(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,k,q){_t.get(R.texture).__webglTexture=k,_t.get(R.depthTexture).__webglTexture=q;const Y=_t.get(R);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,k){const q=_t.get(R);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,q=0){S=R,w=k,y=q;let Y=!0,X=null,xt=!1,Rt=!1;if(R){const Ot=_t.get(R);Ot.__useDefaultFramebuffer!==void 0?(J.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1):Ot.__webglFramebuffer===void 0?T.setupRenderTarget(R):Ot.__hasExternalTextures&&T.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);const Zt=R.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Rt=!0);const Vt=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?X=Vt[k][q]:X=Vt[k],xt=!0):ht.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?X=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?X=Vt[q]:X=Vt,b.copy(R.viewport),I.copy(R.scissor),H=R.scissorTest}else b.copy(N).multiplyScalar(et).floor(),I.copy(z).multiplyScalar(et).floor(),H=V;if(J.bindFramebuffer(D.FRAMEBUFFER,X)&&ht.drawBuffers&&Y&&J.drawBuffers(R,X),J.viewport(b),J.scissor(I),J.setScissorTest(H),xt){const Ot=_t.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,q)}else if(Rt){const Ot=_t.get(R.texture),Zt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,q||0,Zt)}C=-1},this.readRenderTargetPixels=function(R,k,q,Y,X,xt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){J.bindFramebuffer(D.FRAMEBUFFER,Dt);try{const Ot=R.texture,Zt=Ot.format,Vt=Ot.type;if(Zt!==1023&&Et.convert(Zt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Xt=Vt===1016&&(tt.has("EXT_color_buffer_half_float")||ht.isWebGL2&&tt.has("EXT_color_buffer_float"));if(Vt!==1009&&Et.convert(Vt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===1015&&(ht.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&q>=0&&q<=R.height-X&&D.readPixels(k,q,Y,X,Et.convert(Zt),Et.convert(Vt),xt)}finally{const Ot=S!==null?_t.get(S).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(R,k,q=0){const Y=Math.pow(2,-q),X=Math.floor(k.image.width*Y),xt=Math.floor(k.image.height*Y);T.setTexture2D(k,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,R.x,R.y,X,xt),J.unbindTexture()},this.copyTextureToTexture=function(R,k,q,Y=0){const X=k.image.width,xt=k.image.height,Rt=Et.convert(q.format),Dt=Et.convert(q.type);T.setTexture2D(q,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Y,R.x,R.y,X,xt,Rt,Dt,k.image.data):k.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Y,R.x,R.y,k.mipmaps[0].width,k.mipmaps[0].height,Rt,k.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,Y,R.x,R.y,Rt,Dt,k.image),Y===0&&q.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),J.unbindTexture()},this.copyTextureToTexture3D=function(R,k,q,Y,X=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const xt=R.max.x-R.min.x+1,Rt=R.max.y-R.min.y+1,Dt=R.max.z-R.min.z+1,Ot=Et.convert(Y.format),Zt=Et.convert(Y.type);let Vt;if(Y.isData3DTexture)T.setTexture3D(Y,0),Vt=D.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)T.setTexture2DArray(Y,0),Vt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);const Xt=D.getParameter(D.UNPACK_ROW_LENGTH),Me=D.getParameter(D.UNPACK_IMAGE_HEIGHT),on=D.getParameter(D.UNPACK_SKIP_PIXELS),Ne=D.getParameter(D.UNPACK_SKIP_ROWS),Vn=D.getParameter(D.UNPACK_SKIP_IMAGES),me=q.isCompressedTexture?q.mipmaps[X]:q.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),q.isDataTexture||q.isData3DTexture?D.texSubImage3D(Vt,X,k.x,k.y,k.z,xt,Rt,Dt,Ot,Zt,me.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Vt,X,k.x,k.y,k.z,xt,Rt,Dt,Ot,me.data)):D.texSubImage3D(Vt,X,k.x,k.y,k.z,xt,Rt,Dt,Ot,Zt,me),D.pixelStorei(D.UNPACK_ROW_LENGTH,Xt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me),D.pixelStorei(D.UNPACK_SKIP_PIXELS,on),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vn),X===0&&Y.generateMipmaps&&D.generateMipmap(Vt),J.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){w=0,y=0,S=null,J.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Cr?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Ts?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===we?3001:3e3}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===3001?we:Pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class gd extends zo{}gd.prototype.isWebGL1Renderer=!0;class ra{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Go extends se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class ko extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gi=new ue,Ho=new ue,sr=[],Vo=new ei,_d=new ue,ss=new Pe,rs=new Si;class Fn extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),Vo.copy(t.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Vo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),rs.copy(t.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),t.ray.intersectsSphere(rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gi),Ho.multiplyMatrices(n,Gi),ss.matrixWorld=Ho,ss.raycast(t,sr);for(let o=0,a=sr.length;o<a;o++){const l=sr[o];l.instanceId=r,l.object=this,e.push(l)}sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Wo extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xo=new P,qo=new P,Yo=new ue,aa=new Va,rr=new Si;class vd extends se{constructor(t=new ge,e=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;Yo.copy(s).invert(),aa.copy(t.ray).applyMatrix4(Yo);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new P,h=new P,u=new P,f=new P,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const A=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=A,x=v-1;_<x;_+=d){const w=g.getX(_),y=g.getX(_+1);if(c.fromBufferAttribute(p,w),h.fromBufferAttribute(p,y),aa.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(f);C<t.near||C>t.far||e.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const A=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let _=A,x=v-1;_<x;_+=d){if(c.fromBufferAttribute(p,_),h.fromBufferAttribute(p,_+1),aa.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const y=t.ray.origin.distanceTo(f);y<t.near||y>t.far||e.push({distance:y,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Zo=new P,jo=new P;class xd extends vd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zo.fromBufferAttribute(e,s),jo.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zo.distanceTo(jo);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Md extends Ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],o=[],a=new P,l=new ue;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oa extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const n=e||new ot,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yd extends oa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function la(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ar=new P,ca=new la,ha=new la,ua=new la;class ci extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ar.subVectors(s[0],s[1]).add(s[0]),c=ar);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),ca.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,m,p),ha.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,m,p),ua.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,m,p)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ha.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ua.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ca.calc(l),ha.calc(l),ua.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jo(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Sd(i,t){const e=1-i;return e*e*t}function Ed(i,t){return 2*(1-i)*i*t}function bd(i,t){return i*i*t}function as(i,t,e,n){return Sd(i,t)+Ed(i,e)+bd(i,n)}function Td(i,t){const e=1-i;return e*e*e*t}function wd(i,t){const e=1-i;return 3*e*e*i*t}function Rd(i,t){return 3*(1-i)*i*i*t}function Cd(i,t){return i*i*i*t}function os(i,t,e,n,s){return Td(i,t)+wd(i,e)+Rd(i,n)+Cd(i,s)}class Ko extends Sn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(os(t,s.x,r.x,o.x,a.x),os(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pd extends Sn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(os(t,s.x,r.x,o.x,a.x),os(t,s.y,r.y,o.y,a.y),os(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qo extends Sn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $o extends Sn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tl extends Sn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(as(t,s.x,r.x,o.x),as(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class el extends Sn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(as(t,s.x,r.x,o.x),as(t,s.y,r.y,o.y),as(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nl extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jo(a,l.x,c.x,h.x,u.x),Jo(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var or=Object.freeze({__proto__:null,ArcCurve:yd,CatmullRomCurve3:ci,CubicBezierCurve:Ko,CubicBezierCurve3:Pd,EllipseCurve:oa,LineCurve:Qo,LineCurve3:$o,QuadraticBezierCurve:tl,QuadraticBezierCurve3:el,SplineCurve:nl});class Ld extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new or[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new or[s.type]().fromJSON(s))}return this}}class en extends Ld{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new tl(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ko(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new oa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class lr extends ge{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new ot,d=new P,g=new P,m=new P;let p=0,A=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,A=t[v+1].y-t[v].y,d.x=A*1,d.y=-p,d.z=A*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:p=t[v+1].x-t[v].x,A=t[v+1].y-t[v].y,d.x=A*1,d.y=-p,d.z=A*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(g)}for(let v=0;v<=e;v++){const _=n+v*h*s,x=Math.sin(_),w=Math.cos(_);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*w,o.push(u.x,u.y,u.z),f.x=v/e,f.y=y/(t.length-1),a.push(f.x,f.y);const S=l[3*y+0]*x,C=l[3*y+1],M=l[3*y+0]*w;c.push(S,C,M)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){const x=_+v*t.length,w=x,y=x+t.length,S=x+t.length+1,C=x+1;r.push(w,y,C),r.push(S,C,y)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.points,t.segments,t.phiStart,t.phiLength)}}class ls extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hi extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const m=[],p=n/2;let A=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function v(){const x=new P,w=new P;let y=0;const S=(e-t)/n;for(let C=0;C<=r;C++){const M=[],b=C/r,I=b*(e-t)+t;for(let H=0;H<=s;H++){const K=H/s,L=K*l+a,O=Math.sin(L),W=Math.cos(L);w.x=I*O,w.y=-b*n+p,w.z=I*W,u.push(w.x,w.y,w.z),x.set(O,S,W).normalize(),f.push(x.x,x.y,x.z),d.push(K,1-b),M.push(g++)}m.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){const b=m[M][C],I=m[M+1][C],H=m[M+1][C+1],K=m[M][C+1];h.push(b,I,K),h.push(I,H,K),y+=6}c.addGroup(A,y,0),A+=y}function _(x){const w=g,y=new ot,S=new P;let C=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;const I=g;for(let H=0;H<=s;H++){const L=H/s*l+a,O=Math.cos(L),W=Math.sin(L);S.x=M*W,S.y=p*b,S.z=M*O,u.push(S.x,S.y,S.z),f.push(0,b,0),y.x=O*.5+.5,y.y=W*.5*b+.5,d.push(y.x,y.y),g++}for(let H=0;H<s;H++){const K=w+H,L=I+H;x===!0?h.push(L,L+1,K):h.push(L+1,L,K),C+=3}c.addGroup(A,C,x===!0?1:2),A+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fa extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new P,x=new P,w=new P;for(let y=0;y<e.length;y+=3)d(e[y+0],_),d(e[y+1],x),d(e[y+2],w),l(_,x,w,v)}function l(v,_,x,w){const y=w+1,S=[];for(let C=0;C<=y;C++){S[C]=[];const M=v.clone().lerp(x,C/y),b=_.clone().lerp(x,C/y),I=y-C;for(let H=0;H<=I;H++)H===0&&C===y?S[C][H]=M:S[C][H]=M.clone().lerp(b,H/I)}for(let C=0;C<y;C++)for(let M=0;M<2*(y-C)-1;M++){const b=Math.floor(M/2);M%2===0?(f(S[C][b+1]),f(S[C+1][b]),f(S[C][b])):(f(S[C][b+1]),f(S[C+1][b+1]),f(S[C+1][b]))}}function c(v){const _=new P;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const x=p(v)/2/Math.PI+.5,w=A(v)/Math.PI+.5;o.push(x,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const _=o[v+0],x=o[v+2],w=o[v+4],y=Math.max(_,x,w),S=Math.min(_,x,w);y>.9&&S<.1&&(_<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){const x=v*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const v=new P,_=new P,x=new P,w=new P,y=new ot,S=new ot,C=new ot;for(let M=0,b=0;M<r.length;M+=9,b+=6){v.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),y.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),w.copy(v).add(_).add(x).divideScalar(3);const I=p(w);m(y,b+0,v,I),m(S,b+2,_,I),m(C,b+4,x,I)}}function m(v,_,x,w){w<0&&v.x===1&&(o[_]=v.x-1),x.x===0&&x.z===0&&(o[_]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function A(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.vertices,t.indices,t.radius,t.details)}}const cr=new P,hr=new P,da=new P,ur=new cn;class Id extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Ps*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:m,b:p,c:A}=ur;if(m.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),A.fromBufferAttribute(a,c[2]),ur.getNormal(da),u[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(A.x*s)},${Math.round(A.y*s)},${Math.round(A.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const _=(v+1)%3,x=u[v],w=u[_],y=ur[h[v]],S=ur[h[_]],C=`${x}_${w}`,M=`${w}_${x}`;M in f&&f[M]?(da.dot(f[M].normal)<=r&&(d.push(y.x,y.y,y.z),d.push(S.x,S.y,S.z)),f[M]=null):C in f||(f[C]={index0:c[v],index1:c[_],normal:da.clone()})}}for(const g in f)if(f[g]){const{index0:m,index1:p}=f[g];cr.fromBufferAttribute(a,m),hr.fromBufferAttribute(a,p),d.push(cr.x,cr.y,cr.z),d.push(hr.x,hr.y,hr.z)}this.setAttribute("position",new Bt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ie extends en{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new en().fromJSON(s))}return this}}const Dd={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=il(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Bd(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return cs(r,o,e,a,l,d,0),o}};function il(i,t,e,n,s){let r,o;if(s===jd(i,t,e,n)>0)for(r=t;r<e;r+=n)o=al(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=al(r,i[r],i[r+1],o);return o&&fr(o,o.next)&&(us(o),o=o.next),o}function ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||pe(e.prev,e,e.next)===0)){if(us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Vd(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Nd(i,n,s,r):Ud(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),us(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Fd(ui(i),t,e),cs(i,t,e,n,s,r,2)):o===2&&Od(i,t,e,n,s,r):cs(ui(i),t,e,n,s,r,1);break}}}function Ud(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ki(s,a,r,l,o,c,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,m=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,A=pa(d,g,t,e,n),v=pa(m,p,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=A&&x&&x.z<=v;){if(_.x>=d&&_.x<=m&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ki(a,h,l,u,c,f,_.x,_.y)&&pe(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=m&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ki(a,h,l,u,c,f,x.x,x.y)&&pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=A;){if(_.x>=d&&_.x<=m&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ki(a,h,l,u,c,f,_.x,_.y)&&pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=m&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ki(a,h,l,u,c,f,x.x,x.y)&&pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Fd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!fr(s,r)&&sl(s,n,n.next,r)&&hs(s,r)&&hs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),us(n),us(n.next),n=i=r),n=n.next}while(n!==i);return ui(n)}function Od(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qd(o,a)){let l=rl(o,a);o=ui(o,o.next),l=ui(l,l.next),cs(o,t,e,n,s,r,0),cs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bd(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=il(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Xd(c));for(s.sort(zd),r=0;r<s.length;r++)e=Gd(s[r],e);return e}function zd(i,t){return i.x-t.x}function Gd(i,t){const e=kd(i,t);if(!e)return t;const n=rl(e,i);return ui(n,n.next),ui(e,e.next)}function kd(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ki(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),hs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Hd(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Hd(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function Vd(i,t,e,n){let s=i;do s.z===0&&(s.z=pa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function pa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yd(i,t)&&(hs(i,t)&&hs(t,i)&&Zd(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||fr(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function sl(i,t,e,n){const s=pr(pe(i,t,e)),r=pr(pe(i,t,n)),o=pr(pe(e,n,i)),a=pr(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&dr(i,e,t)||r===0&&dr(i,n,t)||o===0&&dr(e,i,n)||a===0&&dr(e,t,n))}function dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pr(i){return i>0?1:i<0?-1:0}function Yd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hs(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function Zd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rl(i,t){const e=new Aa(i.i,i.x,i.y),n=new Aa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function al(i,t,e,n){const s=new Aa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Aa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Jn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ol(t),ll(n,t);let o=t.length;e.forEach(ol);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ll(n,e[l]);const a=Dd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ol(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ll(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ge extends ge{constructor(t=new Ie([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const A=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Jd;let _,x=!1,w,y,S,C;A&&(_=A.getSpacedPoints(h),x=!0,f=!1,w=A.computeFrenetFrames(h,!1),y=new P,S=new P,C=new P),f||(p=0,d=0,g=0,m=0);const M=a.extractPoints(c);let b=M.shape;const I=M.holes;if(!Jn.isClockWise(b)){b=b.reverse();for(let D=0,ut=I.length;D<ut;D++){const tt=I[D];Jn.isClockWise(tt)&&(I[D]=tt.reverse())}}const K=Jn.triangulateShape(b,I),L=b;for(let D=0,ut=I.length;D<ut;D++){const tt=I[D];b=b.concat(tt)}function O(D,ut,tt){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(ut,tt)}const W=b.length,et=K.length;function $(D,ut,tt){let ht,J,Tt;const _t=D.x-ut.x,T=D.y-ut.y,E=tt.x-D.x,G=tt.y-D.y,at=_t*_t+T*T,st=_t*G-T*E;if(Math.abs(st)>Number.EPSILON){const nt=Math.sqrt(at),wt=Math.sqrt(E*E+G*G),At=ut.x-T/nt,yt=ut.y+_t/nt,Lt=tt.x-G/wt,Wt=tt.y+E/wt,rt=((Lt-At)*G-(Wt-yt)*E)/(_t*G-T*E);ht=At+_t*rt-D.x,J=yt+T*rt-D.y;const ee=ht*ht+J*J;if(ee<=2)return new ot(ht,J);Tt=Math.sqrt(ee/2)}else{let nt=!1;_t>Number.EPSILON?E>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?E<-Number.EPSILON&&(nt=!0):Math.sign(T)===Math.sign(G)&&(nt=!0),nt?(ht=-T,J=_t,Tt=Math.sqrt(at)):(ht=_t,J=T,Tt=Math.sqrt(at/2))}return new ot(ht/Tt,J/Tt)}const Q=[];for(let D=0,ut=L.length,tt=ut-1,ht=D+1;D<ut;D++,tt++,ht++)tt===ut&&(tt=0),ht===ut&&(ht=0),Q[D]=$(L[D],L[tt],L[ht]);const N=[];let z,V=Q.concat();for(let D=0,ut=I.length;D<ut;D++){const tt=I[D];z=[];for(let ht=0,J=tt.length,Tt=J-1,_t=ht+1;ht<J;ht++,Tt++,_t++)Tt===J&&(Tt=0),_t===J&&(_t=0),z[ht]=$(tt[ht],tt[Tt],tt[_t]);N.push(z),V=V.concat(z)}for(let D=0;D<p;D++){const ut=D/p,tt=d*Math.cos(ut*Math.PI/2),ht=g*Math.sin(ut*Math.PI/2)+m;for(let J=0,Tt=L.length;J<Tt;J++){const _t=O(L[J],Q[J],ht);pt(_t.x,_t.y,-tt)}for(let J=0,Tt=I.length;J<Tt;J++){const _t=I[J];z=N[J];for(let T=0,E=_t.length;T<E;T++){const G=O(_t[T],z[T],ht);pt(G.x,G.y,-tt)}}}const B=g+m;for(let D=0;D<W;D++){const ut=f?O(b[D],V[D],B):b[D];x?(S.copy(w.normals[0]).multiplyScalar(ut.x),y.copy(w.binormals[0]).multiplyScalar(ut.y),C.copy(_[0]).add(S).add(y),pt(C.x,C.y,C.z)):pt(ut.x,ut.y,0)}for(let D=1;D<=h;D++)for(let ut=0;ut<W;ut++){const tt=f?O(b[ut],V[ut],B):b[ut];x?(S.copy(w.normals[D]).multiplyScalar(tt.x),y.copy(w.binormals[D]).multiplyScalar(tt.y),C.copy(_[D]).add(S).add(y),pt(C.x,C.y,C.z)):pt(tt.x,tt.y,u/h*D)}for(let D=p-1;D>=0;D--){const ut=D/p,tt=d*Math.cos(ut*Math.PI/2),ht=g*Math.sin(ut*Math.PI/2)+m;for(let J=0,Tt=L.length;J<Tt;J++){const _t=O(L[J],Q[J],ht);pt(_t.x,_t.y,u+tt)}for(let J=0,Tt=I.length;J<Tt;J++){const _t=I[J];z=N[J];for(let T=0,E=_t.length;T<E;T++){const G=O(_t[T],z[T],ht);x?pt(G.x,G.y+_[h-1].y,_[h-1].x+tt):pt(G.x,G.y,u+tt)}}}j(),ct();function j(){const D=s.length/3;if(f){let ut=0,tt=W*ut;for(let ht=0;ht<et;ht++){const J=K[ht];vt(J[2]+tt,J[1]+tt,J[0]+tt)}ut=h+p*2,tt=W*ut;for(let ht=0;ht<et;ht++){const J=K[ht];vt(J[0]+tt,J[1]+tt,J[2]+tt)}}else{for(let ut=0;ut<et;ut++){const tt=K[ut];vt(tt[2],tt[1],tt[0])}for(let ut=0;ut<et;ut++){const tt=K[ut];vt(tt[0]+W*h,tt[1]+W*h,tt[2]+W*h)}}n.addGroup(D,s.length/3-D,0)}function ct(){const D=s.length/3;let ut=0;it(L,ut),ut+=L.length;for(let tt=0,ht=I.length;tt<ht;tt++){const J=I[tt];it(J,ut),ut+=J.length}n.addGroup(D,s.length/3-D,1)}function it(D,ut){let tt=D.length;for(;--tt>=0;){const ht=tt;let J=tt-1;J<0&&(J=D.length-1);for(let Tt=0,_t=h+p*2;Tt<_t;Tt++){const T=W*Tt,E=W*(Tt+1),G=ut+ht+T,at=ut+J+T,st=ut+J+E,nt=ut+ht+E;bt(G,at,st,nt)}}}function pt(D,ut,tt){l.push(D),l.push(ut),l.push(tt)}function vt(D,ut,tt){Mt(D),Mt(ut),Mt(tt);const ht=s.length/3,J=v.generateTopUV(n,s,ht-3,ht-2,ht-1);Ut(J[0]),Ut(J[1]),Ut(J[2])}function bt(D,ut,tt,ht){Mt(D),Mt(ut),Mt(ht),Mt(ut),Mt(tt),Mt(ht);const J=s.length/3,Tt=v.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);Ut(Tt[0]),Ut(Tt[1]),Ut(Tt[3]),Ut(Tt[1]),Ut(Tt[2]),Ut(Tt[3])}function Mt(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Ut(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new or[s.type]().fromJSON(s)),new Ge(n,t.options)}}const Jd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],m=t[r*3],p=t[r*3+1],A=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-g),new ot(m,1-A)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-g),new ot(p,1-A)]}};function Kd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fs extends fa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fs(t.radius,t.detail)}}class ma extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new P,g=new ot;for(let m=0;m<=s;m++){for(let p=0;p<=n;p++){const A=r+p/n*o;d.x=u*Math.cos(A),d.y=u*Math.sin(A),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let m=0;m<s;m++){const p=m*(n+1);for(let A=0;A<n;A++){const v=A+p,_=v,x=v+n+1,w=v+n+2,y=v+1;a.push(_,x,y),a.push(x,w,y)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ds extends ge{constructor(t=new Ie([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Jn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,A=g.length;p<A;p++){const v=g[p];Jn.isClockWise(v)===!0&&(g[p]=v.reverse())}const m=Jn.triangulateShape(d,g);for(let p=0,A=g.length;p<A;p++){const v=g[p];d=d.concat(v)}for(let p=0,A=d.length;p<A;p++){const v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,A=m.length;p<A;p++){const v=m[p],_=v[0]+u,x=v[1]+u,w=v[2]+u;n.push(_,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Qd(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new ds(n,t.curveSegments)}}function Qd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class nn extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],g=[],m=[],p=[];for(let A=0;A<=n;A++){const v=[],_=A/n;let x=0;A===0&&o===0?x=.5/e:A===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const y=w/e;u.x=-t*Math.cos(s+y*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+y*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(y+x,1-_),v.push(c++)}h.push(v)}for(let A=0;A<n;A++)for(let v=0;v<e;v++){const _=h[A][v+1],x=h[A][v],w=h[A+1][v],y=h[A+1][v+1];(A!==0||o>0)&&d.push(_,x,y),(A!==n-1||l<Math.PI)&&d.push(x,w,y)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(m,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kn extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const m=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(m),u.y=(t+e*Math.cos(p))*Math.sin(m),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const m=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,A=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(m,p,v),o.push(p,A,v)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ga extends ge{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,g=new P,m=new P,p=new P,A=new P;for(let _=0;_<=n;++_){const x=_/n*r*Math.PI*2;v(x,r,o,t,d),v(x+.01,r,o,t,g),p.subVectors(g,d),A.addVectors(g,d),m.crossVectors(p,A),A.crossVectors(m,p),m.normalize(),A.normalize();for(let w=0;w<=s;++w){const y=w/s*Math.PI*2,S=-e*Math.cos(y),C=e*Math.sin(y);u.x=d.x+(S*A.x+C*m.x),u.y=d.y+(S*A.y+C*m.y),u.z=d.z+(S*A.z+C*m.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(w/s)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){const w=(s+1)*(_-1)+(x-1),y=(s+1)*_+(x-1),S=(s+1)*_+x,C=(s+1)*(_-1)+x;a.push(w,y,C),a.push(y,S,C)}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2));function v(_,x,w,y,S){const C=Math.cos(_),M=Math.sin(_),b=w/x*_,I=Math.cos(b);S.x=y*(2+I)*.5*C,S.y=y*(2+I)*M*.5,S.z=y*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Hi extends ge{constructor(t=new el(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new ot;let h=new P;const u=[],f=[],d=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function m(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),A()}function p(_){h=t.getPointAt(_/e,h);const x=o.normals[_],w=o.binormals[_];for(let y=0;y<=s;y++){const S=y/s*Math.PI*2,C=Math.sin(S),M=-Math.cos(S);l.x=M*x.x+C*w.x,l.y=M*x.y+C*w.y,l.z=M*x.z+C*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function A(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const w=(s+1)*(_-1)+(x-1),y=(s+1)*_+(x-1),S=(s+1)*_+x,C=(s+1)*(_-1)+x;g.push(w,y,C),g.push(y,S,C)}}function v(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Hi(new or[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class un extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sn extends un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ar extends se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class $d extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new ue,cl=new P,hl=new P;class va{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(cl),hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hl),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tp extends va{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ls*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ep extends Ar{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ul=new ue,ps=new P,xa=new P;class np extends va{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul)}}class ip extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sp extends va{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fl extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.shadow=new sp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rr}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rr);function kt(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ge;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=dl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);const g=dl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;const l=new Ve(o,e,n);return s!==void 0&&(l.gpuType=s),l}const As=new P;function fn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;As.copy(t),As[n]=0,As.normalize();const c=.5*o/(o+a),h=1-As.angleTo(i)/l;return Math.sign(As[e])===1?h*c:a/(o+a)+c+c*(1-h)}class rp extends ri{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new P,m=.5/s;for(let p=0,A=0;p<h.length;p+=3,A+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[A+0]=fn(g,l,"z","y",r,n),f[A+1]=1-fn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[A+0]=1-fn(g,l,"z","y",r,n),f[A+1]=1-fn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[A+0]=1-fn(g,l,"x","z",r,t),f[A+1]=fn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[A+0]=1-fn(g,l,"x","z",r,t),f[A+1]=1-fn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[A+0]=1-fn(g,l,"x","y",r,t),f[A+1]=1-fn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[A+0]=fn(g,l,"x","y",r,t),f[A+1]=1-fn(g,l,"y","x",r,e);break}}}const F=(i=0,t=0,e=0)=>new P(i,t,e),vn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Fe=(i,t,e)=>vn((i-t)/(e-t)),Vi=i=>i*i*(3-2*i),lt=(i,t,e)=>Vi(Fe(i,t,e)),Te=(i,t,e)=>i+(t-i)*e,pl=(i,t,e,n=.2)=>lt(i,t,t+(e-t)*n)*(1-lt(i,e-(e-t)*n,e)),dn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Al=i=>{const t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},Qn=i=>{const t=Math.floor(i),e=i-t,n=e*e*(3-2*e);return(Al(t)*(1-n)+Al(t+1)*n)*2-1},ms={value:0},mr=!!globalThis.__marulLite,re=mr||Math.min(innerWidth,innerHeight)<620||matchMedia("(pointer:coarse)").matches&&innerWidth<1100,Z=(i,t,e=0,n=0,s=0,r,o=!0)=>{const a=new Pe(i,t);return a.position.set(e,n,s),a.castShadow=a.receiveShadow=o,r?.add(a),a},zt=(i,t,e,n,s=3)=>new rp(i,t,e,s,Math.min(n,i/2.01,t/2.01,e/2.01)),Ht=(i,t,e)=>new ri(i,t,e),Ae=(i,t,e,n=32,s=!1)=>new hi(i,t,e,n,1,s),$n=(i,t,e=40,n=10,s=!1)=>new Hi(new ci(i,s,"centripetal"),e,t,n,s),fi=(i,t,e,n)=>(i.translate(t,e,n),i),xn=(i,t=64)=>new lr(i.map(e=>new ot(e[0],e[1])),t),Oe=(i,t=0,e=0,n=0)=>{const s=new de;return s.position.set(t,e,n),i?.add(s),s},rn=(i,t,e,n)=>{const s=-t/2,r=-e/2;return i.moveTo(s+n,r),i.lineTo(s+t-n,r),i.quadraticCurveTo(s+t,r,s+t,r+n),i.lineTo(s+t,r+e-n),i.quadraticCurveTo(s+t,r+e,s+t-n,r+e),i.lineTo(s+n,r+e),i.quadraticCurveTo(s,r+e,s,r+e-n),i.lineTo(s,r+n),i.quadraticCurveTo(s,r,s+n,r),i},gs=(i,t,e,n,s,r=.12)=>{const o=rn(new Ie,i,t,s);o.holes.push(rn(new en,i-2*n,t-2*n,Math.max(.1,s-n)));const a={bevelEnabled:r>0,bevelThickness:r,bevelSize:r*.8,bevelSegments:2,curveSegments:6},l=new Ge(o,{depth:e,...a});l.rotateX(-Math.PI/2);const c=new Ge(rn(new Ie,i-n,t-n,s),{depth:n,bevelEnabled:!1,curveSegments:6});return c.rotateX(-Math.PI/2),kt([l,c])},Mn=(i,t,e,n=!0)=>{const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"));const r=new Md(s);return n&&(r.colorSpace=we),r.anisotropy=8,r},Ma=(i,t)=>{const e=new Ct(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new Ve(s,3)),i.index?i.toNonIndexed():i},ml=(i,t,e,n=8)=>{const s=t.clone().sub(i),r=new hi(e,e,s.length(),n);return r.applyQuaternion(new vi().setFromUnitVectors(F(0,1,0),s.clone().normalize())),r.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2),r},ya=`
float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return vn(p)*.55 + vn(p*2.1)*.28 + vn(p*4.3)*.17; }
`,On=(i,t={})=>new un({color:i,roughness:.55,...t}),Ft=(i,t={})=>new sn({color:i,roughness:.42,clearcoat:.2,clearcoatRoughness:.4,...t}),Wi=(i,t,e)=>(i.onBeforeCompile=e,i.customProgramCacheKey=()=>t,i),Xi=(i=14676206,t=.07,e=.62,n={})=>Wi(new sn({color:i,roughness:.04,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:1,depthWrite:!1,side:2,envMapIntensity:1.3,...n}),"glass"+t+e,s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float fr = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.4);
   diffuseColor.a *= clamp(mix(${t.toFixed(3)}, ${e.toFixed(3)}, fr) + max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b) * max(0.0, max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b) - 1.0) * .22, 0.0, 1.0);
   #include <opaque_fragment>`)}),Bn=(i,t=14,e={})=>{const{pore:n=.5,key:s="",...r}=e;return Wi(new sn({color:i,roughness:.3,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:.9,...r}),"gel"+t+n+s,o=>{if(o.vertexShader=`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vO = position;
      #ifdef USE_INSTANCING
        vO += vec3(float(gl_InstanceID) * 3.7);
      #endif`),mr){o.fragmentShader=`varying vec3 vO;
`+ya+o.fragmentShader.replace("#include <map_fragment>",`vec3 np = vO * ${(t*1.5).toFixed(1)}; float po = vn(np); diffuseColor.rgb *= mix(.84, 1.1, po);`).replace("#include <normal_fragment_maps>",`vec3 gr = vec3(vn(np + vec3(.2,0,0)), vn(np + vec3(0,.2,0)), vn(np + vec3(0,0,.2))) - po;
          normal = normalize(normal - (viewMatrix * vec4(gr, 0.0)).xyz * ${(n*.8).toFixed(2)});`).replace("#include <emissivemap_fragment>",`float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += diffuseColor.rgb * (pow(1.0 - nv, 1.6) * .42 + .1);`);return}o.fragmentShader=`varying vec3 vO;
`+ya+o.fragmentShader.replace("#include <map_fragment>",`float po = fbm(vO * ${t.toFixed(1)}); float pit = smoothstep(.56, .72, vn(vO * ${(t*2.2).toFixed(1)}));
        diffuseColor.rgb *= mix(.86, 1.1, po); diffuseColor.rgb *= 1.0 - pit * .22 * ${n.toFixed(2)};`).replace("#include <normal_fragment_maps>",`vec3 np = vO * ${t.toFixed(1)}; float e = .12;
        vec3 gr = vec3(fbm(np + vec3(e,0,0)), fbm(np + vec3(0,e,0)), fbm(np + vec3(0,0,e))) - po;
        normal = normalize(normal - (viewMatrix * vec4(gr, 0.0)).xyz * ${(n*1.7).toFixed(2)});`).replace("#include <emissivemap_fragment>",`float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        totalEmissiveRadiance += diffuseColor.rgb * (pow(1.0 - nv, 1.6) * .42 + .1);`)})},_s=re?6:10,gl=(i=10474703)=>{const t={uT:ms,uR:{value:Array.from({length:_s},()=>new he(0,0,-1,0))},uFlow:{value:1},uUnder:{value:0}},e=`uniform float uT; uniform float uFlow; uniform float uUnder; uniform vec4 uR[${_s}]; varying vec2 vXZ;
    float wh(vec2 p){ float h = uFlow * (.018 * sin(p.x * 1.1 + uT * 1.9) + .013 * sin(p.y * 1.7 - uT * 2.3 + p.x * .6) + .008 * sin(p.x * 3.1 - p.y * 2.2 + uT * 3.1));
      for (int i = 0; i < ${_s}; i++) { float a = uR[i].z; if (a < 0.0 || a > 2.2) continue; float d = distance(p, uR[i].xy), fr = a * 14.0;
        h += uR[i].w * exp(-a * 2.4) * exp(-d * .22) * sin((d - fr) * 4.6) * smoothstep(fr + .5, fr - .35, d) * (1.0 - smoothstep(.0, .5, .12 - a)); 
        h -= uR[i].w * 1.6 * exp(-a * 26.0) * exp(-d * d * 14.0); }
      return h; }
`;return{mat:Wi(new sn({color:i,roughness:.03,metalness:0,transparent:!0,depthWrite:!1,side:2,envMapIntensity:1.25,clearcoat:1,clearcoatRoughness:0}),"watersurf",s=>{Object.assign(s.uniforms,t),s.vertexShader=e+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vXZ = position.xz; transformed.y += wh(vXZ);`),s.fragmentShader=e+`vec2 sl;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`float ee = .035; float h0 = wh(vXZ);
       vec3 nw = normalize(vec3(-(wh(vXZ + vec2(ee,0.0)) - h0) / ee, 1.0, -(wh(vXZ + vec2(0.0,ee)) - h0) / ee));
       sl = -nw.xz / nw.y; normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz) * (gl_FrontFacing ? 1.0 : -1.0);`).replace("#include <opaque_fragment>",`float fr = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
       float sh = dot(sl, vec2(-.62, .55)); outgoingLight = mix(outgoingLight, sh > 0.0 ? vec3(1.0) : vec3(.10, .36, .34), smoothstep(0.0, 1.1, abs(sh)) * .72); diffuseColor.a = clamp(mix(.2, .92, fr) + uUnder * .25 + clamp(length(sl) * 1.3, 0.0, .6), 0.0, 1.0);
       #include <opaque_fragment>`)}),u:t}},_l=(i=8372925,t=.2)=>new sn({color:i,transparent:!0,opacity:t,roughness:.1,depthWrite:!1,side:0,envMapIntensity:.4}),St={alu:new sn({color:13029072,metalness:1,roughness:.34,anisotropy:.5,envMapIntensity:1.05}),aluD:On(9279641,{metalness:1,roughness:.42}),steel:On(13949659,{metalness:1,roughness:.22}),white:Ft(15855593,{roughness:.48,clearcoat:.12}),base:Ft(15987695,{roughness:.4,clearcoat:.2}),bench:Ft(15659245,{roughness:.32,clearcoat:.35,clearcoatRoughness:.3}),lid:Ft(1326902,{roughness:.62,clearcoat:.06}),petrol:Ft(798765,{roughness:.4,clearcoat:.4}),tray:Ft(10134432,{roughness:.52}),black:Ft(1448986,{roughness:.5,clearcoat:.15}),graph:Ft(2042150,{roughness:.42}),gold:On(14269296,{metalness:1,roughness:.3}),rubber:On(1119765,{roughness:.8}),pebble:On(10116930,{roughness:.95}),led:new un({color:16777215,emissive:16773842,emissiveIntensity:0}),hose:Xi(15135728,.22,.8),glass:Xi(14281960,.05,.6)},gr=32,vl=Math.PI*(3-Math.sqrt(5)),ap=()=>Mn(512,640,i=>{const t=i.createLinearGradient(0,640,0,0);t.addColorStop(0,"#eff6d6"),t.addColorStop(.3,"#c9e594"),t.addColorStop(.7,"#a3cf62"),t.addColorStop(1,"#86b949"),i.fillStyle=t,i.fillRect(0,0,512,640);const e=dn(3);for(let s=0;s<2600;s++){i.fillStyle=e()<.5?"rgba(255,255,230,.05)":"rgba(50,100,20,.05)";const r=3+e()*12;i.beginPath(),i.ellipse(e()*512,e()*640,r,r*.7,e()*3,0,7),i.fill()}i.lineCap="round";const n=(s,r,o)=>{i.lineWidth=s,i.strokeStyle=`rgba(244,251,222,${r})`,i.beginPath(),i.moveTo(o[0],o[1]),i.quadraticCurveTo(o[2],o[3],o[4],o[5]),i.stroke()};for(let s=0;s<10;s++){const r=580-s*52;[-1,1].forEach(o=>{n(5-s*.3,.5,[256,r,256+o*90,r-40,256+o*230,r-140]);for(let a=1;a<7;a++){const l=256+o*a*33,c=r-a*12-a*a*1.4;n(1.6,.3,[l,c,l+o*8,c-24,l+o*26,c-46]),n(1.4,.24,[l,c,l+o*20,c,l+o*40,c+12])}})}for(let s=0;s<40;s++)i.lineWidth=24*(1-s/41)+2,i.strokeStyle="rgba(247,252,232,.1)",i.beginPath(),i.moveTo(256,640),i.lineTo(256,610-s*15),i.stroke()}),op=i=>{const t=dn(i),e=t()*6.28,n=8+t()*2,s=19+t()*4,r=(t()-.5)*.3,o=new Le(2,1,mr?14:re?18:30,mr?20:re?26:44),a=o.attributes.position;for(let l=0;l<a.count;l++){const c=a.getX(l),h=a.getY(l)+.5,u=Math.min(1,h/.66),f=Math.max(0,(h-.66)/.34),g=(.085+.43*Math.pow(u,1.7))*Math.sqrt(Math.max(0,1-Math.pow(f,2.4))),m=c*g,p=h*1.25,A=Math.min(1,Math.max(Math.abs(c),f)),v=Math.atan2(m,h-.45),_=.06*Math.sin(v*7+e)*A*A*u,x=(Math.sin(v*n+e)*.062+Math.sin(v*s-e*2)*.04)*A**4*Math.min(1,h*1.8);a.setXYZ(l,m*(1+_*1.6)+x*.4,p*(1+_*.6)+x*.35,.95*m*m-.3*h*h+x+r*m*h)}return o.computeVertexNormals(),o};class lp{constructor(t,e){this.dm=new se,this.cc=new Ct,this.h=new Ct(16185560),this.m=new Ct(14478256),this.o=new Ct(11126400),this.n=e,this.cap=Math.ceil(gr/3),this.dm.rotation.order="YXZ";const n=Wi(new sn({map:ap(),roughness:.62,side:2,sheen:.35,sheenRoughness:.6,sheenColor:new Ct(15135428),envMapIntensity:.55}),"leaf",s=>{s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          float bl = clamp(dot(-normal, directionalLights[0].direction), 0.0, 1.0); reflectedLight.directDiffuse += diffuseColor.rgb * diffuseColor.rgb * vec3(1.0, 1.15, .45) * bl * .55;
        #endif
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.10, .12, .04);`)});this.sets=[11,29,47].map(s=>{const r=new Fn(op(s),n,this.cap*e);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.setColorAt(0,this.cc),t.add(r),r}),this.spec=Array.from({length:e},(s,r)=>{const o=dn(211+r*17);return Array.from({length:gr},()=>({s:.84+o()*.3,w:.88+o()*.26,a:(o()-.5)*.4,t:(o()-.5)*.26,z:(o()-.5)*.34,p:o()*100,c:o()}))})}grow(t,e,n,s,r,o,a=1,l=1){const{dm:c,cc:h}=this,u=.5+.5*Qn(o*.23+t*3.1);for(let f=0;f<gr;f++){const d=this.spec[t][f],g=r-f,m=this.sets[f%3],p=t*this.cap+(f/3|0);if(g<=0){c.scale.setScalar(0),c.updateMatrix(),m.setMatrixAt(p,c.matrix);continue}const A=Math.min(1,f/9),v=(6.2+4.2*A*(2-A))*d.s*a,_=v*(1-Math.exp(-g/7)),x=Math.min(1,g/gr),w=Math.pow(x,.7),y=.3+w,S=f*vl+d.a+t*1.7,C=y*(.014+.026*u)*l,M=d.p;c.rotation.y=S+Math.sin(o*.7+M)*C*.5,c.rotation.x=.12+1.12*w+d.t*y+(Math.sin(o*1.35+M)*.6+Qn(o*.8+M)*.8)*C,c.rotation.z=d.z*y+Math.sin(o*1.05+M*1.7)*C*.8;const b=(.25+.7*w)*a;c.position.set(e+Math.sin(S)*b,n+(1-w)*1.4*a,s+Math.cos(S)*b),c.scale.set(_*d.w*(.5+.5*Math.min(1,g/7)),_,_),c.updateMatrix(),m.setMatrixAt(p,c.matrix),h.copy(this.h).lerp(this.m,Math.min(1,w*2)).lerp(this.o,Math.max(0,w*1.7-.7)).multiplyScalar(.9+d.c*.16),m.setColorAt(p,h)}}flush(){this.sets.forEach(t=>{t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0})}}const Sa={value:1},_r=(i,t=20)=>{const e=dn(i),n=[],s=(o,a,l,c)=>{const h=Math.max(6,o.length),u=new ci(o),f=new Hi(u,h,a,5,!1),d=f.attributes.position,g=new Float32Array(d.count*3),m=new Float32Array(d.count),p=F();for(let A=0;A<=h;A++){u.getPointAt(A/h,p);const v=1-.8*A/h;for(let _=0;_<=5;_++){const x=A*6+_;d.setXYZ(x,p.x+(d.getX(x)-p.x)*v,p.y+(d.getY(x)-p.y)*v,p.z+(d.getZ(x)-p.z)*v),g.set([p.x,p.y,p.z],x*3),m[x]=l+(c-l)*A/h}}f.setAttribute("aC",new Ve(g,3)),f.setAttribute("aB",new Ve(m,1)),n.push(f)},r=(o,a,l,c,h,u,f,d,g)=>{const m=o.clone(),p=a.clone(),A=[m.clone()];for(let v=1;v<=l;v++)if(p.x+=(e()-.5)*.5,p.z+=(e()-.5)*.5,p.y+=(e()-.5)*.22-h,Math.abs(m.x)>7&&(p.x-=Math.sign(m.x)*.5),Math.abs(m.z)>7&&(p.z-=Math.sign(m.z)*.5),p.normalize(),m.y+p.y*c<-11.4&&(p.y=.02,p.normalize()),m.addScaledVector(p,c),m.x=vn(m.x,-8.6,8.6),m.z=vn(m.z,-8.6,8.6),A.push(m.clone()),g&&v>3&&e()<(g>1?.42:.3)){const _=f+(d-f)*v/l;r(m,F(e()-.5,-.14,e()-.5).normalize(),5+(e()*7|0),c*.62,.05,u*.42,_,Math.min(1,_+.28),g-1)}s(A,u,f,d)};for(let o=0;o<t;o++){const a=o*vl,l=.4+o%5*.42,c=e()*.22;r(F(Math.cos(a)*l,0,Math.sin(a)*l),F(Math.cos(a)*.4,-1,Math.sin(a)*.4),15+(e()*9|0),.62,.08,.085+e()*.05,c,.72+e()*.28,re?1:2)}return kt(n)},cp=()=>Wi(On(16183004,{roughness:.6,emissive:5919552,emissiveIntensity:.5}),"root",i=>{i.uniforms.uT=ms,i.uniforms.uGrow=Sa,i.vertexShader=`uniform float uT; uniform float uGrow; attribute vec3 aC; attribute float aB;
`+i.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = aC + (position - aC) * clamp((uGrow - aB) * 12.0, 0.0, 1.0);
    float sw = smoothstep(1.0, 11.0, -aC.y); transformed.x += sw * .5 * sin(uT * .9 + aC.y * .4 + aC.z * .4); transformed.z += sw * .35 * cos(uT * .7 + aC.y * .35 + aC.x * .4);`)}),zn={caplarMm:[2.7,2.9,3,3.1,3.3],adet:58,yogunluk:1.06,suruklenme:.62,renk:15194802},qi=[{id:"A",ad:"",cozelti:"",renk:"#3a9a48",x:-16,z:14.5},{id:"B",ad:"",cozelti:"",renk:"#3a9a48",x:16,z:14.5},{id:"C",ad:"",cozelti:"",renk:"#3a9a48",x:-16,z:-14.5},{id:"D",ad:"",cozelti:"",renk:"#3a9a48",x:16,z:-14.5}],hp=(()=>{const i=[[-1,-1],[-.3,-1],[-.3,-.8],[-.55,-.8],[-.3,-.42],[.3,-.42],[.55,-.8],[.3,-.8],[.3,-1]],t=new Ie;let e=!0;for(let n=0;n<4;n++){const s=Math.cos(n*Math.PI/2),r=Math.sin(n*Math.PI/2);i.forEach(([o,a])=>{const l=o*s-a*r,c=o*r+a*s;e?t.moveTo(l,c):t.lineTo(l,c),e=!1})}return t.closePath(),t})(),En=(i,t)=>{const e=new Ge(hp,{depth:i,bevelEnabled:!1});return e.translate(0,0,-i/2),t==="x"&&e.rotateY(Math.PI/2),t==="y"&&e.rotateX(-Math.PI/2),e},up=13.4;class fp{constructor(){this.root=new de,this.parts=[],this.pots=[],this.anchors={},this.clip=new jn(F(0,0,-1),60),this.pumpOn=[1,1,1,1],this.pumpV=[1,1,1,1],this.phase=[0,0,0,0],this.curves=[],this.spots=[],this.waterU=[],this.age=17,this.ex=0,this.frames=[],this.topBits=[];const t=this.root,e=(N,z,V,B)=>(this.parts.push({o:N,b:N.position.clone(),ex:z,from:V}),B&&(this.anchors[B]=N),N),n=Oe(t);Z(zt(72,2,64,.5),St.base,0,1,0,n);const s=kt([[-32,-28],[32,-28],[-32,28],[32,28]].map(([N,z])=>fi(Ae(1.6,1.8,1,20),N,-.4,z)));Z(s,St.rubber,0,0,0,n),this.anchors.taban=n;const r=kt([En(68,"x").translate(0,3,31),En(68,"x").translate(0,3,-31),En(60,"z").translate(35,3,0),En(60,"z").translate(-35,3,0)]);Z(r,St.alu,0,0,0,n);const o=Oe(t),a=kt([[-35,-31],[35,-31],[-35,31],[35,31]].map(([N,z])=>En(78,"y").translate(N,41,z)));Z(a,St.alu,0,0,0,o),Z(kt([En(72,"x").translate(0,81,31),En(72,"x").translate(0,81,-31),En(60,"z").translate(35,81,0),En(60,"z").translate(-35,81,0),En(68,"x").translate(0,81,0)]),St.alu,0,0,0,o);const l=(()=>{const N=new Ie;N.moveTo(0,0),N.lineTo(3,0),N.lineTo(3,.4),N.lineTo(.4,3),N.lineTo(0,3);const z=new Ge(N,{depth:1.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});return z.translate(0,0,-.75),z})(),c=[],h=[];[-1,1].forEach(N=>[-1,1].forEach(z=>{[[80,-1],[4,1]].forEach(([V,B])=>{const j=l.clone();if(j.scale(-N,B,1),j.translate(N*34,V,z*31),N*-1*B<0&&!j.index){const it=j.attributes.position,pt=j.attributes.normal;for(let vt=0;vt<it.count;vt+=3)[it,pt,j.attributes.uv].forEach(bt=>{for(let Mt=0;Mt<bt.itemSize;Mt++){const Ut=bt.array[(vt+1)*bt.itemSize+Mt];bt.array[(vt+1)*bt.itemSize+Mt]=bt.array[(vt+2)*bt.itemSize+Mt],bt.array[(vt+2)*bt.itemSize+Mt]=Ut}})}c.push(j),[[N*32.3,V+B*-0+(B>0?.45:-.45),0],[N*33.5,V+B*1.9,1]].forEach(([ct,it,pt])=>{const vt=Ae(.42,.42,.3,14);pt&&vt.rotateZ(Math.PI/2),vt.translate(ct,it,z*31),h.push(vt)})}),[79.9,82.1].forEach(V=>h.push(fi(Ae(.45,.45,.25,6),N*35,V,z*31))),[81].forEach(V=>{const B=Ae(.45,.45,.3,14);B.rotateX(Math.PI/2),B.translate(N*35,V,z*32.05),h.push(B);const j=Ae(.45,.45,.3,14);j.rotateX(Math.PI/2),j.translate(N*32.6,V,z*32.05),h.push(j)})})),Z(kt(c.map(N=>N.index?N.toNonIndexed():N)),St.aluD,0,0,0,o),Z(kt(h),St.steel,0,0,0,o),Z($n([F(0,79.6,0),F(0,79.2,-12),F(3,79.2,-29),F(20,79.4,-29.6),F(33.2,78,-29.6),F(33.4,60,-29.6),F(33.4,20,-29.6),F(34,5.4,-28)],.38,90,8),St.rubber,0,0,0,o),Z(kt([66,50,34,18].map(N=>fi(Ht(1.5,.5,1.3),33.6,N,-30))),St.rubber,0,0,0,o),e(o,F(0,34,0),.06,"tasiyici"),this.topBits.push(o);const u=Oe(t);[-18,18].forEach(N=>{const z=Oe(u,N,71,0),V=new Ie;V.moveTo(-1.6,0),V.lineTo(-1.6,1.1),V.lineTo(-1,1.7),V.lineTo(1,1.7),V.lineTo(1.6,1.1),V.lineTo(1.6,0);const B=new Ge(V,{depth:46,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});B.translate(0,0,-23),Z(B,St.alu,0,0,0,z);const j=Z(zt(2.7,.7,45.4,.3),St.led,0,-.2,0,z,!1);j.castShadow=!1,Z(kt([Ht(3.3,1.8,.3).translate(0,.8,23.1),Ht(3.3,1.8,.3).translate(0,.8,-23.1)]),St.graph,0,0,0,z);const ct=[];[-19,19].forEach(pt=>{for(let vt=0;vt<7;vt++){const bt=new Kn(.36,.1,6,12);bt.scale(.75,1.2,1),vt%2&&bt.rotateY(Math.PI/2),bt.translate(0,2.1+vt*.62*1.06,pt),ct.push(bt)}}),Z(kt(ct),St.steel,0,0,0,z);const it=new ep(16773330,0,0,.95,.9,0);it.position.set(N,70,0),it.target.position.set(N*.92,0,0),t.add(it,it.target),this.spots.push(it),z.userData.side=Math.sign(N),e(z,F(Math.sign(N)*30,12,0),.03,N>0?"led":void 0),this.topBits.push(z)});const f=Oe(t,0,80,0);Z(zt(3.4,.5,3,.1),St.aluD,0,-.3,0,f),Z(zt(5,4.4,4.2,.35),St.black,0,-2.8,0,f),Z(xn([[0,0],[1.75,0],[1.75,-.7],[1.55,-.8],[1.55,-1.7],[1.8,-1.8],[1.8,-2.5],[1.35,-2.5],[1.2,-2.1],[0,-2.1]],40),St.graph,0,-4.9,0,f),Z(xn([[1.42,0],[1.5,0],[1.5,.12],[1.42,.12]],40),St.steel,0,-7.42,0,f);const d=Z(new nn(1.25,28,12,0,7,Math.PI/2,Math.PI/2),Ft(1319466,{roughness:.02,clearcoat:1,metalness:.4}),0,-7,0,f);d.scale.y=.5,Z(kt([[-1.2,1],[1.2,1],[-1.2,-1],[1.2,-1]].map(([N,z])=>fi(Ae(.22,.22,.16,10),N,.02,z))),St.steel,0,0,0,f);const g=Z(new nn(.14,10,8),new je({color:7327882}),1.8,-1.5,2.12,f,!1);g.name="dot";const m=Z(zt(3.8,.2,3.6,.05),Ft(1595968),0,-1.1,0,f);m.name="cpcb",e(f,F(0,46,0),0,"kamera"),this.topBits.push(f);const p=new je({color:10996067,transparent:!0,opacity:0,depthWrite:!1,side:2}),A=50,v=Math.tan(40*Math.PI/180)*A,_=Math.tan(39*Math.PI/180)*A,x=new ge,w=[0,0,0],y=[[-v,-A,_],[v,-A,_],[v,-A,-_],[-v,-A,-_]];x.setAttribute("position",new Bt([0,1,2,3].flatMap(N=>[...w,...y[N],...y[(N+1)%4]]),3)),this.fov=Z(x,p,0,72,0,t,!1),this.fov.visible=!1;const S=Oe(t,48,0,8);Z(zt(12,16,7,.7),St.white,0,8.4,0,S),Z(zt(9.6,6,.3,.2),St.petrol,0,11.6,3.5,S),Z(new Le(8.4,4.8),new je({map:Mn(336,192,N=>{N.fillStyle="#0c2422",N.fillRect(0,0,336,192),N.fillStyle="#dce8de",N.font="600 34px Manrope, sans-serif",N.fillText("Bakırçay Lab",24,52),N.font="500 24px Manrope, sans-serif",["","","",""].forEach((z,V)=>{N.fillStyle="#dce8de",N.fillText(z,28+V*76,112),N.fillStyle="#83c7c2",N.fillRect(28+V*76,128,50,8)}),N.fillStyle="#7d9a92",N.font="400 20px Manrope, sans-serif",N.fillText("Simülasyon",24,172)})}),0,11.6,3.67,S,!1),[-3,-1,1,3].forEach(N=>{const z=Ae(.55,.6,.5,20);z.rotateX(Math.PI/2),Z(z,St.graph,N,5.6,3.6,S)}),Z($n([F(-5.6,2,-2),F(-9,.9,-6),F(-12,.8,-18),F(-13,3,-29)],.35,40,8),St.rubber,0,0,0,S),e(S,F(20,0,6),.1,"kutu");const C=Ft(15855593,{roughness:.48,clearcoat:.12,side:2,clippingPlanes:[this.clip],clipShadows:!1}),M=Ft(1194546,{roughness:.66,clearcoat:.05,envMapIntensity:.7,side:2,clippingPlanes:[this.clip]}),b=gs(20,20,16,.5,2),I=gs(26,26,3.4,.7,2.6),H=cp(),K=[_r(7),_r(19),_r(31),_r(43)],L=(()=>{const N=new Ie,z=2.4,V=-21.2/2;N.moveTo(V+z,V),N.lineTo(-V-z,V),N.quadraticCurveTo(-V,V,-V,V+z),N.lineTo(-V,-V-z),N.quadraticCurveTo(-V,-V,-V-z,-V),N.lineTo(V+z,-V),N.quadraticCurveTo(V,-V,V,-V-z),N.lineTo(V,V+z),N.quadraticCurveTo(V,V,V+z,V);const B=(ct,it,pt)=>{const vt=new en;vt.absarc(ct,it,pt,0,Math.PI*2,!0),N.holes.push(vt)};B(0,0,2.7),B(-6.4,5.2,.62),B(6.4,5.2,.62),B(6.6,-6.6,.72);const j=new Ge(N,{depth:1.1,bevelEnabled:!0,bevelSize:.28,bevelThickness:.28,bevelSegments:3,curveSegments:20});return j.rotateX(-Math.PI/2),j})(),O=(()=>{const N=[xn([[2.55,0],[3.25,0],[3.25,.22],[2.6,.22],[2.5,0]],40)];for(let z=0;z<18;z++){const V=z/18*Math.PI*2,B=Ht(.24,5,.16);B.rotateX(.13),B.translate(0,-2.5,2.2),B.rotateY(V),N.push(B)}[-1.4,-2.9,-4.3].forEach(z=>{const V=new Kn(2.5+z*.13,.11,6,36);V.rotateX(Math.PI/2),V.translate(0,z,0),N.push(V)});for(let z=0;z<5;z++){const V=Ht(3.7,.16,.2);V.rotateY(z/5*Math.PI),V.translate(0,-5,0),N.push(V)}return kt(N.map(z=>z.index?z.toNonIndexed():z))})(),W=(()=>{const N=dn(4),z=[];for(let V=0;V<46;V++){const B=Math.sqrt(N())*1.9,j=N()*6.3,ct=new fs(.32+N()*.2,1);ct.scale(1,.8,1),ct.translate(Math.cos(j)*B,-.4-N()*3.4,Math.sin(j)*B),z.push(ct)}return kt(z)})(),et=kt([fi(zt(3.6,2.6,2.8,.4),0,1.3,0),fi(Ae(.5,.5,.8,16),0,2.9,0),...[-1,-.5,0,.5,1].map(N=>fi(Ht(.22,1.5,.2),N,1.2,1.42))].map(N=>N.index?N.toNonIndexed():N)),$=[F(-6.4,3.4,-5.2),F(-6.4,9,-5.2),F(-6.4,17.5,-5.2),F(-5,20.2,-5.2),F(0,21,-5.4),F(5,20.2,-5.2),F(6.4,17.5,-5.2),F(6.4,12,-5.2),F(6.4,10.8,-5.2)];this.lettuce=new lp(t,4),qi.forEach((N,z)=>{const{x:V,z:B}=N,j=Math.sign(V),ct=Math.sign(B),it={x:V,z:B,plantOff:F(),i:z},pt=Oe(t,V,2,B);Z(I,St.tray,0,0,0,pt),e(pt,F(j*5,3.5,ct*5),.3,z===1?"tepsi":void 0),it.body=Oe(t,V,3,B),Z(b,C,0,0,0,it.body);const vt=_l(9226177,.2);vt.side=2;const bt=Z(Ht(18.8,10,18.8),vt,0,5.5,0,it.body,!1);bt.renderOrder=3,it.wbody=bt;const Mt=gl();this.waterU.push(Mt.u),it.surf=Z(new Le(18.9,18.9,40,40).rotateX(-Math.PI/2),Mt.mat,0,up-3,0,it.body,!1),it.surf.renderOrder=4,e(it.body,F(j*5,10,ct*5),.24,z===1?"hazne":void 0),it.pump=Oe(t,V,3,B),Z(et,St.graph,-6.4,.5,-5.2,it.pump),e(it.pump,F(j*5+(j<0?-17:17),14,ct*5+6),.2,z===1?"pompa":void 0),it.hose=Oe(t,V,3,B);const Ut=Z($n($,.42,80,12),St.hose,0,0,0,it.hose);Ut.renderOrder=5,Z(kt([[-6.4,-5.2],[6.4,-5.2]].map(([T,E])=>{const G=new Kn(.62,.2,8,20);return G.rotateX(Math.PI/2),G.translate(T,17.6,E),G})),St.rubber,0,0,0,it.hose),e(it.hose,F(j*5+(j<0?-17:17),20,ct*5),.16,z===1?"hortum":void 0),it.lid=Oe(t,V,19.1,B),Z(L,M,0,.1,0,it.lid),Z(new Kn(.76,.2,8,24).rotateX(Math.PI/2),St.rubber,6.6,1.5,6.6,it.lid),e(it.lid,F(j*5,21,ct*5),.18,z===1?"kapak":void 0),it.net=Oe(t,V,20.6,B),Z(O,St.black,0,0,0,it.net),Z(W,St.pebble,0,0,0,it.net);const D=Z(K[z],H,0,-3.6,0,it.net);D.frustumCulled=!1,it.roots=D,e(it.net,F(j*5,33,ct*5),.12,z===1?"saksi":void 0);const ut=new Id(Ht(24,.1,24)),tt=new xd(ut,new Wo({color:N.renk,transparent:!0,opacity:0})),ht=new je({color:N.renk,transparent:!0,opacity:0,depthWrite:!1}),J=new Ie;J.moveTo(-12.6,-12.6),J.lineTo(12.6,-12.6),J.lineTo(12.6,12.6),J.lineTo(-12.6,12.6);const Tt=new en;Tt.moveTo(-12.2,-12.2),Tt.lineTo(-12.2,12.2),Tt.lineTo(12.2,12.2),Tt.lineTo(12.2,-12.2),J.holes.push(Tt);const _t=Z(new ds(J).rotateX(-Math.PI/2),ht,V,21.2,B,t,!1);it.frame=_t,this.frames.push(tt),this.curves.push(new ci([...$.map(T=>T.clone().add(F(V,3,B))),F(V+6,11.4,B-4),F(V+4,8,B+3),F(V-1,5.6,B+5),F(V-5,4.8,B+1),F(V-6.4,4.8,B-3.6)],!0,"centripetal")),this.pots.push(it)}),this.anchors.marul=Oe(t);const Q=re?26:44;this.flow=new Fn(new nn(.17,8,6),new je({color:6273202,transparent:!0,opacity:.8,depthWrite:!1}),Q*4),this.flow.frustumCulled=!1,this.flow.renderOrder=6,t.add(this.flow)}explode(t){this.ex=t,this.parts.forEach(e=>{const n=vn((t-e.from)/.7),s=n*n*(3-2*n);e.o.position.copy(e.b).addScaledVector(e.ex,s)}),this.pots.forEach((e,n)=>{e.plantOff.copy(e.net.position)}),this.anchors.marul.position.copy(this.pots[1].net.position).add(F(2,7,0))}setLed(t){St.led.emissiveIntensity=t*2.4,this.spots.forEach((e,n)=>{e.intensity=t*.9*(1-this.ex*.8)})}tick(t,e,n={}){n.plant!==0&&(this.pots.forEach((l,c)=>this.lettuce.grow(c,l.net.position.x,l.net.position.y-.2,l.net.position.z,this.age,t,1,n.wind??1)),this.lettuce.flush());const s=n.flow??0;this.flow.visible=s>0;const r=this.flow.count/4,o=new se,a=F();for(let l=0;l<4;l++)if(this.pumpV[l]+=(this.pumpOn[l]-this.pumpV[l])*(1-Math.exp(-e*1.4)),this.phase[l]+=e*this.pumpV[l]*.11,this.waterU[l].uFlow.value=.35+this.pumpV[l]*.9,s)for(let c=0;c<r;c++){const h=(c/r+this.phase[l])%1;this.curves[l].getPoint(h,a);const u=h<.62,f=u?.12:1.1;o.position.set(a.x+Qn(c*7.1+t*.3)*f,a.y+Qn(c*3.3+50+t*.3)*f*.7,a.z+Qn(c*5.7+90+t*.3)*f),o.scale.setScalar((u?.8:1.15)*s*(.35+.65*this.pumpV[l])),o.updateMatrix(),this.flow.setMatrixAt(l*r+c,o.matrix)}s&&(this.flow.material.opacity=.85*s,this.flow.instanceMatrix.needsUpdate=!0)}}const Ke={R:.82,H:2.7,t:.1},Se={R:2.9,H:5,floor:6.5,x:0},ke=10.4,vr={x:-.35,y:19},xl=1/1200;class dp{constructor(t){this.cap=t,this.n=0,this.entries=[],this.time=0,this.flow=0,this.exits=[],this.px=0,this.py=0,this.th=0,this.basketY=0,this.lock=!1,this.p=new Float64Array(t*3),this.q=new Float64Array(t*3),this.v=new Float64Array(t*3),this.r=new Float64Array(t),this.roll=new Float64Array(t),this.inside=new Uint8Array(t),this.wet=new Uint8Array(t)}add(t,e,n,s,r=1){if(this.n>=this.cap)return;const o=this.n++;this.p.set([t,e,n],o*3),this.v.set([0,0,0],o*3),this.r[o]=s,this.inside[o]=r,this.wet[o]=0,this.roll[o]=0}tilt(t){this.th=t;const e=Math.cos(t),n=Math.sin(t);this.px=vr.x-(Ke.R*e+Ke.H*n),this.py=vr.y-(-.82*n+Ke.H*e)}step(t=xl){const{p:e,q:n,v:s,r,n:o}=this,a=Math.cos(this.th),l=Math.sin(this.th),c=981,h=c*(1-1/zn.yogunluk);for(let u=0;u<o;u++){const f=u*3,d=e[f+1]<ke;d&&!this.wet[u]&&(this.wet[u]=1,this.entries.push({t:this.time,x:e[f],z:e[f+2],r:r[u]})),s[f+1]-=(d?h:c)*t;const g=Math.hypot(s[f],s[f+1],s[f+2]);if(d){const m=1/(1+(.375*zn.suruklenme/(r[u]*zn.yogunluk)*g+2.2)*t);s[f]*=m,s[f+1]*=m,s[f+2]*=m,this.flow&&(s[f]+=this.flow*Math.sin(this.time*2.1+u*1.7)*9*t,s[f+1]+=this.flow*(4+5*Math.sin(this.time*3.3+u*2.3))*t,s[f+2]+=this.flow*Math.cos(this.time*1.7+u)*9*t)}for(let m=0;m<3;m++)n[f+m]=e[f+m],e[f+m]+=s[f+m]*t}for(let u=0;u<5;u++){for(let f=0;f<o;f++)for(let d=f+1;d<o;d++){const g=f*3,m=d*3,p=e[m]-e[g],A=r[f]+r[d];if(p>A||p<-A)continue;const v=e[m+1]-e[g+1],_=e[m+2]-e[g+2],x=p*p+v*v+_*_;if(x>=A*A||x<1e-12)continue;const w=Math.sqrt(x),y=(A-w)/w*.5;e[g]-=p*y,e[g+1]-=v*y,e[g+2]-=_*y,e[m]+=p*y,e[m+1]+=v*y,e[m+2]+=_*y}for(let f=0;f<o;f++){const d=f*3,g=r[f];if(this.inside[f]){const m=e[d]-this.px,p=e[d+1]-this.py;let A=m*a-p*l,v=m*l+p*a,_=e[d+2];if(!this.lock&&v>Ke.H+g*.6){this.inside[f]=0,this.exits.push(this.time);continue}v<g&&(v=g);const x=Ke.R-g,w=Math.hypot(A,_);w>x&&(this.lock||v<Ke.H+g*.3)&&(A*=x/w,_*=x/w),e[d]=this.px+A*a+v*l,e[d+1]=this.py-A*l+v*a,e[d+2]=_}else{const m=Se.floor+this.basketY+g,p=Se.R-g,A=e[d]-Se.x,v=Math.hypot(A,e[d+2]);v>p&&e[d+1]<Se.floor+Se.H+this.basketY+.8&&(e[d]=Se.x+A*p/v,e[d+2]*=p/v),e[d+1]<m&&(e[d+1]=m)}}}for(let u=0;u<o;u++){const f=u*3;let d=0;for(let m=0;m<3;m++)s[f+m]=(e[f+m]-n[f+m])/t,d+=(e[f+m]-n[f+m])**2;this.roll[u]+=Math.sqrt(d)/r[u];const g=this.inside[u]?.9985:this.wet[u]?.9995:1;s[f]*=g,s[f+2]*=g,this.inside[u]&&(s[f+1]*=.9992)}this.time+=t}}const pp=3.4,Ap=2.02,xr=120,mp=8,Ml=i=>{const t=Math.min(1,Math.max(0,i/pp));return Ap*t*t*(3-2*t)};function*gp(){const i=zn.adet,t=new dp(i),e=dn(12);t.tilt(0),t.lock=!0;for(let m=0;m<i;m++){const p=e()*6.28,A=Math.sqrt(e())*.6;t.add(t.px+Math.cos(p)*A,t.py+.3+m*.05,Math.sin(p)*A,zn.caplarMm[m%zn.caplarMm.length]/20)}for(let m=0;m<1500;m++)t.step(),m%20===0&&(yield);t.lock=!1,t.time=0,t.entries=[],t.exits=[],t.roll.fill(0);const n=t.p.slice(),s=xr*mp+1,r=new Float32Array(s*i*3),o=new Float32Array(s*i),a=Math.round(1/xl/xr);let l=-1,c=0;for(let m=0;m<s;m++){r.set(t.p,m*i*3),o.set(t.roll,m*i);for(let p=0;p<a;p++)if(t.tilt(Ml(t.time)),t.step(),l<0)for(let A=0;A<i;A++)t.inside[A]||(l=A,c=t.time);yield}const h=t.entries.reduce((m,p)=>m.t<p.t?m:p),u=t.entries.reduce((m,p)=>m.t>p.t?m:p);let f=0,d=1e9;const g=Math.round(h.t*xr);for(let m=0;m<i;m++){const p=(g*i+m)*3,A=Math.hypot(r[p]-h.x,r[p+1]-ke,r[p+2]-h.z);A<d&&(d=A,f=m)}return{n:i,r:t.r,frames:r,roll:o,F:s,entries:t.entries,rest:n,first:f,firstT:c,firstW:h.t,lastW:u.t,tilt:Ml}}const yl=(i,t,e,n)=>{const s=Math.min(i.F-1.001,Math.max(0,e*xr)),r=s|0,o=s-r,a=(r*i.n+t)*3,l=a+i.n*3;for(let c=0;c<3;c++)n[c]=i.frames[a+c]*(1-o)+i.frames[l+c]*o;return n[3]=i.roll[r*i.n+t]*(1-o)+i.roll[(r+1)*i.n+t]*o,n},_p=()=>{const i=Mn(1024,384,e=>{const n=document.createElement("canvas");n.width=512,n.height=192;const s=n.getContext("2d"),r=dn(9),o=s.createLinearGradient(0,0,0,192);o.addColorStop(0,"#f3f7f4"),o.addColorStop(.62,"#e4ece7"),o.addColorStop(1,"#eef2ef"),s.fillStyle=o,s.fillRect(0,0,512,192);for(let h=0;h<9;h++){const u=h*58+6,f=s.createLinearGradient(0,8,0,112);f.addColorStop(0,"#fbfffb"),f.addColorStop(1,"#d8e8d8"),s.fillStyle=f,s.fillRect(u,8,50,104);for(let d=0;d<26;d++)s.fillStyle=["rgba(118,167,66,.34)","rgba(167,201,99,.36)","rgba(60,110,60,.26)","rgba(255,255,255,.4)"][r()*4|0],s.beginPath(),s.ellipse(u+r()*50,40+r()*70,4+r()*9,3+r()*8,r()*3,0,7),s.fill()}s.fillStyle="#c4cfca";for(let h=0;h<10;h++)s.fillRect(h*58,4,5,116);s.fillRect(0,56,512,3);for(let h=0;h<5;h++){const u=h*112-20;s.fillStyle="#f5f7f4",s.fillRect(u,126,88,7),s.fillStyle="#d3dcd7",s.fillRect(u+5,133,78,40),s.fillStyle="#bcc8c2",s.fillRect(u+31,133,2,40),s.fillRect(u+57,133,2,40),s.fillStyle="#2f3d38",s.fillRect(u+10,119,44,7);for(let f=0;f<26;f++)s.fillStyle=r()<.5?"#86b04c":"#a9cc6a",s.beginPath(),s.arc(u+10+r()*44,116-r()*8,3+r()*3,0,7),s.fill();s.fillStyle="rgba(131,199,194,.6)",s.fillRect(u+64,112,7,14),s.fillStyle="rgba(210,225,220,.9)",s.fillRect(u+74,106,8,20)}let a=n;for(const h of[.5,.5]){const u=document.createElement("canvas");u.width=Math.max(4,a.width*h),u.height=Math.max(4,a.height*h);const f=u.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high",f.drawImage(a,0,0,u.width,u.height),a=u}e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high";const l=document.createElement("canvas");l.width=256,l.height=96;const c=l.getContext("2d");c.imageSmoothingQuality="high";for(let h=-3;h<=3;h++)for(let u=-2;u<=2;u++)c.globalAlpha=.12,c.drawImage(a,h*1.3,u*1.3,256,96);c.globalAlpha=.8,c.drawImage(a,0,0,256,96),e.drawImage(l,0,0,1024,384)});i.wrapS=1e3,i.repeat.set(-1,1);const t=new Pe(new hi(330,330,250,48,1,!0,Math.PI*.5,Math.PI),new je({map:i,side:1,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.position.set(30,52,60),t.renderOrder=-10,t},Sl=i=>1+.022*Math.sin(i.x*5+i.y*3)+.016*Math.sin(i.z*7-i.y*4)+.008*Math.sin(i.x*17+i.z*13),vp=(i=1,t=re?3:4)=>{const e=new fs(i,t),n=e.attributes.position,s=F();for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o);const a=Sl(s.clone().normalize());n.setXYZ(o,s.x*a,s.y*a,s.z*a)}e.computeVertexNormals();const r=e.attributes.normal;for(let o=0;o<n.count;o++)s.fromBufferAttribute(n,o).normalize(),r.setXYZ(o,s.x,s.y,s.z);return e},xp=(i=zn.renk)=>Bn(i,5,{pore:.55});class Mp{constructor(t,e,n=xp()){this.cap=e,this.d=new se,this.I=new Fn(vp(),n,e),this.I.castShadow=this.I.receiveShadow=!0,this.I.frustumCulled=!1,t.add(this.I);const s=dn(8);this.ax=Array.from({length:e},()=>F(s()-.5,(s()-.5)*.4,s()-.5).normalize()),this.I.count=0}set(t,e,n,s,r,o=0){const a=this.d;a.position.set(e,n,s),a.quaternion.setFromAxisAngle(this.ax[t],o+t*1.3),a.scale.setScalar(r),a.updateMatrix(),this.I.setMatrixAt(t,a.matrix)}flush(t){this.I.count=t,this.I.instanceMatrix.needsUpdate=!0}}const yp=(i=Ke.R,t=Ke.H,e=Ke.t)=>{const n=new de,s=i+e,r=Z(xn([[0,-e],[s-.12,-e],[s,-e+.12],[s,t-.05],[s+.05,t],[s-.02,t+.05],[i+.02,t+.02],[i,t-.08],[i,.12],[i-.12,0],[0,0]],72),Xi(12572882,.06,.9),0,0,0,n,!1);return r.renderOrder=8,n};class Sp{constructor(){this.root=new de,this.basket=new de,this.phase=0,this.v=0,this.on=0,this.d=new se;const t=this.root,e=24,n=17,s=14.5,r=.45,o=Xi(13624800,.035,.55),a=Z(gs(e,n,s,r,1.1,.08),o,0,0,0,t,!1);a.renderOrder=9,Z(zt(e+.6,.4,n+.6,.15),St.graph,0,-.32,0,t),Z((()=>{const S=rn(new Ie,e+.5,n+.5,1.3);return S.holes.push(rn(new en,e-.7,n-.7,.9)),new Ge(S,{depth:.5,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}).rotateX(-Math.PI/2)})(),St.lid,0,s-.1,0,t),this.body=Z(Ht(e-1,ke-.5,n-1),_l(6271145,.3),0,(ke+.5)/2,0,t,!1),this.body.renderOrder=6;const l=gl();this.su=l.u;const c=re?90:170;this.surf=Z(new Le(e-1,n-1,c,c*.7|0).rotateX(-Math.PI/2),l.mat,0,ke,0,t,!1),this.surf.renderOrder=7;const h=Z((()=>{const S=e-.98,C=n-.98;return kt([Ht(S,.16,.09).translate(0,0,C/2),Ht(S,.16,.09).translate(0,0,-C/2),Ht(.09,.16,C).translate(S/2,0,0),Ht(.09,.16,C).translate(-S/2,0,0)])})(),new sn({color:15333107,transparent:!0,opacity:.4,roughness:.05,depthWrite:!1}),0,ke+.05,0,t,!1);h.renderOrder=7,Z(kt([zt(3.4,2.4,2.7,.4).translate(0,1.2,0),Ae(.45,.45,.7,16).translate(0,2.7,0),...[-1,-.5,0,.5,1].map(S=>Ht(.2,1.3,.2).translate(S,1.1,1.36))].map(S=>S.index?S.toNonIndexed():S)),St.graph,9,.45,-5,t);const u=[F(9,3.3,-5),F(9,9,-5),F(9,14.4,-5.4),F(6,15.7,-5.8),F(-3,15.7,-5.8),F(-8,14.8,-5.4),F(-8.6,12,-4.8),F(-8.6,9.6,-4.4)],f=Z($n(u,.4,90,12),St.hose,0,0,0,t,!1);f.renderOrder=8,this.curve=new ci([...u,F(-7,8.6,-2),F(-3,8.2,0),F(0,8,.2),F(3.4,7.4,.4),F(7,5,-1.5),F(9,2.4,-3.2)],!0,"centripetal"),this.flow=new Fn(new nn(.09,8,6),new je({color:5220772,transparent:!0,opacity:.65,depthWrite:!1}),re?90:170),this.flow.frustumCulled=!1,this.flow.renderOrder=7,t.add(this.flow);const d=this.basket,g=Se.R+.06,m=Se.H;d.position.set(0,Se.floor,0),t.add(d);const p=(S,C=.13)=>{const M=new Kn(g+.05,C,10,64);return M.rotateX(Math.PI/2),M.translate(0,S,0),M},A=[p(m,.1),p(-.02,.1)];for(let S=0;S<6;S++){const C=Ht(.13,m,.09);C.translate(0,m/2,g+.06),C.rotateY(S/6*Math.PI*2+.5),A.push(C)}Z(kt(A.map(S=>S.index?S.toNonIndexed():S)),St.lid,0,0,0,d);const v=Mn(256,256,S=>{S.clearRect(0,0,256,256),S.lineWidth=26;const C=S.createLinearGradient(0,0,26,26);C.addColorStop(0,"#f3f5ee"),C.addColorStop(1,"#a9b8ae"),S.fillStyle="#dfe6dc",S.fillRect(0,115,256,26),S.fillStyle="rgba(60,85,74,.45)",S.fillRect(0,134,256,7),S.fillStyle="#eef1e9",S.fillRect(115,0,26,256),S.fillStyle="rgba(60,85,74,.45)",S.fillRect(134,0,7,256)});v.wrapS=v.wrapT=1e3;const _=v.clone();_.needsUpdate=!0,v.repeat.set(110,30),_.repeat.set(1/.165,1/.165);const x=S=>new un({map:S,transparent:!0,roughness:.5,side:2,depthWrite:!1,opacity:.8,envMapIntensity:.8}),w=Z(new hi(g,g,m,96,1,!0).translate(0,m/2,0),x(v),0,0,0,d,!1);w.renderOrder=5;const y=Z(new ds(new Ie().absarc(0,0,g,0,Math.PI*2,!1),64).rotateX(-Math.PI/2),x(_),0,-.01,0,d,!1);y.renderOrder=4,Z(kt([$n([F(0,m,-g-.05),F(0,m+1.6,-g-.2),F(0,s-Se.floor+.75,-g-.2)],.13,20,8),zt(e+1.2,.35,.8,.15).translate(0,s-Se.floor+.62,-g-.2),$n([F(-1.6,s-Se.floor+.7,-g-.2),F(-1.3,s-Se.floor+1.7,-g-.2),F(0,s-Se.floor+2,-g-.2),F(1.3,s-Se.floor+1.7,-g-.2),F(1.6,s-Se.floor+.7,-g-.2)],.15,40,10)].map(S=>S.index?S.toNonIndexed():S)),St.lid,0,0,0,d),this.drops=new Fn(new nn(1,14,10),Xi(15136499,.16,1),90),this.drops.frustumCulled=!1,this.drops.count=0,this.drops.renderOrder=8,t.add(this.drops)}ripples(t){const e=t.filter(n=>n.a>=0&&n.a<2.2).sort((n,s)=>n.a-s.a).slice(0,_s);for(let n=0;n<_s;n++){const s=e[n];s?this.su.uR.value[n].set(s.x,s.z,s.a,s.w):this.su.uR.value[n].set(0,0,-1,0)}}tick(t,e,n=1){if(this.v+=(this.on-this.v)*(1-Math.exp(-e*1.1)),this.phase+=e*this.v*.085,this.su.uFlow.value=.45+this.v*.9,this.flow.visible=this.v>.02&&n>0,!this.flow.visible)return;const s=this.flow.count,r=F(),o=this.d;o.quaternion.identity();for(let a=0;a<s;a++){const l=(a/s+this.phase)%1;this.curve.getPoint(l,r);const c=l<.6,h=c?.1:1.5;o.position.set(r.x+Qn(a*7.1+t*.3)*h,Math.min(c?99:ke-.3,r.y+Qn(a*3.3+50+t*.3)*h),r.z+Qn(a*5.7+90+t*.3)*h),o.scale.setScalar(n*(c?.9:1)*Math.min(1,this.v*1.5)),o.updateMatrix(),this.flow.setMatrixAt(a,o.matrix)}this.flow.instanceMatrix.needsUpdate=!0}}class Ep{constructor(){this.root=new de,this.jar=new de;const t=this.root;this.jar.add(yp()),t.add(this.jar),this.ring=Z(kt([(()=>{const e=new Kn(Ke.R+Ke.t+.1,.14,10,48);return e.rotateX(Math.PI/2),e})(),Ht(.5,.5,.7).translate(0,0,-.82-.55)].map(e=>e.index?e.toNonIndexed():e)),St.aluD,0,2.1,0,this.jar),this.rod=Z(Ae(.2,.2,9,16).rotateX(Math.PI/2).translate(0,0,-6.1),St.steel,0,2.1,0,this.jar),this.block=Oe(t),Z(zt(2.4,2.4,2.4,.35),St.petrol,0,0,0,this.block),this.arm=Z(Ht(1,.9,.9),St.alu,0,0,0,t),this.col=Z(kt([Ht(1.4,26,1.4).translate(0,13,0),zt(7,.8,5,.3).translate(0,.4,0)].map(e=>e.index?e.toNonIndexed():e)),St.alu,-17,0,-13,t)}set(t,e,n){this.jar.position.set(t,e,0),this.jar.rotation.z=-n;const s=Math.cos(n),r=Math.sin(n),o=t+2.1*r,a=e+2.1*s;this.block.position.set(o,a,-11.2);const l=Math.max(.5,o+17);this.arm.scale.x=l,this.arm.position.set(-17+l/2,a,-12.6)}}class bp{constructor(){this.root=new de,this.tip=new de;const t=this.root;t.add(this.tip);const e=Xi(15922931,.16,.75),n=Z(xn([[.045,0],[.06,0],[.16,1.6],[.33,4.2],[.37,4.2],[.37,5],[.33,5],[.29,4.1],[.12,1.6],[.03,0]],32),e,0,0,0,this.tip,!1);n.renderOrder=9,this.liq=Z(xn([[0,0],[.032,0],[.115,1.5],[.2,2.7],[.17,2.62],[0,2.56]],28),new sn({color:10473674,roughness:.05,transparent:!0,opacity:.8}),0,.02,0,this.tip,!1),this.liq.renderOrder=8,Z(xn([[.27,4.3],[.33,4.6],[.36,7.6],[.52,8],[.55,9.6],[.85,10.4],[.98,12.4],[1,17.6],[.92,19.4],[.7,20.2],[0,20.2]],48),St.white,0,0,0,t),Z(xn([[.34,4.7],[.4,4.7],[.42,7.4],[.36,7.4]],32),Ft(11977149),0,0,0,t),Z(zt(1.15,3,.5,.15),Ft(2832179),0,15,.78,t),Z(new Le(.8,2.4),new je({map:Mn(64,192,s=>{s.fillStyle="#f7f8f5",s.fillRect(0,0,64,192),s.fillStyle="#1f2926",s.font="600 52px monospace",s.textAlign="center",["1","0","0"].forEach((r,o)=>s.fillText(r,32,50+o*60)),s.fillStyle="#b6c1bd",s.fillRect(0,62,64,2),s.fillRect(0,124,64,2)})}),0,15,1.04,t,!1),Z(zt(1.5,.7,2.2,.25),St.white,0,19,-1,t),this.plung=Z(kt([Ae(.22,.22,1.8,16).translate(0,.9,0),Ae(.62,.56,.6,28).translate(0,2,0)]),Ft(8627612),0,20,0,t),Z(zt(.5,4.6,.4,.15),Ft(11977149),.98,13,-.2,t),this.drop=Z(new nn(1,28,20),new sn({color:14020587,roughness:.02,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.8}),0,0,0,t,!1),this.drop.visible=!1,this.drop.renderOrder=9}fill(t){this.liq.visible=t>.02,this.liq.scale.set(.45+.55*t,Math.max(.02,t),.45+.55*t)}hang(t){this.drop.visible=t>.02&&t<1;const e=.19*Math.cbrt(t);this.drop.scale.set(e*(1-.08*t),e*(1+.22*t),e*(1-.08*t)),this.drop.position.set(0,-e*.95,0)}}const Tp=i=>{const t=new de;Z(zt(33,1.1,23,.5),Ft(12174014,{metalness:.6,roughness:.38}),0,.6,0,t),Z(new Le(29,10).rotateX(-Math.PI/2),new un({roughness:.8,map:Mn(580,200,n=>{n.fillStyle="#39443f",n.fillRect(0,0,580,200),n.fillStyle="#1f2926";for(let s=0;s<5;s++)for(let r=0;r<14;r++)n.beginPath(),n.roundRect?n.roundRect(6+r*41,6+s*39,36,34,5):n.rect(6+r*41,6+s*39,36,34),n.fill()})}),0,1.17,-3,t,!1),Z(new Le(10,6.4).rotateX(-Math.PI/2),Ft(11121583),0,1.17,6.8,t,!1);const e=Oe(t,0,1.1,-11.2);return e.rotation.x=-.26,Z(zt(33,21.5,.7,.4),Ft(12174014,{metalness:.6,roughness:.38}),0,10.9,0,e),Z(new Le(31.4,19.6),new je({map:i,toneMapped:!1}),0,11,.37,e,!1),t},Mr={A:12103880,B:8149928,C:9202870,D:5782666},Ea=(i,t=Mr.B,e=60)=>{const n={uWet:{value:0},uRe:{value:0},uCol:{value:new Ct(t)},uR0:{value:i}};return{m:Wi(new sn({color:16052970,roughness:.92,clearcoat:1,clearcoatRoughness:.25}),"react"+e,r=>{Object.assign(r.uniforms,n),r.vertexShader=`varying vec3 vO;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),r.fragmentShader=`varying vec3 vO; uniform float uWet, uRe, uR0; uniform vec3 uCol; float wetK;
`+ya+r.fragmentShader.replace("#include <map_fragment>",`vec2 q = vO.xz / uR0; float d = length(q), n = fbm(vec3(q * 5.0, 1.7)) - .5, n2 = fbm(vec3(q * 14.0, 4.2)) - .5, fb = fbm(vec3(q.x * ${e}.0, 0.0, q.y * ${e}.0));
        wetK = smoothstep(0.0, .1, uWet * 1.3 - d - n * .14); float re = smoothstep(0.0, .5, uRe * 1.6 - d - n * .3 - n2 * .1);
        diffuseColor.rgb *= .86 + fb * .24; diffuseColor.rgb *= mix(1.0, .84, wetK); diffuseColor.rgb = mix(diffuseColor.rgb, uCol * (.84 + fb * .3), re * .94);
        diffuseColor.rgb *= 1.0 - .22 * smoothstep(.93, 1.0, d);`).replace("#include <normal_fragment_maps>",`vec3 np = vO / uR0 * ${e}.0; float b0 = fbm(np), e = .2; vec3 gr = vec3(fbm(np + vec3(e,0,0)) - b0, 0.0, fbm(np + vec3(0,0,e)) - b0); normal = normalize(normal - (viewMatrix * vec4(gr, 0.0)).xyz * mix(1.6, .5, wetK));`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal = normalize(mix(normal, clearcoatNormal, .6));`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat *= wetK * .8; material.roughness = mix(material.roughness, .4, wetK);`)}),u:n}};class El{constructor(t){this.root=new de;const e=this.root,n=rn(new Ie,1.5,3,.18),s=new en;s.absarc(0,.45,.42,0,Math.PI*2,!0),n.holes.push(s);const r=new Ge(n,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:28});r.rotateX(-Math.PI/2),Z(r,Ft(16185074,{roughness:.5,clearcoat:.25}),0,.02,0,e),Z(zt(1.46,.03,2.96,.01),Ft(15198949),0,.015,0,e);const o=Ea(.4,Mr[t]??Mr.B);this.u=o.u,this.pad=Z(new ls(.41,56).rotateX(-Math.PI/2),o.m,0,.075,-.45,e),this.pad.castShadow=!1,Z(xn([[.4,0],[.44,.02],[.47,.02],[.47,0]],48),Ft(14672862),0,.13,-.45,e),Z(new Le(1.3,1.3).rotateX(-Math.PI/2),new un({transparent:!0,roughness:.6,map:Mn(256,256,a=>{a.fillStyle="#17483e",a.textAlign="center",a.font="700 120px Manrope, sans-serif",a.fillText(t,128,120),a.font="600 24px Manrope, sans-serif",a.fillText("Bakırçay Lab",128,172),a.fillStyle="#9fb0aa",a.fillRect(48,200,160,5);for(let l=0;l<9;l++)a.fillRect(48+l*19.4,200,4,18)})}),0,.139,.78,e,!1),this.drop=Z(new nn(1,28,14,0,7,0,Math.PI/2),bl(),0,.08,-.45,e,!1),this.drop.visible=!1,this.drop.renderOrder=6}react(t){this.u.uWet.value=lt(t,.02,.35),this.u.uRe.value=lt(t,.22,1);const e=lt(t,0,.06),n=1-lt(t,.1,.5);this.drop.visible=t>0&&n>.02,this.drop.scale.set(.2+.18*e,.15*n+.001,.2+.18*e)}}const bl=()=>new sn({color:14282732,roughness:.02,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:1.8,depthWrite:!1}),wp=()=>{const i=new de,t=[];return Z(zt(10,.5,5,.3),St.petrol,0,.25,0,i),"ABCD".split("").forEach((e,n)=>{const s=new El(e);s.root.position.set(-3.45+n*2.3,.5,0),i.add(s.root),t.push(s)}),{g:i,cards:t}},Rp=()=>{const i=new de;Z(zt(8,4,6,.4),Ft(9418674,{roughness:.3}),0,2,0,i),Z(zt(7.6,.3,5.6,.15),St.white,0,4.1,0,i);const t=xn([[.1,0],[.33,2.2],[.37,2.2],[.37,3],[.31,3]],16),e=new Fn(t,new sn({color:15791346,roughness:.15,transparent:!0,opacity:.75}),24),n=new se;for(let s=0;s<24;s++)n.position.set(-3+s%6*1.2,2.2,-1.8+Math.floor(s/6)*1.2),n.updateMatrix(),e.setMatrixAt(s,n.matrix);return i.add(e),i};class Cp{constructor(){this.root=new de,this.layers=[],this.fib=new de,this.mats=[];const t=this.root,e=15,n=22,s=v=>{const _=Oe(t,0,v,0);return _.userData.y=v,this.layers.push(_),_},r=(v,_,x=1.6)=>{const w=rn(new Ie,e,n,x);if(_){const S=new en;S.absarc(0,0,_,0,Math.PI*2,!0),w.holes.push(S)}return new Ge(w,{depth:v,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:2,curveSegments:40}).rotateX(-Math.PI/2)};Z(r(.8,0),Ft(15002084,{roughness:.4,clearcoat:.3}),0,0,0,s(0));const o=s(1.1);Z(r(.35,0,1.2).scale(.92,1,.92),Bn(16117728,1.6,{clearcoat:0,roughness:.95,pore:1.4,key:"paper"}),0,0,0,o);const a=dn(5),l=[];for(let v=0;v<(re?50:110);v++){const _=a()*6.28,x=(a()-.5)*11,w=(a()-.5)*17,y=1.5+a()*2.5;l.push($n([F(x,.48,w),F(x+Math.cos(_)*y*.5,.55+a()*.12,w+Math.sin(_)*y*.5+.3),F(x+Math.cos(_)*y,.48,w+Math.sin(_)*y)],.045,8,5))}Z(kt(l),On(16775920,{roughness:.9}),0,0,0,o);const c=s(1.6);Z(Ae(4.6,4.6,.4,72).translate(0,.2,0),Bn(13622464,1.5,{transparent:!0,opacity:.86,key:"bio"}),0,0,0,c);const h=new Fn(new ga(.16,.06,40,6,2,3),Ft(5217430),90),u=new se;for(let v=0;v<90;v++){const _=a()*6.28,x=Math.sqrt(a())*4.2;u.position.set(Math.cos(_)*x,.46,Math.sin(_)*x),u.rotation.set(a()*6,a()*6,0),u.scale.setScalar(.8+a()*.5),u.updateMatrix(),h.setMatrixAt(v,u.matrix)}c.add(h);const f=s(2.1),d=Ea(4.4);this.u=d.u,Z(new hi(4.4,4.4,.35,90).translate(0,.175,0),d.m,0,0,0,f);const g=s(2.5);Z(r(.55,4),Ft(16316660,{roughness:.42,clearcoat:.3}),0,0,0,g),Z(xn([[3.9,.4],[4.15,.72],[4.5,.72],[4.6,.5]],72),St.lid,0,0,0,g),this.drop=Z(new nn(1,36,24),bl(),0,12,0,t,!1),this.drop.renderOrder=6;const m=dn(21),p=[];for(let v=0;v<(re?130:260);v++){const _=m()*Math.PI,x=17,w=-2.2+m()*2.4,y=(m()-.5)*15,S=(m()-.5)*15,C=Math.cos(_),M=Math.sin(_),b=[0,1,2,3,4].map(I=>F(y+C*(I/4-.5)*x*1.3+(m()-.5)*1.4,w+(m()-.5)*.5,S+M*(I/4-.5)*x*1.3+(m()-.5)*1.4));p.push($n(b,.07+m()*.08,26,6))}const A=Ea(9,Mr.B,90);A.m.color.set(16184298),this.uf=A.u,Z(kt(p),A.m,0,0,0,this.fib),this.fib.visible=!1,t.add(this.fib)}explode(t){this.layers.forEach((e,n)=>{e.position.y=e.userData.y+t*n*3.4})}}const Pp="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAADICAYAAABvaOoaAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOmVmODg0MDVhLTg4ODctNDllNi1hOWI3LTBmMjZlY2QxMDdkMwAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoEoKcw4vu88jTIByspb/98wAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6NjM5YjY3ZDQtM2IwYS00Y2FhLTllMjUtNWMxOWJlZTVkMzE2bHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaC4Mkc7ItmNHiKHH8DwUvaQAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIAe261mYXkpkrHFPsDhsztr6q2VrRY96iB+sYbEZ3+hKpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2g17D+SCjL+inCZqd2UFnvjAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggAfAKpxTskYtvks6m6xtuqFTTXkLd6Z5xg2GPqUP8bBJkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTplZjg4NDA1YS04ODg3LTQ5ZTYtYTliNy0wZjI2ZWNkMTA3ZDMvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo1ZTAyNWU5Zi05MjhiLTRjMjMtYjIyOC1iYjBlOTMwZTA1NDVyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggB7brWZheSmSscU+wOGzO2vqrZWtFj3qIH6xhsRnf6EqiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYILEbX2ETwEIC35meSGhZUQhWbeehNDU4D7+dcgZ8+VDDomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIKIWY6R9o5Ra5Hwb1JpEcEQ4ASOMIPX1D/gWlZkzrxC/dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEBiOthBPoDrL/Dx5VS42yj2W7atza9bss5+5l5FnOPk8ZPU7mBnkfwu8ev7TSxEB6fa2jQZuemoOazVXDB8jw8B0hD8gQAALqhJREFUeNrtnXmYbFV19n+rqi/3MgmCoiKCgqIRIY44BI2KGPVzTFScwDjFAfVzjiYYJcEJ4pA4z34OBOcRHBFwVkxURJEoKqAICJf53ttdVWd/f+y16qyza5+q6u6q7uq+Zz/PeXqoqlPn7P2eNbxr2LDyQ4C2/r4RuB3Qohnb5VjphW8DAegBhwFPBQr9nzTL0YxpAt0AdnPgvcBxwG5OKjajGVNVtwAvAC4HXrqKUrgZ28nwwLsb8C1gG/Bo93oj+ZoxlTGnP3cHTlQ77zLg4OT1ZjRj4irXVOr9gHPVwbgIuG0DvmaslMp9karbAFzQSL5mrBT4dgVOUuAFgT8Ah2QA2oxmTNzeO1iEnyr4FoBLgDs3kq8ZKyH5HgZcIUIAtgLXA/dqwNeMaTobBr5nAx31dLeoBHxyA75mrAT4XqWA6zqn4z8a8DVjJdTuv5m9J/EIAt8HNtCQzM2YpsPRgn9UL3de1W9XkOuAg/R9TXitGVPzdp/qPN2u/gzAyxvV24xpq93DFXCdBHw/BXagmvXSjGZMZJg63Rf4o3q7HWJOX0cB+NAEqM1oxkQ93o3AmRLBNq/gM+n3Laox4GY0Y+Kq941Uweel34Mb6deMaYLvfqp2Fxz4TPr9QCVfI/2aMXHV21LV+1Pn9aYAfHrj+TZjmtLveRnwdfV/m4GbOMA2oxkTk34C7ElMpzJ7rycq/dQZ+VTiJTejGYserZr/BeAZxAq2nr0vxNeD/vxa4/02YxrSD2ItxwUiFFJyfr3EAz6kkYDNmPQwZ+IZGdvPUy+/IkY+GvuvGRNVwT39+YRS41aG/e93Ck6peV8zmrFoAJrtdzvgnvp7q0bEXdao32ZMUuUamArg/kT+r4PSMaHUteaAXJ6o37XgjAS9v2bMKABtce4rI/QvcE3mpV4znc1YKgBFAbgROCSMdi66iQo+SODFIf5fEq/aSx5JpGVwR/p6Qdk5q5VIW3/OAIiISAihjlbaCrwLONuduxl5FiSsFgADsI8eowC4c/KefQM8pe4uFnNXS5kBAUIIo85xBHBXld6N85R/UFf8wZxLgLS/gqubs+lE3xciQe3V9qXqFUNpJ3r9LDUrnuKUEFP9cwCWGoCFVGIHCCoR7TvawC2BPYCrncPVjDjaakK1FRPzq3EBAEeT5/96lImoAfhGooL3IBaihwkdpn7j98p4nxN/SOVcAXgPTcZ2TnnY2u8LnEwpXGQ1JODuI7xI0TfuHeJnzebbDDwQuEFiU/YSSdNKz+e+u8jYhfE9oZ/y1cp43yGRhBG0ofKdPeCsBm9ZldvTtXs/sBfwf1fTGXnJEAnYc4C6Rp8YaLjAtSz1NgCvpsxwuhy4xUqu61xii3WHXHSURYEusQnRwcCFThrVqbcBO2/ECEOvYbwRhnjija0Xj7sBbyG2UOkChcDGsMK5nemXXTt04eOyFrqihwOnuPc1Czzb6tbMk43APwEvAzaptmsBEqJE3LRaTwbA36YqWDNiCucYdNTA/yVlQkIzZl/d0o71Oz9Sh82XWXQRMSfz4NUwrewi7+kMU+/9+qMn0n/tHgw2Im/GjAEPuAPwSefYWVMBn+VuP/9yNQBoanZvgSspGw71pWACwlgTIrw1AXAzZgt4+wJvIrbLCyrhBvI7RaQrMwLAttIVIXOhHoBd/blZeaNcMoKswrG9VuilwNuD2LnsslTdOu1lJRY9t56rpoK9FHubSrd58mS0qeh5Beq/ZqRgQ/auDvB2I+7Fcr5Tt/MOYP3DA9G9vsAKN5iSjIv+EBE5JYTQK18fDKRpalaLGIa7g0pDI31vQQz+t4nktQCtEP9uuTOm9IhI9MZ82K9PSIsgIWjUQwgh+ChdaBF7FB4PfIf1nXRglJdlIN0IOAp4DnBr/V9HhJbOUX+t3UqGhLZqqQS8I3F3gxWfP7vQnd0T1JF6QtrXBx/vQNwC2iJ8nMWG4CSG0XChtWHvl3yI7pfAjlSjLOsJeF7i7a2q9sLEweiMciSTw4joLZTbaayKKWM39wbK/n/lhUpivEIXoSvCNcBtdMHn3FN5IYORlSIDGk/1hPyEicWFiwF1UtqlAfgtsNM6MwVS4O0PvA4XfxeRAeBJaecNA18fgBIjXLdaLRWME7u3B/6HSEwO3clSoKcE5qeJ23C1Hen5YOCDQNtUrqruQDUW3HLaIVDNATTVIYneMClZhBLEvRAJ1pPWiQo2ENh9HELsyf14gd10LhZwHWmXmGdmGUOb1Qm5mBVKWZOamy6AzwMPx1Lzh19OT4QNIfBoBWLbSbM9VSX6p7AOgH6yW4kaTRMZQnI+URvw6nUi8fxc3Al4vsDjEDZp1kUHaKmdN7Co6VKpzYxoYlz/MyKWTNkG/qROyJWsYs6kSbC7O8Kyy3BbsKNq8GK1S1JQrcbirVXg+eu/pxLI21Tam93dTVVrJmKVmim9Ifa8mS/nE0N1q26+2CR8OLXham7C22BfdEBeDS5wPdAp9yC2PrHsox6D0YseQwBX43gUNetoeZ4/njU3/zbAdTkpKAmpmXjFr9bzNF2zFge8g4CPOkDUAW8pABxwRJxUtHU7dZa0iE3MKx2h2b9oqRfldjNHNiAca34h1uG8WR/2oPO8kEqtSQPQHRZU+NAsrZlvz/s9U8UZqZcDYVcn87AGhEPtvN2Iuwtc4pyqhRy4JA+eOntv4G8ZD4BvmLX1som6nXqXFVUsZOOK3qa4hNFbtQ6L6bYSb3it23pe6j0WOI/BkFkvB54MABct+WQ0AJ85iwLDJu0oyafy1HrGelO/Bw7MLMD25O36ZI19gf9ywFuQEc6Fy0bKxeSXq379Wh0xhXVaNA+YG1aA9FrgFQrCuWEntAIhgQ0huvcPJEYp7Fw29iQS2T39mUq6tLipBVzBKpQOLuMBtpjtk4ATgZtSFnTJmGsSMvO72HVE6Rx/DiP9F4ipWOcxgyS+99Y+wmDH/F6dbSilU3J+oo5t8u8M/By4SonQPxOLY64gMvOXA5eJyKWIXEpMfjibtdGf0ObsRm7egu6tN77qFAoR6U3IGemvl66Z0WcXUa1qnFk1sgk4XS96W92kSPWngfBi5bgMhAaeQykTIIxoNXuzm6ioeTUF/mul1cUSH9j7A792wOvKeHZaPKSvgocRyctRwaZ+v7cW7GsDzO4C381JwiGANBBeBTzIgdAW6sbAVyVTaE7+eMuMAtAv4nOkNPDnxwWMjG+7DbMdRwG1fKBjVtEHV2M+ZYkgLIAbEuPF99bJ3TDGZwuBuRDB+Cy9aZMWXZWuJxCTIRbcYlpUJYjIXAjhPLVFr8qbRKv6gBb689+BF7oF96aCiGR6mJQ2mvSDt1i4tn+f4s4nia0mOZsx1K93UA2zQ4CX6jWnNvpMS8IbAF+TXOpWlHqRQpCK+ug4p+IEd661zhXafewKfIFqWcNyvVR/jo4790/14U895Kw5VLUpK+UVa3LHK5vwTVLSChWKRoFnPFaqOmwiv6hGulfJMoIDnLUNsb2z8R2ncscF21AAyqC99mvgP4nJt70aWqwYw1bsqYlzLWu004W/WNtPzku5/o2bIZ1MqNmFvySmgnsPea3NwY2AH45p7w2rtanj6QoFy0eBpymlFZZgB5ZrUgL6B2uZ4O9feAueW7LqssDwlPBUpVwF/J1bVFlD4LuhLmLOKRsFwFHgXHDnfTLwGGJUKle5ODYApeoYvmmtm0GedrgfcV9hvxijVFHHebevzqi2WaelzhjCCAzk5Y1JoXiO7hxipsxRbp46I2zF3hiHnf9Ra83+qxv2BB1ASdNYMfQoO6jrJuTjxNrWWX0q/QN38gg6KqVXxuHy/AP5Tp2D5zmV2x0TYMMAaXN9DeN1xV0zwxZmk3J1vlorx3PVBcbPpcymmbWCc7vH42tsvlwx0Eh+TnzXiWiSHKXf8+JFxuHHUcn2PWeuJ/DlnJNHEiMgFngfZ9IMhNuoNkxszxD4HkEeFGMTytEOE3PSes4pOItYBwLwD06TZDORFgHAIjPHx64TGmyomroVMds27co0bDI9X/gpYgB/tSfKnKN9iDHprMc/Ju0ykEOpUu7/KZeIOh3mrS5H8g2TwIeuF/tvlMSA2IF1KzXE9YB0EOkilWSG+7hzyirey2cW4fEWiVquedAkEEtKbfwd5Ta53SWCrQ6AJmnPJrbYW49F/FnJAbHS62caPTGDepTntuDU3YtWSSXbdz26xpwYVZlWy+/pfR3tvusIYItSJZ3lgE/y12Hq97j1Lv1SlWzqc1dl8r2D0hsjCmAq+aQV9pKNctlNhPOdpzrQrWERiQTW6HOL2pM2DgWu1HNWWqMkKVmLSkqVwS4TC87ObG0P4GslIAR4GNX2HaNUjS96OpfY53glnmA7/7HkW40sNQXqKuVNbY72J+bljWoU38vYlNlakCGc6w8YLP5f9zag5wvt/zcXOFny0rBuEU2FXAs8bsp2oS3STYj99nqJZBql7urAdzmxQTjETKLdie1QRoGvrth8nDhz4aIfz12v3m/O7rsRMRX9K5Ttw9KbP0oX2C9AtpbV7EIp23K8ooYCmuQDdFyt7bc4yWeNPc373Kjf8QVG51cWw1SvDL8Wc4QKYtb5XuuR/0uBJcpj/d7Ze5uB51Pt+WKgubWC1BJSOzVPc0+SrBqJNa2bJgxCu8bdgD8ktl+/dbHUp9Lnkke3OrVr1/sakqagMh6fN47KHWytHKMr69L58FLvTpSp+0YqzztH4gf6FAqDHQKeRwwRpR376+zCefWqT6NM7WpP8EF6Uk41jlK5vgWuRLUdgCc6yWd0i7eB43li1/oK2KQegGNxg1I+ALefsvPRptqapcUKZDm1ndR4IWWV/7zaTF1nu10CHKMSIO2AZb8fAvxQ933rE7FS369wm577p5S7/bQn8EBBzFksMrbZWMmk2rsvEPfn8OC7A7ETVQSpuHPK2Kn6xZjgs7n/xBTBN45D057Gl9pJbwN8HVflL6UEsEU4PbEDh0meHQXeTjYDRIaF8M5j+bXItkD7q7NTUJN7J/U9V8xWDUo7ocTvHLGJ5o+d9PNZyhWwyRKyqCWvKTpTZA488A4jtho5nZiU8lnVajebNPg94h8HXC6DVf5e/bzF3Xh7TACYg3K1+B41UjvpBvQLHc+1lMm2h+C5IzzTSrJtzbWc6h5Uq535zwr4lt7nJRtjriHyPzUl6WcY2JMyO6hfUOZaKV/iCPdlPwB+58oT3ZcukE+xennCCS5Wut4JOEeEIMK8jDfhlxH7HC7lhu0aP1ujfkepPLvvC/TJFwe+xw7x9ifVcChdg3liDfakNxay9dwDOEuq5br93t9qexpr8ezlgrDtIhqfccDrMhi56BJTyJfD1fm+06dSzQ6pe/o9CA9Z5A3bNd7AEeVdRidQ5Ejz+ziuD+CWEmkQvz1CMS0QOtPn3ROSPG3H47bVpEDgA/o9tinOn4jm0/FuzWxO5p12WjL4biLw7b5azFEO0fh+zIQIz7aTTG9wdmaX2lSnSiLDPotQP/aeuzJGAqjUk80vS4j3FvC1KUi/YUm+PaW+brFI7TPKzvPjQL1ns8HPdI4gztu/1jmLH1kOCA4gFhLliNOuk06PnTDb7m3Ox6tYD6kkTABhnRTOUom2GE/tiWOGxXyLEgPfaZTd7e3+j1liKC9tUlTzuqTv6STe93KknwH3McCLlct9AXFvkk86YXCxRo1M6s+5+38xZeHahcRmBIsG377Ab4aw9vYUPG9KoR4fT34w1X3QRlEQnxnTFLDzv0oW0f3BSZyrlBHw5zpQ/59K1CWBTkZFPqRvg56tHvdyCr3sHp5DfacKm+OPZtbdHsR9dQ4KlYT3Wiz6b0psJFSX3WwX8bYViDPauR8IXCNl5CRHhfhre80Y12YP2/tHhcdckx+LEQddKPsOm7tTMk7aOBnUi+ED05y/eeeEtZY5zw91NtwWql3LvLnznoyjY1pnD8pkiy6xb87Yam9XEb5vC5JZYLuAb6lh6gvM2zXHnDvSv+cyr+c+D/DXlLt8dsg0SJJqJs2oKjDbTuwLLC5dzO5f3DVCsg+zA+xSwDXOZ+w+l5vv13a28FVUgwl/UA//PGInM6v5+XEmGmL7St/D0U7XUdaCj6RBWkpH1EkDi1JcRrXCftqB7pYD4V+psV2rjqXMYrmM4TsC2XV/U8avZelKzN6+WyL9bkjsZNCPI0ulTYYsxcEYp8T19EQQLNXmu5WTWlsoS2dvqKHUHV2o0hyM52fOtxH4qrMBzwF2nBvjInrA64nFRXVNiALQ1gY3F+rkm3j+S6VBegbKVguKon/+FtVNC9tUd04qKpxS/HtOv+cMt9jfBR4lcEqIIb6BHZ5CeT83VvX6QD1f3aYsc/1/Jt2Ekg/0gA0h8B51dtp2rSIcGwK3xjb8ob+7YrymEMZSQckGgyH3sl5hW6XTk1TatFh88yZrsrSHCp59gK0i7BgCH6Zau406IS8VOCREjLyJuI3vBxSUh6gjdA9gm8CmENu5bB1H/D4kVxKY4du+lgDIwliXRjJSqpsSyiI3MszsL+coHi8JjxxDbdo1P6VGRRlAvtU/l8iwnQF6zvvzgffbq9RYnONR87dKy1Hhti7wgGWoXjObdkAbT5nkk7jGG6n27fF9EINX0xI/d6VbM5OgZwG7DLNL7SJ2Vw6tYHhtwjbKnbY9AL9EWfy8RT3W64Hrxf1eOUSu1/duST+THPP6+kMyIDy2zlyQkiopiP1VdstQM/b7mRXbbXiCac7x+Dj5jX6WxO/JeHUzy0k09YBKieWfqNrNmS329z+4yNe8cwoXHAh/oNJxGK/Yv4g3j/AC7cQfTAxPgBfJciTcEAmZnPdZCbVi33/SCElo1/4vGWlhE/qVEefoKE1ytpMMtvD3dHzoUMcjm+AgS4p2vH6ZTodd+2sTiXWRs5nbIzBzb418XG1aToF4rgqGnRJHr1b/30ng+6Eq0XKjq17SOe6zQdXjvi4A30rUp9+s0APKOzDixLrf4NDswF8rt+dNMp9E+iNi5k03M3F2rivVRvkT1eaPhQbWj/T2WzLsOh4FfE5/N2n15RA7waabPUqNDV0bccgYqP5Pa+7+bn0Y/UaRiwVfV8nyt6lW26B22gOInb98w/VhtiM67/vqea/QwMXW+lsafPo/Nab0+9yUMiwmEbZ7gFOTqSTy93BC8rk5naW3SbRdFzISaCGhXfyevkdIjdkii2jVMYya0RLQVAMtlXlIub55yv6Gj1ykSh92DSM9cpvAO5PulClVgte1kXg0g9VujMHrTeJoj3EvJ1TUaD5N/nIl2SW5F29LpiAwqfygxPZtpbYjw2tIllRo7sD3kcQpmATXZyHOFy7DnvT879jXZhfz3hHSz9pI/ImyPnfWiltMKu0E/KyGCPaS7B8zduxRNYkD9vB9Jyf9GK992tBE0hE2oH3/O1ne7lGe67tAqnbfiSsQzcraHVZ+mMsATrN8T5pAkHslVPHhku/j4ruPnqukqndk7pHMQx+Aev9Pyni+X8yFKmVcAA53VrrOvjsxiVQtFXx7ishPE4/3Y+OqzGnEVp9Urz4klRpH16jfWQThx4aoRQOUheiMbN+DciPBLtUcvt8ql+Xv/1BGF9gvtqbD+D/fKfU5y7T5TGpvcJ7+9VLatJtYhS61nr4YlgFsCzAP/MUMOiB1RvFtlI/MNfVe0MySkzNP/vcS4M5n6BujFE6qUdnj1OyO06b3Ypa/n9swru88ylSqFV1TT11kM4AZ7Kx5IWUbMcnEjmfhSOtP3qpRmYXEsbJ7+pMjW02qvdNtQ2EP35UMVt7tTwywp0myS93Bsm8yqCf+Tf2O5dpl9tnjHdfXU6rkDqtlUhnaD9NJGSiBdLbJgkvwXCt9RfpSUBxIaraY/Rv9jJVOPs1JNZN+H048PYg1LyllMzYAM3O9QCzo6Qryr4xfzDUO+J5FmTywoA/XESvtdPgvMwLxIGKjuoKYXFAyn2GABbUMiZb79811IfYQQUKIMVERhBDtDheIDwJFiG+QEEIfzPHPUDjSU88hEtvoEQjxs0BLSlY5hP6OSogIZxVFv2CqBfw6RCfhccTvbgv9DxaOO/yqI0p/odfaCuX/PuLsqB5xr5Qn6STIMBUTRjOxRQi0RNgA/CIEngfhdLdOvWWsdZfYiettItLRRIgNIYbQvs4q7pI0l4TeFqjPezMp8Bb3WVuMUyohMxm+79uoUJ24c8giw3XuMIPdGjEeIXkTw+ys71KtndgTS6iIx88o89ts3h5B/c5IaQy5jmDuOG6vi/BmNYkm4Y2a1Ly72cECW1W1z8QWDWnH905l8qp96QyAr0sufAOaqi9RtHdE6IiIdcnvAF0RMXK7o+9Jd8X0R8dFMbwXmjs6yfu3JZSCPSg7ELsnpFyd2YFXZAzx7zgA/nOGejlVqkkLBUgh9RvEZHk9fUi/R0ywZUL2mF3jLTJc36dY5Z2n7OJM/eyeviGk+ndAE/fP09HIwSWaE7YtBDohBF+gvg3CVgXxArAQAtskMu9bQvy5zb1eSinpg8res00oP2v/089u0+s5T6W63WNbz/spVYPpRn+WA3dg8nD9Sn9uJW7Q6LXoXVzIr13OTahTsWkc1xIYzg9wTIhlnGc6UPSWsb4Gqp1VuOwbYufVHdWGf7Kbm7CaqhdveEcjqn4GdWzydouToN9UT1KSMEwRoEvoA6GfiBqqiQYtB+qSiwqV6jfUVvWT55tg2pX/kVgK6K8R4MvAqwbuXygItIDbAt92C/hL/fnf+rtPoHiq2lH9XeTDINAqiAgRVMYfXq2k8tspd/9sLxN4JDbqe4F7aX7eTsDviMki1zMju6ObLX7aiDCSt5U+klERs8gH5q5pB8riqo7L0TMP/42JJ/xAqt0dNviokQyPGg108nLg/SRwu0TdyoSFy2uc2u1pUfzBsxbBskX6guSckKoNaAD8Rs0CywzxgDJkYd6uDs68qngf4/1MArSDdAHv6AAMMVg/bt2w73H9c6p9oSdtg9k9PtPRLWYbHzFr4PMX8+ExJtRvGbopsTXWwrB77afuZ8oLzkjeeytVyf5+5yhb6o7qZL/gyP0THIE/jR2g7JofFr1pWVB7OSggV93jHfbEvHFUIbaUdtg2tZVmVfWOkvYHalmAFXH7h+tHCcl+C8pCHJur+5CE9WR4Y8qfJ97t3ASke3rYtd2JMrXKPN7jpgg+X4Y6txSJPqx1RLbnHWU2yKwnI9R5hjsA50gMzXUSAP4suaedGUxJfx91dSfismyimv+A4/TmpjxfN1Xv38d43zMlVT+q09bI75tLqIFf9yMPGc4g49Y9iNiKIQxZ6FkZvqSxpQ/R/wIHZWojN7qogOhC/s55lXsBD9dz+XT7+Gvop+ovhMALKHsyb3B8417qkRZJNElq5i8tyey5qIVxnJuIqfkHKmW0E9GxPIZqucSkwGc1vjcmpq7tr6C7ULnTS5L3jlRL+yltkU1GkEHS9mL3ZMsakXz+wXtDIvFNAp5PWTwjmaf9GeTbbHjt8GfgcCcJvNR7FjHx4SrgKonRCTuulthq5BqJa2HHNUrZXK2fu1wX+BL9fTNlW2Qj4aeV3SLuQT2Ocn9of1wK/Jtz5GSYBLTi7D9gG8BEHlBqGFQjSG8G/B9iGlLbPZE7qopLub10FFSLkbw9E5y0ajFYvJT7XAoY///LM9//+3RaJZKS3Qw3Fpy0OjonCigLhC5SL/cnVIv0dwbeoZ8vqBbFSzLPaWF9cLXxsRA9Bs0r1+i4vitD5PounRCvSDKvuwCfBo4QoQiBBWAHveBeiCHMY4mdIo7UB2hAEs4l+rqr9MrdlDAeAI6ImMYKThqc5CINPRXHH6JaTSYZIBXJQviwkCeYraqu0JsNiToRNRsk5MG3A7F46rlOyqFSqFzIMttgi0qy1J6x3SXvKUIvhIr9U0gkpC8iZtSc68AnxEyjD4pwgEmkEEnvsXWiYU0sMJ5YDgrQDXr9jyaWiy4XfGnGU0tx8laldLaE0O++9T9KyB+knv4WnYv3K/E9AMD0xIVO7nd0kWUQgJXInP12GGXZXlefjrPVcO9RbecLgyWUQw2FSs2l+34vOkJ8+lMpbRkyJknvT9kzZQG4r/7dc1J9AzEz5IFJlKDtogpPx0U+FHxzIaqiBxFLVH155C76oO6pi7IxiQal0txHhsRpix5QtCAUVc1SAEE7nuyk0ahvTgB8dVGS+wicGaKq36RO23MUAwWxJPN4Yn/IraoRH07MRBp6TebR/phMWeGQXswnuws2qXA0y2u9kc2AWWxWjGZ82OcOSwjmu1NtbLng9uz1Hq8t9E0kqvJ+5MNtpXodMS48Kzxba0Kf35nYkHR/dW5uSYyCGT7+AOydkZYtkO9QRpmy20PMZb60S2wcc5dUIIVBoWRofpRyTz9xT/aHNXJwd6Uq2uTT4YR8HNc7liL01VVApJAQir7GDAP30BeMqqZaIbZa+z7VAH/Pe5cu3+93NZLg79S28aZFoYB+NjFWXJdTl5LOYUyHaSmjYHnxXVvX/YDPSSxn6Ok8FirROqpJPqrO6A7ObNkQXw/vIHYtQ+DgUL6n1isWxyVdppzWqG3iTQqeMoshnhFP96FOAvr+gUcm9IbZpj+imnY1L4O5kWt9tB35/ot+tEgqaXEd52k/i2pLEpwQeoDTRr8jtkge+YDZBbxuKCkt2fDc32ZUl0zgqDOMF3O0M/d4b932wW+cvUAZrPcmxb0rqrfsBX2GPvGrllM3BfDtrXZsEGRLjfljAHytc/RITJynufef694jo6SDEHvCbSZfRVYXaL+Ick+M1hqYaCOTO1Rj3DslnjuUyboLGmKzzJJbJSrWd3Btzfjhr9Ek2D6UhfzXSfmQPYZYyvC3xK5nPWcD3iTzwFpDgO4wG3DUAr2aER1CpeybZ+rr04n6msVhk/10Byq7/k9kbLbbAltU6ntVfdQauNfFjH1M8lHWCZ/hVGffC9b3WAuPH1C250OdllPdjvCBso1ee5gT4o3YFjEv7gnArUOVTunTISEE8xLaIdDRJ+QYYoLlqhW5jDn2U17TG8TfTp7UAjgKkR0hLDhe8kvqDXq6ZX9iYZbdsye0WzW8WpFwnqmKkhrCPSWr6+icUWZLcFTRmyhTz3YKsT7mEUoib3C4+Dax9+GRGqa8uzp4P1Q24DCB3UPgeoGdQ8x7PJVFFlUZUh9EpkMq+W7xXbWntlK24J9Fp8TAYN0S5p1D5XdVEmAXgd+67gRdDYelNboHgFystJABqtKZi9hHupvZR9gkcIfBHZnSuhern+kMfEbq62ScndtLIlBWuxJECAJbY4IGP6Ts+9PKAHl35RpDohUC1XDttykz5BetJQw8b2NImlbSjd4KbC5k9Lap00peHReEZ7n7ClKGznyGzz9k1PSxieptAaeZyhHptzdbUG5xwX1+fsQR3ydin5snetuV98mQz/Y/J5nzJteRnMfU5Y8oN5EZ1sR9E7Ep5hUZJ2UzcUPGnZdDLdnk7qgcV27T5oE8OEfofl9F+ySI0cVe9yjpd3OduMLZMq9LgLUTMaBv+Y+F2kg7UiYYtIB/Xy7pTlLGWumpXUPEy4RJfge+vcbQXpLYjkcSG5G/kriL1T7jrIeMKSmsaP37qtP7ceIkNOftw6663V8m7hO2NRPa2VcXE8oWt5IhbNPCozQW7D2wa4lpVqNI1vsTU5U6UhKshxJLNo0wfRrwPoGFUNp+D9F7svNs0pDTXGZee4naCsn/fKPvtiPri1aLoij6KjMkHiZOlbZaLdpFEePnGqbzXq0npfs2XwukqHa/tfd8lujdj1OsJCPsuqV2a61VxQ9NbJFRu0YuUHZX3yUhKSEGqq9U6bKFal1v3wZSzq18rVpbbCrH1wO/ZggVZAvzL1STNr+SXN9GlXZeQn5xDZHt09Igde/3DUmnwonmqIvuGBu4WBXY1xMQ2gU+jLKVf6zrFRlmu3jApa/ZPrVbHTclNZP7zYRQfYSTxJ5EnUf633XH5PrN5twwpaNuh6hpHjNNJxkI/2kcz9hJSAPh6cRYKlRb7B4sEsskZRFJCUPsmLPUfsulEqEe7LXqkRb6/h2c9NudmCsYbb9om7018/CspMe+LsdiY5dW/f9atX1eqSCsXZRQhmY6xPSnbyir/hsHwp+HwH2AV4WYbWF2Xk+Nln6OoOYD9izFShRkasOJxETM16pKl4ydWKgdtwuBeYSNxMzdBWf7vVyE/QLME9gggT+GWMjuebPdHUHbTsAeMnZqK/N6zXT1379ZObiZKB6fJfvAJNfrU0koebuwSNTxH4D7ZSThSly7UBbg2+Z6vlDoEGeP2vU+lfJBEmBvhPMoU+TTzXVsg51r9fVrlKC1TXauo5pqbz8tJf8q4FqJyQAHbid255JBaJ3kzUkYZRMuONvr75PzTSJ+Wrevif3vdg5ggRjfNHBB2bJ2i7NdfYzX86Jbcjaqm4vK7xlOMOUGO8n7gwi/YfQmMds9CI9xEqWyLVXC+pt07OhrtkdHewUm2CTcK53teDrlRjow2EngWsra5znnuQ/aqLIs7i3PBUZSOwjyC2KSx7oDoUxoYbtKRL5PPd2FGvsyF7ecEzgtRDWX7rQ56fvciRjtOEABdi/9OxA3FjSes6ve8EuI8XDPZz1epajtJJRmlOR2fvJNOXthkBu0USiHOk/cIOYuKmV3EuF/QuBviBnZjU1YI13uDvw2111BJWGuH7KFwS4CHjwl78+u7wkOGL5TwEaBH+p1b1Up9M1VpiZuTNn6w7jK71GWwbYa2OXJ6r3VbqrSNDJkjwyRBVVhhZLIGyasbkxCneFomo3ue96p6m+rgvCPVDfeTs817d2f7Lr2AX4u1fSob7A64c01BcINwLuoZoTk2tRW7EKqOxDdIQHPcq/pAfowXKOEskm1Y6S0+6x92n1mwN6y774Z2tFVSkn4NZJdJ5tRlRC2uM+njDQs1AGQfOTkasqtWJcKBh+tOD3xekE7SFn2iALx75fIkU4ThPsRN8bxWcpfpIzaNCCsWXiIVVG/clRNl3I/3GFUjRn9n3XqsL3IybYFfLIu2kvca/dV28rzfc+fIfCl93AgsWVIkLIFx+cVhNKAcLjxv4fETgmB6l4aSaGTeNrGJzn+kZhxshhpaIuyqxK7b3Sv3Yuy3sXA97IZBF96v7el3EjoegXjJ6kWfy2GQmtnbFtZbyD0N/l4YjuMAeJaMnUmfsMWyo73txzTNrTvfZeUmyoC3E9i8oNvl/uSGQZfej+HuDnc4uZljvH2d2uNQcetO8Lbq4j9KCvMRu1J4qvurNHjpa2yu3vdZNl3HUHczNm8ykcSyWWf8vWUNTTpdo13UwkeyerB3ZtkBPh2JM7hycB3JdZyfAl4AWWyyLpU6ak0vEjpj3HCeEVFGop8gjLl30tDU0U3JnYrsFrUZ1ItqL6c2Nlr1iVfnVlzONbhtcxXfPsQELacBP1v6qMx1tlrXUrCFCx7E9uA2M3PM94mzwbES4j5iR7gPurRJtYk/LN+LoJP+C5ld/q1OMlzTsJfR5kDGYh1GOlc9OPgUqrv6xgM/W11vz9qvXvYfuGfCFxAWWGlu0TW7rHbk6pt+PnENvRP/32ltJV6xD05Nq6DJ9xvE2YZ4gagN7r7M4J7B8odn4xPPJuYGX4MsczSm0SXE4nwde1h+5u7EfAfWIlgPtm1oErfGIcXJErDoxOA27lvT6xLfdQIY3ytgvAJzlY2E+NVyXsfmTgu76asx7FxlFTP8do1aKIsWxreX2KO3kB2zcAhpF0Zgqr0m2bUEGMY6WsZhEcTa3w7bj4+q/PxSeA3Uu4B+BM3B5b6b47aOyjrhX/CYLIt61kaGhA3qWowlbIg1UKlHIntecPf6xPvF2k9qxID4VO0VKHTNzukkuZltNNrHPhSjWFtN4L2vtmjhqrZLqThXdAEAqk2BR+2vf28y7s7wXnB6z2Zs19Irx2/crUzBsB/or6l2l2pFpfvtb0BMJWGLaVQLtEJ7YfzGL7VvSU2nAn9vszt7eThPUrVrqnfk4m10jYnX3OgtYiIOWb/rBKzEFmzu2GNBJdPEkj/9ocPDd2SKoHdcZ25Bshr7VUz7+iah28nIKwzMx5DtQz1WZn33BXY7BiGD623OWstEbDeVnmySUOsNlnG6mPdI3bJX4+OSE4SthMaZhfiVrNeFX+Q2HzqcGJtzxVU+di7rceHdi/ll/YlRjL20eMWxDCdPw5wn9vgAHwr4o6W5il3qKlBodqhKhAr+bYHEOYe/HsyuJmNr1fpqsMXWvCKdURX9dXs8SCXCXIZsFmEK4A/I/xZn77NxESBq/TndSJ8lmqXLW84Pz/yWtJvoinD9+o1afjO7RiEf0Ps/+0jIEXy9/HraX7sxv/COQ6VvjI+N1AGd5sMIlxINR3Lh/P+SoTzdTuGeRnIrCk5Q6CL9EH43iFc4Xp3UvYjblN2toLxCmLC60mUO3quG8rKFncf5ZWGlSHm9/go3/NxYvw43Z50b8peL4PZNVUbsXA20IkJhbE9SUK7770VkLsu01ZfFjhW4qYL4u5DL2GwA74HXindYtGi77i5m8C3Q1QRFs+0NmkbiSz+U9XmS9VH2trWdkV6jqrkSe6nthZAKJn7NQm5LudBJjh57ZoJRe2XXOOkQqoEdpcYMZin3EFpe0trTzcJ2m6evEnuGeIns63fYt0PvGMykFFDScz+htjHuEVTW9GMZT7RKh1bfRAyRv9CqTolzWjGJEDIfzAEhFKtSS7Qfc0aKdiMSYLwYykIh0RLTqMpcWzGhO3NXSh3/xlWd2L24P0bVbx+JNBqHt5bvgdl6426lsImBT/fqOFmTEMVv4HhTolFZ7ZSFiw1IFyBBZr0+ax/8oMoc8mg7IPX37fC7VVhxHDh6BajSnB2WZt8F4BAdT8M2/X9Fw5Euwv8LMQNagrym0fb3iYvJu6bNut73TUjAZ8o6L5BTViNoZ1CJdNRVIZ2xh/SLf8CYqGTbaMA8EJnC+Z4QVPDn2sk4NqTgBZuO4BI7JqqG/s7tDto0N8FbYXvd2Oy3yURXU78iqrSnUKsfTiWsuvqDYFzROSmQAgh5KToHHHP4IOJHGHt9vLNmD0wt4BNCF+J8JFSOlliwZB9z2SMXsqCDEjF9NxSvl4Ad9brMyl4ItU9kNPwnNXN7t9IwbVrA+5C3Dd4V1pq5BetAoq0b3LfSWi1CEXRT0agpa8XSbyy1YrAKopKwLyf09ZqRTtR91lrEzff+4mTgnclbqIoTrSlSRFtYlrSt9i+khSasQIPnDkoFV5QBukY6xvT8IFTHHNTXOjWlM7LIm2ydLeiLrHU8y7+PJkT7tDAY+0CMMyo2jIAnzfGezsNPKY/tjcD2wTdn4bYwDYnVzbwaAA4rbG55v7NAdkKXLoEdd+MBoBjScBtxFqTutf/SNxQsQFgA8Dp2YIh1Do35yhIWw0AGwBOwwnZmWqEI1CNL5++nT+gDQCnPG4qAlqPbKNw9t+p7n/NaAA4cQl42xAqKhh0p0qJbWx/Q7MjZQPAKQwD1J08Gg2cISCh7AglDTyaMS3773ysxVu1KOl/iX2TpQFgMyY9rAfMX+MyoIk7My1ovuLj3Hub0YyJAxDgLcTULeuBZ8kHpzSebzOmqX4FuAFwgQhBoCuIFSldRUykbUoymzFV6fcMqoVJ6R7BjeptxlSkX0udj3MpO6pai7Y3N+BrxjSHpZy9nLL/8TbtOfhFqs3Sm9GMiQ6z524DXCmxofkWdULOIDZlbCiXZkxN9VqXhNOwYqPogHyZsiNo43Q0Y6qq9ziqW5F+kDLdvgFfM6YKvsfaBn3q7b46o56b0YyJDvNmDxW4RqXehVQ3YG5svmZMFXy3BS6RstvVPsnrzWjG1MB3a2JB0WXEjvk04GvGSni8EGt9fwV8ALiZe62x95oxVfAJsQfMa4itNxqp14wVB+E+CfAaR2MNjP8PAm5oDKVEVsIAAAAASUVORK5CYII=",ba=(i,t,e)=>Mn(i,t,e),Lp={esp:[30,40,18,25.5],usb:[88,35,9,8],ldo:[72,34,6.5,6.5],drv:[54,14,5,5],sen:[10,20,8,5],led:[66,6,10,5],oled:[10,58,5,12],prog:[54,62,15,3],btn:[82,60,6,6]},Ip=()=>Mn(1440,1050,i=>{const e=a=>a*15;i.fillStyle="#0f4a38",i.fillRect(0,0,1440,1050);const n=[[1.6,[[84,33],[79,33],[75,33]]],[1.4,[[69,32],[62,32],[58,36],[42,36]]],[1.4,[[69,36],[64,40],[64,50],[60,54],[50,54],[46,50],[40,50]]],[1.2,[[72,30],[72,22],[66,16],[57,14]]],[.45,[[21,32],[16,27],[16,21],[14,20]]],[.45,[[21,34],[15,28],[15,23],[14,22]]],[.45,[[21,36],[13,28],[13,24],[12,22]]],[.45,[[21,48],[16,53],[13,55]]],[.45,[[21,50],[17,54],[13,57]]],[.45,[[21,46],[14,53],[13,53]]],[.45,[[21,44],[12,53],[12,60]]],[.45,[[39,30],[46,23],[46,17],[49,14],[52,14]]],[.45,[[39,32],[48,23],[48,19],[51,16],[52,15]]],[.9,[[57,12],[60,9],[62,7]]],[.9,[[57,13],[62,8],[66,8]]],[.45,[[39,44],[44,49],[44,56],[48,60]]],[.45,[[39,46],[42,49],[42,58],[47,62]]],[.45,[[39,48],[40,49],[40,60],[44,64],[56,64],[57,62]]],[.45,[[39,42],[58,42],[74,58],[80,58]]],[.45,[[84,37],[80,41],[60,41],[56,45],[44,45],[39,40]]],[.45,[[84,38],[81,42],[61,43],[57,47],[43,47],[39,42]]],[.45,[[30,27],[30,20],[26,16],[26,10]]],[.45,[[32,27],[32,12],[30,10]]]];i.lineJoin="round",i.lineCap="round";const s=(a,l,c)=>{i.lineWidth=e(a),i.strokeStyle=l,i.beginPath(),c.forEach((h,u)=>u?i.lineTo(e(h[0]),e(h[1])):i.moveTo(e(h[0]),e(h[1]))),i.stroke()};n.forEach(([a,l])=>s(a+.5,"#0b3b2c",l)),n.forEach(([a,l])=>s(a,"#1c7355",l));const r=(a,l)=>{i.fillStyle="#cdb267",i.beginPath(),i.arc(e(a),e(l),6,0,7),i.fill(),i.fillStyle="#0a2a20",i.beginPath(),i.arc(e(a),e(l),2.6,0,7),i.fill()};[[26,10],[30,10],[72,22],[46,17],[64,50],[44,56],[16,27],[13,28],[58,36],[62,32],[74,58],[60,41]].forEach(a=>r(a[0],a[1]));for(let a=0;a<24;a++)r(4+a*3.8,2.4),r(4+a*3.8,67.6);i.fillStyle="#d6bd74";const o=(a,l,c,h)=>i.fillRect(e(a-c/2),e(l-h/2),e(c),e(h));for(let a=0;a<14;a++)o(20.6,31+a*1.5,1.8,.9),o(39.4,31+a*1.5,1.8,.9);for(let a=0;a<6;a++)o(47.8+a*2.54,62,1.8,1.8);for(let a=0;a<4;a++)o(14.4,18.2+a*1.25,1.6,.7),o(12.8,53.4+a*2.5,1.6,1.1);[[69,32],[69,34],[69,36],[75.4,34]].forEach(a=>o(a[0],a[1],1.8,1.2)),[[51.4,12.8],[51.4,14],[51.4,15.2],[56.6,12.8],[56.6,14],[56.6,15.2]].forEach(a=>o(a[0],a[1],1.4,.7)),[[5,5],[91,5],[5,65],[91,65]].forEach(([a,l])=>{i.fillStyle="#d6bd74",i.beginPath(),i.arc(e(a),e(l),e(2.9),0,7),i.fill(),i.fillStyle="#08211a",i.beginPath(),i.arc(e(a),e(l),e(1.6),0,7),i.fill()}),i.strokeStyle=i.fillStyle="#eef4ef",i.lineWidth=3,Object.values(Lp).forEach(([a,l,c,h])=>i.strokeRect(e(a-c/2)-8,e(l-h/2)-8,e(c)+16,e(h)+16)),i.font="700 40px Manrope, sans-serif",i.fillText("Bakırçay Lab",e(60),e(20.6)),i.font='600 24px "IBM Plex Mono", monospace',i.fillText("OPTICAL READER",e(60),e(23)),i.fillText("REV 0.1",e(60),e(25.2)),i.font='500 20px "IBM Plex Mono", monospace',[["U1",41,30],["U2",76.5,38.6],["U3",58.4,18],["J1",80,30],["J2",5.5,16],["J3",72.5,8],["J4",5.5,50.5],["J5",45,59],["SW1",78,55.4]].forEach(([a,l,c])=>i.fillText(a,e(l),e(c)))}),Dp=()=>{const i=new de,t=9.6,e=7,n=y=>y/10-t/2,s=y=>y/10-e/2,r={},o={},a=rn(new Ie,t,e,.25);[[5,5],[91,5],[5,65],[91,65]].forEach(([y,S])=>{const C=new en;C.absarc(n(y),-s(S),.16,0,7,!0),a.holes.push(C)});const l=new Ge(a,{depth:.15,bevelEnabled:!1,curveSegments:16});l.rotateX(-Math.PI/2),Z(l,Ft(1201215,{roughness:.4}),0,0,0,i);const c=new ds(a,16),h=c.attributes.uv,u=c.attributes.position;for(let y=0;y<h.count;y++)h.setXY(y,u.getX(y)/t+.5,u.getY(y)/e+.5);c.rotateX(-Math.PI/2),Z(c,Ft(12896710,{map:Ip(),roughness:.34,clearcoat:.5,clearcoatRoughness:.25}),0,.152,0,i);const f=Ft(1711647,{roughness:.5}),d=On(13620435,{metalness:1,roughness:.3}),g=Ft(15722968),m=.155,p=(y,S,C,M,b,I=0)=>{const H=Z(S,C.clone(),n(M),m+I,s(b),i);return(o[y]??(o[y]=[])).push(H),H};p("esp",zt(1.8,.08,2.55,.02),Ft(1454122),30,40,.04),p("esp",zt(1.6,.24,1.75,.04),d,30,43.2,.2),p("esp",new Le(1.4,1.4).rotateX(-Math.PI/2),new un({transparent:!0,metalness:.4,roughness:.5,map:ba(256,256,y=>{y.fillStyle="rgba(40,48,46,.8)",y.font='700 40px "IBM Plex Mono", monospace',y.fillText("ESP32",22,90),y.font='500 22px "IBM Plex Mono", monospace',y.fillText("Wi-Fi  BLE",22,130),y.strokeStyle="rgba(40,48,46,.5)",y.strokeRect(22,160,60,60)})}),30,43.2,.325),p("esp",kt([0,1,2,3,4].flatMap(y=>[Ht(.03,.012,.5).translate(-.6+y*.28,0,0),Ht(.28,.012,.03).translate(-.46+y*.28,0,y%2?.24:-.24)])),St.gold,30,30.6,.09),r.esp=F(n(30),.5,s(43));const A=rn(new Ie,.9,.32,.15),v=rn(new en,.8,.23,.11);A.holes.push(v),p("con",new Ge(A,{depth:.75,bevelEnabled:!1,curveSegments:10}).rotateY(Math.PI/2).translate(-.1,0,0),d,88,35,.16),p("con",zt(.55,.06,.62,.02),f,89,35,.16),r.usb=F(n(90),.4,s(35)),p("pow",zt(.62,.18,.36,.03),f,72,34,.1),p("pow",kt([-1,0,1].map(y=>Ht(.12,.05,.16).translate(y*.2,0,.24)).concat([Ht(.34,.05,.18).translate(0,0,-.26)])),d,72,34,.03),p("pow",Ae(.32,.32,.5,28),d,80,46,.27),p("pow",Ae(.28,.28,.02,28),Ft(2832970),80,46,.53),p("pow",zt(.5,.32,.5,.05),f,64,32.4,.17),r.pow=F(n(72),.4,s(34)),p("drv",zt(.4,.14,.5,.02),f,54,14,.08),p("drv",kt([-1,0,1].flatMap(y=>[Ht(.12,.04,.06).translate(-.24,0,y*.12),Ht(.12,.04,.06).translate(.24,0,y*.12)])),d,54,14,.03),p("drv",zt(.42,.26,.42,.06),On(4869968,{roughness:.8}),60,14,.14),r.drv=F(n(54),.3,s(14));const _=(y,S,C,M,b=0)=>{const I=M*.2+.25,H=kt([Ht(I,.5,.1).translate(0,.25,-.22),Ht(.08,.5,.5).translate(-I/2,.25,0),Ht(.08,.5,.5).translate(I/2,.25,0),Ht(I,.12,.5).translate(0,.06,0)]);H.rotateY(b),p(y,H,g,S,C);const K=kt(Array.from({length:M},(L,O)=>Ht(.05,.36,.05).translate((O-(M-1)/2)*.2,.26,.04)));K.rotateY(b),p(y,K,St.gold,S,C)};_("sen",10,20,4,Math.PI/2),_("con",66,6,3),_("con",10,58,5,Math.PI/2),r.con=F(n(10),.6,s(20)),p("con",kt(Array.from({length:6},(y,S)=>kt([Ht(.24,.24,.24).translate(S*.254-.635,.12,0),Ht(.06,.8,.06).translate(S*.254-.635,.5,0)]))),f,54,62),r.prog=F(n(54),.9,s(62)),p("con",zt(.6,.3,.6,.05),f,82,60,.15),p("con",Ae(.17,.17,.12,20),d,82,60,.35);const x=(y,S,C=!1)=>{const M=kt(y.map(([I,H,K])=>(C?Ht(.16,.07,.12):Ht(.16,.1,.12)).rotateY(K?Math.PI/2:0).translate(n(I),m+.05,s(H)))),b=kt(y.flatMap(([I,H,K])=>[-1,1].map(L=>Ht(.06,C?.075:.105,.125).translate(L*.1,0,0).rotateY(K?Math.PI/2:0).translate(n(I),m+.05,s(H)))));Z(M,S,0,0,0,i),Z(b,d,0,0,0,i)};x([[16,24,1],[15,26,1],[46,20,1],[48,21,1],[44,52,1],[42,53,1],[66,50,0],[70,54,0],[62,41,0],[62,43,0],[26,13,1],[32,16,1],[52,19,0]],f,!0),x([[44,36,0],[44,34,0],[44,50,0],[66,38,1],[68,40,1],[76,30,0],[78,30,0],[50,10,0],[60,10,1],[18,20,1],[18,58,1],[76,40,0]],Ft(12163690)),Z(zt(.16,.08,.1,.02),new un({color:10477728,emissive:5226346,emissiveIntensity:1.2}),n(70),m+.05,s(60),i);const w=y=>{for(const S in o)o[S].forEach(C=>{const M=C.material;M.emissive&&(M.emissive.set(10996067),M.emissiveIntensity=y===S?.28:0)})};return w(null),{g:i,anchors:r,highlight:w}};class Up{constructor(){this.root=new de,this.parts={},this.last="",this.pcb=Dp(),this.card=new El("B"),this.rays=[],this.ledM=new un({color:16777215,emissive:16774882,emissiveIntensity:0}),this.status=new un({color:3095607,emissive:9425002,emissiveIntensity:0});const t=this.root,e=(x,w,y)=>{const S=Oe(t,0,w,0);return S.userData={y:w,ex:y},this.parts[x]=S,S};this.shellM=Ft(16053488,{roughness:.52,clearcoat:.1,side:2}),this.frontM=Ft(1065018,{roughness:.4,clearcoat:.35});const n=e("alt",0,0);Z(gs(12,9,1.5,.25,.9,.1),this.shellM,0,.15,0,n),Z(kt([[-4.8,-3.4],[4.8,-3.4],[-4.8,3.4],[4.8,3.4]].map(([x,w])=>Ae(.5,.55,.3,20).translate(x,0,w))),St.rubber,0,0,0,n),Z(kt([[-4.3,-3],[4.3,-3],[-4.3,3],[4.3,3]].map(([x,w])=>Ae(.24,.3,.6,14).translate(x,.6,w))),St.white,0,0,0,n),e("pcb",.95,3.2).add(this.pcb.g);const r=e("tepsi",2.55,6.4);Z(zt(3.4,.3,6.4,.12),St.graph,0,.15,.9,r),Z(kt([Ht(.12,.16,3.1).translate(-.83,.36,.6),Ht(.12,.16,3.1).translate(.83,.36,.6),Ht(1.78,.16,.12).translate(0,.36,-.98)]),St.lid,0,0,0,r),Z(zt(3.6,.6,.3,.1),this.frontM,0,.2,4.25,r),Z(zt(1.2,.16,.16,.06),St.steel,0,.2,4.44,r),this.card.root.position.set(0,.3,.6),r.add(this.card.root),this.darkM=Ft(1317400,{roughness:.92,clearcoat:0,side:2}),this.mouthM=Ft(1448986,{roughness:.5});const o=e("hazne",3.1,9.8),a=rn(new Ie,3.4,3.6,.3),l=new en;l.absarc(0,0,.55,0,Math.PI*2,!0),a.holes.push(rn(new en,2.9,3.1,.2));const c=new Ge(a,{depth:1.35,bevelEnabled:!1});c.rotateX(-Math.PI/2),Z(c,this.darkM,0,0,.15,o);const h=rn(new Ie,3.4,3.6,.3);h.holes.push(l),Z(new Ge(h,{depth:.1,bevelEnabled:!1,curveSegments:24}).rotateX(-Math.PI/2),this.darkM,0,1.35,.15,o);const u=e("sensor",4.62,12.6);Z(zt(1.7,.12,1.7,.05),Ft(1332799,{roughness:.4}),0,.06,.15,u),Z(zt(.5,.14,.5,.03),St.black,0,-.06,.15,u),Z(Ae(.15,.15,.02,24),Ft(3229274,{roughness:.05,clearcoat:1}),0,-.14,.15,u),Z(kt([[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]].map(([x,w])=>Ae(.11,.11,.04,16).translate(x,.13,w+.15))),St.gold,0,0,0,u),Z(zt(.7,.3,.3,.04),Ft(15722968),0,.26,-.4,u),Z(kt([[-.4,.2],[.4,.2],[-.4,0],[.4,0]].map(([x,w])=>Ht(.16,.08,.1).translate(x,.16,w+.15))),Ft(12163690),0,0,0,u);const f=e("led",4.86,15.2),d=new Ie;d.absarc(0,0,1.65,0,Math.PI*2,!1);const g=new en;g.absarc(0,0,.95,0,Math.PI*2,!0),d.holes.push(g),Z(new Ge(d,{depth:.12,bevelEnabled:!1,curveSegments:48}).rotateX(-Math.PI/2),Ft(1925193,{roughness:.4}),0,0,.15,f);for(let x=0;x<8;x++){const w=x/8*Math.PI*2;Z(zt(.28,.12,.28,.03),this.ledM,Math.cos(w)*1.3,-.06,.15+Math.sin(w)*1.3,f,!1).rotation.y=-w}Z(zt(.5,.3,.35,.04),Ft(15722968),1.3,.27,.15,f);const m=e("ust",1.75,19.6),p=gs(12,9,4,.25,.9,.1);p.rotateX(Math.PI),p.translate(0,4,0),Z(p,this.shellM,0,.2,0,m),Z(zt(11,3.5,.3,.25),this.frontM,0,2.05,4.5,m),Z(zt(3.8,.85,.2,.1),this.mouthM,0,1.02,4.62,m),this.oled=ba(384,192,()=>{}),this.ox=this.oled.image.getContext("2d"),Z(zt(3.7,1.95,.1,.08),St.black,-2.9,2.55,4.66,m),Z(new Le(3.4,1.7),new je({map:this.oled,toneMapped:!1}),-2.9,2.55,4.73,m,!1),this.screen(["Bakırçay Lab","Hazır",""]);const A=Z(Ae(.52,.52,.28,36).rotateX(Math.PI/2),St.steel,4.2,2.75,4.75,m);A.name="btn",Z(Ae(.4,.4,.06,36).rotateX(Math.PI/2),Ft(10996067),4.2,2.75,4.9,m),Z(new nn(.13,16,12),this.status,2.7,2.75,4.66,m,!1),Z(new Le(4.6,.9).rotateX(-Math.PI/2),new un({transparent:!0,roughness:.6,map:this.logo=ba(512,100,x=>{x.fillStyle="#17483e",x.font="700 62px Manrope, sans-serif",x.fillText("Bakırçay Lab",92,72)})}),-2.6,4.32,2.8,m,!1);{const x=new Image,w=this.logo;x.onload=()=>{const y=document.createElement("canvas");y.width=80,y.height=100;const S=y.getContext("2d");S.drawImage(x,4,6,70,88),S.globalCompositeOperation="source-in",S.fillStyle="#17483e",S.fillRect(0,0,80,100),w.image.getContext("2d").drawImage(y,0,0),w.needsUpdate=!0},x.src=Pp}Z(kt([Ht(.95,.4,.15).translate(-2,.7,0),Ht(1.1,1,.15).translate(1.4,.9,0),Ht(1.5,.7,.15).translate(3.8,.8,0)]),St.black,0,0,-4.52,m),Z(kt(Array.from({length:7},(x,w)=>Ht(.12,1.5,.1).translate(-4.6+w*.3,2.6,0))),St.graph,0,0,-4.55,m);const v=(x,w,y)=>{const S=new _n({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},o:{value:0},c:{value:new Ct(y)}},vertexShader:"varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float u; uniform float t, o; uniform vec3 c; void main(){ float d = smoothstep(.0, .35, fract(u * 3.0 - t)); gl_FragColor = vec4(c, o * (.3 + .6 * d)); }"}),C=new Pe(new Hi(new $o(x,w),1,.022,6),S);C.renderOrder=9,t.add(C),this.rays.push(C)},_=F(0,2.96,.15);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([x,w])=>v(F(x*1.3,4.74,.15+w*1.3),_.clone().add(F(x*.18,0,w*.18)),15190408)),[-.1,0,.1].forEach(x=>v(_.clone().add(F(x*1.6,0,0)),F(x*.5,4.45,.15),10651590)),this.glow=new ip(16773334,0,6,1.6),this.glow.position.set(0,4.3,.15),t.add(this.glow)}screen(t,e=-1){const n=t.join("|")+e.toFixed(2);if(n===this.last)return;this.last=n;const s=this.ox;s.fillStyle="#071513",s.fillRect(0,0,384,192),s.fillStyle="#dce8de",s.font="700 36px Manrope, sans-serif",s.fillText(t[0],22,50),s.fillStyle="#a7c963",s.font="600 28px Manrope, sans-serif",s.fillText(t[1],22,98),s.fillStyle="#83c7c2",s.font="500 23px Manrope, sans-serif",s.fillText(t[2]||"",22,134),e>=0&&(s.fillStyle="#17483e",s.fillRect(22,156,340,10),s.fillStyle="#a7c963",s.fillRect(22,156,340*e,10)),this.oled.needsUpdate=!0}explode(t){for(const e in this.parts){const n=this.parts[e];n.position.y=n.userData.y+n.userData.ex*t}}tray(t){this.parts.tepsi.position.z=t*4.2}xray(t){[this.shellM,this.frontM,this.darkM,this.mouthM].forEach(e=>{const n=t>.01;e.transparent!==n&&(e.transparent=n,e.depthWrite=!n,e.needsUpdate=!0),e.opacity=1-t*.84})}light(t,e){this.ledM.emissiveIntensity=t*2.6,this.status.emissiveIntensity=t*2+.15,this.glow.intensity=t*7,this.rays.forEach(n=>{const s=n.material.uniforms;n.visible=t>.01,s.t.value=e*1.4,s.o.value=t})}}const Tl=1.39,bn=i=>F(Math.cos(i*Math.PI/180),Math.sin(i*Math.PI/180),0),Np={C:.42,O:.42,H:.25},Ta=(i,t,e=!1,n=2)=>{const s=[],r=[],o=(d,g)=>s.push([d,g])-1,a=(d,g,m,p,A)=>{const v=Array.from({length:6},(C,M)=>o("C",bn(90-M*60+g).multiplyScalar(Tl).add(d)));v.forEach((C,M)=>r.push([C,v[(M+1)%6],M%2===0]));const _=(C,M)=>bn(90-C*60+g).multiplyScalar(M).add(s[v[C]][1]),x=C=>90-C*60+g,w=[A];{w.push(0);const C=o("C",_(0,1.49));r.push([v[0],C]);const M=o("O",bn(x(0)+60).multiplyScalar(1.22).add(s[C][1]));r.push([C,M,!0]);const b=o("O",bn(x(0)-60).multiplyScalar(1.35).add(s[C][1]));r.push([C,b]);const I=o("H",bn(x(0)).multiplyScalar(.97).add(s[b][1]));r.push([b,I])}w.push(3);const y=o("O",_(3,1.36));r.push([v[3],y]);const S=o("H",bn(x(3)-60).multiplyScalar(.97).add(s[y][1]));if(r.push([y,S]),m){w.push(2);const C=o("O",_(2,1.36));r.push([v[2],C]);const M=o("C",bn(x(2)+62).multiplyScalar(1.43).add(s[C][1]));r.push([C,M]),[[0,.4,.95],[55,-.2,-.9],[-60,.4,0]].forEach(([b,I,H])=>{const K=o("H",bn(x(2)+62+b).multiplyScalar(H?.6:1.02).add(F(0,0,H*.9)).add(s[M][1]));r.push([M,K])})}for(let C=0;C<6;C++)if(!w.includes(C)){const M=o("H",_(C,1.08));r.push([v[C],M])}return v},l=a(F(),0,t,!0,e?4:-1);if(e){bn(-150).multiplyScalar(0);const d=bn(90-4*60).multiplyScalar(Tl*2+1.49),g=a(d,180,t,!0,4);r.push([l[4],g[4]])}const c={C:i,O:13197391,H:15921900},h=[];s.forEach(([d,g])=>{const m=new fs(Np[d],n);m.translate(g.x,g.y,g.z),h.push(Ma(m,c[d]))}),r.forEach(([d,g,m])=>{const p=s[d][1],A=s[g][1],v=p.clone().lerp(A,.5),_=F(-(A.y-p.y),A.x-p.x,0).normalize().multiplyScalar(m?.13:0);(m?[1,-1]:[1]).forEach(x=>{const w=_.clone().multiplyScalar(x),y=m?.075:.11;h.push(Ma(ml(p.clone().add(w),v.clone().add(w),y,n>1?10:6),c[s[d][0]])),h.push(Ma(ml(v.clone().add(w),A.clone().add(w),y,n>1?10:6),c[s[g][0]]))})}),h.forEach(d=>{for(const g of Object.keys(d.attributes))["position","normal","color"].includes(g)||d.deleteAttribute(g)});const u=kt(h);u.computeBoundingSphere();const f=u.boundingSphere.center;return u.translate(-f.x,-f.y,-f.z),u},Fp=()=>Ft(16777215,{vertexColors:!0,roughness:.38,clearcoat:.5}),Op=(i=3)=>Ta(12157487,!0,!1,i),Bp=(i=3)=>Ta(4168341,!1,!1,i),zp=(i=1)=>Ta(9140884,!0,!0,i);class Gp{constructor(t,e){this.d=new se,this.n=e;const n=re?0:1;this.sets=[Op(n),Bp(n),zp(n)].map(r=>{const o=new Fn(r,Fp(),e);return o.frustumCulled=!1,o.castShadow=!1,t.add(o),o});const s=dn(77);this.seeds=Array.from({length:e},()=>[s(),s(),s(),s(),s(),s()])}begin(){this.sets.forEach(t=>t.count=0)}put(t,e,n,s,r){if(n<=.001)return;const o=this.sets[t];if(o.count>=this.n)return;const a=this.d;a.position.copy(e),a.rotation.set(s,r,s*.6),a.scale.setScalar(n),a.updateMatrix(),o.setMatrixAt(o.count++,a.matrix)}end(){this.sets.forEach(t=>t.instanceMatrix.needsUpdate=!0)}}class kp{constructor(t=!0,e=!0,n=3){this.root=new de,this.quarter=new de,this.comps={yuzey:[],k2:[],k3:[],k4:[],k5:[],k6:[]},this.mats={},this.prot=[],this.anchors={},this.R=10,this.dim={};const s=this.R,r=this.root;r.add(this.quarter);const o=(I,H)=>(this.comps[I].push(H),H.traverse(K=>{var L;K.material&&((L=this.mats)[I]??(L[I]=[]),this.mats[I].includes(K.material)||this.mats[I].push(K.material))}),H),a=I=>1+(Sl(I.clone().normalize())-1)*.4,l=I=>{const H=new nn(s,I?re?24:36:re?72:108,re?48:72,I?Math.PI/2:Math.PI,I?Math.PI/2:Math.PI*1.5),K=H.attributes.position,L=F();for(let O=0;O<K.count;O++)L.fromBufferAttribute(K,O),L.multiplyScalar(a(L)),K.setXYZ(O,L.x,L.y,L.z);return H},c=(I,H)=>{const K=I.attributes.position,L=F();I.rotateY(H);for(let O=0;O<K.count;O++)L.fromBufferAttribute(K,O),L.lengthSq()>1e-4&&L.multiplyScalar(a(L)),K.setXYZ(O,L.x,L.y,L.z);return I},h=Bn(zn.renk,.55,{side:2,pore:.8,key:"shell"}),u=Bn(zn.renk,.55,{side:2,pore:.8,key:"shell"});o("yuzey",Z(l(!1),h,0,0,0,r)),Z(l(!0),u,0,0,0,this.quarter);const f=(I,H,K,L)=>{const O=c(new ma(9.1,9.995,re?60:110,2,-Math.PI/2,Math.PI),I),W=Z(O,H,0,0,0,K);return W.position.set(Math.sin(I)*L,0,Math.cos(I)*L),W},d=Bn(15722184,1.4,{side:2,pore:1.1,key:"rim"});[0,-Math.PI/2].forEach(I=>o("yuzey",f(I,d,r,0)));const g=Bn(15327165,1.1,{side:2,pore:1.5,key:"rim"});[0,-Math.PI/2].forEach(I=>Z(c(new ls(9.96,64,-Math.PI/2,Math.PI),I),g,I?.02:0,0,I?0:.02,this.quarter));const m=new un({color:9405537,roughness:1,side:2});[0,-Math.PI/2].forEach(I=>{const H=Z(new ls(9.3,64,-Math.PI/2,Math.PI).rotateY(I),m,I?-3.4:0,0,I?0:-3.4,r);H.castShadow=!1});const p=dn(n),A=[],v=(re?620:1050)*(e?1:.6),_=re?.78:.68;let x=0;for(;A.length<v&&x++<6e4;){const I=F((p()*2-1)*9.2,(p()*2-1)*9.2,(p()*2-1)*9.2);if(I.length()>9.25)continue;const H=I.x>-.05&&I.z<-.05&&I.z>-3.3,K=I.z>-.05&&I.x<-.05&&I.x>-3.3,L=I.x<=-.05&&I.z<=-.05&&I.x>-3.3&&I.z>-3.3;(H||K||L)&&(A.some(O=>O.distanceToSquared(I)<_*_)||A.push(I))}const w=[[1,0],[.62,.12],[.44,.3],[.4,.5],[.44,.7],[.62,.88],[1,1]].map(I=>new ot(I[0],I[1])),y=new lr(w,re?6:8),S=[];A.forEach((I,H)=>{A.map((L,O)=>[L.distanceToSquared(I),O]).filter(L=>L[1]!==H).sort((L,O)=>L[0]-O[0]).slice(0,4).forEach(([L,O])=>{L<2.6&&!S.some(W=>W[0]===O&&W[1]===H)&&S.push([H,O])})});const C=(I,H,K,L)=>{const O=new Fn(y,H,I.length),W=new se,et=F(0,1,0),$=F();I.forEach(([Q,N],z)=>{$.copy(A[N]).sub(A[Q]),W.position.copy(A[Q]),W.quaternion.setFromUnitVectors(et,$.clone().normalize());const V=K*(.75+p()*.5);W.scale.set(V,$.length(),V),W.updateMatrix(),O.setMatrixAt(z,W.matrix)}),O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1,o(L,O),r.add(O)},M=S.filter((I,H)=>H%4!==0),b=S.filter((I,H)=>H%4===0);C(M,Bn(15853513,1.2,{pore:.3,clearcoat:.6,key:"st"}),.2,"k2"),C(b,Bn(15853513,1.2,{pore:.3,clearcoat:.6,key:"st"}),.17,"k3"),Object.assign(this.anchors,{yuzey:F(-4,8,4.4)})}open(t){this.quarter.visible=t<.995,this.quarter.position.set(t*11,t*3,t*11),this.quarter.rotation.y=t*.5,this.quarter.children[0].material;const e=lt(t,.55,1);this.quarter.traverse(n=>{if(n.material){const s=e>.01;n.material.transparent!==s&&(n.material.transparent=s,n.material.needsUpdate=!0),n.material.opacity=1-e}})}focus(t){var e;for(const n in this.mats){const s=!t||t===n?1:.1,r=(e=this.dim)[n]??(e[n]=1),o=r+(s-r)*.12;this.dim[n]=Math.abs(o-s)<.004?s:o,this.mats[n].forEach(a=>{const l=this.dim[n]<.99;a.transparent!==l&&(a.transparent=l,a.depthWrite=!l,a.needsUpdate=!0),a.opacity=this.dim[n]})}}}const Yi=F(78,-.4,8),Qe=F(112,-.9,12),Tn=F(44,-.9,42),an=F(60,-.9,42),vs=F(112,-.9,-26);class Hp{constructor(t){this.scene=new Go,this.cam=new Je(30,1,1,1e3),this.sun=new fl(16774888,2.4),this.hemi=new $d(16055288,12174523,.5),this.rim=new fl(12576480,.5),this.sets={},this.hero=[],this.jars=[],this.data=[],this.travel=[],this.bgU={a:{value:new Ct},b:{value:new Ct},r:{value:new ot(1,1)}},this.rec=null,this.gen=gp(),this.dpr=1,this.r=new zo({canvas:t,antialias:!0,powerPreference:"high-performance"});const e=this.r;e.shadowMap.enabled=!0,e.shadowMap.type=2,e.toneMapping=4,e.toneMappingExposure=1,e.localClippingEnabled=!0,e.debug.checkShaderErrors=location.hash.includes("debug");const n=this.scene;n.fog=new ra(16777215,1e4,1e5),n.add(this.sun,this.sun.target,this.hemi,this.rim),this.sun.castShadow=!0;const s=re?1024:2048;this.sun.shadow.mapSize.set(s,s),this.sun.shadow.radius=re?3:5,this.rim.position.set(-60,60,-90);const r=new Pe(new Le(2,2),new _n({depthTest:!1,depthWrite:!1,uniforms:this.bgU,vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"varying vec2 u; uniform vec3 a, b; void main(){ vec2 q = u - vec2(.58, .56); float d = smoothstep(0.0, .85, length(q * vec2(1.0, .9))); vec3 c = mix(a, b, d); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor = vec4(c + (n - .5) / 255.0, 1.0); }"}));r.frustumCulled=!1,r.renderOrder=-20,n.add(r),this.env();const o=(a,l)=>{const c=new de;c.visible=!1,n.add(c),this.sets[a]={g:c,make:l,ok:!1}};o("bench",a=>{this.top=Z(zt(340,4,150,1.4,4),St.bench,48,-2.9,6,a),this.back=_p(),a.add(this.back);const l=Mn(128,128,c=>{const h=c.createRadialGradient(64,64,10,64,64,64);h.addColorStop(0,"rgba(20,40,34,.55)"),h.addColorStop(.55,"rgba(20,40,34,.25)"),h.addColorStop(1,"rgba(20,40,34,0)"),c.fillStyle=h,c.fillRect(0,0,128,128)});this.blob=l}),o("gh",a=>{this.gh=new fp,a.add(this.gh.root),this.ao(a,0,0,98,88),this.gh.pots.forEach(l=>{const c=this.ao(a,l.x,l.z,34,34,2.06);c.renderOrder=1})}),o("tank",a=>{this.tank=new Sp,this.tank.root.position.copy(Yi),a.add(this.tank.root),this.pour=new Ep,this.tank.root.add(this.pour.root),this.beads=new Mp(this.tank.root,70),this.ao(a,Yi.x,Yi.z,36,27),this.hook=Z(Ae(.1,.1,40,12).translate(0,20,0),St.steel,0,10,-3.15,this.tank.basket),this.hook.visible=!1}),o("cards",a=>{const l=wp();l.g.position.copy(Tn),a.add(l.g),this.cards=l.cards;const c=Rp();c.position.copy(an),a.add(c),this.ao(a,Tn.x,Tn.z,15,9),this.ao(a,an.x,an.z,13,11),this.pip=new bp,a.add(this.pip.root)}),o("reader",a=>{this.reader=new Up,this.reader.root.position.copy(Qe),a.add(this.reader.root),this.ao(a,Qe.x,Qe.z,18,14)}),o("laptop",a=>{this.lapTex=Mn(960,600,()=>{}),this.lap=Tp(this.lapTex),this.lap.position.copy(vs),this.lap.rotation.y=-.12,a.add(this.lap),this.ao(a,vs.x,vs.z,46,34);const l=c=>{const h=new Pe(new Hi(new ci(c),90,.22,8),new _n({transparent:!0,depthWrite:!1,uniforms:{t:ms,o:{value:0}},vertexShader:"varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float u; uniform float t, o; void main(){ float d = smoothstep(.45, .55, fract(u * 26.0 - t * 1.2)); gl_FragColor = vec4(.80, .62, .27, o * mix(.18, .95, d) * smoothstep(0.0, .04, u) * smoothstep(1.0, .96, u)); }"}));h.renderOrder=12,a.add(h),this.data.push(h)};l([F(2,78,0),F(40,92,-14),F(86,66,-30),F(108,24,-34)]),l([Qe.clone().add(F(2,6,-2)),Qe.clone().add(F(6,17,-14)),F(112,20,-30)])}),o("bead",a=>{this.cut=new kp(!0,!0),a.add(this.cut.root),this.mf=new Gp(a,re?54:84)}),o("stack",a=>{this.stack=new Cp,a.add(this.stack.root)})}ao(t,e,n,s,r,o=-.87){this.need(["bench"]);const a=new Pe(new Le(s,r).rotateX(-Math.PI/2),new je({map:this.blob,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return a.position.set(e,o,n),t.add(a),a}env(){const t=new ta(this.r),e=n=>{const s=new Go,r=(l,c,h,u,f,d,g)=>{const m=new Pe(new Le(l,c),new je({color:new Ct(d).multiplyScalar(g),side:2}));m.position.set(h,u,f),m.lookAt(0,0,0),s.add(m)},o=new Pe(new nn(20,32,16),new _n({side:1,uniforms:{t:{value:new Ct(n?2840144:14674147)},m:{value:new Ct(n?1391157:10793386)},b:{value:new Ct(n?465689:7305843)}},vertexShader:"varying float y; void main(){ y = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float y; uniform vec3 t, m, b; void main(){ gl_FragColor = vec4(mix(mix(b, m, smoothstep(-.5, .05, y)), t, smoothstep(.0, .7, y)) * .82, 1.0); }"}));s.add(o),r(9,5,-6,9,5,16777215,n?6:3.4),r(4,9,11,4,3,16777215,n?3.2:2),r(3,8,-11,2,-4,n?8636354:15398143,n?2:1.6),r(10,1.2,0,3,-12,16777215,n?2.4:2.2),n||(r(1,9,5,2,12,5925731,.5),r(1,9,-5,2,12,5925731,.5));const a=t.fromScene(s,.02).texture;return s.traverse(l=>{l.geometry?.dispose(),l.material?.dispose()}),a};this.envL=e(!1),this.envD=e(!0),t.dispose()}need(t){for(const e of t){const n=this.sets[e];n.ok||(n.ok=!0,n.make(n.g))}}show(t){this.need(t);for(const e in this.sets)this.sets[e].g.visible=t.includes(e)}crunch(t){if(this.rec)return!0;const e=performance.now();let n;do n=this.gen.next();while(!n.done&&performance.now()-e<t);return n.done&&(this.rec=n.value),!!this.rec}look(t){const e=(n,s)=>(s.set(n),s.convertLinearToSRGB());e(t.a,this.bgU.a.value),e(t.b,this.bgU.b.value),this.scene.environment=t.dark?this.envD:this.envL,this.sun.intensity=t.sun??(t.dark?2.2:2.9),this.hemi.intensity=t.hemi??(t.dark?.25:.32),this.rim.intensity=t.rim??(t.dark?1.6:.4),this.r.toneMappingExposure=t.exp??1}shadow(t,e,n=F(-.5,1.1,.62)){const s=this.sun;s.target.position.copy(t),s.position.copy(t).addScaledVector(n.normalize(),e*3);const r=s.shadow.camera;(r.right!==e||r.far!==e*6)&&(r.left=r.bottom=-e,r.right=r.top=e,r.near=e*.4,r.far=e*6,r.updateProjectionMatrix(),s.shadow.normalBias=e*.0011,s.shadow.bias=-3e-4)}fog(t,e,n){const s=this.scene.fog;s.color.set(t),s.near=e,s.far=n}size(t,e){this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1)}}const Vp=[["",""],["",""],["",""],["",""],["",""]],xe=[{id:"sera",no:"",menu:"",len:2.6,beats:[]},{id:"anatomi",no:"",menu:"",len:2.6,beats:[]},{id:"kokler",no:"",menu:"",len:2.8,beats:[]},{id:"biyokure",no:"",menu:"",len:2.2,beats:[]},{id:"dokulme",no:"",menu:"",len:6,beats:[]},{id:"geri",no:"",menu:"",len:2.4,beats:[]},{id:"kesit",no:"",menu:"",len:3.4,beats:[]},{id:"numune",no:"",menu:"",len:3,beats:[]},{id:"katman",no:"",menu:"",len:3,beats:[]},{id:"okuyucu",no:"",menu:"",len:6.5,beats:[]},{id:"takip",no:"",menu:"",len:4.4,beats:[]},{id:"butun",no:"",menu:"",len:4.4,beats:[]}],Jt={pump:[1,1,1,1],lay:"",fib:1,day:0,intro:0,portrait:!1,blip:0,step:{},vision:0,final:0},Wp=i=>3+(i-1)/20*27;F();const xs=F(),Xp=F(),wa={a:16251125,b:14279900},Ms={a:13885400,b:9349276},wl={a:16054004,b:13884375},qp={a:1525822,b:665123},Rl={a:4166027,b:999227},te=(i,t,e)=>[Yi.x+i,Yi.y+t,Yi.z+e],fe=(i,t,e)=>[Qe.x+i,Qe.y+t,Qe.z+e];let wn={jar:0,card:0,cx:0};const Yp=new Ct,Zp=new Ct,Zi=(i,t,e)=>Yp.set(i).lerp(Zp.set(t),e).getHex(),Rn=(i,t=1,e=wa)=>{i.look({...e,dark:!1}),i.fog(16777215,1e4,1e5),i.back.material.opacity=t,i.back.visible=t>.01,i.top.visible=!0},ji=(i,t,e,n={})=>{const s=i.gh;s.explode(n.ex??0),s.setLed(n.led??1),s.age=n.age??21,s.clip.constant=n.clip??60,s.pumpOn=Jt.pump.slice(),s.tick(t,e,{flow:n.flow??0,wind:n.wind??1}),s.fov.visible=!1,s.pots.forEach(r=>{r.frame.material.opacity=0,r.surf.visible=r.wbody.visible=!0})},Cl=(i,t)=>{const e=[[0,.2],[.2,1.75],[.29,t.firstT-.02],[.41,t.firstW-.004],[.5,t.firstW+.075],[.62,t.firstW+.3],[.74,t.firstW+1.1],[1,7.8]];for(let n=1;n<e.length;n++)if(i<=e[n][0])return Te(e[n-1][1],e[n][1],Fe(i,e[n-1][0],e[n][0]));return 7.8},Gn=[0,0,0,0],yr=(i,t,e=0)=>{const n=i.rec;if(!n){i.beads.flush(0);return}for(let s=0;s<n.n;s++)yl(n,s,t,Gn),i.beads.set(s,Gn[0],Gn[1]+e,Gn[2],n.r[s],Gn[3]);i.beads.flush(n.n)},jp=(i,t,e,n=0)=>{const s=i.tank.drops,r=i.tank.d;let o=n;r.quaternion.identity();for(let a=0;a<e.length&&o<86;a++){const l=e[a],c=t-l.t;if(c<0||c>.5)continue;const h=a?3:9;for(let u=0;u<h&&o<86;u++){const f=Math.sin((a*13+u)*91.7)*.5+.5,d=u/h*6.283+f*.9,g=9+f*12,m=26+f*26,p=ke+m*c-490*c*c;if(p<ke-.02)continue;r.position.set(l.x+Math.cos(d)*(.16+g*c),p,l.z+Math.sin(d)*(.16+g*c));const A=.012+f*.02;r.scale.set(A,A*(1+Math.min(.6,Math.abs(m-980*c)*.012)),A),r.updateMatrix(),s.setMatrixAt(o++,r.matrix)}for(let u=0;u<2&&o<86;u++){const f=Math.sin((a*7+u)*37.1)*.5+.5,d=ke-.9*f-.3+c*(3+f*5);d>ke-.04||c<.05||(r.position.set(l.x+(f-.5)*.3+Math.sin(c*30+u)*.03,d,l.z+(f-.5)*.2),r.scale.setScalar(.022+f*.02),r.updateMatrix(),s.setMatrixAt(o++,r.matrix))}}return s.count=o,s.instanceMatrix.needsUpdate=!0,o},Sr=(i,t,e,n=0)=>{i.tank.on=n,i.tank.tick(t,e),i.tank.su.uUnder.value=0,i.hook.visible=!1,i.tank.basket.position.y=Se.floor,i.tank.drops.count=0,i.tank.ripples([]),i.pour.root.visible=!0,i.tank.root.visible=!0;const s=i.tank.body.material;s.opacity=.32,s.color.set(6271145)},Pl=(i,t,e=0)=>{const n=Math.cos(t),s=Math.sin(t);i.pour.set(vr.x-(Ke.R*n+Ke.H*s),vr.y-(-.82*s+Ke.H*n)+e,t)},Ll=(i,t,e)=>{let n=-1;e.forEach((s,r)=>{t>=s&&(n=r)}),Jt.step[i]=n},Jp=i=>F(qi[i].x+6.6,0,qi[i].z+6.6),Kp=i=>F(Tn.x-3.45+i*2.3,Tn.y+.59,Tn.z-.45),Er=(i,t,e)=>{const n=vn(t)*(i.length-1),s=Math.min(i.length-2,n|0);return e.copy(i[s]).lerp(i[s+1],Vi(n-s))},Ra=(i,t,e,n=!1)=>{const s=i.pip,r=Jp(t),o=Kp(t),a=i.cards[t],l=40;s.tip.visible=!0;let c=0,h=0;if(e<.2&&!n){const d=e/.2;Er([F(o.x,12,o.z),F(an.x-3+t*1.2,14,an.z-1.8),F(an.x-3+t*1.2,2.9,an.z-1.8),F(an.x-3+t*1.2,14,an.z-1.8)],d,s.root.position),s.tip.visible=d>.62}else if(e<.48){const d=n?e/.48:(e-.2)/.28;Er(n?[F(r.x,l+6,r.z),F(r.x,l-8,r.z),F(r.x,12.5,r.z),F(r.x,12.5,r.z),F(r.x,34,r.z)]:[F(an.x-3+t*1.2,14,an.z-1.8),F(an.x-14,l,an.z),F(r.x,l,r.z+14),F(r.x,l-4,r.z),F(r.x,12.5,r.z),F(r.x,12.5,r.z),F(r.x,34,r.z)],d,s.root.position),c=n?lt(d,.52,.74):lt(d,.68,.83)}else if(e<.74){const d=(e-.48)/.26;Er([F(r.x,34,r.z),F(r.x+6,l,r.z+18),F(o.x,16,o.z),F(o.x,o.y+1.35,o.z)],d,s.root.position),c=1}else{const d=(e-.74)/.26;s.root.position.set(o.x,o.y+1.35+9*lt(d,.75,1),o.z),h=Fe(d,.02,.42),c=1-lt(d,.02,.42)*.8}s.fill(c),s.plung.position.y=20-(e<.3?.9*lt(e,.2,.28):.9*lt(h,0,1)),s.hang(h);const u=e<.74?0:(e-.74)/.26,f=Fe(u,.42,.5);if(f>0&&f<1){const g=1.1600000000000001-f*f*1.06;s.drop.visible=!0;const m=Math.sin(f*14)*.1*(1-f);s.drop.scale.set(.19*(1+m),.19*(1-m),.19*(1+m)),s.drop.position.set(0,g-(s.root.position.y-o.y),0)}return{k:u,fall:f,C:a}},Qp=(i,t)=>{i.look({a:Zi(wa.a,Rl.a,t),b:Zi(wa.b,Rl.b,t),dark:!1,sun:Te(2.3,2.7,t),hemi:Te(.5,.9,t),exp:Te(1,1.05,t)}),i.fog(Zi(14674661,2914932,t),Te(400,9,t),Te(900,44,t))},kn={sera:{sets:["bench","gh"],side:"l",cam:[{p:0,e:[62,58,212],t:[3,42,0],f:28},{p:.4,e:[34,52,202],t:[2,41,0],f:28},{p:.72,e:[-12,40,104],t:[-1,26,4],f:30,w:.85},{p:1,e:[-34,36,92],t:[-3,26,6],f:30,w:.85}],upd:(i,t,e,n)=>{Rn(i),i.shadow(F(0,34,0),72),ji(i,e,n,{led:Vi(vn(Jt.intro))})}},anatomi:{sets:["bench","gh"],flow:!0,side:"l",cam:[{p:0,e:null,t:null,f:30},{p:.36,e:[104,82,300],t:[2,62,0],f:30,w:.86},{p:.8,e:[56,74,306],t:[2,61,0],f:30,w:.86},{p:1,e:[10,78,190],t:[0,36,0],f:30}],upd:(i,t,e,n)=>{Rn(i,1),i.shadow(F(0,55,0),98),ji(i,e,n,{ex:lt(t,.08,.42)*(1-lt(t,.86,1))})},labels:(i,t)=>{const e=lt(t,.34,.44)*(1-lt(t,.84,.9)),n=i.gh.anchors,s=(r,o=0,a=0,l=0)=>r.position.clone().add(F(o,a,l));return[["Üst kamera","",s(n.kamera,2,-3,2)],["Alüminyum taşıyıcı","",s(n.tasiyici,35,70,31)],["LED yetiştirme lambası","",s(n.led,1,1,20)],["Marul","",s(n.marul)],["Delikli saksı","",s(n.saksi,2,-3,1)],["Koyu yeşil kapak","",s(n.kapak,9,1,9)],["Şeffaf hortum","",s(n.hortum,6.4,16,-5)],["Mini pompa","",s(n.pompa,-5,2,-4)],["Bağımsız hazne","3,61 litre",s(n.hazne,9,8,10)],["Taşma tepsisi","",s(n.tepsi,10,2,13)],["Kontrol kutusu","",s(n.kutu,5,10,3)],["Taşıyıcı taban","",s(n.taban,20,1,32)]].map(([r,o,a])=>({t:r,s:o,at:a,o:e}))}},kokler:{sets:["bench","gh"],flow:!0,side:"l",near:1,cam:[{p:0,e:null,t:null,f:30},{p:.26,e:[-4,32,78],t:[-15,19,14],f:32,w:.8},{p:.47,e:[-10,15.6,53],t:[-15.6,13,14.5],f:34,z:!0},{p:.7,e:[-13.5,8.6,38],t:[-15.8,10,14.5],f:38,z:!0},{p:1,e:[-19,7,35],t:[-15.6,11,14.5],f:36,z:!0}],upd:(i,t,e,n)=>{Rn(i,1-lt(t,.4,.52));const s=lt(t,.42,.56)*(1-0*t);Qp(i,s),i.shadow(F(-10,22,12),Te(60,26,lt(t,.1,.4))),ji(i,e,n,{clip:Te(60,23.7,lt(t,.3,.42)),age:17,flow:.7*lt(t,.5,.62)}),Sa.value=1;const r=i.gh.pots[0];r.wbody.visible=t<.5,i.top.visible=s<.98,i.gh.waterU[0].uUnder.value=s,i.gh.flow.visible=!1},labels:(i,t)=>[{t:"Su yüzeyi",at:F(-9,13.4,23),o:pl(t,.4,.56)},{t:"Delikli saksı",at:F(-13.6,17.6,17),o:lt(t,.72,.8)*(1-lt(t,.95,1))},{t:"Yan kökler",s:"kök çevresi",at:F(-12.5,9.4,18),o:lt(t,.75,.83)*(1-lt(t,.95,1))}]},biyokure:{sets:["bench","tank"],side:"l",near:.2,far:700,cam:[{p:0,e:te(3,16.5,8.8),t:te(-1.17,17.35,0),f:21,w:.72},{p:.5,e:te(1.2,16.9,5.8),t:te(-1.17,17.1,0),f:21,w:.82},{p:1,e:te(-3.4,17.2,7.6),t:te(-1.1,17.5,0),f:24,w:.82}],upd:(i,t,e,n)=>{Rn(i,.5,Ms),i.shadow(F(...te(-1,16,0)),6),Sr(i,e,n),Pl(i,0),i.rec||i.crunch(1e5),yr(i,.2)}},dokulme:{sets:["bench","tank"],flow:!0,side:"l",near:.15,far:700,cam:[{p:0,e:null,t:null,f:24,w:.82},{p:.16,e:te(1.8,21.4,12.4),t:te(-1.4,17.9,0),f:27,w:.8},{p:.3,e:te(3,20.6,8.2),t:te(-.5,18.2,0),f:27,w:.8},{p:.4,e:te(1.5,12.9,4),t:te(.2,10.75,-.1),f:27,z:!0},{p:.5,e:te(.6,12.7,3.3),t:te(.4,10.15,-.1),f:30,z:!0},{p:.57,e:te(-1,11.5,1.9),t:te(.9,8.9,0),f:40,z:!0},{p:.66,e:te(-1.9,8.7,1.3),t:te(1.1,7.2,-.1),f:44,z:!0},{p:.74,e:te(-1.8,9.2,1.4),t:te(1,7,0),f:42,z:!0},{p:.86,e:te(3,22,9),t:te(.3,8,0),f:30,w:.8},{p:1,e:te(6,25,15),t:te(0,8,0),f:30,w:.8}],eye:(i,t,e,n)=>{const s=i.rec,r=lt(t,.285,.31)*(1-lt(t,.42,.47));!s||r<=0||(yl(s,s.first,Cl(t,s),Gn),xs.set(...te(Gn[0],Math.max(ke-.1,Gn[1]),Gn[2])),n.lerp(xs,r),e.y=Te(e.y,Math.max(e.y,xs.y+.7),r))},upd:(i,t,e,n)=>{Rn(i,.5,Ms);const s=lt(t,.3,.4)*(1-lt(t,.76,.86));i.shadow(F(...te(0,11,0)),Te(12,4.2,s)+10*lt(t,.76,.9)),Sr(i,e,n,0),i.rec||i.crunch(1e5);const r=i.rec,o=Cl(t,r);Pl(i,r.tilt(o)*(1-lt(o,4.6,6.4))),yr(i,o),jp(i,o,r.entries),i.tank.ripples(r.entries.map((l,c)=>({a:o-l.t,x:l.x,z:l.z,w:c?.1:.2})));{const l=lt(t,.26,.38)*(1-lt(t,.78,.9)),c=i.tank.body.material;c.opacity=Te(.34,.5,l),c.color.set(Zi(6271145,2851708,l))}const a=lt(t,.535,.565)*(1-lt(t,.765,.785));a>0&&(i.look({a:Zi(Ms.a,9225663,a),b:Zi(Ms.b,4033156,a),dark:!1}),i.fog(9225663,Te(60,4,a),Te(400,34,a)),i.back.visible=a<.5,i.tank.su.uUnder.value=a*.6)}},geri:{sets:["bench","tank"],flow:!0,side:"l",near:.4,far:800,cam:[{p:0,e:null,t:null,f:30,w:.8},{p:.45,e:te(13,22,31),t:te(-.4,13.6,0),f:30,w:.74},{p:1,e:te(5,24,24),t:te(-.4,17,0),f:29,w:.78}],upd:(i,t,e,n)=>{Rn(i,.5,Ms),i.shadow(F(...te(0,12,0)),24),Sr(i,e,n,0),i.pour.root.visible=!1;const s=9.4*lt(t,.1,.5);i.tank.basket.position.y=Se.floor+s,i.hook.visible=!0,i.rec||i.crunch(1e5),yr(i,7.9,s);const r=i.tank.drops,o=i.tank.d,a=[];let l=0;const c=lt(t,.24,.34)*(1-.75*lt(t,.6,1));if(c>0)for(let h=0;h<16;h++){if(h/16>c)continue;const u=.9+h%5*.23,f=(e+h*.37)%u,d=h*2.4,g=h%3?2.8:1.4,m=Se.floor+s-.15,p=Math.cos(d)*g,A=Math.sin(d)*g,v=Math.max(0,f-.3),_=m-490*v*v,x=.3+Math.sqrt(Math.max(0,m-ke)/490);if(!(m<ke)){if(_>ke){o.position.set(p,_,A);const w=.1*Math.min(1,f/.3);o.scale.set(w,w*(v>0?1.25:1.1),w),o.updateMatrix(),r.setMatrixAt(l++,o.matrix)}a.push({a:f>x?f-x:-1,x:p,z:A,w:.09})}}r.count=l,r.instanceMatrix.needsUpdate=!0,i.tank.ripples(a)},labels:(i,t)=>{const e=Se.floor+9.4*lt(t,.1,.5),n=lt(t,.5,.6)*(1-lt(t,.93,.99));return[{t:"Gözenekli sepet",at:F(...te(2.96,e+3.4,0)),o:n},{t:"Süzülen su",at:F(...te(.6,(e+ke)/2,1)),o:n},{t:"Biyoküreler",at:F(...te(-2.7,e+.3,.8)),o:n}]}},kesit:{sets:["bead"],side:"l",near:1,cam:[{p:0,e:[34,12,40],t:[0,0,0],f:28},{p:.22,e:[33,12,36],t:[0,0,0],f:28,w:.92},{p:.5,e:[35,12,34],t:[.6,0,.6],f:28,w:.92},{p:1,e:[27,9,33],t:[1,.1,1],f:28,w:1}],upd:(i,t,e)=>{i.look({...qp,dark:!0,sun:2.6,exp:1.02}),i.fog(1063989,1e4,1e5),i.shadow(F(),15,F(.55,.9,.75)),i.cut.open(lt(t,.16,.5)),i.cut.focus((t>.42,null)),i.cut.root.rotation.y=0,i.mf.begin(),i.mf.end()},labels:(i,t)=>{const e=lt(t,.5,.6)*(1-lt(t,.94,.99)),n=i.cut.anchors,s={yuzey:""};return Object.keys(s).map(r=>({t:s[r],at:n[r].clone(),o:e*1}))}},numune:{sets:["bench","gh","cards"],side:"l",near:.3,far:800,cam:[{p:0,e:[34,46,112],t:[-6,28,18],f:30,w:.7},{p:.1,e:[10,34,78],t:[-9,24,20],f:30,w:.7},{p:.17,e:[2,25,56],t:[-9.4,18,21],f:28,w:.8},{p:.27,e:[58,24,92],t:[36,9,40],f:30,w:.7},{p:.35,e:[42.8,2.6,47.6],t:[40.55,.35,41.5],f:26,z:!0},{p:.58,e:[41.6,3.1,46],t:[40.55,0,41.5],f:26,z:!0},{p:.66,e:[30,46,116],t:[30,14,34],f:34,w:.62},{p:.88,e:[54,36,104],t:[38,10,36],f:32,w:.66},{p:.96,e:[45.5,16,56],t:[44,0,42],f:28,w:.98},{p:1,e:[44,15.6,55.4],t:[44,0,42],f:28,w:.98}],upd:(i,t,e,n)=>{Rn(i);const s=lt(t,.28,.35)*(1-lt(t,.6,.66));i.shadow(t<.27||t>.62?F(12,16,28):F(41,1,42),Te(Te(60,12,lt(t,.88,.96)),5,s)),ji(i,e,n,{age:11}),i.cards.forEach((a,l)=>a.react(0));let r=0,o;if(t<.62){const a=t<.32?Fe(t,.02,.32)*.74:.74+.26*(t<.42?Fe(t,.32,.42)*.5:.5+.5*Fe(t,.42,.6));o=Ra(i,0,a,!0),i.cards[0].react(lt(t,.418,.425)*.02+Fe(t,.42,.6)*.98)}else{const a=Fe(t,.62,.92)*3;r=Math.min(2,a|0)+1,o=Ra(i,r,a>=3?1:a-(r-1));for(let l=0;l<4;l++)i.cards[l].react(l<r?1:l===r?Fe(o.k,.5,1)*(a>=3?1:.8):0);t>.92&&(i.pip.root.position.y+=30*lt(t,.92,.96),i.cards[3].react(Te(.8,1,Fe(t,.92,.96))))}Jt.step.pip=r},eye:(i,t,e,n)=>{wn.card+=(0-wn.card)*.06;const r=Vi(wn.card);wn.cx+=(44-wn.cx)*.1,i.cards.forEach((o,a)=>{o.root.position.y+=(.5-o.root.position.y)*.1,o.root.position.x+=(-3.45+a*2.3-o.root.position.x)*.1}),e.lerp(xs.set(wn.cx+.3,6.5,Jt.portrait?49:46.4),r),n.lerp(Xp.set(wn.cx,0,41.75),r)},labels:(i,t)=>[..."ABCD"].map((e,n)=>({t:qi[n].ad,free:!0,at:F(Tn.x-3.45+n*2.3,-.9,Tn.z+3.5),o:lt(t,.925,.95)*1,c:qi[n].renk}))},katman:{sets:["stack"],side:"l",near:1,cam:[{p:0,e:[18,26,36],t:[0,2,0],f:28,w:.8},{p:.3,e:[28,34,46],t:[0,7.4,0],f:28,w:.72},{p:.54,e:[18,33,50],t:[0,7.4,0],f:28,w:.72},{p:.6,e:[8,13,20],t:[0,-1,0],f:30,w:.66},{p:1,e:[-3,7,15],t:[0,-1,0],f:32,w:.66}],upd:(i,t,e)=>{i.look({...wl,dark:!1,sun:2.5}),i.fog(15133672,1e4,1e5);const n=i.stack,s=t>.57,r=s&&Jt.fib;Jt.blip=1-Math.min(1,Math.abs(t-.57)/.02),i.shadow(F(0,6,0),s?14:24),n.explode(s?0:lt(t,.1,.3)),n.fib.visible=!!r,n.layers.forEach((c,h)=>{c.visible=!r,c.scale.setScalar(c.scale.x+(1-c.scale.x)*.12)});const o=2.5+(s?0:lt(t,.1,.3))*4*3.4+.5,a=Fe(t,.36,.42);n.drop.visible=!s&&t>.32&&t<.45,n.drop.position.set(0,a<1?Te(o+9,o-2.6,a*a):o-2.7,0);const l=lt(t,.42,.45);n.drop.scale.set(1.5+l*1.6,Math.max(.05,1.6*(1-l)),1.5+l*1.6),n.u.uWet.value=s?1:lt(t,.42,.47),n.u.uRe.value=s?1:lt(t,.44,.54),n.uf.uWet.value=lt(t,.62,.8),n.uf.uRe.value=lt(t,.66,.96)},labels:(i,t)=>t<.56?Vp.map((e,n)=>({t:`${n+1}. ${e[0]}`,s:Jt.lay===String(n+1)?e[1]:"",side:1,at:i.stack.layers[n].getWorldPosition(F()).add(F(n===2||n===3?4.5:7.4,.3,0)),o:lt(t,.2,.3)*(1-lt(t,.52,.55))*1})):[]},okuyucu:{sets:["bench","reader"],side:"l",near:.4,far:700,cam:[{p:0,e:fe(15,13,36),t:fe(0,3,0),f:27,w:.78},{p:.14,e:fe(-9,11,34),t:fe(0,3,0),f:27,w:.78},{p:.27,e:fe(26,22,58),t:fe(0,13.6,0),f:28,w:.62},{p:.4,e:fe(20,20,60),t:fe(0,13.6,0),f:28,w:.62},{p:.49,e:fe(3,15.6,11),t:fe(0,4.2,0),f:30,w:.84},{p:.56,e:fe(-3.6,9,6.4),t:fe(-1,4.2,0),f:32,w:.84},{p:.64,e:fe(4.4,9,7),t:fe(1,4.2,0),f:32,w:.84},{p:.7,e:fe(10,9,27),t:fe(0,3,1.6),f:27,w:.78},{p:.8,e:fe(9,7.4,25),t:fe(0,3.2,1),f:27,w:.78},{p:.88,e:fe(8,7.4,20),t:fe(re?0:-1.6,3.4,.5),f:27,w:1.12},{p:1,e:fe(-6,8.6,27),t:fe(-.4,3.1,0),f:27,w:1}],upd:(i,t,e)=>{Rn(i,.35),i.look({...wl,dark:!1,sun:2.4});const n=i.reader,s=lt(t,.17,.27)*1,r=lt(t,.4,.48),o=t>.672;if(Jt.blip=1-Math.min(1,Math.abs(t-.672)/.02),i.shadow(F(Qe.x,8,Qe.z),r>.5&&!o?9:24),o){n.explode(0),n.parts.alt.position.y=0,Object.values(n.parts).forEach(u=>u.visible=!0);const a=lt(t,.7,.77);n.card.root.visible=!0,n.card.react(1),n.tray(1-a);const l=lt(t,.785,.82)*(1-lt(t,.955,.985)),c=lt(t,.82,.845)*(1-lt(t,.94,.955));n.xray(l),n.light(c,e);const h=Fe(t,.84,.94);t<.77?n.screen(["Bakırçay Lab","Kartı yerleştirin","Numune B"]):t<.94?n.screen(["Bakırçay Lab","Ölçüm yapılıyor...","Numune B"],Math.round(h*20)/20):n.screen(["Numune B","Optik yanıt kaydedildi","Simülasyon modu"])}else{n.explode(s);const a=r*26;["ust","led","sensor","hazne","tepsi"].forEach((l,c)=>{const h=n.parts[l];h.position.y+=a,h.visible=r<.98}),n.parts.alt.position.y=-r*5,n.parts.alt.visible=r<.98,n.tray(0),n.xray(0),n.light(0,e),n.card.react(0),n.screen(["Bakırçay Lab","Hazır","Simülasyon modu"])}n.pcb.highlight((r>.5&&!o,null)),Ll("olcum",t,[.83,.855,.88,.905,.935])},eye:(i,t,e,n)=>{i.reader.pcb.anchors,wn.jar+=(0-wn.jar)*.06;const r=Vi(vn(wn.jar));e.lerp(xs.copy(Il).add(F(1.2,Jt.portrait?8:5.4,Jt.portrait?6.4:4.6)),r),n.lerp(Il,r)},labels:(i,t)=>{if(t<.42){const e=lt(t,.25,.29)*(1-lt(t,.385,.41)),n=i.reader.parts,s=(r,o,a,l)=>n[r].getWorldPosition(F()).add(F(o,a,l));return[["Dış gövde",s("ust",5,3,4)],["LED aydınlatma modülü",s("led",1.4,0,.6)],["Optik sensör",s("sensor",.6,0,.8)],["Karanlık ölçüm haznesi",s("hazne",1.7,.7,1.6)],["Kart tepsisi",s("tepsi",1.4,.3,3)],["Elektronik kart",s("pcb",4.4,.2,3)],["Alt gövde",s("alt",5.6,1,4)]].map(([r,o])=>({t:r,at:o,o:e}))}if(t>.82){const e=lt(t,.845,.86)*(1-lt(t,.93,.95));return[{t:"Beyaz ölçüm LED’leri",side:1,at:F(...fe(1.4,4.8,.2)),o:e},{t:"Optik dedektör",side:1,at:F(...fe(.3,4.5,.3)),o:e},{t:"Sensör yüzeyi",side:1,at:F(...fe(.4,2.95,.3)),o:e}]}return[]}},takip:{sets:["bench","gh"],side:"l",near:1,cam:[{p:0,e:[26,64,58],t:[0,74,0],f:24,w:.8},{p:.16,e:[15,66,40],t:[0,75,0],f:22,w:.8},{p:.27,e:[40,70,190],t:[0,42,0],f:30},{p:.36,e:[3,124,60],t:[0,30,0],f:34,w:.8},{p:.6,e:[0,128,52],t:[0,30,0],f:34,w:.8},{p:.72,e:[28,34,122],t:[0,21,6],f:28,w:1},{p:1,e:[-24,32,120],t:[0,21,6],f:28,w:1}],upd:(i,t,e,n)=>{Rn(i),i.shadow(F(0,36,0),70);const s=t>.64,r=1+20*Fe(t,.72,.93);Jt.day=r;const o=s?Wp(r):21;ji(i,e,n,{age:o,clip:Te(60,23.7,lt(t,.64,.7))}),Sa.value=s?vn(.12+.9*(r-1)/20):1;const a=lt(t,.19,.25)*(1-lt(t,.3,.34));i.gh.fov.visible=a>.01,i.gh.fov.material.opacity=a*.13,Jt.vision=lt(t,.32,.37)*(1-lt(t,.62,.66))},labels:(i,t)=>{const e=pl(t,.04,.19),n=lt(t,.7,.75)*(1-lt(t,.95,.99));return[{t:"Geniş açılı lens",side:-1,at:F(-1.8,72.8,0),o:e},{t:"Kamera modülü",side:-1,at:F(-2.5,77.4,2.1),o:e},{t:"Bağlantı kablosu",side:1,at:F(1.6,78.6,-10),o:e},...qi.map(s=>({t:s.id,free:!0,at:s.z>0?F(s.x,3.9,s.z+13.6):F(s.x,38,s.z),o:n,c:s.renk}))]}},butun:{sets:["bench","gh","tank","cards","reader","laptop"],flow:!0,side:"l",near:4,far:1200,cam:[{p:0,e:null,t:null,f:28},{p:.17,e:[80,104,320],t:[47,32,0],f:30,w:.93},{p:.4,e:[112,84,288],t:[48,30,2],f:30,w:.93},{p:.66,e:[34,86,296],t:[47,31,0],f:30,w:.93},{p:1,e:[10,96,320],t:[47,31,0],f:30,w:.62}],upd:(i,t,e,n)=>{Rn(i),i.shadow(F(50,24,4),100);const s=lt(t,.1,.15);ji(i,e,n,{led:Te(0,1,s),flow:lt(t,.16,.22),age:21}),Sr(i,e,n,t>.34?1:0),i.pour.root.visible=!1,i.rec||i.crunch(1e5),yr(i,7.9);const r=lt(t,.26,.29)*(1-lt(t,.35,.4));i.gh.fov.visible=r>.01,i.gh.fov.material.opacity=r*.1;const o=Fe(t,.4,.56);Ra(i,0,o,!0),(o<=0||o>=1)&&i.pip.root.position.set(Tn.x-9,30,Tn.z),i.pip.root.visible=o>0&&o<1,i.cards.forEach((l,c)=>l.react(c?1:Fe(t,.53,.6)));const a=i.reader;a.explode(0),a.parts.alt.position.y=0,Object.values(a.parts).forEach(l=>l.visible=!0),a.tray(0),a.xray(0),a.light(lt(t,.58,.6)*(1-lt(t,.66,.7)),e),a.rays.forEach(l=>l.visible=!1),a.screen(t<.58?["Bakırçay Lab","Hazır","Simülasyon modu"]:t<.64?["Bakırçay Lab","Ölçüm yapılıyor...","Numune A"]:["Numune A","Optik yanıt kaydedildi","Simülasyon modu"],t>.58&&t<.64?Math.round(Fe(t,.58,.64)*10)/10:-1),i.data.forEach((l,c)=>l.material.uniforms.o.value=lt(t,c?.62:.3,c?.66:.36)),Ll("butun",t,[.1,.17,.27,.34,.41,.53,.58,.63]),Jt.final=lt(t,.7,.78)},labels:(i,t)=>{const e=lt(t,.08,.14)*(1-lt(t,.66,.7));return[{t:"Mini sera",free:!0,at:F(4,90,0),o:e},{t:"Biyoküre haznesi",free:!0,at:F(...te(0,24,0)),o:e},{t:"Biyosensör kartları",free:!0,at:F(44,-.9,52),o:e},{t:"Optik okuyucu",free:!0,at:F(Qe.x,-.9,Qe.z+16),o:e},{t:"Araştırma paneli",free:!0,at:F(vs.x,28,vs.z-12),o:e}]}}},Il=F(Qe.x,3.3,Qe.z);new ci([],!1,"centripetal");const $p=document.getElementById("labels"),tA=document.getElementById("lines"),ys=[],br=new P,Dl="http://www.w3.org/2000/svg",eA=i=>ys[i]??(ys[i]=(()=>{const t=document.createElement("div");t.className="lb",$p.append(t);const e=document.createElementNS(Dl,"path"),n=document.createElementNS(Dl,"circle");return n.setAttribute("r","2.2"),tA.append(e,n),{d:t,p:e,c:n,w:0,h:0,k:"",side:0,y:-1}})()),nA=(i,t,e,n,s)=>{const r=[];i.forEach((l,c)=>{const h=eA(c),u=l.t+"|"+(l.s||"")+(l.c||"")+(e<700);if(h.k!==u){h.k=u,h.d.innerHTML=(l.c?`<i class="c" style="background:${l.c}"></i>`:"")+l.t.replace(/p-(\S+)/,"<nobr>p-$1</nobr>")+(l.s?`<span>${l.s}</span>`:"");const p=h.d.getBoundingClientRect();h.w=p.width,h.h=p.height,h.side=0,h.y=-1}br.copy(l.at).project(t);const f=(br.x*.5+.5)*e,d=(-br.y*.5+.5)*n,m=br.z<1&&f>s.l-40&&f<s.r+40&&d>s.t-60&&d<s.b+90?l.o:0;if(m<.02){h.d.style.opacity=h.p.style.opacity=h.c.style.opacity="0",h.y=-1,l.o<.02&&(h.side=0);return}if(l.free){h.d.className="lb f",h.d.style.transform=`translate(${(f-h.w/2).toFixed(1)}px,${(d-h.h/2).toFixed(1)}px)`,h.d.style.opacity=m.toFixed(2),h.p.style.opacity=h.c.style.opacity="0";return}l.side&&(h.side=l.side),r.push({e:h,x:f,y:d,o:m})});for(let l=i.length;l<ys.length;l++){const c=ys[l];c.d.style.opacity!=="0"&&(c.d.style.opacity=c.p.style.opacity=c.c.style.opacity="0")}const o=r.reduce((l,c)=>l+c.x,0)/(r.length||1);r.filter(l=>!l.e.side).length&&r.slice().sort((c,h)=>c.x-h.x).forEach((c,h)=>{c.e.side||(c.e.side=r.length>2?h<r.length/2?-1:1:c.x<o-1?-1:1)}),[-1,1].forEach(l=>{const c=r.filter(p=>p.e.side===l).sort((p,A)=>p.y-A.y),h=9;let u=s.t;const f=c.map(p=>{const A=Math.max(u,p.y-p.e.h/2);return u=A+p.e.h+h,A});let d=s.b;for(let p=c.length-1;p>=0;p--)f[p]=Math.min(f[p],d-c[p].e.h),d=f[p]-h;const g=Math.min(...c.map(p=>p.x)),m=Math.max(...c.map(p=>p.x));c.forEach((p,A)=>{const v=p.e;v.y=v.y<0?f[A]:v.y+(f[A]-v.y)*.25;const _=r.length>6&&e>860,x=_?l<0?s.l+118-v.w:s.r+26-v.w:l<0?g-v.w-46:m+46,w=l<0?Math.max(s.l,x):Math.min(s.r-v.w,x);v.d.className="lb"+(l<0?" r":""),v.d.style.transform=`translate(${w.toFixed(1)}px,${v.y.toFixed(1)}px)`,v.d.style.opacity=p.o.toFixed(2);const y=l<0?w+v.w+6:w-6,S=v.y+Math.min(v.h/2,11),C=y+(l<0?14:-14);v.p.setAttribute("d",`M${y.toFixed(1)} ${S.toFixed(1)}H${C.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`),v.p.style.opacity=(p.o*.5).toFixed(2),v.c.setAttribute("cx",p.x.toFixed(1)),v.c.setAttribute("cy",p.y.toFixed(1)),v.c.style.opacity=p.o.toFixed(2)})})},Ji=i=>document.querySelector(i),Hn=[];let Ss=0;xe.forEach(i=>{Hn.push(Ss),Ss+=i.len});const Ki=[];let Ul=F(),Nl=F();xe.forEach(i=>{const t=kn[i.id].cam.map(e=>{const n=e.e?F(...e.e):Ul.clone(),s=e.t?F(...e.t):Nl.clone();return Ul=n,Nl=s,{p:e.p,e:n,t:s,f:e.f??30,w:e.w??1,z:e.z?1:0}});Ki.push(t)}),Ki.forEach((i,t)=>{if(t&&kn[xe[t].id].flow){const e=Ki[t-1][Ki[t-1].length-1];Object.assign(i[0],{f:e.f,w:e.w,z:e.z})}});const De=(i,t,e)=>{const n=i.length;if(e<=i[0].p)return t(i[0]);if(e>=i[n-1].p)return t(i[n-1]);let s=0;for(;e>i[s+1].p;)s++;const r=i[s+1].p-i[s].p,o=m=>(t(i[m+1])-t(i[m]))/(i[m+1].p-i[m].p),a=m=>{if(m===0||m===n-1)return 0;const p=o(m-1),A=o(m);return p*A<=0?0:3*Math.sign(p)*Math.min(Math.abs(p),Math.abs(A),Math.abs(p+A)/2)/Math.max(1,1)},l=o(s);let c=a(s),h=a(s+1);const u=3*Math.abs(l);c=Math.max(-u,Math.min(u,c/3*1.5)),h=Math.max(-u,Math.min(u,h/3*1.5));const f=(e-i[s].p)/r,d=f*f,g=d*f;return t(i[s])*(2*g-3*d+1)+r*c*(g-2*d+f)+t(i[s+1])*(-2*g+3*d)+r*h*(g-d)};class iA{constructor(t){this.cur=0,this.goal=0,this.idx=-1,this.p=0,this.t=0,this.last=0,this.W=1,this.H=1,this.reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,this.mode="story",this.custom=null,this.pres=null,this.auto=null,this.presVeil=0,this.beats=[],this.area={l:0,r:1,t:0,b:1},this.stop=!1,this.onVision=null,this.ft=16,this.fc=0,this.hold=0,this.prev="",this.maxDpr=Math.min(devicePixelRatio||1,2),this.noise=0,this.w=t,t.dpr=this.maxDpr,addEventListener("resize",()=>this.size()),this.size(),addEventListener("scroll",()=>{this.mode==="story"&&!this.pres&&!this.auto&&(this.goal=this.fromScroll())},{passive:!0}),["wheel","touchstart","keydown"].forEach(e=>addEventListener(e,()=>{this.auto&&(this.auto=null,this.sync())},{passive:!0}))}size(){const t=this.W;this.W=innerWidth;const e=innerHeight;if(re&&t===this.W&&Math.abs(e-this.H)<130&&this.H>1)return;this.H=e,Jt.portrait=this.W/this.H<1,this.w.size(this.W,this.H);const n=Jt.portrait||this.W<=860;this.area=n?{l:12,r:this.W-26,t:72,b:this.H*.56}:{l:this.W*.37,r:this.W*.95,t:78,b:this.H-50},Ji("#spacer").style.height=`${Ss*this.H+this.H}px`,this.mode==="story"&&!this.pres&&(this.cur=this.goal=this.fromScroll())}fromScroll(){return vn(scrollY/this.H,0,Ss-1e-4)}sync(){scrollTo(0,this.cur*this.H),this.goal=this.cur}go(t,e=.16){const n=xe.findIndex(o=>o.id===t);if(n<0)return;this.auto=null;const s=Hn[n]+xe[n].len*e;Math.abs(s-this.cur)>4&&(this.cur=s,this.presVeil=1),this.goal=s,scrollTo(0,s*this.H)}play(t,e,n,s){const r=xe.findIndex(o=>o.id===t);this.auto={from:Hn[r]+xe[r].len*e,to:Hn[r]+xe[r].len*n,d:s,t:0}}locate(t){let e=xe.length-1;for(;e>0&&t<Hn[e];)e--;return{i:e,p:vn((t-Hn[e])/xe[e].len)}}camera(t,e,n,s,r,o){const a=this.w.cam,l=this.W/this.H,c=Jt.portrait||this.W<=860;let h=1;c?h=Math.max(1,1.06/l*s):r||(h=Math.max(1,1.58/l)),r&&h>1&&(n=Math.min(74,2*Math.atan(Math.tan(n*Math.PI/360)*h)*180/Math.PI),h=1),a.position.copy(e).addScaledVector(t.sub(e),h),a.aspect=l,a.fov=n;const u=kn[xe[Math.max(0,this.idx)].id];a.near=Math.max(.05,u.near??4),a.far=(u.far??900)*Math.max(1,h),a.lookAt(e);const f=c||o==="c"?0:-this.W*.155,d=c&&o!=="c"?this.H*.17:0;a.setViewOffset(this.W,this.H,f,d,this.W,this.H),a.updateProjectionMatrix();const g=this.w.scene.fog;return h>1&&g.far<1e4&&(g.near*=h,g.far*=h),h}frame(t){if(this.stop)return;const e=t-this.last;this.last=t;const n=Math.min(.05,e/1e3||.016);document.hidden||this.mode==="off"||(this.adapt(e),this.step(n))}adapt(t){if(t>250||(this.ft+=(t-this.ft)*.06,++this.fc<50))return;const e=this.w;this.ft>25&&e.dpr>(re?.9:.75)?(e.dpr=Math.max(re?.9:.75,e.dpr-.25),e.size(this.W,this.H),this.fc=0,this.hold++):this.ft<14&&e.dpr<this.maxDpr&&this.hold<3&&this.fc>400&&(e.dpr=Math.min(this.maxDpr,e.dpr+.25),e.size(this.W,this.H),this.fc=0)}step(t){if(this.w,this.t+=t*(this.reduce?.12:1),ms.value=this.t,Jt.intro=Math.min(1,Jt.intro+t/1.8),this.custom){this.custom(t,this.t);return}if(this.pres)this.pres(t);else if(this.auto){const e=this.auto;e.t+=t,this.cur=this.goal=e.from+(e.to-e.from)*vn(e.t/e.d),e.t>=e.d&&(this.auto=null,this.sync())}else{const e=this.goal-this.cur;this.cur+=this.reduce?e:e*(1-Math.exp(-t*(re?9:6))),Math.abs(e)<1e-4&&(this.cur=this.goal)}this.draw(t)}draw(t){const e=this.w,{i:n,p:s}=this.locate(this.cur),r=xe[n],o=kn[r.id];if(this.p=s,Jt.blip=0,Jt.vision=0,Jt.final=0,n!==this.idx)this.idx=n,e.show(o.sets),this.chrome(n);else if(e.crunch(5)&&n<xe.length-1){const u=kn[xe[n+1].id].sets.find(f=>!e.sets[f].ok);u&&s>.15&&this.noise++>20&&(this.noise=0,e.need([u]),e.r.compile(e.sets[u].g,e.cam,e.scene))}o.upd(e,s,this.t,t);const a=Ki[n],l=F(De(a,u=>u.e.x,s),De(a,u=>u.e.y,s),De(a,u=>u.e.z,s)),c=F(De(a,u=>u.t.x,s),De(a,u=>u.t.y,s),De(a,u=>u.t.z,s)),h={f:De(a,u=>u.f,s)};o.eye?.(e,s,l,c,h),this.camera(l,c,h.f,De(a,u=>u.w,s),De(a,u=>u.z,s)>.5?1:0,Jt.final>.5?"c":o.side),e.r.render(e.scene,e.cam),this.onVision?.(),this.dom(n,s,c)}dom(t,e,n){const s=this.cur,r=kn[xe[t].id];nA(r.labels?r.labels(this.w,e):[],this.w.cam,this.W,this.H,this.area);for(const u of this.beats){const f=(s-Hn[u.s])/xe[u.s].len,d=u.s===t?lt(f,u.a-.02,u.a+.035)*(u.b>1?1:1-lt(f,u.b-.035,u.b+.01)):0,g=d<.01?"0":d.toFixed(2);u.el.dataset.o!==g&&(u.el.dataset.o=g,u.el.style.opacity=g,u.el.style.visibility=g==="0"?"hidden":"visible",u.el.style.pointerEvents=d>.6?"auto":"none")}let o=Jt.blip;!r.flow&&t>0&&(o=Math.max(o,1-Math.min(1,(s-Hn[t])/.16)));const a=xe[t+1];a&&!kn[a.id].flow&&(o=Math.max(o,1-Math.min(1,(Hn[t+1]-s)/.16))),this.presVeil=Math.max(0,this.presVeil-.045),o=Math.max(Vi(o),this.presVeil);const l=Ji("#veil");l.style.opacity=o.toFixed(3);const c=this.w.bgU.a.value,h=`rgb(${c.r*255|0},${c.g*255|0},${c.b*255|0})`;o>.01&&(l.style.background=h),Ji("#finale").style.opacity=Jt.final.toFixed(2),this.tone(),Ji("#prog u").style.height=(s/Ss*100).toFixed(1)+"%",this.scale(n,t);for(const u in Jt.step){const f=document.querySelector(`[data-steps=${u}]`);f&&f.getAttribute("data-n")!==String(Jt.step[u])&&(f.setAttribute("data-n",String(Jt.step[u])),[...f.children].forEach((d,g)=>d.className=g===Jt.step[u]?"on":g<Jt.step[u]?"done":""))}}tone(){const t=this.w.bgU.a.value,e=this.w.bgU.b.value,n=(l,c)=>(l*.6+c*.4)*255|0,s=`${n(t.r,e.r)},${n(t.g,e.g)},${n(t.b,e.b)}`,r=this.mode==="story"&&Jt.final>.4,o=document.body.classList.contains("menu")||(t.r+t.g+t.b)/3<.56||r?"dark":"light",a=s+o;a!==this.prev&&(this.prev=a,document.body.style.setProperty("--scrim",r?"12,48,45":s),document.body.dataset.tone=o)}scale(t,e){const n=xe[e].id,s={kesit:.15,calisma:.15,katman:1},r=["bilesikler","ag","k4","k5"].includes(n)||n==="katman"&&this.p>.57,o=Ji("#scale");if(r){o.children[0].style.width="0",o.children[0].style.border="0",o.children[1].textContent="Temsili ölçek";return}o.children[0].style.border="";const a=this.H/(2*Math.tan(this.w.cam.fov*Math.PI/360)*this.w.cam.position.distanceTo(t)),l=a/(s[n]??10);let c=500;for(const h of[.1,.2,.5,1,2,5,10,20,50,100,200,500])if(h*l>44){c=h;break}o.children[0].style.width=(c*l).toFixed(0)+"px",o.children[1].textContent=(c<10?String(c).replace(".",",")+" mm":c/10+" cm")+(s[n]?"  büyütülmüş":"")}chrome(t){Ji("#prog b").textContent=xe[t].no;const e={sera:0,anatomi:1,gruplar:1,kokler:0,bilesikler:0,biyokure:2,dokulme:2,geri:2,kesit:2,ag:2,k4:2,k5:2,calisma:2,kontrol:2,numune:3,katman:3,okuyucu:4,takip:4,butun:1};document.querySelectorAll("#nav button").forEach((n,s)=>s===e[xe[t].id]?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current"))}}const Es=xe.map(i=>({id:i.id,moving:["dokulme","geri","numune","butun","takip"].includes(i.id)})),Fl=()=>new Promise(i=>setTimeout(i,12));class Ol{constructor(t,e=!1){this.W=1,this.H=1,this.idx=-1,this.t=0,this.ft=16,this.n=0,this.drops=0,this.lastP=-1,this.shIdx=-1,this.ready=!1,this.dead=!1,this.still=0,this.lastDraw=0,this.busy=null,this.panel=!1;const n=matchMedia("(pointer:coarse)").matches||innerWidth<761;this.w=new Hp(t),this.max=Math.min(devicePixelRatio||1,e?.75:n?1.5:1.25),this.w.dpr=this.max;const s=this.w.r;s.shadowMap.autoUpdate=!1,s.shadowMap.type=1,this.w.sun.shadow.mapSize.set(1024,1024),this.w.sun.shadow.radius=1,this.fake={w:this.w,W:1,H:1,idx:0}}trim(){this.w.scene.traverse(t=>{if(!(!t.isMesh||t.userData.trim)){t.userData.trim=1;for(const e of Array.isArray(t.material)?t.material:[t.material])e.isMeshPhysicalMaterial&&!e.transparent&&!String(e.customProgramCacheKey()).includes("react")&&(e.clearcoat=0,e.anisotropy=0,e.sheen=0,e.iridescence=0)}})}build(t){const e=this.prepare(t);return this.busy=e.catch(()=>{}).then(()=>{this.busy=null}),e}async prepare(t){const e=this.w,n=[...new Set(Es.flatMap(h=>kn[h.id].sets))],s=[.12,.5,.88],r=n.length*2+Es.length*s.length+6;let o=0;const a=async(h=1)=>{if(t?.((o+=h)/r),await Fl(),this.dead)throw new Error("iptal")};for(const h of n)e.need([h]),await a(2);this.trim();const l=e.lapTex.image.getContext("2d");l.fillStyle="#0c302d",l.fillRect(0,0,960,600),l.fillStyle="#f3f8f4",l.font="600 72px sans-serif",l.fillText("Bakırçay Lab",70,150),["","","",""].forEach((h,u)=>{l.fillStyle="#afdde5",l.fillRect(70+u*215,250,180,230),l.fillStyle="#0c302d",l.fillText(h,135+u*215,390)}),e.lapTex.needsUpdate=!0;let c=0;for(;!e.crunch(12);)if(c<6&&(c+=.1,t?.((o+c)/r)),await Fl(),this.dead)throw new Error("iptal");o+=6;for(let h=0;h<Es.length;h++)for(const u of s){if(this.pose(h,u,.01),u===s[0])try{await e.r.compileAsync(e.scene,e.cam)}catch{}e.r.shadowMap.needsUpdate=!0,e.r.render(e.scene,e.cam),await a()}this.t=0,Jt.day=0,this.ready=!0,this.idx=-1}get veil(){return Jt.blip}size(t,e,n=!1){this.panel=n,this.W=this.fake.W=t,this.H=this.fake.H=e,Jt.portrait=n,this.w.dpr=Math.min(this.w.dpr,Math.max(.6,Math.sqrt(23e5/(t*e)))),this.w.size(t,e),this.lastP=-1,this.shIdx=-1}pose(t,e,n){const s=Es[t],r=this.w,o=kn[s.id],a=t,l=s.id==="numune"?e*.6:e;Jt.intro=1,Jt.vision=Jt.final=Jt.blip=0,t!==this.idx&&(this.idx=t,r.show(o.sets),this.shIdx=-1),o.upd(r,l,this.t,n);const c=Ki[a];let h=F(De(c,m=>m.e.x,l),De(c,m=>m.e.y,l),De(c,m=>m.e.z,l)),u=F(De(c,m=>m.t.x,l),De(c,m=>m.t.y,l),De(c,m=>m.t.z,l));const f={f:De(c,m=>m.f,l)};let d=De(c,m=>m.w,l),g=De(c,m=>m.z,l)>.5?1:0;if(o.eye?.(r,l,h,u,f),r.gh&&o.sets.includes("gh")){const m=r.gh,p=s.id==="kokler"&&l>.5,A=["sera","gruplar","numune","butun"].includes(s.id);s.id==="numune"&&l>.36&&l<.6?r.sets.gh.g.visible=!1:r.sets.gh.g.visible=!0,m.spots.forEach(v=>v.visible=!1),m.lettuce.sets.forEach(v=>v.visible=!(p&&l>.62)),m.pots.forEach((v,_)=>{const x=!p||!_;v.roots.visible=!A&&x,v.pump.visible=v.body.visible=v.hose.visible=v.lid.visible=v.net.visible=x})}return this.fake.idx=a,iA.prototype.camera.call(this.fake,h,u,f.f,d,g,this.panel?"c":o.side),l}draw(t,e,n){if(!this.ready)return;const s=n-this.lastDraw,r=t!==this.idx||Math.abs(e-this.lastP)>2e-4;if(this.still=r?0:this.still+1,this.still>4&&s<31)return;const o=Math.min(.05,s/1e3);this.lastDraw=n,this.still<=4&&this.adapt(s),this.t+=o,ms.value=this.t,this.pose(t,e,o);const a=this.w.r;(this.shIdx!==t||r&&this.n++%(Es[t].moving?2:6)===0)&&(a.shadowMap.needsUpdate=!0,this.shIdx=t),this.lastP=e,a.render(this.w.scene,this.w.cam)}adapt(t){if(t>250||(this.ft+=(t-this.ft)*.08,++this.drops<24))return;const e=this.w;this.ft>21&&e.dpr>.7&&(e.dpr=Math.max(.7,e.dpr-.2),e.size(this.W,this.H),this.drops=0,this.ft=16)}}Object.assign(Ol.prototype,{dispose(){if(this.dead=!0,this.ready=!1,this.busy){this.busy.then(()=>this.dispose());return}const i=this.w.r,t=new Set,e=n=>{for(const s in n)n[s]?.isTexture&&t.add(n[s])};this.w.scene.traverse(n=>{n.geometry&&t.add(n.geometry);for(const s of[].concat(n.material??[]))e(s),t.add(s);n.isInstancedMesh&&t.add(n)}),t.add(this.w.envL),t.add(this.w.envD),t.forEach(n=>{try{n?.dispose?.()}catch{}}),i.renderLists.dispose(),i.dispose(),i.forceContextLoss(),this.w.scene.clear()}}),globalThis.MarulSahne=Ol})();
