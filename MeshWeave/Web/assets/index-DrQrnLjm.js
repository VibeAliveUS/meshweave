var Ru=Object.defineProperty;var Lu=(n,t,e)=>t in n?Ru(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var rt=(n,t,e)=>Lu(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ci=6378.137,Pu=398600.4418;function Du(n){const t=86400/n;return Math.cbrt(Pu*(t/(2*Math.PI))**2)-Ci}function Di(n,t,e){const i=1/Ci;return[n*i,e*i,-t*i]}const Iu=8*Math.PI/180,vh=.0042,xh=.001;function yh(n){const t=Math.max(.0025,n*Math.tan(Iu)),e=t/vh;return{radial:e,length:n,satR:t,dishR:xh*e}}function Uu(n,t){const{satR:e,dishR:i}=yh(n),s=Math.max(0,Math.min(1,t));return i+(e-i)*s}function kn(n,t,e=0){const i=n*Math.PI/180,s=t*Math.PI/180,r=(Ci+e)/Ci,a=Math.cos(i),o=r*a*Math.cos(s),l=r*a*Math.sin(s),c=r*Math.sin(i);return[o,c,-l]}function Nu(n){const[t,e,i]=n.location,s=Math.hypot(t,e,i);if(s<1e-8)return[n.camera[0],n.camera[1],n.camera[2]];const a=el(Math.hypot(n.camera[0],n.camera[1],n.camera[2]),n.minDist,n.maxDist)/s;return[t*a,e*a,i*a]}function Fu(n){return n*Ci}function el(n,t,e){return Math.max(t,Math.min(e,n))}const Mh=26.2,Sh=.54,ku=1/500;function bh(n){const t=Math.max(n,1.01);return(t+Mh)/Math.sqrt(Math.max(t*t-1,.01))/Sh}function Ou(n){return bh(n)*ku}function Bu(n,t){const e=Ou(t),i=bh(t),s=el(n,0,1);return e+s*(i-e)}function zu(n){const t=n%360;return t<0?t+360:t}function Gu(n){return n.getTime()/864e5+24405875e-1}function Hu(n){const e=(Gu(n)-2451545)/36525;let i=67310.54841+(876600*3600+8640184812866e-6)*e+.093104*e*e-62e-7*e*e*e;return i=(i%86400+86400)%86400,i/240*(Math.PI/180)}function Eh(n,t,e,i,s,r,a=1.02){const o=i-n,l=s-t,c=r-e,h=o*o+l*l+c*c;if(h<1e-12)return!1;let u=-(n*o+t*l+e*c)/h;u=el(u,0,1);const d=n+o*u,f=t+l*u,_=e+c*u;return d*d+f*f+_*_>a*a}function Vu(n){const t=Du(n.MEAN_MOTION),e=n.INCLINATION;let i;t<315?i="deorbit":t<400&&e<68?i="vleo":t<430?i="raising":e>=68?i="polar":e<48?i="leo43":i="leo53";const s=Date.parse(n.EPOCH),r=Math.round(e),a=Math.round((n.RA_OF_ASC_NODE%360+360)%360/5)%72;return{name:n.OBJECT_NAME.trim(),norad:n.NORAD_CAT_ID,objectId:n.OBJECT_ID,kind:i,inc:e,raan:n.RA_OF_ASC_NODE,ma0:n.MEAN_ANOMALY,meanMotion:n.MEAN_MOTION,epochMs:Number.isFinite(s)?s:Date.now(),plane:r*100+a,altEpochKm:t,launch:Wu(n.OBJECT_ID),dtc:/\[DTC\]/i.test(n.OBJECT_NAME),newest:!1}}function Wu(n){const t=/^(\d{4})-(\d{3})/.exec((n??"").trim());return t?`${t[1]}-${t[2]}`:""}function Xu(n,t=3,e={}){const i=[...new Set(n.map(r=>r.launch).filter(Boolean))].sort().reverse().slice(0,t),s=new Set(i);for(const r of n){r.newest=s.has(r.launch);const a=e[r.launch];a&&(r.launchDate=a)}return i}function je(n){const t=n.replace(/^\//,"");return typeof document<"u"&&document.baseURI?new URL(t,document.baseURI).href:`/${t}`}async function ma(n,t){const e=new AbortController,i=setTimeout(()=>e.abort(),t);try{const s=await fetch(n,{signal:e.signal});if(!s.ok)throw new Error(`${n} → ${s.status}`);return await s.json()}finally{clearTimeout(i)}}function wh(n){if(!Array.isArray(n))throw new Error("catalog is not an array");return n.filter(t=>t&&typeof t=="object"&&"MEAN_MOTION"in t)}let Cl=null;function $u(){return Cl??(Cl=ma(je("data/launch-dates.json"),8e3).then(n=>n&&typeof n=="object"?n:{}).catch(()=>({}))),Cl}async function Th(n,t){const e=n.map(Vu),i=Xu(e,3,await $u());return{omm:n,sats:e,source:t,fetchedAt:Date.now(),newest:i}}async function qu(){const n=wh(await ma(je("data/starlink-omm.json"),2e4));if(n.length<100)throw new Error(`cached catalog only ${n.length} records`);return await Th(n,"cache")}async function Rl(){const n=[{url:je("api/supgp"),source:"supgp"},{url:je("api/gp"),source:"gp"}];let t=null;for(const e of n)try{const i=wh(await ma(e.url,2e4));if(i.length<100)throw new Error(`only ${i.length} records`);return await Th(i,e.source)}catch(i){t=i}throw t instanceof Error?t:new Error("live catalog failed")}async function Ll(){const n=await ma(je("data/gateways.json"),1e4);return Array.isArray(n)?n.filter(t=>t&&typeof t.lat=="number"&&typeof t.lon=="number"):[]}function Yu(n){if(n.length<5)return n;const t=n[0],e=(n[1]<<24|n[2]<<16|n[3]<<8|n[4])>>>0;return e===0&&n.length>5,(t&127)===0&&e>0&&5+e<=n.length?n.subarray(5,5+e):n}function Ma(n,t){let e=0,i=0;for(;t<n.length;){const s=n[t++];if(e+=(s&127)*2**i,(s&128)===0)return[e,t];if(i+=7,i>56)break}return[e,t]}function Ah(n,t=0,e=n.length){const i=new Map,s=new DataView(n.buffer,n.byteOffset,n.byteLength);let r=t;for(;r<e;){const[a,o]=Ma(n,r);r=o;const l=a>>>3,c=a&7;let h=null;if(c===0){const[d,f]=Ma(n,r);r=f,h={k:"varint",n:d}}else if(c===1){if(r+8>e)break;h={k:"f64",n:s.getFloat64(r,!0)},r+=8}else if(c===2){const[d,f]=Ma(n,r);if(r=f,r+d>e)break;h={k:"bytes",b:n.subarray(r,r+d)},r+=d}else if(c===5){if(r+4>e)break;h={k:"f32",n:s.getFloat32(r,!0)},r+=4}else break;if(!h)continue;const u=i.get(l);u?u.push(h):i.set(l,[h])}return i}function ce(n,t){var e;return(e=n.get(t))==null?void 0:e[0]}function Gn(n){return n&&n.k==="bytes"?Ah(n.b):null}function ei(n){if(n&&(n.k==="f32"&&Number.isFinite(n.n)||n.k==="f64"&&Number.isFinite(n.n)))return n.n}function cs(n){if(n&&(n.k==="f64"&&Number.isFinite(n.n)||n.k==="f32"&&Number.isFinite(n.n)))return n.n}function io(n){return n&&n.k==="varint"?n.n:void 0}function ta(n){if(!(!n||n.k!=="bytes"))try{return new TextDecoder().decode(n.b)}catch{return}}function ea(n,t,e){if(!(n==null||!Number.isFinite(n))&&!(n<t||n>e))return n}function Wr(n,t,e={}){const i=ea(n,-360,360),s=ea(t,-5,95);i!=null&&(e.az=(i%360+360)%360),s!=null&&(e.el=s)}function Ch(n,t,e,i={}){const s=ea(n,-90,90),r=ea(t,-180,180);s!=null&&(i.lat=s),r!=null&&(i.lon=r),e!=null&&Number.isFinite(e)&&Math.abs(e)<2e4&&(i.altKm=e/1e3)}function ju(n,t){Wr(ei(ce(n,1011)),ei(ce(n,1012)),t);const e=Gn(ce(n,1027));e&&(Wr(ei(ce(e,4)),ei(ce(e,5)),t),(t.az==null||t.el==null)&&Wr(ei(ce(e,8)),ei(ce(e,9)),t));const i=Gn(ce(n,1015));if(i){const r=io(ce(i,1));r!=null&&(t.gpsValid=r!==0);const a=io(ce(i,2));a!=null&&(t.gpsSats=a)}const s=Gn(ce(n,1));s&&(t.hardware=ta(ce(s,2))??t.hardware,t.software=ta(ce(s,3))??t.software)}function Ku(n,t){const e=Gn(ce(n,1));e&&Ch(cs(ce(e,1)),cs(ce(e,2)),cs(ce(e,3)),t)}function Zu(n,t){t.hardware=ta(ce(n,2))??t.hardware,t.software=ta(ce(n,3))??t.software;const e=Gn(ce(n,8));if(e){const s=io(ce(e,1));s!=null&&(t.locationEnabled=s!==0),s!==0&&Ch(cs(ce(e,2)),cs(ce(e,3)),cs(ce(e,4)),t)}const i=Gn(ce(n,9));i&&Wr(ei(ce(i,1)),ei(ce(i,2)),t)}function Ju(n){const t=Yu(n),e=Ah(t),i={},s=Gn(ce(e,2004));s&&ju(s,i);const r=Gn(ce(e,1017));r&&Ku(r,i);const a=Gn(ce(e,6001));return a&&Zu(a,i),i}function Qu(n){const t={};for(const e of n)e.lat!=null&&(t.lat=e.lat),e.lon!=null&&(t.lon=e.lon),e.altKm!=null&&(t.altKm=e.altKm),e.az!=null&&(t.az=e.az),e.el!=null&&(t.el=e.el),e.gpsValid!=null&&(t.gpsValid=e.gpsValid),e.gpsSats!=null&&(t.gpsSats=e.gpsSats),e.hardware&&(t.hardware=e.hardware),e.software&&(t.software=e.software),e.locationEnabled!=null&&(t.locationEnabled=e.locationEnabled);return t}function td(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}async function ed(n=3500){const t=new AbortController,e=setTimeout(()=>t.abort(),n);try{const i=await fetch(je("api/dish"),{signal:t.signal,cache:"no-store"}),s=await i.json();if(!s.ok&&!s.status&&!s.diagnostics&&!s.location)return{reachable:!1,error:s.error||`dish ${i.status}`};const r=[];for(const l of["diagnostics","status","location"]){const c=s[l];if(c)try{r.push(Ju(td(c)))}catch{}}const a=Qu(r),o=s.ok!==!1&&(a.az!=null||a.el!=null||a.lat!=null);return{...a,reachable:o,error:o?void 0:s.error}}catch(i){return{reachable:!1,error:i instanceof Error?i.message:"dish unreachable"}}finally{clearTimeout(e)}}const Rh=500,nl={active:-1,previous:-1,fading:-1,fadeUntil:0};function nd(n,t,e){const i=t[0]??-1;let s=id(n,i,e);if(s.previous>=0&&t.length>0&&!t.includes(s.previous)&&s.previous!==s.active){const r=t.find(a=>a!==s.active)??-1;s={...s,previous:r}}if(s.previous<0){const r=t.find(a=>a!==s.active)??-1;r>=0&&(s={...s,previous:r})}return s}function id(n,t,e){let{active:i,previous:s,fading:r,fadeUntil:a}=n;return r>=0&&e>=a&&(r=-1),t!==i&&(i>=0&&(s>=0&&s!==t&&s!==i&&(r=s,a=e+Rh),s=i),i=t),s===i&&(s=-1),(r===i||r===s)&&(r=-1),{active:i,previous:s,fading:r,fadeUntil:a}}function il(n,t){const e=n.fading>=0&&t<n.fadeUntil?n.fading:-1,i=e>=0?(n.fadeUntil-t)/Rh:0,s=[];return n.active>=0&&s.push({index:n.active,role:"active",strength:1}),n.previous>=0&&s.push({index:n.previous,role:"previous",strength:.55}),e>=0&&s.push({index:e,role:"fading",strength:.35*i}),s}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",hs={ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sd=0,Pl=1,rd=2,Lh=1,ad=2,In=3,Vn=0,De=1,hn=2,oi=0,Ti=1,Ye=2,Dl=3,Il=4,od=5,Mi=100,ld=101,cd=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,so=204,ro=205,gd=206,_d=207,vd=208,xd=209,yd=210,Md=211,Sd=212,bd=213,Ed=214,ao=0,oo=1,lo=2,ms=3,co=4,ho=5,uo=6,fo=7,Ph=0,wd=1,Td=2,li=0,Ad=1,Cd=2,Rd=3,Ld=4,Pd=5,Dd=6,Id=7,Dh=300,gs=301,_s=302,po=303,mo=304,ga=306,Ks=1e3,On=1001,go=1002,Ke=1003,Ud=1004,hr=1005,tn=1006,Sa=1007,bi=1008,bn=1009,Ih=1010,Uh=1011,Zs=1012,rl=1013,Ri=1014,yn=1015,ir=1016,al=1017,ol=1018,vs=1020,Nh=35902,Fh=1021,kh=1022,en=1023,Oh=1024,Bh=1025,us=1026,xs=1027,ll=1028,cl=1029,zh=1030,hl=1031,ul=1033,Xr=33776,$r=33777,qr=33778,Yr=33779,_o=35840,vo=35841,xo=35842,yo=35843,Mo=36196,So=37492,bo=37496,Eo=37808,wo=37809,To=37810,Ao=37811,Co=37812,Ro=37813,Lo=37814,Po=37815,Do=37816,Io=37817,Uo=37818,No=37819,Fo=37820,ko=37821,jr=36492,Oo=36494,Bo=36495,Gh=36283,zo=36284,Go=36285,Ho=36286,Nd=3200,Fd=3201,kd=0,Od=1,ii="",Re="srgb",Es="srgb-linear",_a="linear",de="srgb",ki=7680,Ul=519,Bd=512,zd=513,Gd=514,Hh=515,Hd=516,Vd=517,Wd=518,Xd=519,Nl=35044,qn=35048,Fl="300 es",Bn=2e3,na=2001;class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const Xs=Math.PI/180,Js=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function ke(n,t,e){return Math.max(t,Math.min(e,n))}function dl(n,t){return(n%t+t)%t}function $d(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qd(n,t,e){return n!==t?(e-n)/(t-n):0}function $s(n,t,e){return(1-e)*n+e*t}function Yd(n,t,e,i){return $s(n,t,1-Math.exp(-e*i))}function jd(n,t=1){return t-Math.abs(dl(n,t*2)-t)}function Kd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Zd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qd(n,t){return n+Math.random()*(t-n)}function tf(n){return n*(.5-Math.random())}function ef(n){n!==void 0&&(kl=n);let t=kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(n){return n*Xs}function sf(n){return n*Js}function rf(n){return(n&n-1)===0&&n!==0}function af(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function of(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*_,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*_,o*c);break;case"ZYZ":n.set(l*_,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ss={DEG2RAD:Xs,RAD2DEG:Js,generateUUID:ws,clamp:ke,euclideanModulo:dl,mapLinear:$d,inverseLerp:qd,lerp:$s,damp:Yd,pingpong:jd,smoothstep:Kd,smootherstep:Zd,randInt:Jd,randFloat:Qd,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:af,floorPowerOfTwo:of,setQuaternionFromProperEuler:lf,normalize:ze,denormalize:is};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,s,r,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],_=i[8],x=s[0],g=s[3],m=s[6],T=s[1],E=s[4],S=s[7],I=s[2],A=s[5],P=s[8];return r[0]=a*x+o*T+l*I,r[3]=a*g+o*E+l*A,r[6]=a*m+o*S+l*P,r[1]=c*x+h*T+u*I,r[4]=c*g+h*E+u*A,r[7]=c*m+h*S+u*P,r[2]=d*x+f*T+_*I,r[5]=d*g+f*E+_*A,r[8]=d*m+f*S+_*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=e*u+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ba=new zt;function Vh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){const n=Qs("canvas");return n.style.display="block",n}const Ol={};function Os(n){n in Ol||(Ol[n]=!0,console.warn(n))}function hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function uf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function df(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(n.r=ds(n.r),n.g=ds(n.g),n.b=ds(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ii?_a:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Bl=[.64,.33,.3,.6,.15,.06],zl=[.2126,.7152,.0722],Gl=[.3127,.329],Hl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Es]:{primaries:Bl,whitePoint:Gl,transfer:_a,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:zl,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:Bl,whitePoint:Gl,transfer:de,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:zl,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let Oi;class ff{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Qs("canvas")),Oi.width=t.width,Oi.height=t.height;const i=Oi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hn(e[i]/255)*255):e[i]=Hn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pf=0;class Wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ff.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mf=0;class Oe extends Ii{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=On,s=On,r=tn,a=bi,o=en,l=bn,c=Oe.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ws(),this.name="",this.source=new Wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Dh;Oe.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,S=(f+1)/2,I=(m+1)/2,A=(h+d)/4,P=(u+x)/4,U=(_+g)/4;return E>S&&E>I?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=P/i):S>I?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=U/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=P/r,s=U/r),this.set(i,s,r,e),this}let T=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gf extends Ii{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Oe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends gf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xh extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==_){let g=1-o;const m=l*d+c*f+h*_+u*x,T=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const I=Math.sqrt(E),A=Math.atan2(I,m*T);g=Math.sin(g*A)/I,o=Math.sin(o*A)/I}const S=o*T;if(l=l*g+d*S,c=c*g+f*S,h=h*g+_*S,u=u*g+x*S,g===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-o*f,t[e+2]=c*_+h*f+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new F,Wl=new ui;class Ui{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ur.copy(i.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),dr.subVectors(this.max,Ps),Bi.subVectors(t.a,Ps),zi.subVectors(t.b,Ps),Gi.subVectors(t.c,Ps),Yn.subVectors(zi,Bi),jn.subVectors(Gi,zi),fi.subVectors(Bi,Gi);let e=[0,-Yn.z,Yn.y,0,-jn.z,jn.y,0,-fi.z,fi.y,Yn.z,0,-Yn.x,jn.z,0,-jn.x,fi.z,0,-fi.x,-Yn.y,Yn.x,0,-jn.y,jn.x,0,-fi.y,fi.x,0];return!Ta(e,Bi,zi,Gi,dr)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Bi,zi,Gi,dr))?!1:(fr.crossVectors(Yn,jn),e=[fr.x,fr.y,fr.z],Ta(e,Bi,zi,Gi,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new F,new F,new F,new F,new F,new F,new F,new F],on=new F,ur=new Ui,Bi=new F,zi=new F,Gi=new F,Yn=new F,jn=new F,fi=new F,Ps=new F,dr=new F,fr=new F,pi=new F;function Ta(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){pi.fromArray(n,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=i.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const vf=new Ui,Ds=new F,Aa=new F;class Ni{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Aa)),this.expandByPoint(Ds.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new F,Ca=new F,pr=new F,Kn=new F,Ra=new F,mr=new F,La=new F;class sr{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ca.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Ca);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=Kn.dot(this.direction),l=-Kn.dot(pr),c=Kn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(pr,d),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,s,r){Ra.subVectors(e,t),mr.subVectors(i,t),La.crossVectors(Ra,mr);let a=this.direction.dot(La),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(mr.crossVectors(Kn,mr));if(l<0)return null;const c=o*this.direction.dot(Ra.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,_,x,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,_,x,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,_,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,_=c*h,x=c*u;e[0]=d+x*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,_=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,yf)}lookAt(t,e,i){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Zn.crossVectors(i,$e),Zn.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Zn.crossVectors(i,$e)),Zn.normalize(),gr.crossVectors($e,Zn),s[0]=Zn.x,s[4]=gr.x,s[8]=$e.x,s[1]=Zn.y,s[5]=gr.y,s[9]=$e.y,s[2]=Zn.z,s[6]=gr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],_=i[2],x=i[6],g=i[10],m=i[14],T=i[3],E=i[7],S=i[11],I=i[15],A=s[0],P=s[4],U=s[8],w=s[12],M=s[1],N=s[5],V=s[9],G=s[13],W=s[2],q=s[6],X=s[10],st=s[14],j=s[3],tt=s[7],_t=s[11],gt=s[15];return r[0]=a*A+o*M+l*W+c*j,r[4]=a*P+o*N+l*q+c*tt,r[8]=a*U+o*V+l*X+c*_t,r[12]=a*w+o*G+l*st+c*gt,r[1]=h*A+u*M+d*W+f*j,r[5]=h*P+u*N+d*q+f*tt,r[9]=h*U+u*V+d*X+f*_t,r[13]=h*w+u*G+d*st+f*gt,r[2]=_*A+x*M+g*W+m*j,r[6]=_*P+x*N+g*q+m*tt,r[10]=_*U+x*V+g*X+m*_t,r[14]=_*w+x*G+g*st+m*gt,r[3]=T*A+E*M+S*W+I*j,r[7]=T*P+E*N+S*q+I*tt,r[11]=T*U+E*V+S*X+I*_t,r[15]=T*w+E*G+S*st+I*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],x=t[13],g=t[14],m=t[15],T=u*g*c-x*d*c+x*l*f-o*g*f-u*l*m+o*d*m,E=_*d*c-h*g*c-_*l*f+a*g*f+h*l*m-a*d*m,S=h*x*c-_*u*c+_*o*f-a*x*f-h*o*m+a*u*m,I=_*u*l-h*x*l-_*o*d+a*x*d+h*o*g-a*u*g,A=e*T+i*E+s*S+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=T*P,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*m-i*d*m)*P,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*m+i*l*m)*P,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*P,t[4]=E*P,t[5]=(h*g*r-_*d*r+_*s*f-e*g*f-h*s*m+e*d*m)*P,t[6]=(_*l*r-a*g*r-_*s*c+e*g*c+a*s*m-e*l*m)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=S*P,t[9]=(_*u*r-h*x*r-_*i*f+e*x*f+h*i*m-e*u*m)*P,t[10]=(a*x*r-_*o*r+_*i*c-e*x*c-a*i*m+e*o*m)*P,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*P,t[12]=I*P,t[13]=(h*x*s-_*u*s+_*i*d-e*x*d-h*i*g+e*u*g)*P,t[14]=(_*o*s-a*x*s-_*i*l+e*x*l+a*i*g-e*o*g)*P,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,x=a*h,g=a*u,m=o*u,T=l*c,E=l*h,S=l*u,I=i.x,A=i.y,P=i.z;return s[0]=(1-(x+m))*I,s[1]=(f+S)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+m))*A,s[6]=(g+T)*A,s[7]=0,s[8]=(_+E)*P,s[9]=(g-T)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Hi.set(s[0],s[1],s[2]).length();const a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const c=1/r,h=1/a,u=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Bn){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,_;if(o===Bn)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===na)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h;let _,x;if(o===Bn)_=(a+r)*u,x=-2*u;else if(o===na)_=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Hi=new F,ln=new pe,xf=new F(0,0,0),yf=new F(1,1,1),Zn=new F,gr=new F,$e=new F,Xl=new pe,$l=new ui;class Wn{constructor(t=0,e=0,i=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mf=0;const ql=new F,Vi=new ui,Ln=new pe,_r=new F,Is=new F,Sf=new F,bf=new ui,Yl=new F(1,0,0),jl=new F(0,1,0),Kl=new F(0,0,1),Zl={type:"added"},Ef={type:"removed"},Wi={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Be extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new F,e=new Wn,i=new ui,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new zt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Yl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Kl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_r.copy(t):_r.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Is,_r,this.up):Ln.lookAt(_r,Is,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ef),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new F(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new F,Pn=new F,Da=new F,Dn=new F,Xi=new F,$i=new F,Jl=new F,Ia=new F,Ua=new F,Na=new F,Fa=new ye,ka=new ye,Oa=new ye;class un{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),cn.subVectors(t,e),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){cn.subVectors(s,e),Pn.subVectors(i,e),Da.subVectors(t,e);const a=cn.dot(cn),o=cn.dot(Pn),l=cn.dot(Da),c=Pn.dot(Pn),h=Pn.dot(Da),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Fa.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Fa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,i),Oa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fa,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(t,e,i,s){return cn.subVectors(i,e),Pn.subVectors(t,e),cn.cross(Pn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),cn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,i),$i.subVectors(r,i),Ia.subVectors(t,i);const l=Xi.dot(Ia),c=$i.dot(Ia);if(l<=0&&c<=0)return e.copy(i);Ua.subVectors(t,s);const h=Xi.dot(Ua),u=$i.dot(Ua);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Xi,a);Na.subVectors(t,r);const f=Xi.dot(Na),_=$i.dot(Na);if(_>=0&&f<=_)return e.copy(r);const x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector($i,o);const g=h*_-f*u;if(g<=0&&u-h>=0&&f-_>=0)return Jl.subVectors(r,s),o=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(Jl,o);const m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(Xi,a).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ba(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=dl(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const i=$h[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Qt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(ke(Fe.r*255,0,255))*65536+Math.round(ke(Fe.g*255,0,255))*256+Math.round(ke(Fe.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Fe.copy(this),e);const i=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Re){Qt.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,i=Fe.g,s=Fe.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(vr);const i=$s(Jn.h,vr.h,e),s=$s(Jn.s,vr.s,e),r=$s(Jn.l,vr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Bt;Bt.NAMES=$h;let wf=0;class Ts extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ws(),this.name="",this.blending=Ti,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==so&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==Mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new F,xr=new Ft;class Kt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),i=ze(i,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}}class qh extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Yh extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Tf=0;const Je=new pe,za=new Be,qi=new F,qe=new Ui,Us=new Ui,Ce=new F;class _e extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?Yh:qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,i){return Je.makeTranslation(t,e,i),this.applyMatrix4(Je),this}scale(t,e,i){return Je.makeScale(t,e,i),this.applyMatrix4(Je),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(qe.min,Us.min),qe.expandByPoint(Ce),Ce.addVectors(qe.max,Us.max),qe.expandByPoint(Ce)):(qe.expandByPoint(Us.min),qe.expandByPoint(Us.max))}qe.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Ce.add(qi)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new F,l[U]=new F;const c=new F,h=new F,u=new F,d=new Ft,f=new Ft,_=new Ft,x=new F,g=new F;function m(U,w,M){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),_.sub(d);const N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(N),o[U].add(x),o[w].add(x),o[M].add(x),l[U].add(g),l[w].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,w=T.length;U<w;++U){const M=T[U],N=M.start,V=M.count;for(let G=N,W=N+V;G<W;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const E=new F,S=new F,I=new F,A=new F;function P(U){I.fromBufferAttribute(s,U),A.copy(I);const w=o[U];E.copy(w),E.sub(I.multiplyScalar(I.dot(w))).normalize(),S.crossVectors(A,w);const N=S.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,N)}for(let U=0,w=T.length;U<w;++U){const M=T[U],N=M.start,V=M.count;for(let G=N,W=N+V;G<W;G+=3)P(t.getX(G+0)),P(t.getX(G+1)),P(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[_++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new pe,mi=new sr,yr=new Ni,tc=new F,Mr=new F,Sr=new F,br=new F,Ga=new F,Er=new F,ec=new F,wr=new F;class xe extends Be{constructor(t=new _e,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ga.fromBufferAttribute(u,t),a?Er.addScaledVector(Ga,h):Er.addScaledVector(Ga.sub(e),h))}e.add(Er)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(yr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(yr,tc)===null||mi.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Ql),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=a[g.materialIndex],T=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=T,I=E;S<I;S+=3){const A=o.getX(S),P=o.getX(S+1),U=o.getX(S+2);s=Tr(this,m,t,i,c,h,u,A,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=_,m=x;g<m;g+=3){const T=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);s=Tr(this,a,t,i,c,h,u,T,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const g=d[_],m=a[g.materialIndex],T=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=T,I=E;S<I;S+=3){const A=S,P=S+1,U=S+2;s=Tr(this,m,t,i,c,h,u,A,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=_,m=x;g<m;g+=3){const T=g,E=g+1,S=g+2;s=Tr(this,a,t,i,c,h,u,T,E,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Af(n,t,e,i,s,r,a,o){let l;if(t.side===De?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Vn,o),l===null)return null;wr.copy(o),wr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:n}}function Tr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Mr),n.getVertexPosition(l,Sr),n.getVertexPosition(c,br);const h=Af(n,t,e,i,Mr,Sr,br,ec);if(h){const u=new F;un.getBarycoord(ec,Mr,Sr,br,u),s&&(h.uv=un.getInterpolatedAttribute(s,o,l,c,u,new Ft)),r&&(h.uv1=un.getInterpolatedAttribute(r,o,l,c,u,new Ft)),a&&(h.normal=un.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};un.getNormal(Mr,Sr,br,d.normal),h.face=d,h.barycoord=u}return h}class rr extends _e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function _(x,g,m,T,E,S,I,A,P,U,w){const M=S/P,N=I/U,V=S/2,G=I/2,W=A/2,q=P+1,X=U+1;let st=0,j=0;const tt=new F;for(let _t=0;_t<X;_t++){const gt=_t*N-G;for(let Rt=0;Rt<q;Rt++){const te=Rt*M-V;tt[x]=te*T,tt[g]=gt*E,tt[m]=W,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[m]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Rt/P),u.push(1-_t/U),st+=1}}for(let _t=0;_t<U;_t++)for(let gt=0;gt<P;gt++){const Rt=d+gt+q*_t,te=d+gt+q*(_t+1),K=d+(gt+1)+q*(_t+1),et=d+(gt+1)+q*_t;l.push(Rt,te,et),l.push(te,K,et),j+=6}o.addGroup(f,j,w),f+=j,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ys(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){const t={};for(let e=0;e<n.length;e++){const i=ys(n[e]);for(const s in i)t[s]=i[s]}return t}function Cf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Rf={clone:ys,merge:He};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ee extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Kh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new F,nc=new Ft,ic=new Ft;class Qe extends Kh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,ji=1;class Df extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Yi,ji,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Yi,ji,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Yi,ji,t,e);a.layers=this.layers,this.add(a);const o=new Qe(Yi,ji,t,e);o.layers=this.layers,this.add(o);const l=new Qe(Yi,ji,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Yi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Zh extends Oe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class If extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:oi});r.uniforms.tEquirect.value=e;const a=new xe(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=tn),new Df(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Ha=new F,Uf=new F,Nf=new zt;class ni{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ha.subVectors(i,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Ni,Ar=new F;class Jh{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],x=s[10],g=s[11],m=s[12],T=s[13],E=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,g-f,S-m).normalize(),i[1].setComponents(l+r,d+c,g+f,S+m).normalize(),i[2].setComponents(l+a,d+h,g+_,S+T).normalize(),i[3].setComponents(l-a,d-h,g-_,S-T).normalize(),i[4].setComponents(l-o,d-u,g-x,S-E).normalize(),e===Bn)i[5].setComponents(l+o,d+u,g+x,S+E).normalize();else if(e===na)i[5].setComponents(o,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ff(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],x=u[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class va extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const T=m*d-a;for(let E=0;E<c;E++){const S=E*u-r;_.push(S,-T,0),x.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){const E=T+c*m,S=T+c*(m+1),I=T+1+c*(m+1),A=T+1+c*m;f.push(E,S,A),f.push(S,I,A)}this.setIndex(f),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.width,t.height,t.widthSegments,t.heightSegments)}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:kf,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:Gf,alphatest_pars_fragment:Hf,aomap_fragment:Vf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:$f,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:jf,iridescence_fragment:Kf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:tp,clipping_planes_vertex:ep,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,cube_uv_reflection_fragment:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:_p,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Lp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:kp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Hp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:$p,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:jp,morphcolor_vertex:Kp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Qp,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:xm,shadowmap_vertex:ym,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:Em,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Lm,transmission_pars_fragment:Pm,uv_pars_fragment:Dm,uv_pars_vertex:Im,uv_vertex:Um,worldpos_vertex:Nm,background_vert:Fm,background_frag:km,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Gm,depth_vert:Hm,depth_frag:Vm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:$m,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:jm,meshbasic_vert:Km,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:Qm,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},pt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},vn={basic:{uniforms:He([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:He([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:He([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:He([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:He([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:He([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:He([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:He([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:He([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:He([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:He([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:He([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:He([pt.lights,pt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};vn.physical={uniforms:He([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Cr={r:0,b:0,g:0},_i=new Wn,gg=new pe;function _g(n,t,e,i,s,r,a){const o=new Bt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?e:t).get(E)),E}function x(T){let E=!1;const S=_(T);S===null?m(o,l):S&&S.isColor&&(m(S,1),E=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(T,E){const S=_(E);S&&(S.isCubeTexture||S.mapping===ga)?(h===void 0&&(h=new xe(new rr(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:ys(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(E.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(_i)),h.material.toneMapped=Qt.getTransfer(S.colorSpace)!==de,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new xe(new va(2,2),new Ee({name:"BackgroundMaterial",uniforms:ys(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(S.colorSpace)!==de,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,E){T.getRGB(Cr,jh(n)),i.buffers.color.setClear(Cr.r,Cr.g,Cr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:x,addToRenderList:g}}function vg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(M,N,V,G,W){let q=!1;const X=u(G,V,N);r!==X&&(r=X,c(r.object)),q=f(M,G,V,W),q&&_(M,G,V,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(M,N,V,G),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,N,V){const G=V.wireframe===!0;let W=i[M.id];W===void 0&&(W={},i[M.id]=W);let q=W[N.id];q===void 0&&(q={},W[N.id]=q);let X=q[G];return X===void 0&&(X=d(l()),q[G]=X),X}function d(M){const N=[],V=[],G=[];for(let W=0;W<e;W++)N[W]=0,V[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,N,V,G){const W=r.attributes,q=N.attributes;let X=0;const st=V.getAttributes();for(const j in st)if(st[j].location>=0){const _t=W[j];let gt=q[j];if(gt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),_t===void 0||_t.attribute!==gt||gt&&_t.data!==gt.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function _(M,N,V,G){const W={},q=N.attributes;let X=0;const st=V.getAttributes();for(const j in st)if(st[j].location>=0){let _t=q[j];_t===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const gt={};gt.attribute=_t,_t&&_t.data&&(gt.data=_t.data),W[j]=gt,X++}r.attributes=W,r.attributesNum=X,r.index=G}function x(){const M=r.newAttributes;for(let N=0,V=M.length;N<V;N++)M[N]=0}function g(M){m(M,0)}function m(M,N){const V=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;V[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),W[M]!==N&&(n.vertexAttribDivisor(M,N),W[M]=N)}function T(){const M=r.newAttributes,N=r.enabledAttributes;for(let V=0,G=N.length;V<G;V++)N[V]!==M[V]&&(n.disableVertexAttribArray(V),N[V]=0)}function E(M,N,V,G,W,q,X){X===!0?n.vertexAttribIPointer(M,N,V,W,q):n.vertexAttribPointer(M,N,V,G,W,q)}function S(M,N,V,G){x();const W=G.attributes,q=V.getAttributes(),X=N.defaultAttributeValues;for(const st in q){const j=q[st];if(j.location>=0){let tt=W[st];if(tt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){const _t=tt.normalized,gt=tt.itemSize,Rt=t.get(tt);if(Rt===void 0)continue;const te=Rt.buffer,K=Rt.type,et=Rt.bytesPerElement,vt=K===n.INT||K===n.UNSIGNED_INT||tt.gpuType===rl;if(tt.isInterleavedBufferAttribute){const dt=tt.data,Et=dt.stride,Pt=tt.offset;if(dt.isInstancedInterleavedBuffer){for(let kt=0;kt<j.locationSize;kt++)m(j.location+kt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let kt=0;kt<j.locationSize;kt++)g(j.location+kt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let kt=0;kt<j.locationSize;kt++)E(j.location+kt,gt/j.locationSize,K,_t,Et*et,(Pt+gt/j.locationSize*kt)*et,vt)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)m(j.location+dt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<j.locationSize;dt++)g(j.location+dt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let dt=0;dt<j.locationSize;dt++)E(j.location+dt,gt/j.locationSize,K,_t,gt*et,gt/j.locationSize*dt*et,vt)}}else if(X!==void 0){const _t=X[st];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(j.location,_t);break;case 3:n.vertexAttrib3fv(j.location,_t);break;case 4:n.vertexAttrib4fv(j.location,_t);break;default:n.vertexAttrib1fv(j.location,_t)}}}}T()}function I(){U();for(const M in i){const N=i[M];for(const V in N){const G=N[V];for(const W in G)h(G[W].object),delete G[W];delete N[V]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const N=i[M.id];for(const V in N){const G=N[V];for(const W in G)h(G[W].object),delete G[W];delete N[V]}delete i[M.id]}function P(M){for(const N in i){const V=i[N];if(V[M.id]===void 0)continue;const G=V[M.id];for(const W in G)h(G[W].object),delete G[W];delete V[M.id]}}function U(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function xg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*d[x];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function yg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==en&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const U=P===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==yn&&!U)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:I,maxSamples:A}}function Mg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ni,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const T=r?0:i,E=T*4;let S=m.clippingState||null;l.value=S,S=h(_,d,E,f);for(let I=0;I!==E;++I)S[I]=e[I];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=f;E!==x;++E,S+=4)a.copy(u[E]).applyMatrix4(T,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Sg(n){let t=new WeakMap;function e(a,o){return o===po?a.mapping=gs:o===mo&&(a.mapping=_s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===po||o===mo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new If(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class bg extends Kh{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,sc=[.125,.215,.35,.446,.526,.582],Si=20,Va=new bg,rc=new Bt;let Wa=null,Xa=0,$a=0,qa=!1;const xi=(1+Math.sqrt(5))/2,Ki=1/xi,ac=[new F(-xi,Ki,0),new F(xi,Ki,0),new F(-Ki,0,xi),new F(Ki,0,xi),new F(0,xi,-Ki),new F(0,xi,Ki),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,$a),this._renderer.xr.enabled=qa,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ir,format:en,colorSpace:Es,depthBuffer:!1},s=lc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=wg(r,t,e)}return s}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,i,s){const o=new Qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rc),h.toneMapping=li,h.autoClear=!1;const f=new Mn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),_=new xe(new rr,f);let x=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(rc),x=!0);for(let m=0;m<6;m++){const T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const E=this._cubeSize;Rr(s,T*E,m>2?E:0,E,E),h.setRenderTarget(s),x&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Rr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Va)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ac[(s-r-1)%ac.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Si-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const m=[];let T=0;for(let P=0;P<Si;++P){const U=P/x,w=Math.exp(-U*U/2);m.push(w),P===0?T+=w:P<g&&(T+=2*w)}for(let P=0;P<m.length;P++)m[P]=m[P]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-i;const S=this._sizeLods[s],I=3*S*(s>E-ls?s-E+ls:0),A=4*(this._cubeSize-S);Rr(e,I,A,3*S,2*S),l.setRenderTarget(e),l.render(u,Va)}}function Eg(n){const t=[],e=[],i=[];let s=n;const r=n-ls+1+sc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ls?l=sc[a-n+ls-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,x=3,g=2,m=1,T=new Float32Array(x*_*f),E=new Float32Array(g*_*f),S=new Float32Array(m*_*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,U=A>2?0:-1,w=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];T.set(w,x*_*A),E.set(d,g*_*A);const M=[A,A,A,A,A,A];S.set(M,m*_*A)}const I=new _e;I.setAttribute("position",new Kt(T,x)),I.setAttribute("uv",new Kt(E,g)),I.setAttribute("faceIndex",new Kt(S,m)),t.push(I),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lc(n,t,e){const i=new hi(n,t,e);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wg(n,t,e){const i=new Float32Array(Si),s=new F(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function cc(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function hc(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function Tg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===po||l===mo,h=l===gs||l===_s;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new oc(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new oc(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ag(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cg(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const x=d.morphAttributes[_];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)t.update(d[_],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const _ in f){const x=f[_];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,_=u.attributes.position;let x=0;if(f!==null){const T=f.array;x=f.version;for(let E=0,S=T.length;E<S;E+=3){const I=T[E+0],A=T[E+1],P=T[E+2];d.push(I,A,A,P,P,I)}}else if(_!==void 0){const T=_.array;x=_.version;for(let E=0,S=T.length/3-1;E<S;E+=3){const I=E+0,A=E+1,P=E+2;d.push(I,A,A,P,P,I)}}else return;const g=new(Vh(d)?Yh:qh)(d,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Rg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,_){_!==0&&(n.drawElementsInstanced(i,f,r,d*a,_),e.update(f,i,_))}function h(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];e.update(g,i,1)}function u(d,f,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,_);let m=0;for(let T=0;T<_;T++)m+=f[T]*x[T];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pg(n,t,e){const i=new WeakMap,s=new ye;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let w=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*I*4*u),P=new Xh(A,S,I,u);P.type=yn,P.needsUpdate=!0;const U=E*4;for(let M=0;M<u;M++){const N=g[M],V=m[M],G=T[M],W=S*I*4*M;for(let q=0;q<N.count;q++){const X=q*U;f===!0&&(s.fromBufferAttribute(N,q),A[W+X+0]=s.x,A[W+X+1]=s.y,A[W+X+2]=s.z,A[W+X+3]=0),_===!0&&(s.fromBufferAttribute(V,q),A[W+X+4]=s.x,A[W+X+5]=s.y,A[W+X+6]=s.z,A[W+X+7]=0),x===!0&&(s.fromBufferAttribute(G,q),A[W+X+8]=s.x,A[W+X+9]=s.y,A[W+X+10]=s.z,A[W+X+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Ft(S,I)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Dg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class tu extends Oe{constructor(t,e,i,s,r,a,o,l,c,h=us){if(h!==us&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===us&&(i=Ri),i===void 0&&h===xs&&(i=vs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eu=new Oe,uc=new tu(1,1),nu=new Xh,iu=new _f,su=new Zh,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function As(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xa(n,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function kg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;gc.set(i),n.uniformMatrix2fv(this.addr,!1,gc),Te(e,i)}}function Og(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;mc.set(i),n.uniformMatrix3fv(this.addr,!1,mc),Te(e,i)}}function Bg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;pc.set(i),n.uniformMatrix4fv(this.addr,!1,pc),Te(e,i)}}function zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function Yg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uc.compareFunction=Hh,r=uc):r=eu,e.setTexture2D(t||r,s)}function jg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||iu,s)}function Kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||su,s)}function Zg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nu,s)}function Jg(n){switch(n){case 5126:return Ig;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return kg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return $g;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Qg(n,t){n.uniform1fv(this.addr,t)}function t0(n,t){const e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function e0(n,t){const e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function n0(n,t){const e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function i0(n,t){const e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s0(n,t){const e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r0(n,t){const e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a0(n,t){n.uniform1iv(this.addr,t)}function o0(n,t){n.uniform2iv(this.addr,t)}function l0(n,t){n.uniform3iv(this.addr,t)}function c0(n,t){n.uniform4iv(this.addr,t)}function h0(n,t){n.uniform1uiv(this.addr,t)}function u0(n,t){n.uniform2uiv(this.addr,t)}function d0(n,t){n.uniform3uiv(this.addr,t)}function f0(n,t){n.uniform4uiv(this.addr,t)}function p0(n,t,e){const i=this.cache,s=t.length,r=xa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eu,r[a])}function m0(n,t,e){const i=this.cache,s=t.length,r=xa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function g0(n,t,e){const i=this.cache,s=t.length,r=xa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||su,r[a])}function _0(n,t,e){const i=this.cache,s=t.length,r=xa(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function v0(n){switch(n){case 5126:return Qg;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}class x0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}}class y0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v0(e.type)}}class M0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function _c(n,t){n.seq.push(t),n.map[t.id]=t}function S0(n,t,e){const i=n.name,s=i.length;for(Ya.lastIndex=0;;){const r=Ya.exec(i),a=Ya.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_c(e,c===void 0?new x0(o,n,t):new y0(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new M0(o),_c(e,u)),e=u}}}class Kr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);S0(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function vc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const b0=37297;let E0=0;function w0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const xc=new zt;function T0(n){Qt._getMatrix(xc,Qt.workingColorSpace,n);const t=`mat3( ${xc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+w0(n.getShaderSource(t),a)}else return s}function A0(n,t){const e=T0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C0(n,t){let e;switch(t){case Ad:e="Linear";break;case Cd:e="Reinhard";break;case Rd:e="Cineon";break;case Ld:e="ACESFilmic";break;case Dd:e="AgX";break;case Id:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new F;function R0(){Qt.getLuminanceCoefficients(Lr);const n=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function P0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Bs(n){return n!==""}function Mc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(n){return n.replace(I0,N0)}const U0=new Map;function N0(n,t){let e=Vt[t];if(e===void 0){const i=U0.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vo(e)}const F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(n){return n.replace(F0,k0)}function k0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function B0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function G0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ph:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Td:t="ENVMAP_BLENDING_ADD";break}return t}function H0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function V0(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=O0(e),c=B0(e),h=z0(e),u=G0(e),d=H0(e),f=L0(e),_=P0(r),x=s.createProgram();let g,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Bs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(g=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Vt.tonemapping_pars_fragment:"",e.toneMapping!==li?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),R0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Vo(a),a=Mc(a,e),a=Sc(a,e),o=Vo(o),o=Mc(o,e),o=Sc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=T+g+a,S=T+m+o,I=vc(s,s.VERTEX_SHADER,E),A=vc(s,s.FRAGMENT_SHADER,S);s.attachShader(x,I),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(N){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(A).trim();let q=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,A);else{const st=yc(s,I,"vertex"),j=yc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+st+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||W==="")&&(X=!1);X&&(N.diagnostics={runnable:q,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(I),s.deleteShader(A),U=new Kr(s,x),w=D0(s,x)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,b0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}let W0=0;class X0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $0(t),e.set(t,i)),i}}class $0{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}}function q0(n,t,e,i,s,r,a){const o=new fl,l=new X0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,N,V,G){const W=V.fog,q=G.geometry,X=w.isMeshStandardMaterial?V.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),j=st&&st.mapping===ga?st.image.height:null,tt=_[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=_t!==void 0?_t.length:0;let Rt=0;q.morphAttributes.position!==void 0&&(Rt=1),q.morphAttributes.normal!==void 0&&(Rt=2),q.morphAttributes.color!==void 0&&(Rt=3);let te,K,et,vt;if(tt){const Wt=vn[tt];te=Wt.vertexShader,K=Wt.fragmentShader}else te=w.vertexShader,K=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),vt=l.getFragmentShaderID(w);const dt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Pt=G.isInstancedMesh===!0,kt=G.isBatchedMesh===!0,ee=!!w.map,Gt=!!w.matcap,re=!!st,O=!!w.aoMap,Ae=!!w.lightMap,It=!!w.bumpMap,Ot=!!w.normalMap,Mt=!!w.displacementMap,ie=!!w.emissiveMap,z=!!w.metalnessMap,y=!!w.roughnessMap,v=w.anisotropy>0,R=w.clearcoat>0,B=w.dispersion>0,$=w.iridescence>0,H=w.sheen>0,it=w.transmission>0,J=v&&!!w.anisotropyMap,at=R&&!!w.clearcoatMap,Tt=R&&!!w.clearcoatNormalMap,nt=R&&!!w.clearcoatRoughnessMap,ct=$&&!!w.iridescenceMap,bt=$&&!!w.iridescenceThicknessMap,Lt=H&&!!w.sheenColorMap,mt=H&&!!w.sheenRoughnessMap,Ht=!!w.specularMap,Ut=!!w.specularColorMap,Yt=!!w.specularIntensityMap,k=it&&!!w.transmissionMap,lt=it&&!!w.thicknessMap,Y=!!w.gradientMap,Z=!!w.alphaMap,ft=w.alphaTest>0,ut=!!w.alphaHash,Dt=!!w.extensions;let ue=li;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ue=n.toneMapping);const Me={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:K,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:kt,batchingColor:kt&&G._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&G.instanceColor!==null,instancingMorph:Pt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:ee,matcap:Gt,envMap:re,envMapMode:re&&st.mapping,envMapCubeUVHeight:j,aoMap:O,lightMap:Ae,bumpMap:It,normalMap:Ot,displacementMap:d&&Mt,emissiveMap:ie,normalMapObjectSpace:Ot&&w.normalMapType===Od,normalMapTangentSpace:Ot&&w.normalMapType===kd,metalnessMap:z,roughnessMap:y,anisotropy:v,anisotropyMap:J,clearcoat:R,clearcoatMap:at,clearcoatNormalMap:Tt,clearcoatRoughnessMap:nt,dispersion:B,iridescence:$,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:H,sheenColorMap:Lt,sheenRoughnessMap:mt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:Yt,transmission:it,transmissionMap:k,thicknessMap:lt,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Ti&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ft,alphaHash:ut,combine:w.combine,mapUv:ee&&x(w.map.channel),aoMapUv:O&&x(w.aoMap.channel),lightMapUv:Ae&&x(w.lightMap.channel),bumpMapUv:It&&x(w.bumpMap.channel),normalMapUv:Ot&&x(w.normalMap.channel),displacementMapUv:Mt&&x(w.displacementMap.channel),emissiveMapUv:ie&&x(w.emissiveMap.channel),metalnessMapUv:z&&x(w.metalnessMap.channel),roughnessMapUv:y&&x(w.roughnessMap.channel),anisotropyMapUv:J&&x(w.anisotropyMap.channel),clearcoatMapUv:at&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ht&&x(w.specularMap.channel),specularColorMapUv:Ut&&x(w.specularColorMap.channel),specularIntensityMapUv:Yt&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:lt&&x(w.thicknessMap.channel),alphaMapUv:Z&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ot||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(ee||Z),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:ee&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hn,flipSided:w.side===De,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)M.push(N),M.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(T(M,w),E(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function T(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function E(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){const M=_[w.type];let N;if(M){const V=vn[M];N=Rf.clone(V.uniforms)}else N=w.uniforms;return N}function I(w,M){let N;for(let V=0,G=h.length;V<G;V++){const W=h[V];if(W.cacheKey===M){N=W,++N.usedTimes;break}}return N===void 0&&(N=new V0(n,M,w,r),h.push(N)),N}function A(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:I,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:U}}function Y0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function j0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,_,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,d,f,_,x,g){const m=a(u,d,f,_,x,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,_,x,g){const m=a(u,d,f,_,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||j0),i.length>1&&i.sort(d||wc),s.length>1&&s.sort(d||wc)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function K0(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Tc,n.set(i,[a])):s>=r.length?(a=new Tc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function J0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Q0=0;function t_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function e_(n){const t=new Z0,e=J0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new pe,a=new pe;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,_=0,x=0,g=0,m=0,T=0,E=0,S=0,I=0,A=0,P=0;c.sort(t_);for(let w=0,M=c.length;w<M;w++){const N=c[w],V=N.color,G=N.intensity,W=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=V.r*G,u+=V.g*G,d+=V.b*G;else if(N.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(N.sh.coefficients[X],G);P++}else if(N.isDirectionalLight){const X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const st=N.shadow,j=e.get(N);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=N.shadow.matrix,T++}i.directional[f]=X,f++}else if(N.isSpotLight){const X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(V).multiplyScalar(G),X.distance=W,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,i.spot[x]=X;const st=N.shadow;if(N.map&&(i.spotLightMap[I]=N.map,I++,st.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[x]=st.matrix,N.castShadow){const j=e.get(N);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=q,S++}x++}else if(N.isRectAreaLight){const X=t.get(N);X.color.copy(V).multiplyScalar(G),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=X,g++}else if(N.isPointLight){const X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){const st=N.shadow,j=e.get(N);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,j.shadowCameraNear=st.camera.near,j.shadowCameraFar=st.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=q,i.pointShadowMatrix[_]=N.shadow.matrix,E++}i.point[_]=X,_++}else if(N.isHemisphereLight){const X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(G),X.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[m]=X,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const U=i.hash;(U.directionalLength!==f||U.pointLength!==_||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==T||U.numPointShadows!==E||U.numSpotShadows!==S||U.numSpotMaps!==I||U.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,U.directionalLength=f,U.pointLength=_,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=T,U.numPointShadows=E,U.numSpotShadows=S,U.numSpotMaps=I,U.numLightProbes=P,i.version=Q0++)}function l(c,h){let u=0,d=0,f=0,_=0,x=0;const g=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){const E=c[m];if(E.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(E.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(E.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Ac(n){const t=new e_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function n_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ac(n),t.set(s,[o])):r>=a.length?(o=new Ac(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class i_ extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s_ extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function o_(n,t,e){let i=new Jh;const s=new Ft,r=new Ft,a=new ye,o=new i_({depthPacking:Fd}),l=new s_,c={},h=e.maxTextureSize,u={[Vn]:De,[De]:Vn,[hn]:hn},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new _e;_.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xe(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let m=this.type;this.render=function(A,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),V=n.state;V.setBlending(oi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=m!==In&&this.type===In,W=m===In&&this.type!==In;for(let q=0,X=A.length;q<X;q++){const st=A[q],j=st.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const tt=j.getFrameExtents();if(s.multiply(tt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,j.mapSize.y=r.y)),j.map===null||G===!0||W===!0){const gt=this.type!==In?{minFilter:Ke,magFilter:Ke}:{};j.map!==null&&j.map.dispose(),j.map=new hi(s.x,s.y,gt),j.map.texture.name=st.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const _t=j.getViewportCount();for(let gt=0;gt<_t;gt++){const Rt=j.getViewport(gt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),V.viewport(a),j.updateMatrices(st,gt),i=j.getFrustum(),S(P,U,j.camera,st,this.type)}j.isPointLightShadow!==!0&&this.type===In&&T(j,U),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,N)};function T(A,P){const U=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,U,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,U,f,x,null)}function E(A,P,U,w){let M=null;const N=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)M=N;else if(M=U.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const V=M.uuid,G=P.uuid;let W=c[V];W===void 0&&(W={},c[V]=W);let q=W[G];q===void 0&&(q=M.clone(),W[G]=q,P.addEventListener("dispose",I)),M=q}if(M.visible=P.visible,M.wireframe=P.wireframe,w===In?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=n.properties.get(M);V.light=U}return M}function S(A,P,U,w,M){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===In)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const G=t.update(A),W=A.material;if(Array.isArray(W)){const q=G.groups;for(let X=0,st=q.length;X<st;X++){const j=q[X],tt=W[j.materialIndex];if(tt&&tt.visible){const _t=E(A,tt,w,M);A.onBeforeShadow(n,A,P,U,G,_t,j),n.renderBufferDirect(U,null,G,_t,A,j),A.onAfterShadow(n,A,P,U,G,_t,j)}}}else if(W.visible){const q=E(A,W,w,M);A.onBeforeShadow(n,A,P,U,G,q,null),n.renderBufferDirect(U,null,G,q,A,null),A.onAfterShadow(n,A,P,U,G,q,null)}}const V=A.children;for(let G=0,W=V.length;G<W;G++)S(V[G],P,U,w,M)}function I(A){A.target.removeEventListener("dispose",I);for(const U in c){const w=c[U],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const l_={[ao]:oo,[lo]:uo,[co]:fo,[ms]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:ms};function c_(n,t){function e(){let k=!1;const lt=new ye;let Y=null;const Z=new ye(0,0,0,0);return{setMask:function(ft){Y!==ft&&!k&&(n.colorMask(ft,ft,ft,ft),Y=ft)},setLocked:function(ft){k=ft},setClear:function(ft,ut,Dt,ue,Me){Me===!0&&(ft*=ue,ut*=ue,Dt*=ue),lt.set(ft,ut,Dt,ue),Z.equals(lt)===!1&&(n.clearColor(ft,ut,Dt,ue),Z.copy(lt))},reset:function(){k=!1,Y=null,Z.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,Y=null,Z=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const Dt=t.get("EXT_clip_control");lt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const ue=ft;ft=null,this.setClear(ue)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?dt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!k&&(n.depthMask(ut),Y=ut)},setFunc:function(ut){if(lt&&(ut=l_[ut]),Z!==ut){switch(ut){case ao:n.depthFunc(n.NEVER);break;case oo:n.depthFunc(n.ALWAYS);break;case lo:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case co:n.depthFunc(n.EQUAL);break;case ho:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ut}},setLocked:function(ut){k=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),n.clearDepth(ut),ft=ut)},reset:function(){k=!1,Y=null,Z=null,ft=null,lt=!1}}}function s(){let k=!1,lt=null,Y=null,Z=null,ft=null,ut=null,Dt=null,ue=null,Me=null;return{setTest:function(Wt){k||(Wt?dt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Wt){lt!==Wt&&!k&&(n.stencilMask(Wt),lt=Wt)},setFunc:function(Wt,he,Ie){(Y!==Wt||Z!==he||ft!==Ie)&&(n.stencilFunc(Wt,he,Ie),Y=Wt,Z=he,ft=Ie)},setOp:function(Wt,he,Ie){(ut!==Wt||Dt!==he||ue!==Ie)&&(n.stencilOp(Wt,he,Ie),ut=Wt,Dt=he,ue=Ie)},setLocked:function(Wt){k=Wt},setClear:function(Wt){Me!==Wt&&(n.clearStencil(Wt),Me=Wt)},reset:function(){k=!1,lt=null,Y=null,Z=null,ft=null,ut=null,Dt=null,ue=null,Me=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],_=null,x=!1,g=null,m=null,T=null,E=null,S=null,I=null,A=null,P=new Bt(0,0,0),U=0,w=!1,M=null,N=null,V=null,G=null,W=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,st=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=st>=1):j.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=st>=2);let tt=null,_t={};const gt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),te=new ye().fromArray(gt),K=new ye().fromArray(Rt);function et(k,lt,Y,Z){const ft=new Uint8Array(4),ut=n.createTexture();n.bindTexture(k,ut),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<Y;Dt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ut}const vt={};vt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(n.DEPTH_TEST),a.setFunc(ms),It(!1),Ot(Pl),dt(n.CULL_FACE),O(oi);function dt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Et(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Pt(k,lt){return u[k]!==lt?(n.bindFramebuffer(k,lt),u[k]=lt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function kt(k,lt){let Y=f,Z=!1;if(k){Y=d.get(lt),Y===void 0&&(Y=[],d.set(lt,Y));const ft=k.textures;if(Y.length!==ft.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Dt=ft.length;ut<Dt;ut++)Y[ut]=n.COLOR_ATTACHMENT0+ut;Y.length=ft.length,Z=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Z=!0);Z&&n.drawBuffers(Y)}function ee(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const Gt={[Mi]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};Gt[hd]=n.MIN,Gt[ud]=n.MAX;const re={[dd]:n.ZERO,[fd]:n.ONE,[pd]:n.SRC_COLOR,[so]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[gd]:n.DST_ALPHA,[md]:n.ONE_MINUS_SRC_COLOR,[ro]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[_d]:n.ONE_MINUS_DST_ALPHA,[Md]:n.CONSTANT_COLOR,[Sd]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function O(k,lt,Y,Z,ft,ut,Dt,ue,Me,Wt){if(k===oi){x===!0&&(Et(n.BLEND),x=!1);return}if(x===!1&&(dt(n.BLEND),x=!0),k!==od){if(k!==g||Wt!==w){if((m!==Mi||S!==Mi)&&(n.blendEquation(n.FUNC_ADD),m=Mi,S=Mi),Wt)switch(k){case Ti:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ye:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ye:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,E=null,I=null,A=null,P.set(0,0,0),U=0,g=k,w=Wt}return}ft=ft||lt,ut=ut||Y,Dt=Dt||Z,(lt!==m||ft!==S)&&(n.blendEquationSeparate(Gt[lt],Gt[ft]),m=lt,S=ft),(Y!==T||Z!==E||ut!==I||Dt!==A)&&(n.blendFuncSeparate(re[Y],re[Z],re[ut],re[Dt]),T=Y,E=Z,I=ut,A=Dt),(ue.equals(P)===!1||Me!==U)&&(n.blendColor(ue.r,ue.g,ue.b,Me),P.copy(ue),U=Me),g=k,w=!1}function Ae(k,lt){k.side===hn?Et(n.CULL_FACE):dt(n.CULL_FACE);let Y=k.side===De;lt&&(Y=!Y),It(Y),k.blending===Ti&&k.transparent===!1?O(oi):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Z=k.stencilWrite;o.setTest(Z),Z&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ie(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function Ot(k){k!==sd?(dt(n.CULL_FACE),k!==N&&(k===Pl?n.cullFace(n.BACK):k===rd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),N=k}function Mt(k){k!==V&&(X&&n.lineWidth(k),V=k)}function ie(k,lt,Y){k?(dt(n.POLYGON_OFFSET_FILL),(G!==lt||W!==Y)&&(n.polygonOffset(lt,Y),G=lt,W=Y)):Et(n.POLYGON_OFFSET_FILL)}function z(k){k?dt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function y(k){k===void 0&&(k=n.TEXTURE0+q-1),tt!==k&&(n.activeTexture(k),tt=k)}function v(k,lt,Y){Y===void 0&&(tt===null?Y=n.TEXTURE0+q-1:Y=tt);let Z=_t[Y];Z===void 0&&(Z={type:void 0,texture:void 0},_t[Y]=Z),(Z.type!==k||Z.texture!==lt)&&(tt!==Y&&(n.activeTexture(Y),tt=Y),n.bindTexture(k,lt||vt[k]),Z.type=k,Z.texture=lt)}function R(){const k=_t[tt];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function B(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(k){te.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function mt(k){K.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function Ht(k,lt){let Y=c.get(lt);Y===void 0&&(Y=new WeakMap,c.set(lt,Y));let Z=Y.get(k);Z===void 0&&(Z=n.getUniformBlockIndex(lt,k.name),Y.set(k,Z))}function Ut(k,lt){const Z=c.get(lt).get(k);l.get(lt)!==Z&&(n.uniformBlockBinding(lt,Z,k.__bindingPointIndex),l.set(lt,Z))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,_t={},u={},d=new WeakMap,f=[],_=null,x=!1,g=null,m=null,T=null,E=null,S=null,I=null,A=null,P=new Bt(0,0,0),U=0,w=!1,M=null,N=null,V=null,G=null,W=null,te.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Et,bindFramebuffer:Pt,drawBuffers:kt,useProgram:ee,setBlending:O,setMaterial:Ae,setFlipSided:It,setCullFace:Ot,setLineWidth:Mt,setPolygonOffset:ie,setScissorTest:z,activeTexture:y,bindTexture:v,unbindTexture:R,compressedTexImage2D:B,compressedTexImage3D:$,texImage2D:ct,texImage3D:bt,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:Tt,texStorage3D:nt,texSubImage2D:H,texSubImage3D:it,compressedTexSubImage2D:J,compressedTexSubImage3D:at,scissor:Lt,viewport:mt,reset:Yt}}function Cc(n,t,e,i){const s=h_(i);switch(e){case Fh:return n*t;case Oh:return n*t;case Bh:return n*t*2;case ll:return n*t/s.components*s.byteLength;case cl:return n*t/s.components*s.byteLength;case zh:return n*t*2/s.components*s.byteLength;case hl:return n*t*2/s.components*s.byteLength;case kh:return n*t*3/s.components*s.byteLength;case en:return n*t*4/s.components*s.byteLength;case ul:return n*t*4/s.components*s.byteLength;case Xr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(n,16)*Math.max(t,8)/4;case _o:case xo:return Math.max(n,8)*Math.max(t,8)/2;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jr:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gh:case zo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Go:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(n){switch(n){case bn:case Ih:return{byteLength:1,components:1};case Zs:case Uh:case ir:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Ri:case rl:case yn:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function u_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,v){return f?new OffscreenCanvas(y,v):Qs("canvas")}function x(y,v,R){let B=1;const $=z(y);if(($.width>R||$.height>R)&&(B=R/Math.max($.width,$.height)),B<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const H=Math.floor(B*$.width),it=Math.floor(B*$.height);u===void 0&&(u=_(H,it));const J=v?_(H,it):u;return J.width=H,J.height=it,J.getContext("2d").drawImage(y,0,0,H,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+it+")."),J}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function g(y){return y.generateMipmaps}function m(y){n.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(y,v,R,B,$=!1){if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let H=v;if(v===n.RED&&(R===n.FLOAT&&(H=n.R32F),R===n.HALF_FLOAT&&(H=n.R16F),R===n.UNSIGNED_BYTE&&(H=n.R8)),v===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.R8UI),R===n.UNSIGNED_SHORT&&(H=n.R16UI),R===n.UNSIGNED_INT&&(H=n.R32UI),R===n.BYTE&&(H=n.R8I),R===n.SHORT&&(H=n.R16I),R===n.INT&&(H=n.R32I)),v===n.RG&&(R===n.FLOAT&&(H=n.RG32F),R===n.HALF_FLOAT&&(H=n.RG16F),R===n.UNSIGNED_BYTE&&(H=n.RG8)),v===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RG8UI),R===n.UNSIGNED_SHORT&&(H=n.RG16UI),R===n.UNSIGNED_INT&&(H=n.RG32UI),R===n.BYTE&&(H=n.RG8I),R===n.SHORT&&(H=n.RG16I),R===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGB8UI),R===n.UNSIGNED_SHORT&&(H=n.RGB16UI),R===n.UNSIGNED_INT&&(H=n.RGB32UI),R===n.BYTE&&(H=n.RGB8I),R===n.SHORT&&(H=n.RGB16I),R===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),R===n.UNSIGNED_INT&&(H=n.RGBA32UI),R===n.BYTE&&(H=n.RGBA8I),R===n.SHORT&&(H=n.RGBA16I),R===n.INT&&(H=n.RGBA32I)),v===n.RGB&&R===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),v===n.RGBA){const it=$?_a:Qt.getTransfer(B);R===n.FLOAT&&(H=n.RGBA32F),R===n.HALF_FLOAT&&(H=n.RGBA16F),R===n.UNSIGNED_BYTE&&(H=it===de?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function S(y,v){let R;return y?v===null||v===Ri||v===vs?R=n.DEPTH24_STENCIL8:v===yn?R=n.DEPTH32F_STENCIL8:v===Zs&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ri||v===vs?R=n.DEPTH_COMPONENT24:v===yn?R=n.DEPTH_COMPONENT32F:v===Zs&&(R=n.DEPTH_COMPONENT16),R}function I(y,v){return g(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ke&&y.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function A(y){const v=y.target;v.removeEventListener("dispose",A),U(v),v.isVideoTexture&&h.delete(v)}function P(y){const v=y.target;v.removeEventListener("dispose",P),M(v)}function U(y){const v=i.get(y);if(v.__webglInit===void 0)return;const R=y.source,B=d.get(R);if(B){const $=B[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(y),Object.keys(B).length===0&&d.delete(R)}i.remove(y)}function w(y){const v=i.get(y);n.deleteTexture(v.__webglTexture);const R=y.source,B=d.get(R);delete B[v.__cacheKey],a.memory.textures--}function M(y){const v=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(v.__webglFramebuffer[B]))for(let $=0;$<v.__webglFramebuffer[B].length;$++)n.deleteFramebuffer(v.__webglFramebuffer[B][$]);else n.deleteFramebuffer(v.__webglFramebuffer[B]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[B])}else{if(Array.isArray(v.__webglFramebuffer))for(let B=0;B<v.__webglFramebuffer.length;B++)n.deleteFramebuffer(v.__webglFramebuffer[B]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let B=0;B<v.__webglColorRenderbuffer.length;B++)v.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[B]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const R=y.textures;for(let B=0,$=R.length;B<$;B++){const H=i.get(R[B]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(R[B])}i.remove(y)}let N=0;function V(){N=0}function G(){const y=N;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),N+=1,y}function W(y){const v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function q(y,v){const R=i.get(y);if(y.isVideoTexture&&Mt(y),y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){const B=y.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(R,y,v);return}}e.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+v)}function X(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){K(R,y,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+v)}function st(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){K(R,y,v);return}e.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+v)}function j(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){et(R,y,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+v)}const tt={[Ks]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},_t={[Ke]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[Sa]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},gt={[Bd]:n.NEVER,[Xd]:n.ALWAYS,[zd]:n.LESS,[Hh]:n.LEQUAL,[Gd]:n.EQUAL,[Wd]:n.GEQUAL,[Hd]:n.GREATER,[Vd]:n.NOTEQUAL};function Rt(y,v){if(v.type===yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===tn||v.magFilter===Sa||v.magFilter===hr||v.magFilter===bi||v.minFilter===tn||v.minFilter===Sa||v.minFilter===hr||v.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,tt[v.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,tt[v.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,tt[v.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,_t[v.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,_t[v.minFilter]),v.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ke||v.minFilter!==hr&&v.minFilter!==bi||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const R=t.get("EXT_texture_filter_anisotropic");n.texParameterf(y,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function te(y,v){let R=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",A));const B=v.source;let $=d.get(B);$===void 0&&($={},d.set(B,$));const H=W(v);if(H!==y.__cacheKey){$[H]===void 0&&($[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,R=!0),$[H].usedTimes++;const it=$[y.__cacheKey];it!==void 0&&($[y.__cacheKey].usedTimes--,it.usedTimes===0&&w(v)),y.__cacheKey=H,y.__webglTexture=$[H].texture}return R}function K(y,v,R){let B=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(B=n.TEXTURE_3D);const $=te(y,v),H=v.source;e.bindTexture(B,y.__webglTexture,n.TEXTURE0+R);const it=i.get(H);if(H.version!==it.__version||$===!0){e.activeTexture(n.TEXTURE0+R);const J=Qt.getPrimaries(Qt.workingColorSpace),at=v.colorSpace===ii?null:Qt.getPrimaries(v.colorSpace),Tt=v.colorSpace===ii||J===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let nt=x(v.image,!1,s.maxTextureSize);nt=ie(v,nt);const ct=r.convert(v.format,v.colorSpace),bt=r.convert(v.type);let Lt=E(v.internalFormat,ct,bt,v.colorSpace,v.isVideoTexture);Rt(B,v);let mt;const Ht=v.mipmaps,Ut=v.isVideoTexture!==!0,Yt=it.__version===void 0||$===!0,k=H.dataReady,lt=I(v,nt);if(v.isDepthTexture)Lt=S(v.format===xs,v.type),Yt&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,nt.width,nt.height,0,ct,bt,null));else if(v.isDataTexture)if(Ht.length>0){Ut&&Yt&&e.texStorage2D(n.TEXTURE_2D,lt,Lt,Ht[0].width,Ht[0].height);for(let Y=0,Z=Ht.length;Y<Z;Y++)mt=Ht[Y],Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,mt.width,mt.height,ct,bt,mt.data):e.texImage2D(n.TEXTURE_2D,Y,Lt,mt.width,mt.height,0,ct,bt,mt.data);v.generateMipmaps=!1}else Ut?(Yt&&e.texStorage2D(n.TEXTURE_2D,lt,Lt,nt.width,nt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,ct,bt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,nt.width,nt.height,0,ct,bt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ut&&Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Lt,Ht[0].width,Ht[0].height,nt.depth);for(let Y=0,Z=Ht.length;Y<Z;Y++)if(mt=Ht[Y],v.format!==en)if(ct!==null)if(Ut){if(k)if(v.layerUpdates.size>0){const ft=Cc(mt.width,mt.height,v.format,v.type);for(const ut of v.layerUpdates){const Dt=mt.data.subarray(ut*ft/mt.data.BYTES_PER_ELEMENT,(ut+1)*ft/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ut,mt.width,mt.height,1,ct,Dt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,mt.width,mt.height,nt.depth,ct,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Lt,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,mt.width,mt.height,nt.depth,ct,bt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Lt,mt.width,mt.height,nt.depth,0,ct,bt,mt.data)}else{Ut&&Yt&&e.texStorage2D(n.TEXTURE_2D,lt,Lt,Ht[0].width,Ht[0].height);for(let Y=0,Z=Ht.length;Y<Z;Y++)mt=Ht[Y],v.format!==en?ct!==null?Ut?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,mt.width,mt.height,ct,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Lt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,mt.width,mt.height,ct,bt,mt.data):e.texImage2D(n.TEXTURE_2D,Y,Lt,mt.width,mt.height,0,ct,bt,mt.data)}else if(v.isDataArrayTexture)if(Ut){if(Yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Lt,nt.width,nt.height,nt.depth),k)if(v.layerUpdates.size>0){const Y=Cc(nt.width,nt.height,v.format,v.type);for(const Z of v.layerUpdates){const ft=nt.data.subarray(Z*Y/nt.data.BYTES_PER_ELEMENT,(Z+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,ct,bt,ft)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ct,bt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,ct,bt,nt.data);else if(v.isData3DTexture)Ut?(Yt&&e.texStorage3D(n.TEXTURE_3D,lt,Lt,nt.width,nt.height,nt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ct,bt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,ct,bt,nt.data);else if(v.isFramebufferTexture){if(Yt)if(Ut)e.texStorage2D(n.TEXTURE_2D,lt,Lt,nt.width,nt.height);else{let Y=nt.width,Z=nt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Lt,Y,Z,0,ct,bt,null),Y>>=1,Z>>=1}}else if(Ht.length>0){if(Ut&&Yt){const Y=z(Ht[0]);e.texStorage2D(n.TEXTURE_2D,lt,Lt,Y.width,Y.height)}for(let Y=0,Z=Ht.length;Y<Z;Y++)mt=Ht[Y],Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ct,bt,mt):e.texImage2D(n.TEXTURE_2D,Y,Lt,ct,bt,mt);v.generateMipmaps=!1}else if(Ut){if(Yt){const Y=z(nt);e.texStorage2D(n.TEXTURE_2D,lt,Lt,Y.width,Y.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,bt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,ct,bt,nt);g(v)&&m(B),it.__version=H.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function et(y,v,R){if(v.image.length!==6)return;const B=te(y,v),$=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+R);const H=i.get($);if($.version!==H.__version||B===!0){e.activeTexture(n.TEXTURE0+R);const it=Qt.getPrimaries(Qt.workingColorSpace),J=v.colorSpace===ii?null:Qt.getPrimaries(v.colorSpace),at=v.colorSpace===ii||it===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,ct=[];for(let Z=0;Z<6;Z++)!Tt&&!nt?ct[Z]=x(v.image[Z],!0,s.maxCubemapSize):ct[Z]=nt?v.image[Z].image:v.image[Z],ct[Z]=ie(v,ct[Z]);const bt=ct[0],Lt=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),Ht=E(v.internalFormat,Lt,mt,v.colorSpace),Ut=v.isVideoTexture!==!0,Yt=H.__version===void 0||B===!0,k=$.dataReady;let lt=I(v,bt);Rt(n.TEXTURE_CUBE_MAP,v);let Y;if(Tt){Ut&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ht,bt.width,bt.height);for(let Z=0;Z<6;Z++){Y=ct[Z].mipmaps;for(let ft=0;ft<Y.length;ft++){const ut=Y[ft];v.format!==en?Lt!==null?Ut?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,Ht,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,ut.width,ut.height,Lt,mt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,Ht,ut.width,ut.height,0,Lt,mt,ut.data)}}}else{if(Y=v.mipmaps,Ut&&Yt){Y.length>0&&lt++;const Z=z(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ht,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ct[Z].width,ct[Z].height,Lt,mt,ct[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,ct[Z].width,ct[Z].height,0,Lt,mt,ct[Z].data);for(let ft=0;ft<Y.length;ft++){const Dt=Y[ft].image[Z].image;Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Dt.width,Dt.height,Lt,mt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,Ht,Dt.width,Dt.height,0,Lt,mt,Dt.data)}}else{Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Lt,mt,ct[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,Lt,mt,ct[Z]);for(let ft=0;ft<Y.length;ft++){const ut=Y[ft];Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Lt,mt,ut.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,Ht,Lt,mt,ut.image[Z])}}}g(v)&&m(n.TEXTURE_CUBE_MAP),H.__version=$.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function vt(y,v,R,B,$,H){const it=r.convert(R.format,R.colorSpace),J=r.convert(R.type),at=E(R.internalFormat,it,J,R.colorSpace),Tt=i.get(v),nt=i.get(R);if(nt.__renderTarget=v,!Tt.__hasExternalTextures){const ct=Math.max(1,v.width>>H),bt=Math.max(1,v.height>>H);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,H,at,ct,bt,v.depth,0,it,J,null):e.texImage2D($,H,at,ct,bt,0,it,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,y),Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,$,nt.__webglTexture,0,It(v)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,$,nt.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(y,v,R){if(n.bindRenderbuffer(n.RENDERBUFFER,y),v.depthBuffer){const B=v.depthTexture,$=B&&B.isDepthTexture?B.type:null,H=S(v.stencilBuffer,$),it=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=It(v);Ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,H,v.width,v.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,y)}else{const B=v.textures;for(let $=0;$<B.length;$++){const H=B[$],it=r.convert(H.format,H.colorSpace),J=r.convert(H.type),at=E(H.internalFormat,it,J,H.colorSpace),Tt=It(v);R&&Ot(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,at,v.width,v.height):Ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,at,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,at,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=i.get(v.depthTexture);B.__renderTarget=v,(!B.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const $=B.__webglTexture,H=It(v);if(v.depthTexture.format===us)Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(v.depthTexture.format===xs)Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Pt(y){const v=i.get(y),R=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){const B=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),B){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,B.removeEventListener("dispose",$)};B.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=B}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Et(v.__webglFramebuffer,y)}else if(R){v.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[B]),v.__webglDepthbuffer[B]===void 0)v.__webglDepthbuffer[B]=n.createRenderbuffer(),dt(v.__webglDepthbuffer[B],y,!1);else{const $=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,H)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),dt(v.__webglDepthbuffer,y,!1);else{const B=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(y,v,R){const B=i.get(y);v!==void 0&&vt(B.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&Pt(y)}function ee(y){const v=y.texture,R=i.get(y),B=i.get(v);y.addEventListener("dispose",P);const $=y.textures,H=y.isWebGLCubeRenderTarget===!0,it=$.length>1;if(it||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=v.version,a.memory.textures++),H){R.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer[J]=[];for(let at=0;at<v.mipmaps.length;at++)R.__webglFramebuffer[J][at]=n.createFramebuffer()}else R.__webglFramebuffer[J]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)R.__webglFramebuffer[J]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(it)for(let J=0,at=$.length;J<at;J++){const Tt=i.get($[J]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(y.samples>0&&Ot(y)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){const at=$[J];R.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[J]);const Tt=r.convert(at.format,at.colorSpace),nt=r.convert(at.type),ct=E(at.internalFormat,Tt,nt,at.colorSpace,y.isXRRenderTarget===!0),bt=It(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,ct,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,R.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(R.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)vt(R.__webglFramebuffer[J][at],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,at);else vt(R.__webglFramebuffer[J],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(v)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let J=0,at=$.length;J<at;J++){const Tt=$[J],nt=i.get(Tt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Rt(n.TEXTURE_2D,Tt),vt(R.__webglFramebuffer,y,Tt,n.COLOR_ATTACHMENT0+J,n.TEXTURE_2D,0),g(Tt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(J=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,B.__webglTexture),Rt(J,v),v.mipmaps&&v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)vt(R.__webglFramebuffer[at],y,v,n.COLOR_ATTACHMENT0,J,at);else vt(R.__webglFramebuffer,y,v,n.COLOR_ATTACHMENT0,J,0);g(v)&&m(J),e.unbindTexture()}y.depthBuffer&&Pt(y)}function Gt(y){const v=y.textures;for(let R=0,B=v.length;R<B;R++){const $=v[R];if(g($)){const H=T(y),it=i.get($).__webglTexture;e.bindTexture(H,it),m(H),e.unbindTexture()}}}const re=[],O=[];function Ae(y){if(y.samples>0){if(Ot(y)===!1){const v=y.textures,R=y.width,B=y.height;let $=n.COLOR_BUFFER_BIT;const H=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(y),J=v.length>1;if(J)for(let at=0;at<v.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let at=0;at<v.length;at++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[at]);const Tt=i.get(v[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,R,B,0,0,R,B,$,n.NEAREST),l===!0&&(re.length=0,O.length=0,re.push(n.COLOR_ATTACHMENT0+at),y.depthBuffer&&y.resolveDepthBuffer===!1&&(re.push(H),O.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<v.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,it.__webglColorRenderbuffer[at]);const Tt=i.get(v[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const v=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function It(y){return Math.min(s.maxSamples,y.samples)}function Ot(y){const v=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(y){const v=a.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function ie(y,v){const R=y.colorSpace,B=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||R!==Es&&R!==ii&&(Qt.getTransfer(R)===de?(B!==en||$!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),v}function z(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=j,this.rebindTextures=kt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ot}function d_(n,t){function e(i,s=ii){let r;const a=Qt.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Zs)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===kh)return n.RGB;if(i===en)return n.RGBA;if(i===Oh)return n.LUMINANCE;if(i===Bh)return n.LUMINANCE_ALPHA;if(i===us)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===zh)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===Xr||i===$r||i===qr||i===Yr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===vo||i===xo||i===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===So||i===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mo||i===So)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eo||i===wo||i===To||i===Ao||i===Co||i===Ro||i===Lo||i===Po||i===Do||i===Io||i===Uo||i===No||i===Fo||i===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Io)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===Oo||i===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===zo||i===Go||i===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class f_ extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ei extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p_={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Oe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ee({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends Ii{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null;const x=new __,g=e.getContextAttributes();let m=null,T=null;const E=[],S=[],I=new Ft;let A=null;const P=new Qe;P.viewport=new ye;const U=new Qe;U.viewport=new ye;const w=[P,U],M=new f_;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=E[K];return et===void 0&&(et=new ja,E[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=E[K];return et===void 0&&(et=new ja,E[K]=et),et.getGripSpace()},this.getHand=function(K){let et=E[K];return et===void 0&&(et=new ja,E[K]=et),et.getHandSpace()};function G(K){const et=S.indexOf(K.inputSource);if(et===-1)return;const vt=E[et];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let K=0;K<E.length;K++){const et=S[K];et!==null&&(S[K]=null,E[K].disconnect(et))}N=null,V=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,T=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new hi(f.framebufferWidth,f.framebufferHeight,{format:en,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,vt=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?xs:us,vt=g.stencil?vs:Ri);const Et={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new hi(d.textureWidth,d.textureHeight,{format:en,type:bn,depthTexture:new tu(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(K){for(let et=0;et<K.removed.length;et++){const vt=K.removed[et],dt=S.indexOf(vt);dt>=0&&(S[dt]=null,E[dt].disconnect(vt))}for(let et=0;et<K.added.length;et++){const vt=K.added[et];let dt=S.indexOf(vt);if(dt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=S.length){S.push(vt),dt=Pt;break}else if(S[Pt]===null){S[Pt]=vt,dt=Pt;break}if(dt===-1)break}const Et=E[dt];Et&&Et.connect(vt)}}const X=new F,st=new F;function j(K,et,vt){X.setFromMatrixPosition(et.matrixWorld),st.setFromMatrixPosition(vt.matrixWorld);const dt=X.distanceTo(st),Et=et.projectionMatrix.elements,Pt=vt.projectionMatrix.elements,kt=Et[14]/(Et[10]-1),ee=Et[14]/(Et[10]+1),Gt=(Et[9]+1)/Et[5],re=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],Ae=(Pt[8]+1)/Pt[0],It=kt*O,Ot=kt*Ae,Mt=dt/(-O+Ae),ie=Mt*-O;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ie),K.translateZ(Mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const z=kt+Mt,y=ee+Mt,v=It-ie,R=Ot+(dt-ie),B=Gt*ee/y*z,$=re*ee/y*z;K.projectionMatrix.makePerspective(v,R,B,$,z,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function tt(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,vt=K.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),M.near=U.near=P.near=et,M.far=U.far=P.far=vt,(N!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,V=M.far),P.layers.mask=K.layers.mask|2,U.layers.mask=K.layers.mask|4,M.layers.mask=P.layers.mask|U.layers.mask;const dt=K.parent,Et=M.cameras;tt(M,dt);for(let Pt=0;Pt<Et.length;Pt++)tt(Et[Pt],dt);Et.length===2?j(M,P,U):M.projectionMatrix.copy(P.projectionMatrix),_t(K,M,dt)};function _t(K,et,vt){vt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let gt=null;function Rt(K,et){if(h=et.getViewerPose(c||a),_=et,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let dt=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let Pt=0;Pt<vt.length;Pt++){const kt=vt[Pt];let ee=null;if(f!==null)ee=f.getViewport(kt);else{const re=u.getViewSubImage(d,kt);ee=re.viewport,Pt===0&&(t.setRenderTargetTextures(T,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(T))}let Gt=w[Pt];Gt===void 0&&(Gt=new Qe,Gt.layers.enable(Pt),Gt.viewport=new ye,w[Pt]=Gt),Gt.matrix.fromArray(kt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(kt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ee.x,ee.y,ee.width,ee.height),Pt===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(Gt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Pt=u.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,s.renderState)}}for(let vt=0;vt<E.length;vt++){const dt=S[vt],Et=E[vt];dt!==null&&Et!==void 0&&Et.update(dt,et,c||a)}gt&&gt(K,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),_=null}const te=new Qh;te.setAnimationLoop(Rt),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}}const vi=new Wn,x_=new pe;function y_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,jh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,E,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===De&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===De&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const T=t.get(m),E=T.envMap,S=T.envMapRotation;E&&(g.envMap.value=E,vi.copy(S),vi.x*=-1,vi.y*=-1,vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),g.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(vi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===De&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const T=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const S=E.program;i.uniformBlockBinding(T,S)}function c(T,E){let S=s[T.id];S===void 0&&(_(T),S=h(T),s[T.id]=S,T.addEventListener("dispose",g));const I=E.program;i.updateUBOMapping(T,I);const A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){const E=u();T.__bindingPointIndex=E;const S=n.createBuffer(),I=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const E=s[T.id],S=T.uniforms,I=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,P=S.length;A<P;A++){const U=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,M=U.length;w<M;w++){const N=U[w];if(f(N,A,w,I)===!0){const V=N.__offset,G=Array.isArray(N.value)?N.value:[N.value];let W=0;for(let q=0;q<G.length;q++){const X=G[q],st=x(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,V+W,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,W),W+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,E,S,I){const A=T.value,P=E+"_"+S;if(I[P]===void 0)return typeof A=="number"||typeof A=="boolean"?I[P]=A:I[P]=A.clone(),!0;{const U=I[P];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return I[P]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function _(T){const E=T.uniforms;let S=0;const I=16;for(let P=0,U=E.length;P<U;P++){const w=Array.isArray(E[P])?E[P]:[E[P]];for(let M=0,N=w.length;M<N;M++){const V=w[M],G=Array.isArray(V.value)?V.value:[V.value];for(let W=0,q=G.length;W<q;W++){const X=G[W],st=x(X),j=S%I,tt=j%st.boundary,_t=j+tt;S+=tt,_t!==0&&I-_t<st.storage&&(S+=I-_t),V.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=st.storage}}}const A=S%I;return A>0&&(S+=I-A),T.__size=S,T.__cache={},this}function x(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function g(T){const E=T.target;E.removeEventListener("dispose",g);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class S_{constructor(t={}){const{canvas:e=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=li,this.toneMappingExposure=1;const S=this;let I=!1,A=0,P=0,U=null,w=-1,M=null;const N=new ye,V=new ye;let G=null;const W=new Bt(0);let q=0,X=e.width,st=e.height,j=1,tt=null,_t=null;const gt=new ye(0,0,X,st),Rt=new ye(0,0,X,st);let te=!1;const K=new Jh;let et=!1,vt=!1;const dt=new pe,Et=new pe,Pt=new F,kt=new ye,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function re(){return U===null?j:1}let O=i;function Ae(p,b){return e.getContext(p,b)}try{const p={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){const b="webgl2";if(O=Ae(b,p),O===null)throw Ae(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(p){throw console.error("THREE.WebGLRenderer: "+p.message),p}let It,Ot,Mt,ie,z,y,v,R,B,$,H,it,J,at,Tt,nt,ct,bt,Lt,mt,Ht,Ut,Yt,k;function lt(){It=new Ag(O),It.init(),Ut=new d_(O,It),Ot=new yg(O,It,t,Ut),Mt=new c_(O,It),Ot.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),ie=new Lg(O),z=new Y0,y=new u_(O,It,Mt,z,Ot,Ut,ie),v=new Sg(S),R=new Tg(S),B=new Ff(O),Yt=new vg(O,B),$=new Cg(O,B,ie,Yt),H=new Dg(O,$,B,ie),Lt=new Pg(O,Ot,y),nt=new Mg(z),it=new q0(S,v,R,It,Ot,Yt,nt),J=new y_(S,z),at=new K0,Tt=new n_(It),bt=new _g(S,v,R,Mt,H,f,l),ct=new o_(S,H,Ot),k=new M_(O,ie,Ot,Mt),mt=new xg(O,It,ie),Ht=new Rg(O,It,ie),ie.programs=it.programs,S.capabilities=Ot,S.extensions=It,S.properties=z,S.renderLists=at,S.shadowMap=ct,S.state=Mt,S.info=ie}lt();const Y=new v_(S,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const p=It.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){const p=It.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(p){p!==void 0&&(j=p,this.setSize(X,st,!1))},this.getSize=function(p){return p.set(X,st)},this.setSize=function(p,b,C=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=p,st=b,e.width=Math.floor(p*j),e.height=Math.floor(b*j),C===!0&&(e.style.width=p+"px",e.style.height=b+"px"),this.setViewport(0,0,p,b)},this.getDrawingBufferSize=function(p){return p.set(X*j,st*j).floor()},this.setDrawingBufferSize=function(p,b,C){X=p,st=b,j=C,e.width=Math.floor(p*C),e.height=Math.floor(b*C),this.setViewport(0,0,p,b)},this.getCurrentViewport=function(p){return p.copy(N)},this.getViewport=function(p){return p.copy(gt)},this.setViewport=function(p,b,C,D){p.isVector4?gt.set(p.x,p.y,p.z,p.w):gt.set(p,b,C,D),Mt.viewport(N.copy(gt).multiplyScalar(j).round())},this.getScissor=function(p){return p.copy(Rt)},this.setScissor=function(p,b,C,D){p.isVector4?Rt.set(p.x,p.y,p.z,p.w):Rt.set(p,b,C,D),Mt.scissor(V.copy(Rt).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(p){Mt.setScissorTest(te=p)},this.setOpaqueSort=function(p){tt=p},this.setTransparentSort=function(p){_t=p},this.getClearColor=function(p){return p.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(p=!0,b=!0,C=!0){let D=0;if(p){let L=!1;if(U!==null){const Q=U.texture.format;L=Q===ul||Q===hl||Q===cl}if(L){const Q=U.texture.type,ot=Q===bn||Q===Ri||Q===Zs||Q===vs||Q===al||Q===ol,xt=bt.getClearColor(),ht=bt.getClearAlpha(),Ct=xt.r,Nt=xt.g,yt=xt.b;ot?(_[0]=Ct,_[1]=Nt,_[2]=yt,_[3]=ht,O.clearBufferuiv(O.COLOR,0,_)):(x[0]=Ct,x[1]=Nt,x[2]=yt,x[3]=ht,O.clearBufferiv(O.COLOR,0,x))}else D|=O.COLOR_BUFFER_BIT}b&&(D|=O.DEPTH_BUFFER_BIT),C&&(D|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),at.dispose(),Tt.dispose(),z.dispose(),v.dispose(),R.dispose(),H.dispose(),Yt.dispose(),k.dispose(),it.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ve),Y.removeEventListener("sessionend",$t),ae.stop()};function Z(p){p.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const p=ie.autoReset,b=ct.enabled,C=ct.autoUpdate,D=ct.needsUpdate,L=ct.type;lt(),ie.autoReset=p,ct.enabled=b,ct.autoUpdate=C,ct.needsUpdate=D,ct.type=L}function ut(p){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Dt(p){const b=p.target;b.removeEventListener("dispose",Dt),ue(b)}function ue(p){Me(p),z.remove(p)}function Me(p){const b=z.get(p).programs;b!==void 0&&(b.forEach(function(C){it.releaseProgram(C)}),p.isShaderMaterial&&it.releaseShaderCache(p))}this.renderBufferDirect=function(p,b,C,D,L,Q){b===null&&(b=ee);const ot=L.isMesh&&L.matrixWorld.determinant()<0,xt=or(p,b,C,D,L);Mt.setMaterial(D,ot);let ht=C.index,Ct=1;if(D.wireframe===!0){if(ht=$.getWireframeAttribute(C),ht===void 0)return;Ct=2}const Nt=C.drawRange,yt=C.attributes.position;let jt=Nt.start*Ct,At=(Nt.start+Nt.count)*Ct;Q!==null&&(jt=Math.max(jt,Q.start*Ct),At=Math.min(At,(Q.start+Q.count)*Ct)),ht!==null?(jt=Math.max(jt,0),At=Math.min(At,ht.count)):yt!=null&&(jt=Math.max(jt,0),At=Math.min(At,yt.count));const Jt=At-jt;if(Jt<0||Jt===1/0)return;Yt.setup(L,D,xt,C,ht);let Ue,ne=mt;if(ht!==null&&(Ue=B.get(ht),ne=Ht,ne.setIndex(Ue)),L.isMesh)D.wireframe===!0?(Mt.setLineWidth(D.wireframeLinewidth*re()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(L.isLine){let St=D.linewidth;St===void 0&&(St=1),Mt.setLineWidth(St*re()),L.isLineSegments?ne.setMode(O.LINES):L.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else L.isPoints?ne.setMode(O.POINTS):L.isSprite&&ne.setMode(O.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ne.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ne.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const St=L._multiDrawStarts,rn=L._multiDrawCounts,oe=L._multiDrawCount,an=ht?B.get(ht).bytesPerElement:1,Fi=z.get(D).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)Fi.setValue(O,"_gl_DrawID",Xe),ne.render(St[Xe]/an,rn[Xe])}else if(L.isInstancedMesh)ne.renderInstances(jt,Jt,L.count);else if(C.isInstancedBufferGeometry){const St=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,rn=Math.min(C.instanceCount,St);ne.renderInstances(jt,Jt,rn)}else ne.render(jt,Jt)};function Wt(p,b,C){p.transparent===!0&&p.side===hn&&p.forceSinglePass===!1?(p.side=De,p.needsUpdate=!0,pn(p,b,C),p.side=Vn,p.needsUpdate=!0,pn(p,b,C),p.side=hn):pn(p,b,C)}this.compile=function(p,b,C=null){C===null&&(C=p),m=Tt.get(C),m.init(b),E.push(m),C.traverseVisible(function(L){L.isLight&&L.layers.test(b.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),p!==C&&p.traverseVisible(function(L){L.isLight&&L.layers.test(b.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();const D=new Set;return p.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const Q=L.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){const xt=Q[ot];Wt(xt,C,L),D.add(xt)}else Wt(Q,C,L),D.add(Q)}),E.pop(),m=null,D},this.compileAsync=function(p,b,C=null){const D=this.compile(p,b,C);return new Promise(L=>{function Q(){if(D.forEach(function(ot){z.get(ot).currentProgram.isReady()&&D.delete(ot)}),D.size===0){L(p);return}setTimeout(Q,10)}It.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let he=null;function Ie(p){he&&he(p)}function ve(){ae.stop()}function $t(){ae.start()}const ae=new Qh;ae.setAnimationLoop(Ie),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(p){he=p,Y.setAnimationLoop(p),p===null?ae.stop():ae.start()},Y.addEventListener("sessionstart",ve),Y.addEventListener("sessionend",$t),this.render=function(p,b){if(b!==void 0&&b.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(b),b=Y.getCamera()),p.isScene===!0&&p.onBeforeRender(S,p,b,U),m=Tt.get(p,E.length),m.init(b),E.push(m),Et.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),K.setFromProjectionMatrix(Et),vt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,vt),g=at.get(p,T.length),g.init(),T.push(g),Y.enabled===!0&&Y.isPresenting===!0){const Q=S.xr.getDepthSensingMesh();Q!==null&&En(Q,b,-1/0,S.sortObjects)}En(p,b,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(tt,_t),Gt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Gt&&bt.addToRenderList(g,p),this.info.render.frame++,et===!0&&nt.beginShadows();const C=m.state.shadowsArray;ct.render(C,p,b),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const D=g.opaque,L=g.transmissive;if(m.setupLights(),b.isArrayCamera){const Q=b.cameras;if(L.length>0)for(let ot=0,xt=Q.length;ot<xt;ot++){const ht=Q[ot];nn(D,L,p,ht)}Gt&&bt.render(p);for(let ot=0,xt=Q.length;ot<xt;ot++){const ht=Q[ot];wn(g,p,ht,ht.viewport)}}else L.length>0&&nn(D,L,p,b),Gt&&bt.render(p),wn(g,p,b);U!==null&&(y.updateMultisampleRenderTarget(U),y.updateRenderTargetMipmap(U)),p.isScene===!0&&p.onAfterRender(S,p,b),Yt.resetDefaultState(),w=-1,M=null,E.pop(),E.length>0?(m=E[E.length-1],et===!0&&nt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function En(p,b,C,D){if(p.visible===!1)return;if(p.layers.test(b.layers)){if(p.isGroup)C=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(b);else if(p.isLight)m.pushLight(p),p.castShadow&&m.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||K.intersectsSprite(p)){D&&kt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(Et);const ot=H.update(p),xt=p.material;xt.visible&&g.push(p,ot,xt,C,kt.z,null)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||K.intersectsObject(p))){const ot=H.update(p),xt=p.material;if(D&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),kt.copy(p.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),kt.copy(ot.boundingSphere.center)),kt.applyMatrix4(p.matrixWorld).applyMatrix4(Et)),Array.isArray(xt)){const ht=ot.groups;for(let Ct=0,Nt=ht.length;Ct<Nt;Ct++){const yt=ht[Ct],jt=xt[yt.materialIndex];jt&&jt.visible&&g.push(p,ot,jt,C,kt.z,yt)}}else xt.visible&&g.push(p,ot,xt,C,kt.z,null)}}const Q=p.children;for(let ot=0,xt=Q.length;ot<xt;ot++)En(Q[ot],b,C,D)}function wn(p,b,C,D){const L=p.opaque,Q=p.transmissive,ot=p.transparent;m.setupLightsView(C),et===!0&&nt.setGlobalState(S.clippingPlanes,C),D&&Mt.viewport(N.copy(D)),L.length>0&&Tn(L,b,C),Q.length>0&&Tn(Q,b,C),ot.length>0&&Tn(ot,b,C),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function nn(p,b,C,D){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[D.id]===void 0&&(m.state.transmissionRenderTarget[D.id]=new hi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?ir:bn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const Q=m.state.transmissionRenderTarget[D.id],ot=D.viewport||N;Q.setSize(ot.z,ot.w);const xt=S.getRenderTarget();S.setRenderTarget(Q),S.getClearColor(W),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Gt&&bt.render(C);const ht=S.toneMapping;S.toneMapping=li;const Ct=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),m.setupLightsView(D),et===!0&&nt.setGlobalState(S.clippingPlanes,D),Tn(p,C,D),y.updateMultisampleRenderTarget(Q),y.updateRenderTargetMipmap(Q),It.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let yt=0,jt=b.length;yt<jt;yt++){const At=b[yt],Jt=At.object,Ue=At.geometry,ne=At.material,St=At.group;if(ne.side===hn&&Jt.layers.test(D.layers)){const rn=ne.side;ne.side=De,ne.needsUpdate=!0,di(Jt,C,D,Ue,ne,St),ne.side=rn,ne.needsUpdate=!0,Nt=!0}}Nt===!0&&(y.updateMultisampleRenderTarget(Q),y.updateRenderTargetMipmap(Q))}S.setRenderTarget(xt),S.setClearColor(W,q),Ct!==void 0&&(D.viewport=Ct),S.toneMapping=ht}function Tn(p,b,C){const D=b.isScene===!0?b.overrideMaterial:null;for(let L=0,Q=p.length;L<Q;L++){const ot=p[L],xt=ot.object,ht=ot.geometry,Ct=D===null?ot.material:D,Nt=ot.group;xt.layers.test(C.layers)&&di(xt,b,C,ht,Ct,Nt)}}function di(p,b,C,D,L,Q){p.onBeforeRender(S,b,C,D,L,Q),p.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),L.onBeforeRender(S,b,C,D,p,Q),L.transparent===!0&&L.side===hn&&L.forceSinglePass===!1?(L.side=De,L.needsUpdate=!0,S.renderBufferDirect(C,b,D,L,p,Q),L.side=Vn,L.needsUpdate=!0,S.renderBufferDirect(C,b,D,L,p,Q),L.side=hn):S.renderBufferDirect(C,b,D,L,p,Q),p.onAfterRender(S,b,C,D,L,Q)}function pn(p,b,C){b.isScene!==!0&&(b=ee);const D=z.get(p),L=m.state.lights,Q=m.state.shadowsArray,ot=L.state.version,xt=it.getParameters(p,L.state,Q,b,C),ht=it.getProgramCacheKey(xt);let Ct=D.programs;D.environment=p.isMeshStandardMaterial?b.environment:null,D.fog=b.fog,D.envMap=(p.isMeshStandardMaterial?R:v).get(p.envMap||D.environment),D.envMapRotation=D.environment!==null&&p.envMap===null?b.environmentRotation:p.envMapRotation,Ct===void 0&&(p.addEventListener("dispose",Dt),Ct=new Map,D.programs=Ct);let Nt=Ct.get(ht);if(Nt!==void 0){if(D.currentProgram===Nt&&D.lightsStateVersion===ot)return An(p,xt),Nt}else xt.uniforms=it.getUniforms(p),p.onBeforeCompile(xt,S),Nt=it.acquireProgram(xt,ht),Ct.set(ht,Nt),D.uniforms=xt.uniforms;const yt=D.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(yt.clippingPlanes=nt.uniform),An(p,xt),D.needsLights=cr(p),D.lightsStateVersion=ot,D.needsLights&&(yt.ambientLightColor.value=L.state.ambient,yt.lightProbe.value=L.state.probe,yt.directionalLights.value=L.state.directional,yt.directionalLightShadows.value=L.state.directionalShadow,yt.spotLights.value=L.state.spot,yt.spotLightShadows.value=L.state.spotShadow,yt.rectAreaLights.value=L.state.rectArea,yt.ltc_1.value=L.state.rectAreaLTC1,yt.ltc_2.value=L.state.rectAreaLTC2,yt.pointLights.value=L.state.point,yt.pointLightShadows.value=L.state.pointShadow,yt.hemisphereLights.value=L.state.hemi,yt.directionalShadowMap.value=L.state.directionalShadowMap,yt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,yt.spotShadowMap.value=L.state.spotShadowMap,yt.spotLightMatrix.value=L.state.spotLightMatrix,yt.spotLightMap.value=L.state.spotLightMap,yt.pointShadowMap.value=L.state.pointShadowMap,yt.pointShadowMatrix.value=L.state.pointShadowMatrix),D.currentProgram=Nt,D.uniformsList=null,Nt}function sn(p){if(p.uniformsList===null){const b=p.currentProgram.getUniforms();p.uniformsList=Kr.seqWithValue(b.seq,p.uniforms)}return p.uniformsList}function An(p,b){const C=z.get(p);C.outputColorSpace=b.outputColorSpace,C.batching=b.batching,C.batchingColor=b.batchingColor,C.instancing=b.instancing,C.instancingColor=b.instancingColor,C.instancingMorph=b.instancingMorph,C.skinning=b.skinning,C.morphTargets=b.morphTargets,C.morphNormals=b.morphNormals,C.morphColors=b.morphColors,C.morphTargetsCount=b.morphTargetsCount,C.numClippingPlanes=b.numClippingPlanes,C.numIntersection=b.numClipIntersection,C.vertexAlphas=b.vertexAlphas,C.vertexTangents=b.vertexTangents,C.toneMapping=b.toneMapping}function or(p,b,C,D,L){b.isScene!==!0&&(b=ee),y.resetTextureUnits();const Q=b.fog,ot=D.isMeshStandardMaterial?b.environment:null,xt=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Es,ht=(D.isMeshStandardMaterial?R:v).get(D.envMap||ot),Ct=D.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,Nt=!!C.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),yt=!!C.morphAttributes.position,jt=!!C.morphAttributes.normal,At=!!C.morphAttributes.color;let Jt=li;D.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Jt=S.toneMapping);const Ue=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ne=Ue!==void 0?Ue.length:0,St=z.get(D),rn=m.state.lights;if(et===!0&&(vt===!0||p!==M)){const Ze=p===M&&D.id===w;nt.setState(D,p,Ze)}let oe=!1;D.version===St.__version?(St.needsLights&&St.lightsStateVersion!==rn.state.version||St.outputColorSpace!==xt||L.isBatchedMesh&&St.batching===!1||!L.isBatchedMesh&&St.batching===!0||L.isBatchedMesh&&St.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&St.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&St.instancing===!1||!L.isInstancedMesh&&St.instancing===!0||L.isSkinnedMesh&&St.skinning===!1||!L.isSkinnedMesh&&St.skinning===!0||L.isInstancedMesh&&St.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&St.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&St.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&St.instancingMorph===!1&&L.morphTexture!==null||St.envMap!==ht||D.fog===!0&&St.fog!==Q||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==nt.numPlanes||St.numIntersection!==nt.numIntersection)||St.vertexAlphas!==Ct||St.vertexTangents!==Nt||St.morphTargets!==yt||St.morphNormals!==jt||St.morphColors!==At||St.toneMapping!==Jt||St.morphTargetsCount!==ne)&&(oe=!0):(oe=!0,St.__version=D.version);let an=St.currentProgram;oe===!0&&(an=pn(D,b,L));let Fi=!1,Xe=!1,Rs=!1;const me=an.getUniforms(),mn=St.uniforms;if(Mt.useProgram(an.program)&&(Fi=!0,Xe=!0,Rs=!0),D.id!==w&&(w=D.id,Xe=!0),Fi||M!==p){Mt.buffers.depth.getReversed()?(dt.copy(p.projectionMatrix),uf(dt),df(dt),me.setValue(O,"projectionMatrix",dt)):me.setValue(O,"projectionMatrix",p.projectionMatrix),me.setValue(O,"viewMatrix",p.matrixWorldInverse);const Xn=me.map.cameraPosition;Xn!==void 0&&Xn.setValue(O,Pt.setFromMatrixPosition(p.matrixWorld)),Ot.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&me.setValue(O,"isOrthographic",p.isOrthographicCamera===!0),M!==p&&(M=p,Xe=!0,Rs=!0)}if(L.isSkinnedMesh){me.setOptional(O,L,"bindMatrix"),me.setOptional(O,L,"bindMatrixInverse");const Ze=L.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),me.setValue(O,"boneTexture",Ze.boneTexture,y))}L.isBatchedMesh&&(me.setOptional(O,L,"batchingTexture"),me.setValue(O,"batchingTexture",L._matricesTexture,y),me.setOptional(O,L,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",L._indirectTexture,y),me.setOptional(O,L,"batchingColorTexture"),L._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",L._colorsTexture,y));const Ls=C.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Lt.update(L,C,an),(Xe||St.receiveShadow!==L.receiveShadow)&&(St.receiveShadow=L.receiveShadow,me.setValue(O,"receiveShadow",L.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(mn.envMap.value=ht,mn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&b.environment!==null&&(mn.envMapIntensity.value=b.environmentIntensity),Xe&&(me.setValue(O,"toneMappingExposure",S.toneMappingExposure),St.needsLights&&lr(mn,Rs),Q&&D.fog===!0&&J.refreshFogUniforms(mn,Q),J.refreshMaterialUniforms(mn,D,j,st,m.state.transmissionRenderTarget[p.id]),Kr.upload(O,sn(St),mn,y)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(Kr.upload(O,sn(St),mn,y),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&me.setValue(O,"center",L.center),me.setValue(O,"modelViewMatrix",L.modelViewMatrix),me.setValue(O,"normalMatrix",L.normalMatrix),me.setValue(O,"modelMatrix",L.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){const Ze=D.uniformsGroups;for(let Xn=0,$n=Ze.length;Xn<$n;Xn++){const Al=Ze[Xn];k.update(Al,an),k.bind(Al,an)}}return an}function lr(p,b){p.ambientLightColor.needsUpdate=b,p.lightProbe.needsUpdate=b,p.directionalLights.needsUpdate=b,p.directionalLightShadows.needsUpdate=b,p.pointLights.needsUpdate=b,p.pointLightShadows.needsUpdate=b,p.spotLights.needsUpdate=b,p.spotLightShadows.needsUpdate=b,p.rectAreaLights.needsUpdate=b,p.hemisphereLights.needsUpdate=b}function cr(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(p,b,C){z.get(p.texture).__webglTexture=b,z.get(p.depthTexture).__webglTexture=C;const D=z.get(p);D.__hasExternalTextures=!0,D.__autoAllocateDepthBuffer=C===void 0,D.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),D.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(p,b){const C=z.get(p);C.__webglFramebuffer=b,C.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(p,b=0,C=0){U=p,A=b,P=C;let D=!0,L=null,Q=!1,ot=!1;if(p){const ht=z.get(p);if(ht.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(O.FRAMEBUFFER,null),D=!1;else if(ht.__webglFramebuffer===void 0)y.setupRenderTarget(p);else if(ht.__hasExternalTextures)y.rebindTextures(p,z.get(p.texture).__webglTexture,z.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){const yt=p.depthTexture;if(ht.__boundDepthTexture!==yt){if(yt!==null&&z.has(yt)&&(p.width!==yt.image.width||p.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(p)}}const Ct=p.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ot=!0);const Nt=z.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(Nt[b])?L=Nt[b][C]:L=Nt[b],Q=!0):p.samples>0&&y.useMultisampledRTT(p)===!1?L=z.get(p).__webglMultisampledFramebuffer:Array.isArray(Nt)?L=Nt[C]:L=Nt,N.copy(p.viewport),V.copy(p.scissor),G=p.scissorTest}else N.copy(gt).multiplyScalar(j).floor(),V.copy(Rt).multiplyScalar(j).floor(),G=te;if(Mt.bindFramebuffer(O.FRAMEBUFFER,L)&&D&&Mt.drawBuffers(p,L),Mt.viewport(N),Mt.scissor(V),Mt.setScissorTest(G),Q){const ht=z.get(p.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+b,ht.__webglTexture,C)}else if(ot){const ht=z.get(p.texture),Ct=b||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.__webglTexture,C||0,Ct)}w=-1},this.readRenderTargetPixels=function(p,b,C,D,L,Q,ot){if(!(p&&p.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=z.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ot!==void 0&&(xt=xt[ot]),xt){Mt.bindFramebuffer(O.FRAMEBUFFER,xt);try{const ht=p.texture,Ct=ht.format,Nt=ht.type;if(!Ot.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=p.width-D&&C>=0&&C<=p.height-L&&O.readPixels(b,C,D,L,Ut.convert(Ct),Ut.convert(Nt),Q)}finally{const ht=U!==null?z.get(U).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(p,b,C,D,L,Q,ot){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=z.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ot!==void 0&&(xt=xt[ot]),xt){const ht=p.texture,Ct=ht.format,Nt=ht.type;if(!Ot.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(b>=0&&b<=p.width-D&&C>=0&&C<=p.height-L){Mt.bindFramebuffer(O.FRAMEBUFFER,xt);const yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.bufferData(O.PIXEL_PACK_BUFFER,Q.byteLength,O.STREAM_READ),O.readPixels(b,C,D,L,Ut.convert(Ct),Ut.convert(Nt),0);const jt=U!==null?z.get(U).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,jt);const At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hf(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Q),O.deleteBuffer(yt),O.deleteSync(At),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(p,b=null,C=0){p.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),b=arguments[0]||null,p=arguments[1]);const D=Math.pow(2,-C),L=Math.floor(p.image.width*D),Q=Math.floor(p.image.height*D),ot=b!==null?b.x:0,xt=b!==null?b.y:0;y.setTexture2D(p,0),O.copyTexSubImage2D(O.TEXTURE_2D,C,0,0,ot,xt,L,Q),Mt.unbindTexture()},this.copyTextureToTexture=function(p,b,C=null,D=null,L=0){p.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),D=arguments[0]||null,p=arguments[1],b=arguments[2],L=arguments[3]||0,C=null);let Q,ot,xt,ht,Ct,Nt,yt,jt,At;const Jt=p.isCompressedTexture?p.mipmaps[L]:p.image;C!==null?(Q=C.max.x-C.min.x,ot=C.max.y-C.min.y,xt=C.isBox3?C.max.z-C.min.z:1,ht=C.min.x,Ct=C.min.y,Nt=C.isBox3?C.min.z:0):(Q=Jt.width,ot=Jt.height,xt=Jt.depth||1,ht=0,Ct=0,Nt=0),D!==null?(yt=D.x,jt=D.y,At=D.z):(yt=0,jt=0,At=0);const Ue=Ut.convert(b.format),ne=Ut.convert(b.type);let St;b.isData3DTexture?(y.setTexture3D(b,0),St=O.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(y.setTexture2DArray(b,0),St=O.TEXTURE_2D_ARRAY):(y.setTexture2D(b,0),St=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,b.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,b.unpackAlignment);const rn=O.getParameter(O.UNPACK_ROW_LENGTH),oe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),an=O.getParameter(O.UNPACK_SKIP_PIXELS),Fi=O.getParameter(O.UNPACK_SKIP_ROWS),Xe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Jt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ht),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ct),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nt);const Rs=p.isDataArrayTexture||p.isData3DTexture,me=b.isDataArrayTexture||b.isData3DTexture;if(p.isRenderTargetTexture||p.isDepthTexture){const mn=z.get(p),Ls=z.get(b),Ze=z.get(mn.__renderTarget),Xn=z.get(Ls.__renderTarget);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let $n=0;$n<xt;$n++)Rs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,z.get(p).__webglTexture,L,Nt+$n),p.isDepthTexture?(me&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,z.get(b).__webglTexture,L,At+$n),O.blitFramebuffer(ht,Ct,Q,ot,yt,jt,Q,ot,O.DEPTH_BUFFER_BIT,O.NEAREST)):me?O.copyTexSubImage3D(St,L,yt,jt,At+$n,ht,Ct,Q,ot):O.copyTexSubImage2D(St,L,yt,jt,At+$n,ht,Ct,Q,ot);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else me?p.isDataTexture||p.isData3DTexture?O.texSubImage3D(St,L,yt,jt,At,Q,ot,xt,Ue,ne,Jt.data):b.isCompressedArrayTexture?O.compressedTexSubImage3D(St,L,yt,jt,At,Q,ot,xt,Ue,Jt.data):O.texSubImage3D(St,L,yt,jt,At,Q,ot,xt,Ue,ne,Jt):p.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,L,yt,jt,Q,ot,Ue,ne,Jt.data):p.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,L,yt,jt,Jt.width,Jt.height,Ue,Jt.data):O.texSubImage2D(O.TEXTURE_2D,L,yt,jt,Q,ot,Ue,ne,Jt);O.pixelStorei(O.UNPACK_ROW_LENGTH,rn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,an),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xe),L===0&&b.generateMipmaps&&O.generateMipmap(St),Mt.unbindTexture()},this.copyTextureToTexture3D=function(p,b,C=null,D=null,L=0){return p.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),C=arguments[0]||null,D=arguments[1]||null,p=arguments[2],b=arguments[3],L=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(p,b,C,D,L)},this.initRenderTarget=function(p){z.get(p).__webglFramebuffer===void 0&&y.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?y.setTextureCube(p,0):p.isData3DTexture?y.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?y.setTexture2DArray(p,0):y.setTexture2D(p,0),Mt.unbindTexture()},this.resetState=function(){A=0,P=0,U=null,Mt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class b_ extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ru extends Oe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends Kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new pe,Lc=new pe,Pr=[],Pc=new Ui,E_=new pe,Ns=new xe,Fs=new Ni;class Dc extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),Pc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),Fs.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(i),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Lc.multiplyMatrices(i,Zi),Ns.matrixWorld=Lc,Ns.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(s*this.count),s,this.count,ll,yn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class w_ extends Ts{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ia=new F,sa=new F,Ic=new pe,ks=new sr,Dr=new Ni,Ka=new F,Uc=new F;class au extends Be{constructor(t=new _e,e=new w_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ia.fromBufferAttribute(e,s-1),sa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Ic.copy(s).invert(),ks.copy(t.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=f,g=_-1;x<g;x+=c){const m=h.getX(x),T=h.getX(x+1),E=Ir(this,t,ks,l,m,T);E&&e.push(E)}if(this.isLineLoop){const x=h.getX(_-1),g=h.getX(f),m=Ir(this,t,ks,l,x,g);m&&e.push(m)}}else{const f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=f,g=_-1;x<g;x+=c){const m=Ir(this,t,ks,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){const x=Ir(this,t,ks,l,_-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ir(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(ia.fromBufferAttribute(a,s),sa.fromBufferAttribute(a,r),e.distanceSqToSegment(ia,sa,Ka,Uc)>i)return;Ka.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ka);if(!(l<t.near||l>t.far))return{distance:l,point:Uc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Nc=new F,Fc=new F;class Ji extends au{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nc.fromBufferAttribute(e,s),Fc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nc.distanceTo(Fc);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class T_ extends Ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kc=new pe,Wo=new sr,Ur=new Ni,Nr=new F;class Za extends Be{constructor(t=new _e,e=new T_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;kc.copy(s).invert(),Wo.copy(t.ray).applyMatrix4(kc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,x=f;_<x;_++){const g=c.getX(_);Nr.fromBufferAttribute(u,g),Oc(Nr,g,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,x=f;_<x;_++)Nr.fromBufferAttribute(u,_),Oc(Nr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oc(n,t,e,i,s,r,a){const o=Wo.distanceSqToPoint(n);if(o<e){const l=new F;Wo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ml extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new F,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qs extends _e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let _=0;const x=[],g=i/2;let m=0;T(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function T(){const S=new F,I=new F;let A=0;const P=(e-t)/i;for(let U=0;U<=r;U++){const w=[],M=U/r,N=M*(e-t)+t;for(let V=0;V<=s;V++){const G=V/s,W=G*l+o,q=Math.sin(W),X=Math.cos(W);I.x=N*q,I.y=-M*i+g,I.z=N*X,u.push(I.x,I.y,I.z),S.set(q,P,X).normalize(),d.push(S.x,S.y,S.z),f.push(G,1-M),w.push(_++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const M=x[w][U],N=x[w+1][U],V=x[w+1][U+1],G=x[w][U+1];(t>0||w!==0)&&(h.push(M,N,G),A+=3),(e>0||w!==r-1)&&(h.push(N,V,G),A+=3)}c.addGroup(m,A,0),m+=A}function E(S){const I=_,A=new Ft,P=new F;let U=0;const w=S===!0?t:e,M=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),_++;const N=_;for(let V=0;V<=s;V++){const W=V/s*l+o,q=Math.cos(W),X=Math.sin(W);P.x=w*X,P.y=g*M,P.z=w*q,u.push(P.x,P.y,P.z),d.push(0,M,0),A.x=q*.5+.5,A.y=X*.5*M+.5,f.push(A.x,A.y),_++}for(let V=0;V<s;V++){const G=I+V,W=N+V;S===!0?h.push(W,W+1,G):h.push(W+1,W,G),U+=3}c.addGroup(m,U,S===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gl extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){const E=new F,S=new F,I=new F;for(let A=0;A<e.length;A+=3)f(e[A+0],E),f(e[A+1],S),f(e[A+2],I),l(E,S,I,T)}function l(T,E,S,I){const A=I+1,P=[];for(let U=0;U<=A;U++){P[U]=[];const w=T.clone().lerp(S,U/A),M=E.clone().lerp(S,U/A),N=A-U;for(let V=0;V<=N;V++)V===0&&U===A?P[U][V]=w:P[U][V]=w.clone().lerp(M,V/N)}for(let U=0;U<A;U++)for(let w=0;w<2*(A-U)-1;w++){const M=Math.floor(w/2);w%2===0?(d(P[U][M+1]),d(P[U+1][M]),d(P[U][M])):(d(P[U][M+1]),d(P[U+1][M+1]),d(P[U+1][M]))}}function c(T){const E=new F;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(T),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){const T=new F;for(let E=0;E<r.length;E+=3){T.x=r[E+0],T.y=r[E+1],T.z=r[E+2];const S=g(T)/2/Math.PI+.5,I=m(T)/Math.PI+.5;a.push(S,1-I)}_(),u()}function u(){for(let T=0;T<a.length;T+=6){const E=a[T+0],S=a[T+2],I=a[T+4],A=Math.max(E,S,I),P=Math.min(E,S,I);A>.9&&P<.1&&(E<.2&&(a[T+0]+=1),S<.2&&(a[T+2]+=1),I<.2&&(a[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function f(T,E){const S=T*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function _(){const T=new F,E=new F,S=new F,I=new F,A=new Ft,P=new Ft,U=new Ft;for(let w=0,M=0;w<r.length;w+=9,M+=6){T.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),A.set(a[M+0],a[M+1]),P.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),I.copy(T).add(E).add(S).divideScalar(3);const N=g(I);x(A,M+0,T,N),x(P,M+2,E,N),x(U,M+4,S,N)}}function x(T,E,S,I){I<0&&T.x===1&&(a[E]=T.x-1),S.x===0&&S.z===0&&(a[E]=I/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.vertices,t.indices,t.radius,t.details)}}class tr extends gl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tr(t.radius,t.detail)}}class _l extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new F,_=new Ft;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const T=m+g,E=T,S=T+i+1,I=T+i+2,A=T+1;o.push(E,S,A),o.push(S,I,A)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ai extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,f=[],_=[],x=[],g=[];for(let m=0;m<=i;m++){const T=[],E=m/i;let S=0;m===0&&a===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let I=0;I<=e;I++){const A=I/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+E*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+S,1-E),T.push(c++)}h.push(T)}for(let m=0;m<i;m++)for(let T=0;T<e;T++){const E=h[m][T+1],S=h[m][T],I=h[m+1][T],A=h[m+1][T+1];(m!==0||a>0)&&f.push(E,S,A),(m!==i-1||l<Math.PI)&&f.push(S,I,A)}this.setIndex(f),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const Bc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class A_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}}const C_=new A_;class vl{constructor(t){this.manager=t!==void 0?t:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vl.DEFAULT_MATERIAL_NAME="__DEFAULT";class R_ extends vl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Bc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Qs("img");function l(){h(),Bc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Xo extends vl{constructor(t){super(t)}load(t,e,i,s){const r=new Oe,a=new R_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}const zc=new pe;class Gc{constructor(t,e,i=0,s=1/0){this.ray=new sr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zc),this}intersectObject(t,e=!0,i=[]){return $o(t,this,i,e),i.sort(Hc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$o(t[s],this,i,e);return i.sort(Hc),i}}function Hc(n,t){return n.distance-t.distance}function $o(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)$o(r[a],t,e,!0)}}class Vc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class L_ extends Ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const Wc={type:"change"},xl={type:"start"},ou={type:"end"},Fr=new sr,Xc=new ni,P_=Math.cos(70*ss.DEG2RAD),be=new F,Ve=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ja=1e-6;class D_ extends L_{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ui,this._lastTargetPosition=new F,this._quat=new ui().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vc,this._sphericalDelta=new Vc,this._scale=1,this._panOffset=new F,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new F,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U_.bind(this),this._onPointerDown=I_.bind(this),this._onPointerUp=N_.bind(this),this._onContextMenu=H_.bind(this),this._onMouseWheel=O_.bind(this),this._onKeyDown=B_.bind(this),this._onTouchStart=z_.bind(this),this._onTouchMove=G_.bind(this),this._onMouseDown=F_.bind(this),this._onMouseMove=k_.bind(this),this._interceptControlDown=V_.bind(this),this._interceptControlUp=W_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wc),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;be.copy(e).sub(this.target),be.applyQuaternion(this._quat),this._spherical.setFromVector3(be),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ve:i>Math.PI&&(i-=Ve),s<-Math.PI?s+=Ve:s>Math.PI&&(s-=Ve),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(be.setFromSpherical(this._spherical),be.applyQuaternion(this._quatInverse),e.copy(this.target).add(be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=be.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fr.origin.copy(this.object.position),Fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fr.direction))<P_?this.object.lookAt(this.target):(Xc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fr.intersectPlane(Xc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ja||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ja||this._lastTargetPosition.distanceToSquared(this.target)>Ja?(this.dispatchEvent(Wc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){be.setFromMatrixColumn(e,0),be.multiplyScalar(-t),this._panOffset.add(be)}_panUp(t,e){this.screenSpacePanning===!0?be.setFromMatrixColumn(e,1):(be.setFromMatrixColumn(e,0),be.crossVectors(this.object.up,be)),be.multiplyScalar(t),this._panOffset.add(be)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;be.copy(s).sub(this.target);let r=be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function I_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function U_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function N_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ou),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function F_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xl)}function k_(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function O_(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(xl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ou))}function B_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function z_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xl)}function G_(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function H_(n){this.enabled!==!1&&n.preventDefault()}function V_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ra(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(s=>s+s).join(""):t,i=parseInt(e,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function lu(n,t,e){const i=Math.max(n,t,e),s=Math.min(n,t,e),r=(i+s)/2;if(i===s)return{h:0,s:0,l:r};const a=i-s,o=r>.5?a/(2-i-s):a/(i+s);let l=0;return i===n?l=((t-e)/a+(t<e?6:0))/6:i===t?l=((e-n)/a+2)/6:l=((n-t)/a+4)/6,{h:l*360,s:o,l:r}}function X_(n,t,e){const i=(n%360+360)%360/360;if(t<=1e-6)return[e,e,e];const s=(o,l,c)=>{let h=c;return h<0&&(h+=1),h>1&&(h-=1),h<1/6?o+(l-o)*6*h:h<1/2?l:h<2/3?o+(l-o)*(2/3-h)*6:o},r=e<.5?e*(1+t):e+t-e*t,a=2*e-r;return[s(a,r,i+1/3),s(a,r,i),s(a,r,i-1/3)]}function qo(n){return lu(n[0],n[1],n[2]).h}function rs(n){return qo(ra(n))}function Ge(n,t,e){const{h:i,s,l:r}=lu(n[0],n[1],n[2]),a=Math.abs((t-i+540)%360-180),o=Math.max(0,Math.min(1,a/16)),l=s+(Math.max(s,.78)-s)*o,c=r+(Math.min(r,.54)-r)*o,[h,u,d]=X_(t,l,c),f=Math.max(0,e);return[h*f,u*f,d*f]}function Qa(n,t,e){const[i,s,r]=Ge(ra(n),t,Math.max(.35,Math.min(1.35,e))),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));return`rgb(${a(i)}, ${a(s)}, ${a(r)})`}const $_={unknown:0,"v1.0":1,"v1.5":2,"V2 Mini":3};function cu(n){const t=n.launchDate??(/^\d{4}-\d{3}/.test(n.launch)?`${n.launch.slice(0,4)}-07-01`:"");return t?t<"2021-09-01"?"v1.0":t<"2023-02-27"?"v1.5":"V2 Mini":"unknown"}const si={v2MiniDownGbps:96,v3DownGbps:1024,laserSustainedGbps:100,laserPeakGbps:200},$c=1361,q_=.18,Y_=.22;function hu(n){return[n*$c*q_/1e3,n*$c*Y_/1e3]}const uu=[{id:"v1",name:"v1.0 / v1.5",arrays:"one wing, 8.1 × 2.8 m",areaM2:22.68,areaNote:"SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",comms:"Ku/Ka; v1.5 added lasers, v1.0 mostly flew without"},{id:"v2mini",name:"V2 Mini",arrays:"two wings, 12.8 × 4.1 m each (≈52.5 m²)",areaM2:104.96,areaNote:"SpaceX FCC filing (F9-2); Mallama 2023",comms:`~${si.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${si.laserSustainedGbps} Gbps sustained, ${si.laserPeakGbps} Gbps peak`},{id:"v2opt",name:"V2 Mini optimized",arrays:"array size not published; assumed same as V2 Mini",areaM2:104.96,areaNote:"assumption, not a filed figure",comms:`V2 Mini class (~${si.v2MiniDownGbps} Gbps per SpaceX)`},{id:"dtc",name:"Direct to Cell (V2 Mini bus)",arrays:"two wings, 12.8 × 4.1 m each",areaM2:105,areaNote:"SpaceX FCC filing (F9-3 SCS)",comms:"phone-band payload plus V2 Mini backhaul and lasers"},{id:"v3",name:"V3 (Starship)",arrays:"two wings, 20.2 × 6.36 m each (Starship form factor as filed)",areaM2:256.94,areaNote:"SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",comms:`>1 Tbps downlink (${si.v3DownGbps} Gbps design target, SpaceX); not yet in service`}];function kr(n){return uu.find(t=>t.id===n)}function Or(n){if(n.areaM2==null)return"solar power not published";const[t,e]=hu(n.areaM2);return`solar est. ${t.toFixed(0)}–${e.toFixed(0)} kW (BOL, ${n.areaM2} m²)`}function j_(n){const t=cu(n);if(n.dtc){const e=kr("dtc");return`Direct to Cell on a V2 Mini bus · ${Or(e)} · lasers ${si.laserSustainedGbps} Gbps sustained`}return t==="V2 Mini"?`V2 Mini or V2 Mini optimized (inferred from launch date) · ~${si.v2MiniDownGbps} Gbps downlink · lasers ${si.laserSustainedGbps} Gbps sustained · ${Or(kr("v2mini"))}`:t==="v1.5"?`v1.5 (inferred from launch date) · laser links · ${Or(kr("v1"))}`:t==="v1.0"?`v1.0 (inferred from launch date) · most flew without lasers · ${Or(kr("v1"))}`:"Class unknown (no launch date)"}const ya=[{altKm:340,incDeg:53},{altKm:345,incDeg:48},{altKm:350,incDeg:38},{altKm:355,incDeg:43},{altKm:360,incDeg:96.9},{altKm:365,incDeg:32,note:"or 28°"},{altKm:475,incDeg:32,note:"or 28°"},{altKm:480,incDeg:53},{altKm:485,incDeg:43}],yl=["newest","polar","leo53","leo43","vleo","dtc","raising","deorbit","gateway","planned","isl","feeder","orbit"],Ml=["earth","coast","shells","galaxy"],Zr=["leo53","leo43","vleo"],Sn=[...yl,...Ml],yi={polar:"Polar / SSO",leo53:"53° shell",leo43:"43° shell",vleo:"VLEO shell",newest:"Newest launches",dtc:"Direct to Cell",raising:"Raising",deorbit:"Deorbit",gateway:"Gateway",planned:"Planned GW",isl:"Laser mesh",feeder:"Feeder",orbit:"Orbital path",earth:"Earth",coast:"Continents",galaxy:"Galactic center",shells:"FCC shells"},qc={leo53:"Operational Starlink in the ~53° shells",leo43:"Operational Starlink in the ~43° shells",vleo:"Operational Starlink in the ~330–370 km VLEO shells",newest:"Strobes the spacecraft from the three most recent Starlink launches in the catalog",dtc:'Direct to Cell satellites ("[DTC]" in the CelesTrak name) with a cell-tower ripple',polar:"70° and sun-synchronous planes",raising:"Below shell altitude, still climbing",deorbit:"Low altitude, likely leaving orbit",gateway:"Live Ka/E-band gateway earth stations",planned:"Filed or reported, not confirmed live",isl:"Up to three nearest lasers per bird, ~1 in 100 hopping shells, lit by chance; a style, not real traffic",feeder:"One gateway to one satellite above a 25° mask",orbit:"96-minute SGP4 trail of the selected spacecraft",earth:"Night globe: hue and luminosity of city lights",coast:"Glowing continent outlines on the night globe",galaxy:"Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",shells:"Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)"},K_={newest:{name:"Newest launches",type:"Fresh Starlink batches",capabilities:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",detail:"Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too."},dtc:{name:"Direct to Cell",type:"Cell towers in space",capabilities:'Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them "[DTC]".',detail:"They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure)."},polar:{name:"Polar / SSO",type:"High-latitude satellites",capabilities:"These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",detail:"Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map."},leo53:{name:"53° shell",type:"Working mid-latitude satellites",capabilities:"Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",detail:"Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Laser mesh can tint this shell with the 43° and VLEO shells until you save your own look for this tile. Positions are public SGP4 — not SpaceX’s internal ephemeris."},leo43:{name:"43° shell",type:"Working lower-inclination satellites",capabilities:"Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",detail:"Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Laser mesh can paint this shell with the 53° shell; saving this tile keeps its own look."},vleo:{name:"VLEO shell",type:"Very-low working satellites",capabilities:"Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",detail:"Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Laser mesh can tint this shell with the others until you save its own color. Below ~315 km is Deorbit, not VLEO."},raising:{name:"Raising",type:"Satellites still climbing",capabilities:"Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",detail:"Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them."},deorbit:{name:"Deorbit",type:"Satellites coming down",capabilities:"Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",detail:"Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders."},gateway:{name:"Gateway",type:"Live ground station",capabilities:"Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",detail:"Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map."},planned:{name:"Planned GW",type:"Filed or reported ground station",capabilities:"Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",detail:"Shown for siting context only. The modeled dish path will not end here."},isl:{name:"Laser mesh",type:"Modeled laser links (not live traffic)",capabilities:"Lines between neighboring satellites in the same shell — a necklace look. Brightness only; SpaceX does not publish live laser traffic.",detail:"Each working bird links to up to three nearest birds in its own shell; about one in a hundred also reaches the shell above or below. Each link is lit by a slow, stable random roll (shorter, main-shell, higher-capacity links win), so the mesh stays unsaturated. Links Earth blocks are dropped. Raising and deorbit birds stay unlinked. Dragging luminosity paints the 53°, 43°, and VLEO shells plus their links; a shell you then save keeps its own color. This is a connectivity cartoon, not real routing. The dish hologram’s beams are the user link, not these lasers."},feeder:{name:"Feeder",type:"Modeled gateway uplink",capabilities:"Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",detail:"One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover."},orbit:{name:"Orbital path",type:"One-orbit trail",capabilities:"Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",detail:"Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it."},earth:{name:"Earth",type:"Night globe",capabilities:"The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",detail:"Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky."},coast:{name:"Continents",type:"Land outlines",capabilities:"Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",detail:"Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow."},galaxy:{name:"Galactic center",type:"Milky Way sky overlay",capabilities:"Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",detail:"Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render."},shells:{name:"FCC-authorized shells",type:"Reference rings, not satellites",capabilities:"One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",detail:"The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own."}},Qi={leo53:[.749,.89,1],leo43:[.55,.82,.95],vleo:[.96,.64,.36],polar:[.58,.42,.98],raising:[.37,.92,.82],deorbit:[.98,.45,.52]},Le={leo53:"#bfe3ff",leo43:"#8cd1f2",vleo:"#f4a35c",newest:"#fff4c2",dtc:"#ff5edb",polar:"#9470fa",raising:"#5eebcf",deorbit:"#fb7385",gateway:"#3ee07a",planned:"#1ee8d6",isl:"#e0b43a",feeder:"#2ee0c8",orbit:"#8af0ff",earth:"#d4b07a",coast:"#e7e4dc",galaxy:"#ffd36a",shells:"#9fb4ff"},du={leo53:6.8,leo43:6.8,vleo:7,polar:7.2,raising:5.8,deorbit:5.4},Yo=du.leo53*3,Z_=Yo*.75,J_=[.243,.878,.478],Q_=[.118,.91,.839],ts=[.9,.66,.16],to=[.12,.82,.74];function Yc(n){const t=n.toLowerCase();return/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(t)?3:t==="operational"||t==="online"||t==="active"?1:t==="planned"||t==="filed"||t==="proposed"?2:3}const tv=`
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uCam;
  uniform float uOpacity;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(world.xyz);
    vec3 toCam = normalize(uCam - world.xyz);
    vAlpha = smoothstep(0.08, 0.5, dot(n, toCam)) * uOpacity;
    vCol = aColor;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ev=`
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`,nv=`
  attribute vec3 aColor;
  attribute float aT;
  attribute float aSeed;
  attribute float aCross;
  attribute vec3 aOther;
  varying float vAlpha;
  varying vec3 vCol;
  varying float vT;
  varying float vSeed;
  varying float vCross;
  uniform vec3 uCam;
  uniform float uOpacity;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(world.xyz);
    vec3 toCam = normalize(uCam - world.xyz);
    float facing = dot(n, toCam);
    vec3 other = (modelMatrix * vec4(aOther, 1.0)).xyz;
    float otherFacing = dot(normalize(other), normalize(uCam - other));
    vAlpha = smoothstep(0.04, 0.45, facing) * uOpacity;
    vCol = aColor;
    vT = aT;
    vSeed = aSeed;
    vCross = aCross;
    /* Both ends past the limb: park both vertices outside the clip volume so the whole segment is
       dropped before rasterising, instead of shading it and discarding every fragment. */
    if (facing < 0.04 && otherFacing < 0.04) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    else gl_Position = projectionMatrix * viewMatrix * world;
  }
`,iv=`
  varying float vAlpha;
  varying vec3 vCol;
  varying float vT;
  varying float vSeed;
  varying float vCross;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uFlow;
  uniform float uScint;
  void main() {
    if (vAlpha < 0.004) discard;
    float dir = vSeed > 0.5 ? 1.0 : -1.0;
    float head = fract(vSeed * 7.31 + uTime * 0.32 * dir);
    float d = abs(vT - head);
    d = min(d, 1.0 - d);
    float pulse = exp(-pow(d * 11.0, 2.0)) * uFlow;
    float ends = (exp(-vT * 26.0) + exp(-(1.0 - vT) * 26.0)) * 0.4;
    float base = mix(1.0, 0.3, vCross);
    float flick = 1.0;
    if (uScint > 0.001) flick = 1.0 + uScint * (pow(0.5 + 0.5 * sin(uTime * 9.0 + vSeed * 60.0), 12.0) * 1.4 - 0.15);
    float a = vAlpha * (base + ends + pulse * 2.6) * flick;
    vec3 c = mix(vCol * uColor, vec3(1.0, 0.97, 0.9), clamp(pulse * 0.55, 0.0, 0.7));
    gl_FragColor = vec4(c, min(1.0, a));
  }
`,sv=`
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uScale;
  uniform float uScint;
  uniform float uTime;
  void main() {
    vColor = aColor;
    if (uScint > 0.001) {
      float h = fract(sin(dot(position.xyz, vec3(127.1, 311.7, 74.7)) * 1000.0) * 43758.5453);
      float tw = pow(0.5 + 0.5 * sin(uTime * (2.2 + 6.0 * h) + h * 40.0), 7.0);
      vColor *= 1.0 + uScint * (tw * 1.7 - 0.22);
    }
    if (aSize < 0.2) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(36.0, aSize * uScale / max(0.5, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,rv=`
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = dot(p, p);
    if (d > 1.0) discard;
    float core = exp(-d * 4.0);
    float halo = exp(-d * 1.6) * 0.45;
    float gain = max(vColor.r, max(vColor.g, vColor.b));
    if (gain < 0.012) discard;
    gl_FragColor = vec4(vColor, (core + halo) * min(gain, 1.0));
  }
`,av=`
  attribute float aKind;
  attribute float aPhase;
  uniform float uScale;
  uniform float uTime;
  uniform vec3 uNew;
  uniform vec3 uDtc;
  varying float vKind;
  varying float vFlash;
  varying float vRing;
  varying vec3 vCol;
  void main() {
    vKind = aKind;
    vec3 col = aKind < 1.5 ? uNew : uDtc;
    float gain = max(col.r, max(col.g, col.b));
    if (aKind < 0.5 || gain < 0.012) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vCol = col;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float base = uScale / max(0.5, -mv.z);
    if (aKind < 1.5) {
      float f = fract(uTime / 1.35 + aPhase);
      vFlash = 0.28 + exp(-f * 38.0) + 0.75 * exp(-abs(f - 0.13) * 42.0);
      vRing = 0.0;
      gl_PointSize = min(72.0, base * (9.0 + 15.0 * vFlash));
    } else {
      float f = fract(uTime / 2.4 + aPhase);
      vRing = f;
      vFlash = 1.0 - f;
      gl_PointSize = min(56.0, base * 19.0);
    }
    gl_Position = projectionMatrix * mv;
  }
`,ov=`
  varying float vKind;
  varying float vFlash;
  varying float vRing;
  varying vec3 vCol;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = length(p);
    if (d > 1.0) discard;
    float a;
    if (vKind < 1.5) {
      float core = exp(-d * d * 22.0) * 1.4;
      float halo = exp(-d * 3.2) * 0.42;
      float spikes = (exp(-abs(p.x) * 34.0) + exp(-abs(p.y) * 34.0)) * (1.0 - d) * 0.9;
      a = (core + (halo + spikes) * vFlash);
      vec3 hot = mix(vCol, vec3(1.0), clamp(vFlash * 0.55, 0.0, 0.8));
      gl_FragColor = vec4(hot, min(1.0, a));
      return;
    }
    float ring = exp(-pow((d - vRing * 0.92) * 13.0, 2.0)) * vFlash;
    float ring2 = exp(-pow((d - fract(vRing + 0.5) * 0.92) * 13.0, 2.0)) * (1.0 - fract(vRing + 0.5)) * 0.6;
    float core = exp(-d * d * 40.0) * 0.9;
    a = ring + ring2 + core;
    gl_FragColor = vec4(vCol, min(1.0, a));
  }
`,lv=.61,cv=.7,hv=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,uv=`
  uniform sampler2D uGaia;
  uniform vec3 uSgr;
  uniform mat3 uWorldToShell;
  uniform vec3 uTint;
  uniform float uGain;
  uniform float uTime;
  uniform float uBsh;
  uniform float uBph;
  uniform float uBph2;
  varying vec3 vWorld;
  varying vec2 vUv;

  vec2 skyUv(vec3 d) {
    d = normalize(d);
    float theta = acos(clamp(d.y, -1.0, 1.0));
    float phi = atan(d.z, -d.x);
    float u = fract(phi / 6.28318530718);
    float v = 1.0 - theta / 3.14159265359;
    return vec2(u, v);
  }

  vec3 sampleGaia(vec3 d) {
    return texture2D(uGaia, skyUv(d)).rgb * vec3(1.38, 1.34, 1.42);
  }

  vec3 rodrigues(vec3 v, vec3 axis, float a) {
    float c = cos(a);
    float s = sin(a);
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
  }

  void main() {
    vec2 q = vUv * 2.0 - 1.0;
    float rho = length(q);
    if (rho > 1.0) discard;

    vec3 rd = normalize(uWorldToShell * (vWorld - cameraPosition));
    vec3 sgr = normalize(uSgr);
    vec3 west = cross(vec3(0.0, 1.0, 0.0), sgr);
    if (dot(west, west) < 0.01) west = cross(vec3(1.0, 0.0, 0.0), sgr);
    west = normalize(west);
    vec3 north = normalize(cross(sgr, west));
    vec3 perp = rd - sgr * dot(rd, sgr);
    float perpL = length(perp);
    vec3 around = perpL > 1e-5 ? perp / perpL : west;
    float phi = atan(dot(around, north), dot(around, west));

    float B_SH = uBsh;
    float B_PH2 = uBph2;
    float B_PH = uBph;
    float gain = max(0.0, uGain);
    float edge = 1.0 - smoothstep(0.80, 0.997, rho);

    float swirl = 0.18 * sin(uTime * 0.15 + phi);
    vec3 aroundF = rodrigues(around, sgr, swirl);

    vec3 axis = cross(sgr, rd);
    float al = length(axis);
    float tRing = 1.0 - smoothstep(B_SH, 0.88, rho);
    float defl = tRing * (0.42 + 1.15 * exp(-pow((rho - 0.5 * (B_PH + B_PH2)) / 0.14, 2.0)));
    vec3 warped = rd;
    if (al > 1e-5) warped = rodrigues(rd, axis / al, defl);

    float polar = mix(0.42, 0.10, smoothstep(B_SH, B_PH, rho));
    vec3 wrapDir = normalize(sgr * cos(polar) + aroundF * sin(polar));
    vec3 wrapInv = normalize(-sgr * cos(polar * 0.4) + aroundF * sin(polar + 3.14159265));

    float inLens = smoothstep(B_SH * 0.92, B_SH + 0.03, rho) * (1.0 - smoothstep(0.76, 0.95, rho));
    float inSplit = smoothstep(B_SH, B_PH2, rho) * (1.0 - smoothstep(B_PH, B_PH + 0.05, rho));

    vec3 sky = sampleGaia(mix(rd, warped, inLens));
    sky = mix(sky, sampleGaia(wrapDir), inLens * 0.82);
    sky = mix(sky, sampleGaia(wrapInv), inSplit * 0.62);
    sky *= 1.0 + inSplit * 0.55;

    float shadow = 1.0 - smoothstep(B_SH * 0.88, B_SH * 1.01, rho);
    vec3 col = mix(sky, vec3(0.0), shadow);

    /* Photon ring: white-hot core fading to the tint, a fainter secondary ring,
       Doppler-beamed on one side, with two slow hot spots riding the ring. */
    float ring = exp(-pow((rho - B_PH) / 0.010, 2.0));
    float ringSoft = exp(-pow((rho - B_PH) / 0.045, 2.0));
    float ring2 = exp(-pow((rho - B_PH2) / 0.008, 2.0));
    float beam = 0.5 + 0.5 * cos(phi - 0.7 + uTime * 0.05);
    float doppler = 0.35 + 0.65 * beam * beam;
    float spots = pow(0.5 + 0.5 * cos(phi * 2.0 - uTime * 0.6), 18.0);
    vec3 fire = mix(uTint, vec3(1.16, 1.06, 0.92), clamp(gain, 0.0, 1.0));
    vec3 hot = mix(fire, vec3(1.25, 1.2, 1.12), 0.55);
    col += hot * ring * (1.3 + 0.9 * spots) * doppler * gain;
    col += fire * ringSoft * 0.32 * doppler * gain;
    col += fire * ring2 * 0.9 * (0.6 + 0.4 * doppler) * gain;
    /* Inner glow hugging the shadow edge, and a thin outer corona. */
    col += fire * 0.12 * exp(-pow((rho - B_SH) / 0.035, 2.0)) * (1.0 - shadow) * gain;
    float corona = exp(-max(0.0, rho - B_PH) / 0.16) * smoothstep(B_PH, B_PH + 0.02, rho);
    col += fire * corona * 0.14 * (0.7 + 0.3 * doppler) * gain;

    float alpha = edge * mix(0.9, 1.0, max(shadow, max(inLens, ring)));
    alpha *= clamp(gain, 0.0, 1.0);
    if (alpha < 0.012) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,dv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fv=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec3 vDir;

  const float NGP_RA = 3.366033;
  const float NGP_DEC = 0.473477;
  const float L_NCP = 2.145567;
  const float DEG = 57.2957795;

  void main() {
    vec3 d = normalize(vDir);
    float dec = asin(clamp(d.y, -1.0, 1.0));
    float ra = atan(d.z, d.x);
    float cd = cos(dec);
    float sd = sin(dec);
    float dRa = ra - NGP_RA;
    float cA = cos(dRa);
    float sA = sin(dRa);
    float sinb = sd * sin(NGP_DEC) + cd * cos(NGP_DEC) * cA;
    float bDeg = asin(clamp(sinb, -1.0, 1.0)) * DEG;
    float lDeg = (L_NCP - atan(cd * sA, cos(NGP_DEC) * sd - sin(NGP_DEC) * cd * cA)) * DEG;
    lDeg = mod(lDeg + 180.0, 360.0) - 180.0;

    /* Brightest at Sgr A* (l = 0), tapering to nothing by |l| ~ 40°. */
    float al = abs(lDeg);
    float taper = exp(-pow(al / 22.0, 2.0));
    float width = mix(0.05, 0.16, taper);
    float core = exp(-pow(bDeg / width, 2.0)) * taper;
    float halo = exp(-pow(bDeg / 0.9, 2.0)) * 0.16 * taper;
    float haze = exp(-pow(bDeg / 2.6, 2.0)) * 0.05 * taper;
    /* Faint pulses running outward from the centre along the plane. */
    float wave = 0.5 + 0.5 * sin(al * 0.55 - uTime * 0.9);
    float shimmer = 0.78 + 0.22 * wave * wave;
    float a = (core * shimmer + halo + haze) * uOpacity;
    if (a < 0.008) discard;
    vec3 c = mix(uColor, vec3(1.0, 0.96, 0.88), core * 0.6);
    gl_FragColor = vec4(c, min(1.0, a));
  }
`;function Br(n,t){const e=new Ee({uniforms:{uCam:{value:new F},uColor:{value:n},uOpacity:{value:t}},vertexShader:tv,fragmentShader:ev,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ye});return e.defaultAttributeValues.aColor=[1,1,1],e}function pv(n,t){return new Ee({uniforms:{uColor:{value:n},uOpacity:{value:t}},vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ye})}class mv{constructor(t){rt(this,"renderer");rt(this,"scene",new b_);rt(this,"camera");rt(this,"controls");rt(this,"earthMat");rt(this,"earthMesh");rt(this,"atmoMesh");rt(this,"earthOn",!0);rt(this,"satGeo");rt(this,"satMat");rt(this,"strobeGeo");rt(this,"strobeMat");rt(this,"strobeIdx",new Int32Array(0));rt(this,"strobeKey","");rt(this,"islGeo");rt(this,"feederGeo");rt(this,"trailGeo");rt(this,"trailLine");rt(this,"gwGeo");rt(this,"gwPoints");rt(this,"gwN",0);rt(this,"gwKind",new Uint8Array(400));rt(this,"gwPhase",new Float32Array(400));rt(this,"bright",Object.fromEntries(Sn.map(t=>[t,1])));rt(this,"opacity",Object.fromEntries(Sn.map(t=>[t,1])));rt(this,"hue",Object.fromEntries(Sn.map(t=>[t,rs(Le[t])])));rt(this,"islShown",!1);rt(this,"islKind",new Uint8Array(0));rt(this,"feederShown",!1);rt(this,"pathShown",!1);rt(this,"orbitOn",!0);rt(this,"trailHeld",!1);rt(this,"islMat");rt(this,"feederMat");rt(this,"pathMat");rt(this,"pathGeo");rt(this,"islSegs");rt(this,"feederSegs");rt(this,"pathSegs");rt(this,"userMesh");rt(this,"coastMat");rt(this,"coastLine");rt(this,"coastOn",!0);rt(this,"shellsOn",!0);rt(this,"shellMat",Br(new Bt(10466559),.5));rt(this,"shellHaloMat",Br(new Bt(10466559),.16));rt(this,"shellGroup",new Ei);rt(this,"atmoMat");rt(this,"dishGroup",new Ei);rt(this,"dishPanel");rt(this,"dishStem");rt(this,"holoBeams",[]);rt(this,"packets");rt(this,"size2",new Ft);rt(this,"satCount",0);rt(this,"satScene",new Float32Array(0));rt(this,"dummy",new Be);rt(this,"dishLook",null);rt(this,"tracking",!1);rt(this,"fly",null);rt(this,"nadirHold",!1);rt(this,"sgrHold",!1);rt(this,"sgrDist",0);rt(this,"sgrScale",1);rt(this,"starShell");rt(this,"galaxyGroup");rt(this,"galaxyEquatorMat");rt(this,"galaxyDonut");rt(this,"galaxyDonutMat");rt(this,"sgrLocal");rt(this,"shellInv",new pe);rt(this,"sgrWorld",new F);rt(this,"galaxyOn",!1);rt(this,"gaia8k",null);rt(this,"gaia8kTried",!1);rt(this,"worldUp",new F(0,1,0));rt(this,"nadir",new F);rt(this,"ahead",new F);rt(this,"lookDir",new F);rt(this,"visualUp",new F);rt(this,"frameMs",0);rt(this,"satStyleKey","");rt(this,"satRgb",{});rt(this,"gwStyleKey","");rt(this,"dampBase",.08);rt(this,"scint",0);rt(this,"reducedMotion",!1);rt(this,"scintWanted",0);this.renderer=new S_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.frameMs=performance.now(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Re,this.camera=new Qe(42,window.innerWidth/window.innerHeight,.008,80),this.camera.up.set(0,1,0),this.camera.position.set(.2,.45,1),this.controls=new D_(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=this.dampBase,this.controls.enablePan=!1,this.controls.enableRotate=!0,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.2,this.controls.screenSpacePanning=!1,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.rotateSpeed=.6,this.controls.touches.ONE=ai.ROTATE,this.controls.touches.TWO=ai.DOLLY_ROTATE,this.controls.addEventListener("start",()=>{this.nadirHold=!1,this.clearSgrHold()}),this.applyZoomLimits(!0);const e=new Xo().load(je("textures/earth-night.jpg"));e.colorSpace=Re,e.anisotropy=8,this.earthMat=new Ee({uniforms:{uNight:{value:e},uTint:{value:new Bt(13938810)},uLum:{value:1},uMix:{value:0}},vertexShader:`
        varying vec3 vWorldN;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          vWorldN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * w;
        }
      `,fragmentShader:`
        uniform sampler2D uNight;
        uniform vec3 uTint;
        uniform float uLum;
        uniform float uMix;
        varying vec3 vWorldN;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec3 n = normalize(vWorldN);
          vec3 lights = texture2D(uNight, vUv).rgb;
          float luma = max(dot(lights, vec3(0.3, 0.59, 0.11)), 0.0);
          vec3 tinted = uTint * luma * 2.8;
          vec3 color = mix(lights * 0.95, tinted, uMix) * uLum;
          vec3 v = normalize(cameraPosition - vWorld);
          float fres = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 3.2);
          color += vec3(0.022, 0.032, 0.055) * fres * uLum;
          gl_FragColor = vec4(color, 1.0);
        }
      `}),this.earthMesh=new xe(new Ai(1,96,96),this.earthMat),this.scene.add(this.earthMesh),this.coastMat=new Ee({uniforms:{uCam:{value:new F},uColor:{value:new Bt(15197404)},uOpacity:{value:1}},vertexShader:`
        varying float vAlpha;
        uniform vec3 uCam;
        uniform float uOpacity;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vec3 n = normalize(world.xyz);
          vec3 toCam = normalize(uCam - world.xyz);
          vAlpha = smoothstep(-0.02, 0.18, dot(n, toCam)) * uOpacity;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        varying float vAlpha;
        uniform vec3 uColor;
        void main() {
          if (vAlpha < 0.02) discard;
          gl_FragColor = vec4(uColor, vAlpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ye}),this.coastLine=new Ji(new _e,this.coastMat),this.coastLine.frustumCulled=!1,this.coastLine.renderOrder=2,this.coastLine.scale.setScalar(1.004),this.scene.add(this.coastLine),this.loadCoastlines(this.coastLine),this.buildFccShells(),this.atmoMat=new Ee({uniforms:{uTint:{value:new Bt(.16,.28,.62)},uLum:{value:1}},vertexShader:`
        varying vec3 vN;
        varying vec3 vView;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vView = cameraPosition - w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        uniform vec3 uTint;
        uniform float uLum;
        varying vec3 vN;
        varying vec3 vView;
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(vView);
          float fres = pow(1.0 - abs(dot(n, v)), 2.6);
          vec3 col = mix(vec3(0.16, 0.28, 0.62), uTint, 0.4);
          gl_FragColor = vec4(col, fres * 0.34 * uLum);
        }
      `,side:De,transparent:!0,depthWrite:!1}),this.atmoMesh=new xe(new Ai(1.028,64,64),this.atmoMat),this.scene.add(this.atmoMesh),this.applyEarthLook(),this.sgrLocal=wv(bv,Ev,1);const i=Tv(this.sgrLocal);this.galaxyGroup=i.group,this.galaxyEquatorMat=i.equatorMat,this.galaxyDonut=i.donut,this.galaxyDonutMat=i.donutMat,this.starShell=Av(l=>{this.galaxyDonutMat.uniforms.uGaia.value=l,this.renderer.capabilities.maxTextureSize>=8192&&window.setTimeout(()=>void this.upgradeSkyTo8k(),4e3)}),this.scene.add(this.starShell),this.starShell.add(this.galaxyGroup),this.galaxyOn=!0,this.galaxyGroup.visible=!0,this.syncLensScale(),this.satGeo=new _e,this.satGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aColor",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aSize",new Kt(new Float32Array(1),1)),this.satMat=new Ee({uniforms:{uScale:{value:1},uScint:{value:0},uTime:{value:0}},vertexShader:sv,fragmentShader:rv,transparent:!0,depthWrite:!1,blending:Ye});const s=new Za(this.satGeo,this.satMat);s.frustumCulled=!1,this.scene.add(s),this.strobeGeo=new _e,this.strobeGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.strobeGeo.setAttribute("aKind",new Kt(new Float32Array(1),1)),this.strobeGeo.setAttribute("aPhase",new Kt(new Float32Array(1),1)),this.strobeGeo.setDrawRange(0,0),this.strobeMat=new Ee({uniforms:{uScale:{value:1},uTime:{value:0},uNew:{value:new F(1,.96,.76)},uDtc:{value:new F(1,.37,.86)}},vertexShader:av,fragmentShader:ov,transparent:!0,depthWrite:!1,blending:Ye});const r=new Za(this.strobeGeo,this.strobeMat);r.frustumCulled=!1,r.renderOrder=2,this.scene.add(r),this.islMat=new Ee({uniforms:{uCam:{value:new F},uColor:{value:new Bt(14726202)},uOpacity:{value:.26},uTime:{value:0},uFlow:{value:1},uScint:{value:0}},vertexShader:nv,fragmentShader:iv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ye}),this.islMat.defaultAttributeValues.aColor=[1,1,1],this.islMat.defaultAttributeValues.aT=0,this.islMat.defaultAttributeValues.aSeed=0,this.islMat.defaultAttributeValues.aCross=0,this.islMat.defaultAttributeValues.aOther=[0,0,0],this.feederMat=Br(new Bt(3072200),.82),this.pathMat=Br(new Bt(16773544),.95),this.islGeo=new _e,this.feederGeo=new _e,this.pathGeo=new _e,this.islSegs=new Ji(this.islGeo,this.islMat),this.feederSegs=new Ji(this.feederGeo,this.feederMat),this.pathSegs=new Ji(this.pathGeo,this.pathMat),this.islSegs.frustumCulled=!1,this.feederSegs.frustumCulled=!1,this.pathSegs.frustumCulled=!1,this.pathSegs.renderOrder=3,this.scene.add(this.islSegs,this.feederSegs,this.pathSegs),this.userMesh=new Dc(new Ai(.016,12,10),new Mn({color:10414079}),8),this.userMesh.count=0,this.userMesh.instanceMatrix.setUsage(qn),this.scene.add(this.userMesh),this.dishPanel=new xe(new qs(.011,.011,.0024,6),new Mn({color:15258762})),this.dishStem=new xe(new qs(.0012,.0018,.012,6),new Mn({color:12886602}));const a=new qs(vh,xh,1,28,1,!0);for(let l=0;l<3;l++){const c=_v(a,l===0?1:.7);this.holoBeams.push(c),this.dishGroup.add(c.cone,c.mark,c.markWire,...c.rings)}this.packets=new Dc(new tr(.0024,0),new Mn({vertexColors:!0,transparent:!0,opacity:.95,blending:Ye,depthWrite:!1}),16),this.packets.instanceMatrix.setUsage(qn),this.packets.count=0,this.packets.frustumCulled=!1;const o=new Bt;for(let l=0;l<16;l++)o.set(12186879),this.packets.setColorAt(l,o);this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0),this.dishGroup.add(this.dishPanel,this.dishStem,this.packets),this.dishGroup.visible=!1,this.dishGroup.renderOrder=4,this.scene.add(this.dishGroup),this.trailGeo=new _e,this.trailLine=new au(this.trailGeo,pv(new Bt(9105663),.92)),this.trailLine.renderOrder=5,this.trailLine.visible=!1,this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this.gwGeo=new _e,this.gwGeo.setAttribute("position",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aColor",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aSize",new Kt(new Float32Array(400),1)),this.gwGeo.setDrawRange(0,0),this.gwPoints=new Za(this.gwGeo,this.satMat),this.gwPoints.frustumCulled=!1,this.scene.add(this.gwPoints);for(let l=0;l<400;l++)this.gwPhase[l]=Math.random()*Math.PI*2;window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&new ResizeObserver(()=>this.resize()).observe(t),window.addEventListener("orientationchange",()=>{requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),350)}),this.syncSatScale()}viewSize(){const t=this.renderer.domElement;return{w:t.clientWidth||window.innerWidth,h:t.clientHeight||window.innerHeight}}resize(){const{w:t,h:e}=this.viewSize();this.camera.aspect=t/e||1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.syncSatScale(),this.applyZoomLimits(!1)}syncSatScale(){this.satMat.uniforms.uScale.value=this.renderer.getSize(this.size2).y*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value}coverDistance(){const t=this.camera.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*Math.max(this.camera.aspect,.05));return 1.02/Math.tan(Math.min(t,e)/2)}zoomLimits(){const t=this.coverDistance();return{min:1.048,max:Math.max(t*4.2,12),cover:t}}applyZoomLimits(t){const{min:e,max:i,cover:s}=this.zoomLimits();this.controls.target.set(0,0,0),this.controls.minDistance=e,this.controls.maxDistance=i;const r=this.camera.position.clone();r.lengthSq()<1e-8&&r.set(.2,.45,1);const a=t?s:ss.clamp(r.length(),e,i);r.setLength(a),this.camera.position.copy(r),this.controls.update(),this.syncLensScale()}syncLensScale(){if(!this.galaxyDonut)return;const t=this.zoomLimits().max;this.galaxyDonut.scale.setScalar(Bu(this.sgrScale,t))}setTracking(t){if(this.tracking===t)return;this.tracking=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.25:2));const{w:e,h:i}=this.viewSize();this.renderer.setSize(e,i,!1),this.syncSatScale()}allocateSats(t){this.satCount=t,this.satScene=new Float32Array(t*3);const e=new Kt(new Float32Array(t*3),3),i=new Kt(new Float32Array(t*3),3),s=new Kt(new Float32Array(t),1);e.setUsage(qn),i.setUsage(qn),s.setUsage(qn),this.satGeo.setAttribute("position",e),this.satGeo.setAttribute("aColor",i),this.satGeo.setAttribute("aSize",s),this.satGeo.setDrawRange(0,t),this.satStyleKey=""}setSatellites(t,e,i){const s=this.satGeo.getAttribute("position"),r=this.satGeo.getAttribute("aColor"),a=this.satGeo.getAttribute("aSize"),o=s.array,l=a.array,c=r.array,h=Math.min(e.length,this.satCount),u=1/Ci,d=this.refreshSatStyle(i);for(let f=0;f<h;f++){const _=f*3,x=t[_]*u,g=t[_+2]*u,m=-t[_+1]*u;this.satScene[_]=x,this.satScene[_+1]=g,this.satScene[_+2]=m,o[_]=x,o[_+1]=g,o[_+2]=m;const T=e[f].kind,E=this.bright[T]??1,S=this.opacity[T]??1,I=i[T]&&E>.02&&S>.02&&(x!==0||g!==0||m!==0)&&Math.hypot(x,g,m)>1.02;if(l[f]=I?du[T]*Math.max(.22,Math.min(2.2,E)):0,d){const A=this.satRgb[T];c[_]=A[0],c[_+1]=A[1],c[_+2]=A[2]}}s.needsUpdate=!0,a.needsUpdate=!0,d&&(r.needsUpdate=!0),this.updateStrobes(e,i,h)}updateStrobes(t,e,i){var o,l;const s=`${i}:${e.newest?1:0}:${e.dtc?1:0}:${((o=t[0])==null?void 0:o.norad)??0}:${((l=t[i-1])==null?void 0:l.norad)??0}`;if(s!==this.strobeKey){this.strobeKey=s;const c=[],h=[];for(let _=0;_<i;_++){const x=t[_];e[x.kind]&&(e.newest&&x.newest?(c.push(_),h.push(1)):e.dtc&&x.dtc&&(c.push(_),h.push(2)))}this.strobeIdx=Int32Array.from(c);const u=c.length,d=new Float32Array(Math.max(1,u));for(let _=0;_<u;_++){const x=t[c[_]];d[_]=h[_]===1?x.ma0/360*.6%1:(x.plane*.618%1+x.norad%7*.05)%1}const f=new Kt(Float32Array.from(h.length?h:[0]),1);this.strobeGeo.setAttribute("position",new Kt(new Float32Array(Math.max(1,u)*3),3)),this.strobeGeo.setAttribute("aKind",f),this.strobeGeo.setAttribute("aPhase",new Kt(d,1)),this.strobeGeo.setDrawRange(0,u)}const r=this.strobeGeo.getAttribute("position").array,a=this.strobeIdx;for(let c=0;c<a.length;c++){const h=a[c]*3,u=this.satScene[h],d=this.satScene[h+1],f=this.satScene[h+2],_=Math.hypot(u,d,f)>1.02;r[c*3]=_?u:0,r[c*3+1]=_?d:0,r[c*3+2]=_?f:0}this.strobeGeo.getAttribute("position").needsUpdate=!0}applyStrobeLook(){const t=(e,i)=>{const s=ra(Le[e]),r=this.bright[e]??1,a=this.opacity[e]??1,o=Ge(s,this.hue[e]??rs(Le[e]),r);i.set(o[0]*a,o[1]*a,o[2]*a)};t("newest",this.strobeMat.uniforms.uNew.value),t("dtc",this.strobeMat.uniforms.uDtc.value)}refreshSatStyle(t){let e="";for(const i of Object.keys(Qi))e+=`${i}:${t[i]?1:0}:${this.hue[i]}:${this.bright[i]}:${this.opacity[i]}|`;if(e===this.satStyleKey)return!1;this.satStyleKey=e;for(const i of Object.keys(Qi)){const s=this.bright[i]??1,r=this.opacity[i]??1,a=Ge(Qi[i],this.hue[i]??qo(Qi[i]),s);this.satRgb[i]=[a[0]*r,a[1]*r,a[2]*r]}return!0}setGateways(t,e){var a,o;const i=Math.min(t.length,400),s=`${i}:${e.gateway?1:0}:${e.planned?1:0}:${((a=t[0])==null?void 0:a.name)??""}:${((o=t[i-1])==null?void 0:o.name)??""}`;if(s===this.gwStyleKey&&this.gwN===i){for(let l=0;l<i;l++){const c=Yc(t[l].status),h=c===1?e.gateway:c===2?e.planned:e.gateway||e.planned;this.gwKind[l]=h?c:0}return}this.gwStyleKey=s,this.gwN=i;const r=this.gwGeo.getAttribute("position");for(let l=0;l<i;l++){const c=t[l],h=Yc(c.status),u=h===1?e.gateway:h===2?e.planned:e.gateway||e.planned,[d,f,_]=kn(c.lat,c.lon,18);r.setXYZ(l,d,f,_),this.gwKind[l]=u?h:0}r.needsUpdate=!0,this.gwGeo.setDrawRange(0,i)}pulseGateways(t){if(this.gwN===0)return;const e=this.gwGeo.getAttribute("aColor"),i=this.gwGeo.getAttribute("aSize");for(let s=0;s<this.gwN;s++){const r=this.gwKind[s];if(r===0){i.setX(s,0);continue}const a=this.gwPhase[s],o=.5+.5*Math.sin(t*7.4+a)*Math.sin(t*3.05+a*1.8),l=r===2?"planned":"gateway",c=this.bright[l]??1,h=this.hue[l]??140,u=this.opacity[l]??1;if(c<=.02||u<=.02){i.setX(s,0);continue}const d=c;if(r===3){const f=.5+.5*Math.sin(t*5.8+a),_=[ts[0]+(to[0]-ts[0])*f,ts[1]+(to[1]-ts[1])*f,ts[2]+(to[2]-ts[2])*f],x=Ge(_,h,c);e.setXYZ(s,x[0]*u,x[1]*u,x[2]*u),i.setX(s,Yo*(.72+.5*o)*d)}else if(r===1){const f=.72+.4*o,_=Ge(J_,h,c*f);e.setXYZ(s,_[0]*u,_[1]*u,_[2]*u),i.setX(s,Yo*(.78+.34*o)*d)}else{const f=.7+.35*o,_=Ge(Q_,h,c*f);e.setXYZ(s,_[0]*u,_[1]*u,_[2]*u),i.setX(s,Z_*(.8+.3*o)*d)}}e.needsUpdate=!0,i.needsUpdate=!0}setLines(t,e,i,s,r=new Uint8Array(0),a=new Uint8Array(0),o){this.setIsl(t,i,r,a,o),Kc(this.feederGeo,e),this.feederGeo.computeBoundingSphere(),this.feederShown=s,this.applyLinkBright()}setIsl(t,e,i=new Uint8Array(0),s=new Uint8Array(0),r){const a=new Kt(new Float32Array(t),3);a.setUsage(qn),this.islGeo.setAttribute("position",a),this.islGeo.setDrawRange(0,t.length/3);const o=t.length/3,l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o);for(let d=0;d+1<o;d+=2){l[d+1]=1;const f=d>>1,_=r?r[f]:Math.abs(Math.sin(t[d*3]*91.7+t[d*3+1]*47.3+t[d*3+2]*13.1)*43758.5453)%1;c[d]=_,c[d+1]=_;const x=s[f]??0?.55:0;h[d]=x,h[d+1]=x}this.islGeo.setAttribute("aT",new Kt(l,1)),this.islGeo.setAttribute("aSeed",new Kt(c,1)),this.islGeo.setAttribute("aCross",new Kt(h,1));const u=new Kt(new Float32Array(t.length),3);u.setUsage(qn),this.islGeo.setAttribute("aOther",u),this.syncIslOther(),this.islKind=i,this.islShown=e,this.applyLinkBright()}moveIsl(t){const e=this.islGeo.getAttribute("position");if(!e)return!1;const i=e.array,s=i.length/6;return t(i)!==s?!1:(e.needsUpdate=!0,this.syncIslOther(),!0)}islLineCount(){const t=this.islGeo.getAttribute("position");return t?t.count/2:0}syncIslOther(){const t=this.islGeo.getAttribute("position"),e=this.islGeo.getAttribute("aOther");if(!t||!e)return;const i=t.array,s=e.array;for(let r=0;r+5<i.length;r+=6)s[r]=i[r+3],s[r+1]=i[r+4],s[r+2]=i[r+5],s[r+3]=i[r],s[r+4]=i[r+1],s[r+5]=i[r+2];e.needsUpdate=!0}setLayerBright(t,e){this.bright[t]=e,this.applyLayerLook(t)}setLayerOpacity(t,e){this.opacity[t]=Math.max(0,Math.min(1,e)),this.applyLayerLook(t)}applyLayerLook(t){(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setLayerHue(t,e){this.hue[t]=(e%360+360)%360,(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setGalaxyLayer(t){this.galaxyOn!==t&&(this.galaxyOn=t,t?this.applyGalaxyLook():(this.galaxyGroup.visible=!1,this.galaxyEquatorMat.uniforms.uOpacity.value=0,this.galaxyDonutMat.uniforms.uGain.value=0,this.clearSgrHold()))}setEarthLayer(t){this.earthOn!==t&&(this.earthOn=t,this.applyEarthLook())}setCoastLayer(t){this.coastOn!==t&&(this.coastOn=t,t?this.applyCoastLook():(this.coastLine.visible=!1,this.coastMat.uniforms.uOpacity.value=0))}setShellsLayer(t){this.shellsOn!==t&&(this.shellsOn=t,this.applyShellsLook())}buildFccShells(){const e=[];ya.forEach((r,a)=>{const o=r.incDeg*Math.PI/180,l=a*40,c=h=>{const u=Math.asin(Math.sin(o)*Math.sin(h))*180/Math.PI,d=l+Math.atan2(Math.cos(o)*Math.sin(h),Math.cos(h))*180/Math.PI;return kn(u,d,r.altKm)};for(let h=0;h<192;h++)e.push(...c(h/192*Math.PI*2),...c((h+1)/192*Math.PI*2))});const i=new _e;i.setAttribute("position",new ge(e,3));const s=new Ji(i,this.shellMat);s.frustumCulled=!1,this.shellGroup.add(s);for(const r of[.9975,1.0025]){const a=new Ji(i,this.shellHaloMat);a.scale.setScalar(r),a.frustumCulled=!1,this.shellGroup.add(a)}this.shellGroup.renderOrder=1,this.scene.add(this.shellGroup),this.applyShellsLook()}applyShellsLook(){const t=this.bright.shells??1,e=this.opacity.shells??1,i=Ge([.62,.71,1],this.hue.shells??rs(Le.shells),Math.max(0,t)),s=this.shellsOn&&t>.02&&e>.02;this.shellMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellHaloMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellMat.uniforms.uOpacity.value=s?Math.min(.9,.5*Math.pow(t,.8)*e):0,this.shellHaloMat.uniforms.uOpacity.value=s?Math.min(.35,.16*Math.pow(t,.8)*e):0,this.shellGroup.visible=s}async captureJpeg(){await this.ensureGaia8k();const t=this.renderer.domElement,e=Math.max(.25,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight)),i=this.renderer.getContext(),s=Math.min(8192,Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE))||8192,Number(i.getParameter(i.MAX_TEXTURE_SIZE))||8192),r=s>=8192?[8192,4096]:[Math.min(s,4096)];for(const a of r){const o=this.captureAt(a,e);if(o)return o}return this.render(),this.renderer.domElement.toDataURL("image/jpeg",.92)}async upgradeSkyTo8k(){await this.ensureGaia8k();const t=this.gaia8k;if(!t)return;const e=this.starShell.material,i=e.map;i!==t&&(e.map=t,e.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=t,i==null||i.dispose())}setReducedMotion(t){this.reducedMotion=t,this.setMeshFlow(t?0:1),this.setScintillate(t?0:this.scintWanted)}setScintillate(t){this.reducedMotion||(this.scintWanted=Math.max(0,Math.min(1,t))),this.scint=this.reducedMotion?0:Math.max(0,Math.min(1,t)),this.satMat.uniforms.uScint.value=this.scint,this.islMat.uniforms.uScint.value=this.scint,aa.uScint.value=this.scint*.9}setMeshFlow(t){this.islMat.uniforms.uFlow.value=Math.max(0,Math.min(1,t))}zoomBy(t){if(!Number.isFinite(t)||t<=0)return;const{min:e,max:i}=this.zoomLimits();if(this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold){this.sgrDist=ss.clamp(this.sgrDist*t,e,i),this.updateSgrWorld(),this.poseSgrLock();return}const s=ss.clamp(this.camera.position.length()*t,e,i);this.camera.position.setLength(s),this.controls.update()}async ensureGaia8k(){if(this.gaia8k||this.gaia8kTried)return;this.gaia8kTried=!0;const e=this.starShell.material.map;await new Promise(i=>{new Xo().load(je("textures/gaia-starmap-8k.jpg"),s=>{s.colorSpace=Re,s.anisotropy=8,s.flipY=!0,s.wrapS=Ks,s.wrapT=On,this.gaia8k=s,i()},void 0,()=>i())}),e&&this.gaia8k}captureAt(t,e){const i=e>=1?t:Math.max(1,Math.round(t*e)),s=e>=1?Math.max(1,Math.round(t/e)):t,r=this.starShell.material,a=r.map,o=this.galaxyDonutMat.uniforms.uGaia.value,l=new hi(i,s,{minFilter:tn,magFilter:tn,format:en,type:bn,colorSpace:Re}),c=this.renderer.getPixelRatio(),h=this.camera.aspect,u=this.satMat.uniforms.uScale.value;try{this.gaia8k&&(r.map=this.gaia8k,r.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=this.gaia8k),this.renderer.setPixelRatio(1),this.renderer.setRenderTarget(l),this.camera.aspect=i/s,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=s*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,this.renderer.render(this.scene,this.camera);const d=new Uint8Array(i*s*4);this.renderer.readRenderTargetPixels(l,0,0,i,s,d);const f=document.createElement("canvas");f.width=i,f.height=s;const _=f.getContext("2d");if(!_)return null;const x=_.createImageData(i,s),g=i*4;for(let m=0;m<s;m++){const T=(s-1-m)*g;x.data.set(d.subarray(T,T+g),m*g)}return _.putImageData(x,0,0),f.toDataURL("image/jpeg",.9)}catch{return null}finally{this.renderer.setRenderTarget(null),this.renderer.setPixelRatio(c),this.camera.aspect=h,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=u,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,a&&(r.map=a,r.needsUpdate=!0),this.galaxyDonutMat.uniforms.uGaia.value=o,l.dispose()}}setOrbitLayer(t){this.orbitOn!==t&&(this.orbitOn=t,t?this.applyTrailBright():this.trailLine.visible=!1)}applyTrailBright(){const t=this.bright.orbit??1,e=this.opacity.orbit??1,i=Ge([.12,.72,.92],this.hue.orbit??188,t),s=this.trailLine.material;s.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),s.uniforms.uOpacity.value=Math.min(1,.92*Math.pow(t,1.2)*e),this.trailLine.visible=this.orbitOn&&this.trailHeld&&t>.02&&e>.02}applyGalaxyLook(){const t=this.bright.galaxy??1,e=this.opacity.galaxy??1,i=Ge([1,.694,.29],this.hue.galaxy??32,t);this.galaxyEquatorMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.galaxyEquatorMat.uniforms.uOpacity.value=Math.min(1,.92*e),this.galaxyDonutMat.uniforms.uTint.value.set(i[0],i[1],i[2]),this.galaxyDonutMat.uniforms.uGain.value=Math.min(1.35,Math.pow(t,.7))*e,this.galaxyGroup.visible=this.galaxyOn&&(t>.02||e>.02)&&e>.02}applyEarthLook(){const t=this.bright.earth??1,e=this.opacity.earth??1,i=rs(Le.earth),s=this.hue.earth??i,r=Ge(ra(Le.earth),s,1),a=Math.abs((s-i+540)%360-180),o=Math.max(0,Math.min(1,a/18));this.earthMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.earthMat.uniforms.uLum.value=Math.max(0,t)*e,this.earthMat.uniforms.uMix.value=o,this.atmoMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.atmoMat.uniforms.uLum.value=Math.max(0,t)*e;const l=this.earthOn&&t>.02&&e>.02;this.earthMesh.visible=l,this.atmoMesh.visible=l}applyCoastLook(){const t=this.bright.coast??1,e=this.opacity.coast??1,i=Ge([.91,.89,.86],this.hue.coast??rs(Le.coast),Math.max(0,t)),s=.55+.9*Math.pow(Math.max(0,t),.65);this.coastMat.uniforms.uColor.value.setRGB(i[0]*s,i[1]*s,i[2]*s),this.coastMat.uniforms.uOpacity.value=this.coastOn&&t>.02&&e>.02?Math.min(1,(.42+.58*Math.pow(t,.5))*e):0,this.coastLine.visible=this.coastOn&&t>.02&&e>.02}applyLinkBright(){const t=this.bright.isl??1,e=this.bright.feeder??1,i=this.opacity.isl??1,s=this.opacity.feeder??1,r=Ge([.18,.878,.784],this.hue.feeder??174,e);if(this.islMat.uniforms.uOpacity.value=this.islShown&&t>.02&&i>.02?Math.min(1,.24*Math.pow(t,1.45)*i):0,this.feederMat.uniforms.uOpacity.value=this.feederShown&&e>.02&&s>.02?Math.min(1,.78*Math.pow(e,1.25)*s):0,this.islMat.uniforms.uColor.value.setRGB(1,1,1),this.feederMat.uniforms.uColor.value.setRGB(r[0],r[1],r[2]),this.islSegs.visible=this.islShown&&t>.02&&i>.02,this.feederSegs.visible=this.feederShown&&e>.02&&s>.02,this.paintIslColors(),this.pathShown){const a=Ge([1,.945,.659],this.hue.isl??44,t);this.pathMat.uniforms.uOpacity.value=Math.min(1,.95*Math.pow(t,1.25)*i),this.pathMat.uniforms.uColor.value.setRGB(a[0],a[1],a[2]),this.pathSegs.visible=!0}}paintIslColors(){const t=this.islGeo.getAttribute("position"),e=t?t.count:0;if(e<=0)return;let i=this.islGeo.getAttribute("aColor");(!i||i.count!==e)&&(i=new Kt(new Float32Array(e*3),3),i.setUsage(qn),this.islGeo.setAttribute("aColor",i));const s=i.array,r=["leo53","leo43","polar","raising","deorbit","vleo"],a=Ge([.878,.706,.227],this.hue.isl??44,this.bright.isl??1),o=this.opacity.isl??1;for(let l=0;l<e;l++){const c=this.islKind[l],h=r[c],u=h?Ge(Qi[h],this.hue[h]??qo(Qi[h]),this.bright[h]??1):a,d=h?this.opacity[h]??1:o,f=l*3;s[f]=u[0]*d,s[f+1]=u[1]*d,s[f+2]=u[2]*d}i.needsUpdate=!0}setUsers(t){this.userMesh.count=t.length;for(let e=0;e<t.length;e++){const[i,s,r]=kn(t[e].lat,t[e].lon,24);this.dummy.position.set(i,s,r),this.dummy.quaternion.identity(),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.userMesh.setMatrixAt(e,this.dummy.matrix)}this.userMesh.instanceMatrix.needsUpdate=!0}setUserPath(t){Kc(this.pathGeo,t),this.pathGeo.computeBoundingSphere(),this.pathShown=t.length>=6,this.pathShown?this.applyLinkBright():(this.pathMat.uniforms.uOpacity.value=0,this.pathSegs.visible=!1)}setDishLook(t){if(!t){this.dishGroup.visible=!1,this.dishLook=null,this.packets.count=0;for(const a of this.holoBeams)zr(a);this.fly=null,this.nadirHold=!1,this.clearSgrHold(),this.controls.enabled=!0;return}const e=new F(...kn(t.lat,t.lon,t.altKm??.012)),i=new F(t.dir[0],t.dir[1],t.dir[2]).normalize();this.dishLook={origin:e,boresight:i,locks:gv(t)},this.dishGroup.visible=!0;const s=new F(0,1,0);this.dishGroup.position.copy(e),this.dishPanel.quaternion.setFromUnitVectors(s,i),this.dishPanel.position.copy(i.clone().multiplyScalar(.004));const r=e.clone().normalize();this.dishStem.position.copy(r.clone().multiplyScalar(-.006)),this.dishStem.quaternion.setFromUnitVectors(s,r),t.frame&&this.frameToDish(e,i)}frameToDish(t,e){this.clearSgrHold();const{min:i,max:s}=this.zoomLimits(),[r,a,o]=Nu({location:[t.x,t.y,t.z],camera:[this.camera.position.x,this.camera.position.y,this.camera.position.z],minDist:i,maxDist:s});this.startFly(new F(r,a,o))}frameSgrA(){if(!this.galaxyOn){this.clearSgrHold();return}this.updateSgrWorld();const{min:t,max:e}=this.zoomLimits();this.sgrDist=ss.clamp(e,t,e),this.sgrHold=!0,this.controls.enableZoom=!0,this.syncLensScale(),this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist))}setSgrZoom(t){if(!this.galaxyOn){this.clearSgrHold();return}const{min:e,max:i}=this.zoomLimits(),s=Math.max(0,Math.min(1,t));this.sgrDist=i+s*(e-i),this.sgrHold=!0,this.nadirHold=!0,this.controls.enableZoom=!0,this.fly=null,this.controls.enabled=!0,this.updateSgrWorld(),this.poseSgrLock()}sgrZoomT(){const{min:t,max:e}=this.zoomLimits();return e<=t?0:Math.max(0,Math.min(1,(e-this.sgrDist)/(e-t)))}setSgrScale(t){this.sgrScale=Math.max(0,Math.min(1,t)),this.syncLensScale()}sgrScaleT(){return this.sgrScale}skyProbe(t){this.setSun(t),this.updateSgrWorld(),this.galaxyDonut.updateMatrixWorld(!0);const e=new F().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();return{sgr:this.sgrWorld.toArray(),marker:e.toArray(),shell:this.starShell.matrixWorld.toArray()}}updateSgrWorld(){this.starShell.updateMatrixWorld(!0),this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize()}poseSgrLock(){this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist),this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)}clearSgrHold(){this.sgrHold&&this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold&&(this.nadirHold=!1),this.sgrHold=!1,this.controls.enableZoom=!0}startFly(t){this.nadirHold=!0,!(t.distanceToSquared(this.camera.position)<1e-8)&&(this.fly={from:this.camera.position.clone(),to:t,t:0},this.controls.enabled=!1)}updateDishLocks(t){this.dishLook&&(this.dishLook.locks=t.map(e=>({pos:new F(...e.pos),role:e.role,strength:e.strength})))}pickEarth(t,e){const i=this.renderer.domElement.getBoundingClientRect(),s=new Ft((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),r=new Gc;r.setFromCamera(s,this.camera);const a=r.ray.origin,o=r.ray.direction,l=o.dot(o),c=2*a.dot(o),h=a.dot(a)-1,u=c*c-4*l*h;if(u<0)return null;const d=Math.sqrt(u);let f=(-c-d)/(2*l);if(f<0&&(f=(-c+d)/(2*l)),f<0)return null;const _=a.x+o.x*f,x=a.y+o.y*f,g=a.z+o.z*f,m=_,T=-g,S=Math.atan2(x,Math.hypot(m,T))*180/Math.PI,I=Math.atan2(T,m)*180/Math.PI;return{lat:S,lon:I}}setTrail(t){if(!t||t.length<6){this.trailHeld=!1,this.trailLine.visible=!1;return}const e=t.length/3,i=new Float32Array(e*3);let s=0;for(let r=0;r<e;r++){const a=t[r*3],o=t[r*3+1],l=t[r*3+2];if(a===0&&o===0&&l===0)continue;const[c,h,u]=Di(a,o,l);i[s*3]=c,i[s*3+1]=h,i[s*3+2]=u,s++}if(s<2){this.trailHeld=!1,this.trailLine.visible=!1;return}this.trailGeo.setAttribute("position",new Kt(i,3)),this.trailGeo.setDrawRange(0,s),this.trailGeo.computeBoundingSphere(),this.trailHeld=!0,this.applyTrailBright()}pick(t,e,i,s){const r=this.renderer.domElement.getBoundingClientRect(),a=new Ft((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),o=new Gc;o.setFromCamera(a,this.camera);const l=o.ray.origin,c=o.ray.direction;let h=-1,u=.03;const d=this.camera.position.length();u*=d*.45;for(let f=0;f<this.satCount;f++){if(!s[i[f].kind])continue;const _=this.satScene[f*3],x=this.satScene[f*3+1],g=this.satScene[f*3+2];if(Math.hypot(_,x,g)<1.02)continue;const T=_-l.x,E=x-l.y,S=g-l.z,I=T*c.x+E*c.y+S*c.z;if(I<0)continue;const A=l.x+c.x*I-_,P=l.y+c.y*I-x,U=l.z+c.z*I-g,w=Math.hypot(A,P,U);w<u&&(u=w,h=f)}return h}satScenePos(t){return[this.satScene[t*3],this.satScene[t*3+1],this.satScene[t*3+2]]}async loadCoastlines(t){try{const e=await fetch(je("data/coastline.bin"));if(!e.ok)return;const i=new Float32Array(await e.arrayBuffer()),s=new _e;s.setAttribute("position",new Kt(i,3)),t.geometry.dispose(),t.geometry=s,this.applyCoastLook()}catch{}}setSun(t){this.starShell.rotation.y=-Hu(t)}applyHorizonGrab(){const t=this.camera.position.length();if(t<1e-6)return;const{min:e,cover:i}=this.zoomLimits(),s=i*.92,r=e+.012;let a=0;if(t<=r)a=1;else if(t<s){const c=(s-t)/(s-r);a=c*c*(3-2*c)}if(this.controls.rotateSpeed=.6*(1-.42*a),this.camera.up.copy(this.worldUp),a<=.001){this.camera.lookAt(0,0,0);return}this.nadir.copy(this.camera.position).multiplyScalar(1/t),this.ahead.copy(this.worldUp).addScaledVector(this.nadir,-this.worldUp.dot(this.nadir)),this.ahead.lengthSq()<1e-8&&(this.ahead.set(1,0,0).addScaledVector(this.nadir,-this.nadir.x),this.ahead.lengthSq()<1e-8&&this.ahead.set(0,0,1).addScaledVector(this.nadir,-this.nadir.z)),this.ahead.normalize();const o=Math.asin(Math.min(.999,1/t)),l=a*o;this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(l)).addScaledVector(this.ahead,Math.sin(l)),this.visualUp.copy(this.worldUp).lerp(this.nadir,a).normalize(),this.camera.up.copy(this.visualUp),this.camera.lookAt(this.camera.position.x+this.lookDir.x,this.camera.position.y+this.lookDir.y,this.camera.position.z+this.lookDir.z)}render(){const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.frameMs)/1e3));if(this.frameMs=t,this.controls.dampingFactor=1-Math.pow(1-this.dampBase,e*60),this.camera.up.copy(this.worldUp),this.controls.target.set(0,0,0),this.fly){this.fly.t=Math.min(1,this.fly.t+e/.45);const a=1-(1-this.fly.t)**3;this.camera.position.lerpVectors(this.fly.from,this.fly.to,a);const o=this.fly.from.length(),l=this.fly.to.length();this.camera.position.setLength(o+(l-o)*a),this.camera.lookAt(0,0,0),this.fly.t>=1&&(this.fly=null,this.controls.enabled=!0,this.controls.update())}else this.sgrHold||this.controls.update();if(this.sgrHold&&!this.fly){this.controls.update();const{min:a,max:o}=this.zoomLimits();this.sgrDist=ss.clamp(this.camera.position.length(),a,o),this.updateSgrWorld(),this.poseSgrLock()}else this.fly||this.nadirHold?(this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)):this.applyHorizonGrab();const i=this.camera.position,s=t*.001;this.islMat.uniforms.uCam.value.copy(i),this.feederMat.uniforms.uCam.value.copy(i),this.pathMat.uniforms.uCam.value.copy(i),this.coastMat.uniforms.uCam.value.copy(i),this.shellMat.uniforms.uCam.value.copy(i),this.shellHaloMat.uniforms.uCam.value.copy(i),this.pulseGateways(s);const r=this.reducedMotion?12.5:s;this.strobeMat.uniforms.uTime.value=r,this.islMat.uniforms.uTime.value=r,this.satMat.uniforms.uTime.value=r,aa.uTime.value=r,this.dishLook&&this.poseHoloBeams(s),this.galaxyOn&&(this.galaxyDonut.lookAt(i),this.starShell.updateMatrixWorld(!0),this.shellInv.copy(this.starShell.matrixWorld).invert(),this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv),this.galaxyDonutMat.uniforms.uTime.value=s,this.galaxyEquatorMat.uniforms.uTime.value=this.reducedMotion?0:s),this.renderer.render(this.scene,this.camera)}poseHoloBeams(t){const e=this.dishLook;if(!e)return;const{origin:i,boresight:s,locks:r}=e,a=[8,6,2];let o=0;if(r.length===0){const l=xv(i,s,vv);o+=jc(this.holoBeams[0],this.dummy,this.packets,s,l,t,.7,o,6,!1);for(let c=1;c<this.holoBeams.length;c++)zr(this.holoBeams[c]);this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0);return}for(let l=0;l<this.holoBeams.length;l++){const c=r[l],h=this.holoBeams[l];if(!c||c.strength<.02){zr(h);continue}const u=c.pos.clone().sub(i),d=Math.max(.035,u.length());if(u.lengthSq()<1e-10){zr(h);continue}u.normalize(),o+=jc(h,this.dummy,this.packets,u,d,t,c.strength,o,a[l]??0,!0)}this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0)}}function gv(n){var t;return(t=n.locks)!=null&&t.length?n.locks.map(e=>({pos:new F(...e.pos),role:e.role,strength:e.strength})):n.lock?[{pos:new F(...n.lock),role:"active",strength:1}]:[]}function _v(n,t){const e=yv(8317183,16769162,t),i=new xe(n,e);i.frustumCulled=!1,i.visible=!1;const s=[];for(let o=0;o<5;o++)s.push(Mv(10285055));const r=new xe(new tr(.01,0),new Mn({color:8317183,transparent:!0,opacity:.95,blending:Ye,depthWrite:!1})),a=new xe(new tr(.016,0),new Mn({color:16726858,transparent:!0,opacity:.55,blending:Ye,depthWrite:!1,wireframe:!0}));return r.visible=!1,a.visible=!1,{cone:i,coneMat:e,rings:s,mark:r,markWire:a}}function zr(n){n.cone.visible=!1,n.mark.visible=!1,n.markWire.visible=!1;for(const t of n.rings)t.visible=!1}function jc(n,t,e,i,s,r,a,o,l,c){const h=new F(0,1,0),u=new ui().setFromUnitVectors(h,i);n.cone.visible=!0,n.coneMat.uniforms.uOpacity.value=.9*a,n.coneMat.uniforms.uTime.value=r,n.cone.position.copy(i).multiplyScalar(s*.5),n.cone.quaternion.copy(u);const d=yh(s);n.cone.scale.set(d.radial,d.length,d.radial);const f=n.rings.length;for(let x=0;x<f;x++){const g=(r*.22+x/f)%1,m=.012+g*Math.max(.02,s-.02),T=Math.min(1,m/Math.max(s,1e-4));n.rings[x].visible=!0,Sv(n.rings[x],i,u,m,Uu(s,T),(1-g)*.8*a)}if(c){const x=i.clone().multiplyScalar(s);n.mark.visible=!0,n.markWire.visible=!0,n.mark.position.copy(x),n.markWire.position.copy(x);const g=1+.18*Math.sin(r*5);n.mark.scale.setScalar(g*(.72+.28*a)),n.markWire.scale.setScalar((1.15+.2*Math.sin(r*3.4+1.2))*(.72+.28*a)),n.mark.material.opacity=.95*a,n.markWire.material.opacity=.55*a,n.mark.material.color.set(a>.8?8317183:16769162)}else n.mark.visible=!1,n.markWire.visible=!1;const _=new Bt(a>.8?12186879:16769162);for(let x=0;x<l;x++){const m=.01+(r*.42+x/Math.max(1,l))%1*Math.max(.02,s-.02);t.position.copy(i).multiplyScalar(m),t.quaternion.copy(u),t.scale.setScalar(.75+.25*a),t.updateMatrix(),e.setMatrixAt(o+x,t.matrix),e.setColorAt(o+x,_)}return l}const vv=1.094;function xv(n,t,e){const i=2*n.dot(t),s=n.lengthSq()-e*e,r=i*i-4*s;if(r<=0)return .086;const a=Math.sqrt(r),o=(-i+a)/2;return!Number.isFinite(o)||o<.03?.086:Math.min(o,.16)}function yv(n,t,e){return new Ee({uniforms:{uTime:{value:0},uColor:{value:new Bt(n)},uTip:{value:new Bt(t)},uOpacity:{value:.9},uFlow:{value:e}},vertexShader:`
      varying float vAlong;
      varying float vRad;
      void main() {
        vAlong = uv.y;
        vRad = length(position.xz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying float vAlong;
      varying float vRad;
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uTip;
      uniform float uOpacity;
      uniform float uFlow;
      void main() {
        float scan = abs(fract(vAlong * 18.0 - uTime * 0.7 * uFlow) - 0.5);
        float rung = smoothstep(0.42, 0.5, 0.5 - scan);
        float edge = smoothstep(0.0, 0.55, vRad);
        float fade = 0.35 + 0.65 * (1.0 - abs(vAlong * 2.0 - 1.0));
        vec3 col = mix(uColor, uTip, vAlong);
        float a = (0.06 + rung * 0.6 + edge * 0.16) * fade * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col, a);
      }
    `,transparent:!0,depthWrite:!1,side:hn,blending:Ye})}function Mv(n){const t=new xe(new _l(.9,1,48),new Mn({color:n,transparent:!0,opacity:.7,side:hn,blending:Ye,depthWrite:!1}));return t.frustumCulled=!1,t}function Sv(n,t,e,i,s,r){n.position.copy(t).multiplyScalar(i),n.quaternion.copy(e),n.scale.set(s,s,s),n.material.opacity=r}function Kc(n,t){n.setAttribute("position",new Kt(t,3)),n.setDrawRange(0,t.length/3)}const bv=(17+45/60+40.04/3600)/24*Math.PI*2,Ev=-29.00781111111111*Math.PI/180;function wv(n,t,e){const i=Math.cos(t)*Math.cos(n),s=Math.sin(t),r=Math.cos(t)*Math.sin(n);return new F(i,s,r).multiplyScalar(e)}function Tv(n){const t=new Ei,e=new ru(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;const i=new Ee({uniforms:{uColor:{value:new Bt(16757066)},uOpacity:{value:.92},uTime:{value:0}},vertexShader:dv,fragmentShader:fv,transparent:!0,depthWrite:!1,depthTest:!0,side:De,toneMapped:!1}),s=new xe(new Ai(27.92,96,72),i);s.frustumCulled=!1,s.renderOrder=-5,t.add(s);const r=new Ee({uniforms:{uGaia:{value:e},uSgr:{value:n.clone().normalize()},uWorldToShell:{value:new zt},uTint:{value:new Bt(1,.694,.29)},uGain:{value:1},uTime:{value:0},uBsh:{value:Sh},uBph:{value:cv},uBph2:{value:lv}},vertexShader:hv,fragmentShader:uv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ti,side:Vn,toneMapped:!1}),a=new xe(new ml(1,128),r);return a.position.copy(n).multiplyScalar(Mh),a.lookAt(0,0,0),a.renderOrder=-4,a.frustumCulled=!1,t.add(a),t.frustumCulled=!1,{group:t,equator:s,equatorMat:i,donut:a,donutMat:r}}const aa={uScint:{value:0},uTime:{value:0}};function Av(n){const t=new Mn({side:De,depthWrite:!1,depthTest:!1,fog:!1,color:0});t.onBeforeCompile=i=>{i.uniforms.uScint=aa.uScint,i.uniforms.uTime=aa.uTime,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float uScint;
uniform float uTime;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
        if (uScint > 0.001) {
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec2 cell = floor(vMapUv * vec2(2048.0, 1024.0));
          float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
          float tw = 0.5 + 0.5 * sin(uTime * (1.6 + 4.5 * h) + h * 6.2831);
          float star = smoothstep(0.2, 0.55, lum);
          diffuseColor.rgb *= 1.0 + uScint * star * (tw * tw * 1.1 - 0.4);
        }
        #endif`)},new Xo().load(je("textures/gaia-starmap.jpg"),i=>{i.colorSpace=Re,i.anisotropy=8,i.flipY=!0,i.wrapS=Ks,i.wrapT=On,t.map=i,t.color.setRGB(1.38,1.34,1.42),t.needsUpdate=!0,n==null||n(i)});const e=new xe(new Ai(28,96,72),t);return e.frustumCulled=!1,e.renderOrder=-10,e}const fu=`<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;function ti(n){return`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${fu}${n}</svg>`}function Gr(n){return`<text x="13" y="24.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.2" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${n}</text>`}const jo={leo53:ti(Gr("53")),leo43:ti(Gr("43")),vleo:ti(Gr("V")),newest:ti(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${Gr("NEW")}`),dtc:ti('<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>'),polar:ti('<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>'),raising:ti('<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>'),deorbit:ti('<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>'),gateway:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
    <path d="M9.6 8.2a4.6 4.6 0 0 1 6.8 0"/>
    <path d="M11.1 6.4a2.7 2.7 0 0 1 3.8 0"/>
  </svg>`,planned:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 1.6">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
  </svg>`,isl:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="6.5" cy="13" r="2"/>
    <circle cx="19.5" cy="13" r="2"/>
    <path d="M8.7 13h8.6" stroke-width="1.6"/>
  </svg>`,feeder:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="13" cy="6.8" r="2"/>
    <path d="M13 9v6.2"/>
    <path d="M8 20.2h10"/>
    <path d="M13 15.2 9.4 20.2h7.2Z"/>
  </svg>`,orbit:`<svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
    <path d="M2.1 8.6 10.4 7.35 6.55 13.15 2.85 12.45Z"/>
    <path d="M14.35 12.85 23.6 21.05 16.7 21.55 11.85 16.4Z"/>
    <path d="M2.05 19.85C6.7 14.9 13.4 8.55 24.85 2.15L22.7 4.85C13.55 11.15 8.15 16.55 5.35 20.7Z"/>
  </svg>`,earth:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round">
    <circle cx="13" cy="13" r="9.25"/>
    <ellipse cx="13" cy="13" rx="3.7" ry="9.25"/>
    <path d="M3.75 13h18.5"/>
    <path d="M5.6 8.2h14.8M5.6 17.8h14.8"/>
  </svg>`,shells:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
    <circle cx="13" cy="13" r="4.6"/>
    <ellipse cx="13" cy="13" rx="10.6" ry="4.2" transform="rotate(-28 13 13)"/>
    <ellipse cx="13" cy="13" rx="10.6" ry="4.2" transform="rotate(38 13 13)" opacity=".55"/>
  </svg>`,galaxy:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
    <circle cx="13" cy="13" r="8.4"/>
    <circle cx="13" cy="13" r="3.1" fill="currentColor" stroke="none"/>
  </svg>`,coast:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="13" cy="13" r="9.25"/>
    <path d="M7.6 6.6c1.1.2 2.1 1.2 2.2 2.4.1 1.1-.6 1.8-1.4 2.5.6 1.2.4 2.4-.4 3.6-.7 1.1-1.5 1.7-1.2 2.6"/>
    <path d="M13.2 6.4c1.8.2 3.4 1.2 3.9 2.6.5 1.2-.4 2-1.2 2.7.3.4 1 .8 1.4 1.5.7 1.1-.2 2.4-1.5 3-1.1.5-2.1 0-2.8-.9"/>
    <path d="M18.4 16.2c.9.2 1.6.9 1.3 1.5-.3.7-1.2.7-1.9.3"/>
  </svg>`},pu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${fu}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${Le.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${Le.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${Le.leo43}" stroke="none"/>
</svg>`,mu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`,gu=`<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`,_u=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`,Cv=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`,Rv=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8.1 7.2a7.35 7.35 0 1 1-1.55 5.55"/>
  <path d="M8.1 3.4v4.5H3.6"/>
</svg>`;function es(n,t){return`<span class="ui-mark ${n}" aria-hidden="true">${t}</span>`}function ns(n,t,e){return`<div class="ui-item">${n}<p><b>${t}.</b> ${e}</p></div>`}const Lv={newest:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, picked by international designator. A fresh batch is released low as a tight train, then spreads out along its plane as each satellite climbs to its working shell. Recent batches have gone to 53°, 70°, sun-synchronous and a new ~30° plane.",polar:"Starlink planes near 70° inclination and sun-synchronous orbits, which cross close to the poles. They cover the far north and south that the 53° and 43° shells never reach, which is what high-latitude dishes, ships and aircraft rely on. Same user beams, gateway links and laser links as the rest of the fleet.",leo53:"The original and largest Starlink shell family, at 53° and 53.2° inclination, drawn here as the thick ~450–570 km band. A dish in the U.S. or Europe is usually served by one of these. Each satellite beams to user dishes, relays over laser links to its neighbours, and lands traffic at a ground gateway when one is in view.",leo43:"Gen2 Starlink satellites on flatter ~43° paths around ~550 km. A lower inclination keeps them over the tropics and warmer mid-latitudes for more of each orbit, adding capacity where people live. Same radios and laser links as the 53° fleet.",vleo:"Working satellites flying very low, about 315–400 km at 43° and 53°, including Direct to Cell. Flying lower shortens the signal path and tightens the beam on the ground, and thicker air there pulls any satellite that fails down out of orbit far sooner. Public catalogs don’t label generation, so this layer is chosen by altitude.",dtc:"Starlink satellites that carry a phone-band payload as well as broadband, acting as cell towers in space for ordinary LTE phones in dead zones. In the U.S. the partner is T-Mobile (T-Satellite) on PCS G-block spectrum approved by the FCC in DA 24-1193; service began with text messaging. CelesTrak tags these satellites [DTC]. They fly in the low ~340–360 km planes at 53° and 43°; the pink ripple is a style, not a coverage map.",raising:"New satellites still climbing. Starlink deploys each batch below its working shell and the satellites raise their own orbits with on-board electric (Hall-effect) thrusters, a climb that takes weeks to months. A low release also means a satellite that fails a checkout falls back to Earth quickly. Shown, but skipped as serving satellites and laser hops.",deorbit:"Objects below ~315 km, coming down. At the end of a satellite’s life SpaceX lowers it with its own thrusters so the atmosphere takes it; Starlink satellites are designed to burn up completely on re-entry. Failed satellites at these heights decay on their own. Shown for completeness and left out of routing.",gateway:"Live ground stations: large Ka- and E-band dishes that hand satellite traffic into fiber and the internet, from public FCC and community lists. In this app the gold dish path exits through one of these. Laser links let traffic cross oceans and remote areas between gateways. Live load is not public.",planned:"Gateway sites that are filed, reported or under construction, not confirmed live. Drawn dimmer for siting context and never used as the dish path’s exit.",isl:"Starlink satellites carry optical (laser) inter-satellite links that relay traffic through space without touching the ground. This layer is a model, not live traffic: each working satellite links to up to three nearest neighbours in its shell, about one in a hundred reaches the shell above or below, and links Earth would block are dropped. Raising and deorbit satellites stay unlinked.",feeder:"A modeled gateway uplink: each live gateway locks to one satellite overhead, preferring the highest one above a 25° elevation mask. It shows where traffic plausibly lands on Earth, not a live map of any session.",orbit:"About 96 minutes of the selected or dish-locked satellite’s path, roughly one trip around Earth. Built from public SGP4 elements; Earth turns underneath during that time, so the trail does not close on itself.",earth:"The night Earth with city lights and its atmosphere. Turning it off leaves satellites and coastlines hanging in empty sky.",coast:"Glowing outlines of the continents on the night globe: map-style coastlines, not political borders.",shells:"Soft rings, one per Gen2 shell the FCC authorized in DA 26-36 (Space Bureau, January 2026), each drawn at its altitude and tilt. Reference only, not satellites. The bands: "+ya.map(n=>`${n.altKm} km at ${n.incDeg}°${n.note?` (${n.note})`:""}`).join("; ")+".",galaxy:"The Milky Way band along the galactic equator in the Gaia star map, with Sagittarius A*, the supermassive black hole at the centre of our galaxy, drawn as a lensed ring. The ring is a teaching render scaled so Earth can cover it; the real shadow is far too small to see."};function Pv(){const n=t=>`<button type="button" class="ui-pick" data-pick="${t}" aria-label="${yi[t]}" style="color:${Le[t]}">${jo[t]}</button>`;return`
    <nav class="ui-stack" id="ui-stack" aria-label="Equipment stack reference">
      <div class="ui-stack-fleet">${yl.map(n).join("")}</div>
      <div class="ui-stack-globe">${Ml.map(n).join("")}</div>
    </nav>
    <article class="ui-pick-desc" id="ui-pick-desc" aria-live="polite"></article>
  `}function Dv(){return`
    <p class="brand">Ui</p>
    <p class="credit">Welcome. Pick any icon on the right to read about that layer.</p>
    <h2>Top row</h2>
    <p>Seven soft glass marks along the top edge, left to right: Stargazer, Ui, Information, Location, Equipment, Scintillate, Capture.</p>
    ${[ns(es("ui-btn",'<span class="tool-letters">Ui</span>'),"Ui","This page. Covers the globe down to the home bar. Tap it again to close."),ns(es("about-btn",'<span class="tool-letters">i</span>'),"Information","Full-screen data sheet. Catalog, model, and credits. Tap it again to close."),ns(es("dish-btn",mu),"Location","This dish. On the iPhone app, join Starlink Wi-Fi so the phone can reach 192.168.100.1; the terminal’s GPS and look angle lock the hologram. The vibealive.us web globe cannot reach that LAN address from the browser, so Location uses device GPS and a modeled look only. First tap starts tracking. Second tap hides coordinates. Third tap stops."),ns(es("net-btn",pu),"Equipment","Opens the layer stack on the right. Tap again to put it away."),ns(es("scint-btn",gu),"Scintillate","Makes the stars, satellites, and laser links twinkle and flicker. Tap again to calm the sky. It stays still while Reduce Motion is on."),ns(es("capture-btn",_u),"Capture","Saves an 8K render of the globe to Photos, sampling the NASA SVS 4851 Gaia map. That is the only export.")].join("")}
    <h2>Equipment stack</h2>
    <p>
      On the globe, Equipment hangs the layer stack on the right edge. Tap an icon there for its notes on the left
      and its hue and luminosity sliders beside the stack; tap it again to close them. Slide the stack up to put it away.
      Long-press any button to see its tooltip.
    </p>
    <h2>Bottom line and cards</h2>
    <p>
      A slim line along the bottom edge: catalog source on the left, UTC in the middle, spacecraft count on the right.
      Tap a spacecraft for a card with its name, NORAD id, altitude, and a trail; tap the card to dismiss it.
    </p>
    <h2>Globe</h2>
    <p>
      One-finger drag spins and tilts. Earth stays centered and will not flip over.
      Pinch zooms. Two-finger drag rolls the horizon for a side slice through the atmosphere.
      Globe taps pick spacecraft only.
    </p>
  `}const Iv=1,Uv=1,Un=0,zs=2.25,vu="meshweave.layerLook.v1",Nv=["globalweave.layerLook.v1","orbitweave.layerLook.v1"];function Nn(n){return Zr.includes(n)}function as(n){return Math.max(Un,Math.min(zs,n))}function os(n){return(n%360+360)%360}function Gs(n){return Math.max(0,Math.min(1,n))}function oa(n){return{lum:Iv,hue:rs(Le[n]),opacity:Uv}}function Fv(){const n=Object.fromEntries(Sn.map(t=>[t,oa(t)]));try{const t=[vu,...Nv].map(i=>localStorage.getItem(i)).find(i=>i),e=JSON.parse(t||"");if(e&&typeof e=="object")for(const i of Sn){const s=e[i];if(!s||typeof s!="object")continue;const r=Number(s.lum),a=Number(s.hue),o=Number(s.opacity);if(Number.isFinite(r)&&(n[i].lum=as(r)),Number.isFinite(a)&&(n[i].hue=os(a)),Number.isFinite(o)&&(n[i].opacity=Gs(o)),Nn(i))if(s.own===!0)n[i].own=!0;else if(s.own===!1)n[i].own=!1;else{const l=oa(i);(n[i].hue!==l.hue||Math.abs(n[i].lum-l.lum)>.001)&&(n[i].own=!0)}}}catch{}return n}function Zc(n){try{localStorage.setItem(vu,JSON.stringify(n))}catch{}}function kv(n,t,e,i,s,r,a,o,l,c,h,u=()=>{}){var An,or,lr,cr;n.innerHTML=`
    <div class="chrome">
      <div class="toolbar">
        <a class="tool home-star" href="/" title="The Stargazer" aria-label="The Stargazer — home">
          <img src="icons/stargazer-icon.svg" width="26" height="26" alt="" />
        </a>
        <button type="button" class="tool ui-btn" id="ui-toggle" aria-expanded="false" aria-controls="ui-sheet" title="Ui — gestures and controls">
          <span class="tool-letters" aria-hidden="true">Ui</span><span class="sr">Ui</span>
        </button>
        <button type="button" class="tool about-btn" id="info-toggle" aria-expanded="false" aria-controls="data-sheet" title="Information">
          <span class="tool-letters" aria-hidden="true">i</span><span class="sr">Information</span>
        </button>
        <button type="button" class="tool dish-btn" id="dish-toggle" aria-pressed="false" title="Location — this dish">
          ${mu}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${pu}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${gu}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — save to Photos">
          ${_u}<span class="sr">Capture</span>
        </button>
      </div>
      <section class="data-sheet" id="data-sheet">
        <article class="info-body">
          <p class="brand">MeshWeave</p>
          <p>
            Live positions of every published Starlink spacecraft on a black Earth,
            propagated with SGP4 from public orbital data. Version 1.0.
            Not an official SpaceX, Starlink, or xAI product.
          </p>
          <h2>Sky</h2>
          <p>
            Positions come first from SpaceX’s own data: CelesTrak Supplemental GP
            (sup-gp.php, FILE=starlink), which Dr. T.S. Kelso fits to the ephemerides SpaceX
            publishes about every eight hours. If that fails the app uses the operational GP / TLE
            group, then the last good download saved on the device, then the snapshot shipped
            with the app. The line under the clock names the feed in use and the newest element
            epoch. SpaceX’s raw 72-hour Modified ITC files at
            <a href="https://api.starlink.com/public-files/ephemerides/README.md" target="_blank" rel="noreferrer">api.starlink.com</a>
            are per satellite and too heavy to load here. Because every dot is propagated from
            these live elements, birds SpaceX is lowering from ~550 km toward the 480 km shells
            show up at their new height on their own.
          </p>
          <p>
            The star shell is NASA Goddard SVS Deep Star Maps 2020
            (<a href="https://svs.gsfc.nasa.gov/4851/" target="_blank" rel="noreferrer">SVS 4851</a>),
            shown at 8K (8192 × 4096) on devices that can hold it:
            Hipparcos-2, Tycho-2, and ESA Gaia DR2 in celestial coordinates, with help from
            the Yale Bright Star Catalog, UCAC3, and XHIP. It is locked to Earth
            and turns with sidereal time.
          </p>
          <h2>Ground</h2>
          <p>
            Gateway markers come from
            <a href="https://huggingface.co/datasets/juliensimon/starlink-ground-stations" target="_blank" rel="noreferrer">juliensimon/starlink-ground-stations</a>
            (CC-BY-4.0): 250 operational, 53 planned. That dataset is compiled from
            FCC IBFS earth-station filings and the community list at Starlink Insider.
          </p>
          <p>
            <b>Earth</b> is the night globe; you can recolor and dim it.
            <b>Continents</b> are glowing coastline outlines on top of it — a map, not political borders.
          </p>
          <h2>This dish</h2>
          <p>
            On the iPhone and iPad app, join Starlink Wi-Fi so this device can reach the
            user terminal at 192.168.100.1. The app then reads GPS and look angle
            (azimuth and elevation) on the LAN only. That look vector is drawn as beams
            from the dish into space and matched to the nearest cataloged spacecraft.
            The display holds the active satellite and the previous one (make-before-break);
            a third beam can flash briefly at handover. The gold path is a modeled route
            from dish to serving satellite through laser hops to a gateway, locked to the
            active bird. Consumer firmware does not publish the live hop chain or a
            satellite ID — the lock is geometric.
          </p>
          <p>
            The globe at vibealive.us/apps/meshweave cannot poll 192.168.100.1 from the
            public web (the host is not on your LAN, and a browser page on HTTPS cannot
            call that HTTP address). There, Location uses the browser’s geolocation and a
            modeled look at the highest bird. Real dish boresight stays in the App Store
            build on Starlink Wi-Fi.
          </p>
          <h2>Gold lines</h2>
          <p>
            Starlink does not publish live per-user traffic. The laser mesh links each working
            bird to its nearest neighbours in the same shell, shortest first, with at most three
            lasers per bird (Starlink V2 Minis carry about that many). About every hundredth bird
            also reaches the nearest bird in the shell just above or below it. Each candidate link
            is then lit or left idle by chance — likelier when it is short, in a main shell and
            between higher-capacity classes — and each link keeps its roll for about 45 seconds
            before it may re-roll, so the web looks organic instead of saturated. Links Earth blocks
            are dropped, and links fully behind the globe are not drawn. The light pulses are a
            style, not packets, and the modeled dish path still routes in-plane only. Raising and
            deorbit birds are not linked. Each live gateway locks to one satellite (and each
            satellite to one gateway) above about 25° elevation. This is not SpaceX routing.
          </p>
          <h2>Capacity and power</h2>
          <p>
            SpaceX figures, not measured here: a V2 Mini serves about 96 Gbps of downlink, and a
            V3 is designed for more than 1 Tbps (1,024 Gbps; a design target, V3 is not in
            service). Its laser links run 100 Gbps sustained and up to 200 Gbps peak, and about
            9,000 lasers across the fleet carried more than 42 PB a day (SpaceX, 2024). The class
            on a tap card is inferred from launch date — v1.5 from September 2021, V2 Mini from
            27 February 2023 — and labelled as inferred; some 2023 launches still carried v1.5.
          </p>
          <table class="spec-table">
            <tr><th>Class</th><th>Solar array</th><th>Solar power (est.)</th><th>Comms</th></tr>
            ${uu.map(p=>{const b=p.areaM2==null?"not published":`est. ${hu(p.areaM2).map(C=>C.toFixed(0)).join("–")} kW`;return`<tr><td>${p.name}</td><td>${p.arrays}${p.areaM2!=null?` · ${p.areaM2} m²`:""}<br><small>${p.areaNote}</small></td><td>${b}</td><td>${p.comms}</td></tr>`}).join("")}
          </table>
          <p>
            <b>How the power is estimated.</b> SpaceX does not publish solar output for any
            Starlink class, so every power figure is labelled est.: array area × 1,361 W/m²
            (sunlight above the atmosphere, panel facing the Sun, beginning of life) × 18–22 %.
            That efficiency is assumed for the silicon cells Starlink reportedly uses instead of
            triple-junction GaAs (about 30 %, which would give roughly a third more). Packing,
            wiring, heat, ageing and SpaceX’s deliberate off-pointing near the terminator all
            lower real output, and each orbit spends about a third in Earth’s shadow. Array
            sizes are SpaceX’s own dimensions in its FCC filings (also quoted by Mallama 2023)
            and, for v1.0, SpaceX via Jonathan McDowell (2020).
          </p>
          <h2>Authorized shells</h2>
          <p>
            The soft glowing rings are the Gen2 shells in FCC Authorization and Order
            <a href="https://docs.fcc.gov/public/attachments/DA-26-36A1.pdf" target="_blank" rel="noreferrer">DA 26-36</a>
            (Space Bureau, released January 9, 2026): 340 km at 53°, 345 km at 48°, 350 km at 38°,
            355 km at 43°, 360 km at 96.9°, 365 km and 475 km at 32° (or 28°), 480 km at 53°, and
            485 km at 43°. Credit: Federal Communications Commission. Each ring is one sample
            plane, not a satellite.
          </p>
          <h2>New birds and phones</h2>
          <p>
            <b>Newest launches</b> strobes every spacecraft from the three most recent
            Starlink launches in the catalog, picked by international designator. Launch
            dates come from the
            <a href="https://celestrak.org/satcat/" target="_blank" rel="noreferrer">CelesTrak SATCAT</a>;
            a batch too new for SATCAT reads as just launched.
          </p>
          <p>
            <b>Direct to Cell</b> marks the satellites CelesTrak tags “[DTC]”. They carry a
            phone-band payload and fly in the low ~340–360 km planes. In the U.S. the FCC lets
            Gen2 Starlink use the PCS G block for this, 1910–1915 MHz up and 1990–1995 MHz down,
            leased from T-Mobile
            (<a href="https://docs.fcc.gov/public/attachments/DA-24-1193A1.pdf" target="_blank" rel="noreferrer">FCC DA 24-1193</a>).
            The ripple is a style, not a live footprint.
          </p>
          <h2>Starlink at the FCC</h2>
          <div id="fcc-box" class="fcc-box">Loading FCC filings…</div>
          
          <h2>Error</h2>
          <p>
            SGP4 is an approximation. Maneuvers, drag, and stale elements show up as
            kilometers of error — typically about a degree at shell altitude. Tap a
            spacecraft for name, NORAD id, and current altitude.
          </p>
          <h2>Credits</h2>
          <p>
            Conceived and designed by Anthony Taves. Copyright © 2026 Anthony Taves.
            Written with Grok, from xAI.
          </p>
          <p>
            Anthony Taves publishes software for iPhone at
            <a href="https://vibealive.us" target="_blank" rel="noreferrer">vibealive.us</a>.
          </p>
          <p>
            Privacy:
            <a href="https://vibealive.us/privacy/meshweave.html" target="_blank" rel="noreferrer">vibealive.us/privacy/meshweave.html</a>.
            Support:
            <a href="https://vibealive.us/support.html" target="_blank" rel="noreferrer">vibealive.us/support.html</a>.
          </p>
          <p>
            Contact:
            <a href="mailto:support@vibealive.us">support@vibealive.us</a>.
          </p>
          <p>
            CelesTrak, created by Dr. T.S. Kelso — Supplemental GP fitted to SpaceX public
            ephemerides, and GP / TLE.
            <a href="https://celestrak.org/" target="_blank" rel="noreferrer">celestrak.org</a>.
          </p>
          <p>
            SpaceX public Starlink ephemerides (72-hour Modified ITC) at
            <a href="https://api.starlink.com/public-files/ephemerides/README.md" target="_blank" rel="noreferrer">api.starlink.com</a>.
          </p>
          <p>
            NASA/Goddard Space Flight Center Scientific Visualization Studio,
            Deep Star Maps 2020 (SVS 4851). Visualizations by Ernie Wright (USRA).
            Gaia DR2: ESA/Gaia/DPAC.
            Constellation figures based on those developed for the IAU by Alan MacRobert
            of Sky and Telescope magazine (Roger Sinnott and Rick Fienberg).
            <a href="https://svs.gsfc.nasa.gov/4851/" target="_blank" rel="noreferrer">svs.gsfc.nasa.gov/4851</a>.
          </p>
          <p>
            Starlink ground stations:
            <a href="https://huggingface.co/datasets/juliensimon/starlink-ground-stations" target="_blank" rel="noreferrer">juliensimon/starlink-ground-stations</a>,
            Hugging Face, 2026, CC-BY-4.0. Dataset sources: FCC IBFS;
            <a href="https://starlinkinsider.com/starlink-gateway-locations/" target="_blank" rel="noreferrer">Starlink Insider</a>;
            OpenStreetMap Nominatim.
          </p>
          <p>
            three.js 0.170.0 — Copyright © 2010–2024 three.js authors. MIT License.
            <a href="https://github.com/mrdoob/three.js" target="_blank" rel="noreferrer">github.com/mrdoob/three.js</a>.
          </p>
          <p>
            satellite.js 6.0.2 (SGP4/SDP4) — Copyright (C) 2013 Shashwat Kandadai,
            UCSC Jack Baskin School of Engineering. MIT License.
            <a href="https://github.com/shashwatak/satellite-js" target="_blank" rel="noreferrer">github.com/shashwatak/satellite-js</a>.
          </p>
          <p>
            IBM Plex Sans and IBM Plex Mono — Copyright © 2017 IBM Corp. with Reserved Font
            Name “Plex”. Designed by Mike Abbink at IBM with Bold Monday. SIL Open Font License.
            <a href="https://github.com/IBM/plex" target="_blank" rel="noreferrer">github.com/IBM/plex</a>.
          </p>
          <p>
            Galactic plane and Sagittarius A* use the existing NASA SVS 4851 Gaia shell.
            J2000 for Sgr A*: RA 17h 45m 40s, Dec −29° 00′ 28″.
            The Hammer teaching map is
            <a href="https://www.physik.uzh.ch/~psaha/mus/globemw/" target="_blank" rel="noreferrer">The Globe in Milky-Way Projection</a>
            (Prasenjit Saha, 2016). The ring is a didactic Schwarzschild lens of the Gaia
            shell (shadow, photon ring, Einstein wrap) — not a science-grade Kerr render.
            Science-grade rendering is
            <a href="https://github.com/aplavin/Synchray.jl" target="_blank" rel="noreferrer">Synchray.jl</a>
            /
            <a href="https://blackhole.plav.in" target="_blank" rel="noreferrer">blackhole.plav.in</a>
            (Alexander Plavin, MIT License). True Sgr A* shadow ~50 μas — the in-app ring is scaled so Earth can occult it.
          </p>
          <p>
            Not an official SpaceX, Starlink, NASA, ESA, IBM, EHT, or xAI product.
          </p>
        </article>
      </section>
      <section class="data-sheet" id="ui-sheet">
        <div class="ui-scroll" id="ui-scroll">
          <article class="info-body ui-guide">
            ${Dv()}
          </article>
        </div>
        ${Pv()}
      </section>
      <div class="inspect" id="inspect"></div>
      <div class="tray" id="tray">
        <div class="dock" id="dock">
          <div class="dock-icons">
            <div class="dock-tiles" id="dock-tiles"></div>
            <div class="dock-globe" id="dock-globe"></div>
          </div>
          <div class="dock-sliders" id="dock-sliders">
            <div class="bright-panel" id="bright-panel">
              <div class="bright-fleet">
                <div
                  class="bright-slide hue-slide"
                  id="hue-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="360"
                  aria-valuenow="0"
                  aria-label="Layer hue"
                >
                  <div class="bright-track hue-track">
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb hue-thumb" id="hue-thumb"><b class="look-readout" id="hue-readout"></b></span>
                  </div>
                </div>
                <div
                  class="bright-slide opacity-slide"
                  id="opacity-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="100"
                  aria-label="Layer opacity"
                >
                  <div class="bright-track opacity-track">
                    <i class="bright-fill" id="opacity-fill"></i>
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb opacity-thumb" id="opacity-thumb"><b class="look-readout" id="opacity-readout"></b></span>
                  </div>
                </div>
                <div
                  class="bright-slide lum-slide"
                  id="lum-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="44"
                  aria-label="Layer luminosity"
                >
                  <div class="bright-track lum-track">
                    <i class="bright-fill" id="lum-fill"></i>
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb lum-thumb" id="lum-thumb"><b class="look-readout" id="lum-readout"></b></span>
                  </div>
                </div>
              </div>
              <div class="bright-globe">
                <div class="sgr-scale" id="sgr-scale">
                  <div
                    class="bright-slide sgr-scale-slide"
                    id="sgr-scale-slide"
                  tabindex="0"
                    role="slider"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="100"
                    aria-label="Sagittarius A* scale, default down to about 1/500"
                  >
                    <div class="bright-track sgr-scale-track">
                      <i class="bright-fill" id="sgr-scale-fill"></i>
                      <span class="bright-thumb sgr-scale-thumb" id="sgr-scale-thumb"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <aside class="copy-pane" id="copy-pane">
        <aside class="layer-info" id="layer-info"></aside>
      </aside>
      <div class="layer-hold" id="layer-hold" role="group" aria-label="Layer button holding area"></div>
      <div class="hold-card" id="hold-card" role="tooltip"></div>
      <div class="floor" id="floor">
        <span class="floor-source" id="source-line">CelesTrak</span>
        <span class="floor-clock" id="clock"></span>
        <span class="floor-status" id="status-line">Loading catalog…</span>
      </div>
    </div>
    <div class="load" id="load"><div class="bar"><i></i></div><div id="load-text">Fetching catalog</div></div>
  `;const d=n.querySelector("#dock"),f=n.querySelector("#bright-panel"),_=n.querySelector("#hue-slide"),x=n.querySelector("#hue-thumb"),g=n.querySelector("#opacity-slide"),m=n.querySelector("#opacity-fill"),T=n.querySelector("#opacity-thumb"),E=n.querySelector("#lum-slide"),S=n.querySelector("#lum-fill"),I=n.querySelector("#lum-thumb"),A=n.querySelector("#hue-readout"),P=n.querySelector("#lum-readout"),U=n.querySelector("#opacity-readout"),w=n.querySelector("#sgr-scale"),M=n.querySelector("#sgr-scale-slide"),N=n.querySelector("#sgr-scale-fill"),V=n.querySelector("#sgr-scale-thumb"),G=n.querySelector("#clock");let W="";const q=Fv();let X=null;const st=Object.fromEntries(Sn.map(p=>[p,!0])),j=()=>Sn.some(p=>st[p]),tt=n.querySelector("#tray"),_t=n.querySelector("#copy-pane"),gt=n.querySelector("#layer-info"),Rt=n.querySelector("#layer-hold"),te=n.querySelector("#dock-tiles"),K=n.querySelector("#dock-globe"),et=n.querySelector(".chrome"),vt=n.querySelector(".toolbar"),dt=n.querySelector("#floor"),Et=n.querySelector("#data-sheet"),Pt=n.querySelector("#ui-sheet"),kt=n.querySelector("#info-toggle"),ee=n.querySelector("#ui-toggle"),Gt=n.querySelector("#net-toggle"),re=()=>{if(!et.isConnected)return;const p=et.getBoundingClientRect(),b=ee.getBoundingClientRect(),C=vt.getBoundingClientRect(),D=dt.getBoundingClientRect();b.width&&et.style.setProperty("--pane-w",`${Math.round(b.right+10)}px`),C.height&&et.style.setProperty("--pane-top",`${Math.round(C.bottom-p.top+8)}px`),D.height&&et.style.setProperty("--pane-bottom",`${Math.round(p.bottom-D.top+6)}px`)};window.addEventListener("resize",re),window.addEventListener("orientationchange",()=>window.setTimeout(re,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>re()).observe(et);const O=n.querySelector("#hold-card"),Ae=500;let It=0,Ot=!1,Mt={x:0,y:0};const ie=()=>{O.classList.remove("open"),O.textContent=""},z=p=>{O.textContent=p.getAttribute("title")??"",O.style.setProperty("--look",getComputedStyle(p).color||"var(--gold)"),O.classList.add("open");const b=p.getBoundingClientRect(),C=et.getBoundingClientRect(),D=O.getBoundingClientRect(),L=8;let Q,ot;b.top<C.top+120?(Q=b.left+b.width/2-D.width/2,ot=b.bottom+6):(Q=b.left+b.width/2>window.innerWidth/2?b.left-D.width-8:b.right+8,ot=b.top+b.height/2-D.height/2),Q=Math.max(C.left+L,Math.min(Q,C.right-D.width-L)),ot=Math.max(C.top+L,Math.min(ot,C.bottom-D.height-L)),O.style.left=`${Math.round(Q-C.left)}px`,O.style.top=`${Math.round(ot-C.top)}px`},y=()=>{window.clearTimeout(It),It=0};et.addEventListener("pointerdown",p=>{ie(),Ot=!1,y();const b=p.target.closest("button[title], a[title], .hold-split[title]");!b||!et.contains(b)||!b.getAttribute("title")||(Mt={x:p.clientX,y:p.clientY},It=window.setTimeout(()=>{It=0,Ot=!0,z(b)},Ae))}),et.addEventListener("pointermove",p=>{It&&Math.hypot(p.clientX-Mt.x,p.clientY-Mt.y)>10&&y()}),et.addEventListener("pointerup",y),et.addEventListener("pointercancel",y),et.addEventListener("contextmenu",p=>{p.target.closest("button, a, .hold-split")&&p.preventDefault()}),et.addEventListener("click",p=>{Ot&&(Ot=!1,p.stopPropagation(),p.preventDefault())},!0),document.addEventListener("pointerdown",p=>{et.contains(p.target)||ie()});const v=()=>{const p=gt.classList.contains("open");p&&re(),_t.classList.toggle("open",p),Rt.classList.toggle("open",p)},R=()=>{n.classList.toggle("sheet-open",Et.classList.contains("open")||Pt.classList.contains("open"))},B=()=>{Et.classList.remove("open"),kt.classList.remove("on"),kt.setAttribute("aria-expanded","false"),R()},$=()=>{Pt.classList.remove("open"),ee.classList.remove("on"),ee.setAttribute("aria-expanded","false"),R()},H=p=>Qa(Le[p],q[p].hue,q[p].lum),it=p=>{const b=n.querySelector(`.dock .layer[data-layer="${p}"]`);b&&(b.style.color=H(p))},J=p=>{const b=H(p);if(it(p),X===p){f.style.setProperty("--bright",b),f.style.setProperty("--look-base",Qa(Le[p],q[p].hue,1)),gt.style.setProperty("--look",b),Rt.style.setProperty("--look",b);const C=Rt.querySelector(".sheet-mark");C&&(C.style.color=b)}for(const C of n.querySelectorAll(`.inspect-card[data-layer="${p}"]`))C.style.color=b},at=p=>{const b=os(p)/360;x.style.bottom=`${b*100}%`;const C=Math.round(os(p));_.setAttribute("aria-valuenow",String(C)),_.setAttribute("aria-valuetext",`${C} degrees`),A.textContent=`${C}°`},Tt=p=>{const b=(as(p)-Un)/(zs-Un);S.style.height=`${b*100}%`,I.style.bottom=`${b*100}%`,E.setAttribute("aria-valuenow",String(Math.round(b*100)));const C=Math.round(as(p)*100);E.setAttribute("aria-valuetext",`${C} percent luminosity`),E.style.setProperty("--glow",b.toFixed(3)),P.textContent=`${C}%`},nt=p=>{const b=Gs(p);m.style.height=`${b*100}%`,T.style.bottom=`${b*100}%`,g.setAttribute("aria-valuenow",String(Math.round(b*100))),g.setAttribute("aria-valuetext",`${Math.round(b*100)} percent opacity`),U.textContent=`${Math.round(b*100)}%`},ct=p=>{const b=Math.max(0,Math.min(1,p));N.style.height=`${b*100}%`,V.style.bottom=`${b*100}%`,M.setAttribute("aria-valuenow",String(Math.round(b*100)))},bt=p=>{w.classList.toggle("open",p),d.classList.toggle("sgr-locked",p)},Lt=p=>{var C,D;const b=Rt.querySelector(".sheet-mark");b&&(b.classList.toggle("is-on",p),b.classList.toggle("is-off",!p),(C=b.querySelector(".half-on"))==null||C.setAttribute("aria-pressed",String(p)),(D=b.querySelector(".half-off"))==null||D.setAttribute("aria-pressed",String(!p)))},mt=(p,b,C,D=!1)=>{if(q[p].opacity=Gs(b),Nn(p)&&!D&&(q[p].own=!0),c(p,q[p].opacity),J(p),X===p&&nt(q[p].opacity),p==="isl"&&!D)for(const L of Zr)q[L].own||mt(L,q[p].opacity,!1,!0)},Ht=(p,b,C,D=!1)=>{if(q[p].lum=as(b),Nn(p)&&!D&&(q[p].own=!0),s(p,q[p].lum),J(p),X===p&&Tt(q[p].lum),p==="isl"&&!D)for(const L of Zr)q[L].own||Ht(L,q[p].lum,!1,!0);C&&Zc(q)},Ut=(p,b,C,D=!1)=>{if(q[p].hue=os(b),Nn(p)&&!D&&(q[p].own=!0),r(p,q[p].hue),J(p),X===p&&at(q[p].hue),p==="isl"&&!D)for(const L of Zr)q[L].own||Ut(L,q[p].hue,!1,!0)},Yt=()=>{(X==="galaxy"||gt.dataset.layer==="galaxy")&&l(),gt.classList.remove("open"),gt.innerHTML="",gt.dataset.layer="",Rt.innerHTML="";for(const p of n.querySelectorAll(".dock .layer[data-layer]"))p.classList.remove("picked");ie(),f.classList.remove("open"),f.classList.remove("hue-off"),d.classList.remove("expanded"),bt(!1),X=null,v()},k=()=>{tt.classList.remove("dismissing"),tt.style.transition="",tt.style.transform="",tt.style.opacity=""},lt=()=>{k(),tt.classList.add("open"),n.classList.add("tray-open"),Gt.setAttribute("aria-expanded","true")},Y=()=>{k(),tt.classList.remove("open"),n.classList.remove("tray-open"),Gt.setAttribute("aria-expanded","false"),Yt()},Z=()=>{if(!tt.classList.contains("open")||tt.classList.contains("dismissing"))return;tt.classList.add("dismissing");const p=Math.max(tt.getBoundingClientRect().height,280);tt.style.transition="transform 0.34s ease-in, opacity 0.34s ease-in",tt.style.transform=`translateY(${-p}px)`,tt.style.opacity="0";let b=!1;const C=()=>{b||(b=!0,tt.removeEventListener("transitionend",C),Y())};tt.addEventListener("transitionend",C),window.setTimeout(C,420)},ft=p=>{var xt,ht,Ct,Nt,yt,jt;const b=K_[p];B(),$(),lt();for(const At of n.querySelectorAll(".dock .layer[data-layer]"))At.classList.toggle("picked",At.dataset.layer===p);gt.dataset.layer=p,gt.classList.add("open"),X=p,f.classList.add("open"),f.classList.toggle("hue-off",p==="isl"),d.classList.add("expanded"),bt(p==="galaxy"),p==="galaxy"?(ct(1),h(1),(ht=(xt=n.querySelector('.layer[data-layer="galaxy"]'))==null?void 0:xt.closest(".chip"))==null||ht.scrollIntoView({block:"nearest"})):l();const C=q[p],D=H(p);f.style.setProperty("--bright",D),f.style.setProperty("--look-base",Qa(Le[p],C.hue,1));{const At=oa(p);f.style.setProperty("--factory-hue",(os(At.hue)/360).toFixed(4)),f.style.setProperty("--factory-lum",((as(At.lum)-Un)/(zs-Un)).toFixed(4)),f.style.setProperty("--factory-opacity",Gs(At.opacity).toFixed(4))}gt.style.setProperty("--look",D),Rt.style.setProperty("--look",D),at(C.hue),nt(C.opacity),Tt(C.lum);const L=st[p],Q=(At,Jt,Ue,ne,St,rn="")=>`
        <div class="sheet-btn hold-split ${At}"${rn} title="${Ue}">
          ${Jt}
          <button type="button" class="half half-off" aria-label="${ne}"></button>
          <button type="button" class="half half-on" aria-label="${St}"></button>
        </div>`;Rt.innerHTML=Q("sheet-mark",jo[p],yi[p],`${yi[p]} off`,`${yi[p]} on`,` style="color:${D}"`)+`<button type="button" class="sheet-btn sheet-save hold-solo" id="bright-save" title="Save">${Cv}<span class="sr">Save</span></button><button type="button" class="sheet-btn sheet-reset hold-solo" id="bright-reset" title="Reset">${Rv}<span class="sr">Reset</span></button>`,gt.innerHTML=`<section class="sheet">
      <h2>${b.name}</h2>
      <p class="sheet-type">${b.type}</p>
      <p class="sheet-detail">${b.capabilities}</p>
      <p class="sheet-detail">${b.detail}</p>
      ${p==="shells"?`<ul class="fcc-list fcc-bands">${ya.map(At=>`<li>FCC-authorized · ${At.altKm} km · ${At.incDeg}°${At.note?` (${At.note})`:""}</li>`).join("")}</ul>`:""}
    </section>`,Lt(L);const ot=(At,Jt)=>{At&&(At.classList.add("flash"),window.setTimeout(()=>At.classList.remove("flash"),Jt))};(Ct=Rt.querySelector(".sheet-mark .half-on"))==null||Ct.addEventListener("click",At=>{At.stopPropagation(),t(p,!0),p==="galaxy"&&(bt(!0),o())}),(Nt=Rt.querySelector(".sheet-mark .half-off"))==null||Nt.addEventListener("click",At=>{At.stopPropagation(),t(p,!1),p==="galaxy"&&(bt(!1),l())}),(yt=Rt.querySelector("#bright-save"))==null||yt.addEventListener("click",At=>{At.stopPropagation(),Nn(p)&&(q[p].own=!0),Zc(q),J(p),ot(At.currentTarget,720),f.classList.add("saved"),window.setTimeout(()=>f.classList.remove("saved"),720)}),(jt=Rt.querySelector("#bright-reset"))==null||jt.addEventListener("click",At=>{At.stopPropagation(),Nn(p)&&(q[p].own=!1);const Jt=oa(p);Ut(p,Jt.hue,!1,Nn(p)),mt(p,Jt.opacity,!1,Nn(p)),Ht(p,Jt.lum,!0,Nn(p)),p==="galaxy"&&(ct(1),h(1)),ot(At.currentTarget,520)}),v()},ut=(p,b)=>{var D;const C=document.createElement("div");C.className="chip",C.innerHTML=`
      <button type="button" class="layer tile" data-layer="${b}" aria-pressed="true" aria-label="${yi[b]}" title="${qc[b]}" style="color:${Le[b]}">
        ${jo[b]}<span class="sr" data-count>0</span>
      </button>
    `,p.appendChild(C),(D=C.querySelector(".layer"))==null||D.addEventListener("click",()=>{if(gt.classList.contains("open")&&gt.dataset.layer===b){Yt();return}b==="galaxy"&&(t(b,!0),o()),ft(b)})};for(const p of yl)ut(te,p);for(const p of Ml)ut(K,p);const Dt=(p,b)=>{const C=p.querySelector(".bright-track").getBoundingClientRect();return C.height<=0?0:Math.max(0,Math.min(1,(C.bottom-b)/C.height))},ue=(p,b,C,D=()=>{})=>{let L=!1;p.addEventListener("keydown",ht=>{if(!X)return;const Ct=ht.shiftKey?.1:.02,Nt={ArrowUp:Ct,ArrowRight:Ct,ArrowDown:-Ct,ArrowLeft:-Ct};ht.key in Nt&&(ht.preventDefault(),b(X,Math.max(0,Math.min(1,C(X)+Nt[ht.key]))),D(X))});const Q=ht=>{X&&(L=!0,p.classList.add("dragging"),p.setPointerCapture(ht.pointerId),b(X,Dt(p,ht.clientY)),ht.preventDefault(),ht.stopPropagation())},ot=ht=>{!L||!X||(b(X,Dt(p,ht.clientY)),ht.preventDefault(),ht.stopPropagation())},xt=ht=>{if(L){L=!1,p.classList.remove("dragging");try{p.releasePointerCapture(ht.pointerId)}catch{}ht.stopPropagation()}};p.addEventListener("pointerdown",Q),p.addEventListener("pointermove",ot),p.addEventListener("pointerup",xt),p.addEventListener("pointercancel",xt)};ue(_,(p,b)=>Ut(p,b*360),p=>os(q[p].hue)/360),ue(g,(p,b)=>mt(p,b),p=>Gs(q[p].opacity)),ue(E,(p,b)=>Ht(p,Un+b*(zs-Un),!1),p=>(as(q[p].lum)-Un)/(zs-Un));{let p=!1;const b=L=>{p=!0,M.classList.add("dragging"),M.setPointerCapture(L.pointerId);const Q=Dt(M,L.clientY);ct(Q),h(Q),L.preventDefault(),L.stopPropagation()},C=L=>{if(!p)return;const Q=Dt(M,L.clientY);ct(Q),h(Q),L.preventDefault(),L.stopPropagation()},D=L=>{if(p){p=!1,M.classList.remove("dragging");try{M.releasePointerCapture(L.pointerId)}catch{}L.stopPropagation()}};M.addEventListener("pointerdown",b),M.addEventListener("pointermove",C),M.addEventListener("pointerup",D),M.addEventListener("pointercancel",D)}for(const p of Sn)s(p,q[p].lum),r(p,q[p].hue),c(p,q[p].opacity),it(p);const Me=()=>{const p=j();Gt.classList.toggle("on",p),Gt.setAttribute("aria-pressed",String(p))};Gt.addEventListener("click",()=>{j()||i(),tt.classList.contains("open")?Z():(B(),$(),Yt(),lt()),Me()}),(An=n.querySelector("#dish-toggle"))==null||An.addEventListener("click",()=>{B(),$(),e()}),kt.addEventListener("click",()=>{if(!Et.classList.contains("open")){$(),Yt(),tt.classList.contains("open")&&Y(),Et.classList.add("open"),n.classList.add("sheet-open"),kt.classList.add("on"),kt.setAttribute("aria-expanded","true");return}B()});{const p="meshweave.scintillate.v1",b=n.querySelector("#scint-toggle"),C=(or=window.matchMedia)==null?void 0:or.call(window,"(prefers-reduced-motion: reduce)");let D=!1;try{D=localStorage.getItem(p)==="1"}catch{}const L=()=>{b==null||b.classList.toggle("on",D),b==null||b.setAttribute("aria-pressed",String(D));const Q=(C==null?void 0:C.matches)??!1;b==null||b.setAttribute("title",Q?"Scintillate — paused while Reduce Motion is on":D?"Scintillate on — tap to calm the sky":"Scintillate — stars and satellites twinkle"),b==null||b.classList.toggle("still",Q)};b==null||b.addEventListener("click",()=>{D=!D;try{localStorage.setItem(p,D?"1":"0")}catch{}L(),u(D)}),(lr=C==null?void 0:C.addEventListener)==null||lr.call(C,"change",L),L(),u(D)}(cr=n.querySelector("#capture-toggle"))==null||cr.addEventListener("click",()=>{B(),$(),tt.classList.contains("open")&&Y();const p=n.querySelector("#capture-toggle");p==null||p.classList.add("on"),window.setTimeout(()=>p==null?void 0:p.classList.remove("on"),420),a()});const Wt=n.querySelector("#ui-stack"),he=n.querySelector("#ui-pick-desc");let Ie=null;const ve=()=>{if(!Ie||!he.clientHeight)return;let p=14,b=72;for(;b-p>.5;){const C=(p+b)/2;he.style.fontSize=`${C}px`,he.scrollHeight<=he.clientHeight+1&&he.scrollWidth<=he.clientWidth+1?p=C:b=C}he.style.fontSize=`${Math.floor(p)}px`},$t=p=>{Ie=p;for(const b of Wt.querySelectorAll(".ui-pick")){const C=b.dataset.pick===p;b.classList.toggle("selected",C),b.setAttribute("aria-pressed",String(C)),C&&(b.classList.remove("pulse"),b.offsetWidth,b.classList.add("pulse"))}if(Pt.classList.toggle("picked",p!=null),!p){he.innerHTML="";return}he.style.setProperty("--look",Le[p]),he.innerHTML=`<h2>${yi[p]}</h2><p>${Lv[p]}</p>`,requestAnimationFrame(ve)};Wt.addEventListener("click",p=>{const b=p.target.closest(".ui-pick");if(!b)return;p.stopPropagation();const C=b.dataset.pick;$t(Ie===C?null:C)}),window.addEventListener("resize",()=>requestAnimationFrame(ve)),window.addEventListener("orientationchange",()=>window.setTimeout(ve,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>ve()).observe(he),ee.addEventListener("click",()=>{if(!Pt.classList.contains("open")){$t(null),B(),Yt(),tt.classList.contains("open")&&Y(),Pt.classList.add("open"),n.classList.add("sheet-open"),ee.classList.add("on"),ee.setAttribute("aria-expanded","true");return}$()});let ae=0,En=0,wn=!1,nn=!1;const Tn=p=>{p.touches.length!==1||tt.classList.contains("dismissing")||(wn=!0,nn=!1,En=p.touches[0].clientX,ae=p.touches[0].clientY,tt.style.transition="none")},di=p=>{if(!wn||p.touches.length!==1||te.scrollTop>1)return;const b=p.touches[0].clientX-En,C=p.touches[0].clientY-ae;if(!nn){if(C>-10||Math.abs(C)<=Math.abs(b)*1.15)return;nn=!0}const D=Math.min(0,C);tt.style.transform=`translateY(${D}px)`,tt.style.opacity=String(Math.max(.2,1+D/260))},pn=p=>{if(!wn)return;wn=!1;const b=p.changedTouches[0],C=b.clientX-En,D=b.clientY-ae,L=D<-56&&Math.abs(D)>Math.abs(C)*1.15;(nn||L)&&(L||D<-48?Z():(tt.style.transition="transform 0.22s ease-out, opacity 0.22s ease-out",tt.style.transform="",tt.style.opacity="")),nn=!1},sn=n.querySelector(".dock-icons");return sn.addEventListener("touchstart",Tn,{passive:!0}),sn.addEventListener("touchmove",di,{passive:!0}),sn.addEventListener("touchend",pn,{passive:!0}),sn.addEventListener("touchcancel",pn,{passive:!0}),{setStatus(p){const b=n.querySelector("#status-line");b&&(b.textContent=p)},setSource(p,b,C){const D=n.querySelector("#source-line");if(!D)return;const Q=[p==="supgp"?"SpaceX SupGP":p==="gp"?"GP fallback":"Bundled snapshot"];if(b!=null&&Q.push(b.toLocaleString()),C!=null&&Number.isFinite(C)){const ot=Math.max(0,(Date.now()-C)/36e5);Q.push(ot<1?"<1 h old":`${ot.toFixed(0)} h old`)}D.textContent=Q.join(" · "),D.title="Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort."},setLoading(p){const b=n.querySelector("#load"),C=n.querySelector("#load-text");b&&(p==null?b.classList.add("hide"):(b.classList.remove("hide"),C&&(C.textContent=p)))},setCounts(p){for(const b of n.querySelectorAll(".dock .layer[data-layer]")){const C=b.dataset.layer,D=p[C]??0,L=b.querySelector("[data-count]");L&&(L.textContent=D.toLocaleString()),b.title=`${yi[C]} · ${D.toLocaleString()} — ${qc[C]}`}},setCount(p,b){const C=n.querySelector(`.dock .layer[data-layer="${p}"]`),D=C==null?void 0:C.querySelector("[data-count]");D&&(D.textContent=b.toLocaleString())},setPressed(p,b){var L;st[p]=b,(L=n.querySelector(`.dock .layer[data-layer="${p}"]`))==null||L.setAttribute("aria-pressed",String(b)),X===p&&Lt(b);const C=j(),D=n.querySelector("#net-toggle");D==null||D.classList.toggle("on",C),D==null||D.setAttribute("aria-pressed",String(C))},setClock(p){const b=`${p.toISOString().slice(0,19).replace("T"," ")}Z`;b!==W&&(W=b,G&&(G.textContent=b))},setInspect(p){const b=n.querySelector("#inspect");if(b){if(!p){b.classList.remove("show"),b.innerHTML="";return}b.classList.add("show"),b.innerHTML=p;for(const C of b.querySelectorAll("[data-layer]")){const D=C.dataset.layer;D in q&&(C.style.color=H(D))}}},setDishMode(p){const b=n.querySelector("#dish-toggle");b&&(n.classList.toggle("dish-on",p!=="off"),b.classList.toggle("on",p!=="off"),b.classList.toggle("obscure",p==="obscure"),b.setAttribute("aria-pressed",String(p!=="off")),b.setAttribute("title",p==="off"?"Location — this dish":p==="on"?"Location — hide GPS":"Location — stop tracking"))}}}function Ov(n,t){const e=Math.min(n,t),i=Math.max(n,t);return e>=420&&e<600&&i/e<1.6}function Bv(n,t){var i;const e=()=>{const s=Ov(document.documentElement.clientWidth||window.innerWidth,document.documentElement.clientHeight||window.innerHeight);document.documentElement.classList.toggle("duo-front",s),s?t.isConnected&&t.remove():t.isConnected||n.prepend(t)};e(),window.addEventListener("resize",e),(i=window.visualViewport)==null||i.addEventListener("resize",e),window.addEventListener("orientationchange",()=>window.setTimeout(e,350)),typeof ResizeObserver<"u"&&new ResizeObserver(e).observe(document.documentElement)}const Jc=.48,zv=Jc*Jc,Gv=Math.sin(25*Math.PI/180);function er(n,t){return Di(n[t*3],n[t*3+1],n[t*3+2])}function Qc(n,t){const e=(t-n.epochMs)/864e5;return zu(n.ma0+n.meanMotion*360*e)}function Hv(n,t,e,i){const s=t.length,r=new Map;for(let l=0;l<s;l++){const c=t[l];if(c.kind==="deorbit"||c.kind==="raising"||!i[c.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0)continue;const u=`${c.kind}:${c.plane}`,d=r.get(u);d?d.push(l):r.set(u,[l])}const a=[],o=(l,c)=>{const[h,u,d]=er(n,l),[f,_,x]=er(n,c),g=h-f,m=u-_,T=d-x,E=g*g+m*m+T*T;E>zv||E<1e-6||Eh(h,u,d,f,_,x,1.03)&&a.push([l,c])};for(const l of r.values()){l.sort((h,u)=>Qc(t[h],e)-Qc(t[u],e));const c=l.length;if(!(c<2)){for(let h=0;h<c-1;h++)o(l[h],l[h+1]);c>=3&&o(l[0],l[c-1])}}return a}function xu(n,t,e,i){const s=t.length,r=[],a=[];for(const h of e)h.status==="operational"&&a.push(h);for(let h=0;h<a.length;h++){const u=a[h],d=kn(u.lat,u.lon,18),f=Math.hypot(d[0],d[1],d[2])||1,_=d[0]/f,x=d[1]/f,g=d[2]/f;for(let m=0;m<s;m++){const T=t[m];if(T.kind==="deorbit"||T.kind==="raising"||!i[T.kind])continue;const E=er(n,m);if(E[0]===0&&E[1]===0&&E[2]===0)continue;const S=E[0]-d[0],I=E[1]-d[1],A=E[2]-d[2],P=Math.hypot(S,I,A)||1,U=(S*_+I*x+A*g)/P;U<Gv||Eh(d[0],d[1],d[2],E[0],E[1],E[2],.99)&&r.push({gi:h,sat:m,sinEl:U,gwPos:d,satPos:E})}}r.sort((h,u)=>u.sinEl-h.sinEl);const o=new Set,l=new Set,c=[];for(const h of r)o.has(h.gi)||l.has(h.sat)||(o.add(h.gi),l.add(h.sat),c.push({gateway:a[h.gi],sat:h.sat,gwPos:h.gwPos,satPos:h.satPos}));return c}const th={leo53:0,leo43:1,polar:2,raising:3,deorbit:4,vleo:5};function Vv(n,t){const e=Math.min(n,t),i=Math.max(n,t);return Math.abs(Math.sin(e*12.9898+i*78.233)*43758.5453)%1}function Wv(n,t,e,i,s){const r=e.length>>1,a=new Float32Array(r*6),o=new Uint8Array(r*2),l=new Uint8Array(r),c=new Float32Array(r);let h=0;for(let u=0;u<r;u++){const d=e[u*2],f=e[u*2+1],_=t[d],x=t[f];if(!_||!x||!s[_.kind]||!s[x.kind]||n[d*3]===0&&n[d*3+1]===0&&n[d*3+2]===0||n[f*3]===0&&n[f*3+1]===0&&n[f*3+2]===0)continue;const[g,m,T]=er(n,d),[E,S,I]=er(n,f),A=h*6;a[A]=g,a[A+1]=m,a[A+2]=T,a[A+3]=E,a[A+4]=S,a[A+5]=I,o[h*2]=th[_.kind],o[h*2+1]=th[x.kind],l[h]=u>=i?1:0,c[h]=Vv(d,f),h++}return{xyz:a.subarray(0,h*6),kind:o.subarray(0,h*2),cross:l.subarray(0,h),seed:c.subarray(0,h)}}function Xv(n,t,e,i,s){const r=e.length>>1;let a=0;for(let o=0;o<r&&a*6<s.length;o++){const l=e[o*2],c=e[o*2+1],h=t[l],u=t[c];if(!h||!u||!i[h.kind]||!i[u.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0||n[c*3]===0&&n[c*3+1]===0&&n[c*3+2]===0)continue;const d=1/Ci,f=a*6;s[f]=n[l*3]*d,s[f+1]=n[l*3+2]*d,s[f+2]=-n[l*3+1]*d,s[f+3]=n[c*3]*d,s[f+4]=n[c*3+2]*d,s[f+5]=-n[c*3+1]*d,a++}return a}function $v(n,t,e,i,s){if(!s)return new Float32Array(0);const r=xu(n,t,e,i),a=new Float32Array(r.length*6);let o=0;for(const l of r)a[o++]=l.gwPos[0],a[o++]=l.gwPos[1],a[o++]=l.gwPos[2],a[o++]=l.satPos[0],a[o++]=l.satPos[1],a[o++]=l.satPos[2];return a}function eh(n,t,e){const i=n.map(([o,l])=>o.length+l.length),s=Math.max(1,...i),r=Math.max(0,e-t);return{sizes:i.map(o=>t+r*Math.sqrt(o)/Math.sqrt(s)),degree:i,maxDegree:s}}function qv(n){return[...n].sort((t,e)=>t[1]-e[1]||t[0]-e[0])}function Yv(n,t){let e=0,i=n.length;for(;e<i;){const s=e+i>>1;n[s][1]<t?e=s+1:i=s}return e}function jv(n){const t=[];return n.forEach((e,i)=>{i>0&&e.slice(0,4)!==n[i-1].slice(0,4)&&t.push(i)}),t.push(n.length),t}function Kv(n,t){return n.find(e=>e>t)??n[n.length-1]}function Zv(n,t,e,i){return Math.max(0,Math.min(t,Math.floor(n+Math.max(0,e)/i*t)))}function Jv(n,t,e,i,s=12,r=!1){const a=e+s,o=i-s;return!r&&n>=a&&t<=o?0:(n+t)/2-(a+o)/2}const gn={d2c:"#6fd3ff",launch:"#ff9a5c",intl:"#b59cff",transfer:"#ffd36a",ghzmid:"#5fe0a8",debris:"#c9c3a8",unknown:"#6e6e74"},nh={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International coordination",transfer:"Third-party transfers",ghzmid:"12 GHz & mid-band spectrum",debris:"Orbital debris",unknown:"Unknown"},ih="#cfc9bb",Qv="#050506",tx=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],sh=22,rh=6,ex=12e3,nx=900,ix=5,ah=[{w:1.6,a:.55},{w:1,a:.4},{w:.6,a:.22}],eo={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>'},_n=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Hr=n=>{const[t,e,i]=n.split("-");return`${tx[Number(e)-1]} ${Number(i)}, ${t}`},sx=n=>`https://www.fcc.gov/ecfs/document/${encodeURIComponent(n)}/1`,oh=()=>{var n;return((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1};function rx(n,t,e){const s=Math.max(12,Math.floor((n-12)/18)),r=(n-12)/s,a=Math.max(8,Math.min(13,r-5)),o=a+15,l=34,c=Math.ceil(t/s),h=l+a/2,u=h+(c-1)*o+a/2+15;return{w:n,h:Math.ceil(u+30),dpr:e,cols:s,px:r,py:o,cell:a,x0:6+r/2,y0:h}}function ax(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function no(n){const t=document.createElement("canvas");t.width=Math.round(n.w*n.dpr),t.height=Math.round(n.h*n.dpr);const e=t.getContext("2d");return e.scale(n.dpr,n.dpr),e.lineCap="round",[t,e]}function ox(n){for(let t=n.parentElement;t;t=t.parentElement){const e=getComputedStyle(t).overflowY;if((e==="auto"||e==="scroll")&&t.scrollHeight>t.clientHeight+2)return t}return document.scrollingElement??document.documentElement}function lx(n){n.innerHTML=`
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <div class="fcc-conc-tl" hidden>
      <button type="button" class="fcc-conc-play" aria-label="Play timeline">${eo.play}</button>
      <input type="range" class="fcc-conc-scrub" min="0" value="0" step="1" aria-label="Timeline: filings shown up to">
      <span class="fcc-conc-when" aria-live="polite"></span>
      <button type="button" class="fcc-conc-today">Today</button>
    </div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;const t=n.querySelector(".fcc-conc-wrap"),e=n.querySelector(".fcc-conc-canvas"),i=n.querySelector(".fcc-conc-mark"),s=n.querySelector(".fcc-conc-counts"),r=n.querySelector(".fcc-conc-readout"),a=n.querySelector(".fcc-conc-tl"),o=n.querySelector(".fcc-conc-play"),l=n.querySelector(".fcc-conc-scrub"),c=n.querySelector(".fcc-conc-when"),h=n.querySelector(".fcc-conc-today"),u=e.getContext("2d");let d=null,f=null,_=null,x=[],g=[],m=[],T=[],E=[],S=new Map,I=-1,A=1,P=0;const U=new Set;let w=0,M=!1,N=0,V=0,G=null;const W=()=>(d==null?void 0:d.nodes.length)??0;function q(z,y,v){const R=x[z],B=x[y],$=f,H=ax(z*7919+y*104729),it=new Path2D,J=B.x-R.x,at=B.y-R.y,Tt=Math.hypot(J,at)||1,nt=-at/Tt,ct=J/Tt,bt=5,Lt=$.h-5,mt=3,Ht=$.w-3,Ut=ve=>Math.max(bt,Math.min(Lt,ve)),Yt=ve=>Math.max(mt,Math.min(Ht,ve));if(Tt<$.px*1.2){const ve=(R.x+B.x)/2,$t=Math.max(bt+10,(R.y+B.y)/2-$.cell*.55);return it.moveTo(R.x,R.y),it.bezierCurveTo(R.x,$t-6,ve+6,$t-9,ve+3,$t),it.bezierCurveTo(ve,$t+6,ve-7,$t-4,ve-2,$t-7),it.bezierCurveTo(ve+4,$t-11,B.x,$t-6,B.x,B.y),{path:it,len:Tt+40}}const k=Math.min(90,10+Tt*.32)*(H()<.5?1:-1)*(.75+H()*.5),lt=Yt(R.x+J*.25+nt*k),Y=Ut(R.y+at*.25+ct*k),Z=Yt(R.x+J*.75+nt*k),ft=Ut(R.y+at*.75+ct*k),ut=Math.max(10,Math.min(48,Math.round(Tt/9))),Dt=1.5+H()*2.5,ue=1+Math.min(3.2,Tt/90),Me=H()*6.283;let Wt=R.x,he=R.y,Ie=0;it.moveTo(R.x,R.y);for(let ve=1;ve<=ut;ve++){const $t=ve/ut,ae=1-$t,En=ae*ae*ae*R.x+3*ae*ae*$t*lt+3*ae*$t*$t*Z+$t*$t*$t*B.x,wn=ae*ae*ae*R.y+3*ae*ae*$t*Y+3*ae*$t*$t*ft+$t*$t*$t*B.y,nn=3*ae*ae*(lt-R.x)+6*ae*$t*(Z-lt)+3*$t*$t*(B.x-Z),Tn=3*ae*ae*(Y-R.y)+6*ae*$t*(ft-Y)+3*$t*$t*(B.y-ft),di=Math.hypot(nn,Tn)||1,pn=Math.sin($t*Math.PI)*ue*Math.sin(Me+$t*Dt*6.283),sn=Math.max(mt,Math.min(Ht,En-Tn/di*pn)),An=Math.max(bt,Math.min(Lt,wn+nn/di*pn));ve===ut?it.quadraticCurveTo(Wt,he,B.x,B.y):it.quadraticCurveTo(Wt,he,(Wt+sn)/2,(he+An)/2),Ie+=Math.hypot(sn-Wt,An-he),Wt=sn,he=An}return{path:it,len:Ie}}function X(z,y){const v=z<y?`${z}-${y}`:`${y}-${z}`;let R=S.get(v);return R||S.set(v,R=q(Math.min(z,y),Math.max(z,y))),R}function st(z,y){const{x:v,y:R}=x[y],B=g[y]??f.cell;z.beginPath(),z.roundRect?z.roundRect(v-B/2,R-B/2,B,B,Math.min(3,B/4)):z.rect(v-B/2,R-B/2,B,B)}function j(z,y){z.fillStyle=gn[d.nodes[y].bucket]??gn.unknown,st(z,y),z.fill()}function tt(z,[y,v,R]){const B=d,$=B.nodes[y].bucket,H=B.nodes[v].bucket;z.lineWidth=ah[R].w,z.globalAlpha=ah[R].a,z.strokeStyle=R===2?ih:R===1||$===H?gn[H]:"#9a978f",z.stroke(X(y,v).path),z.globalAlpha=1}function _t(z){const y=d,v=f;z.font="600 8.5px ui-monospace, Menlo, monospace",m=[];let R=-1,B=-1e9,$="";y.nodes.forEach((H,it)=>{const J=H.date.slice(0,4);if(J===$)return;$=J;const at=Math.floor(it/v.cols),Tt="’"+J.slice(2),nt=z.measureText(Tt).width;let ct=x[it].x-v.cell/2;at===R&&ct<B+3&&(ct=B+3),m.push({i:it,x:ct,y:x[it].y+v.cell/2+10.5,text:Tt,w:nt}),R=at,B=ct+nt})}function gt(z,y){const v=f;z.font="600 8.5px ui-monospace, Menlo, monospace",z.textBaseline="alphabetic",z.fillStyle="rgba(5,5,6,0.82)",z.fillRect(y.x-1.5,y.y-8,y.w+3,10),z.fillStyle="#a8a397",z.fillText(y.text,y.x,y.y),z.fillRect(x[y.i].x-v.cell/2,x[y.i].y+v.cell/2+1.5,1,2.5)}function Rt(){const z=d,[y,v]=no(f);_t(v);for(const R of[2,1,0])for(const B of z.loops)B[2]===R&&tt(v,B);z.nodes.forEach((R,B)=>j(v,B));for(const R of m)gt(v,R);_=y}function te(){const[z,y]=no(f),[v,R]=no(f);G={loops:z,lctx:y,cells:v,cctx:R,k:0,l:0}}function K(z){(!G||z<G.k)&&te();const y=G,v=Yv(T,z);for(;y.l<v;y.l++)tt(y.lctx,T[y.l]);for(const R of m)R.i>=y.k&&R.i<z&&gt(y.cctx,R);for(;y.k<z;y.k++)j(y.cctx,y.k)}function et(z){const[y,v,R]=d.links[z];return[...R.map(([B])=>({kind:2,j:B})),...v.map(B=>({kind:1,j:B})),...y.map(B=>({kind:0,j:B}))]}function vt(){const z=performance.now();dt();const y=performance.now()-z;e.dataset.drawMs=y.toFixed(2),M&&(e.dataset.playMaxMs=Math.max(Number(e.dataset.playMaxMs??0),y).toFixed(2))}function dt(){if(!d||!f||!_)return;const z=f;if(u.setTransform(z.dpr,0,0,z.dpr,0,0),u.globalAlpha=1,u.fillStyle=Qv,u.fillRect(0,0,z.w,z.h),w<W()){if(K(w),u.drawImage(G.loops,0,0,z.w,z.h),u.drawImage(G.cells,0,0,z.w,z.h),w>0){const{x:H,y:it}=x[w-1],J=z.cell+5;u.strokeStyle="rgba(231,228,220,0.55)",u.lineWidth=1,u.beginPath(),u.roundRect?u.roundRect(H-J/2,it-J/2,J,J,4):u.rect(H-J/2,it-J/2,J,J),u.stroke()}return}if(u.drawImage(_,0,0,z.w,z.h),I<0)return;u.fillStyle="rgba(5,5,6,0.8)",u.fillRect(0,0,z.w,z.h);const y=et(I),v=gn[d.nodes[I].bucket]??gn.unknown;u.lineCap="round";for(const{kind:H,j:it}of y){const J=X(I,it);u.globalAlpha=H===2?.45:.92,u.strokeStyle=H===2?ih:H===0?"#ffffff":v,u.lineWidth=H===0?2:H===1?1.4:.9,A<1&&u.setLineDash([J.len*A,J.len+50]),u.stroke(J.path)}u.setLineDash([]),u.globalAlpha=1;for(const{j:H}of y)j(u,H);j(u,I),u.strokeStyle="#ffffff",u.lineWidth=2;const{x:R,y:B}=x[I],$=Math.max(g[I],7)+6;u.beginPath(),u.roundRect?u.roundRect(R-$/2,B-$/2,$,$,4):u.rect(R-$/2,B-$/2,$,$),u.stroke()}function Et(){if(!d)return;const z=Math.floor(t.clientWidth),y=Math.min(3,window.devicePixelRatio||1);if(z<120||f&&f.w===z&&f.dpr===y)return;f=rx(z,d.nodes.length,y),x=d.nodes.map((R,B)=>({x:f.x0+B%f.cols*f.px,y:f.y0+Math.floor(B/f.cols)*f.py})),g=eh(d.links,ix,f.cell).sizes,S=new Map,e.width=Math.round(f.w*y),e.height=Math.round(f.h*y),e.style.width=`${f.w}px`,e.style.height=`${f.h}px`;const v=performance.now();Rt(),e.dataset.layerMs=(performance.now()-v).toFixed(1),G=null,vt(),I>=0&&kt(I)}function Pt(z,y){const v=f,R=W(),B=Math.round((z-v.x0)/v.px),$=Math.round((y-v.y0)/v.py);let H=-1,it=sh*sh;for(let J=$-1;J<=$+1;J++)for(let at=B-1;at<=B+1;at++){if(J<0||at<0||at>=v.cols)continue;const Tt=J*v.cols+at;if(Tt>=R||Tt>=w)continue;const nt=(x[Tt].x-z)**2+(x[Tt].y-y)**2;nt<it&&(it=nt,H=Tt)}return H}function kt(z){i.style.left=`${x[z].x-22}px`,i.style.top=`${x[z].y-22}px`}function ee(z,y){kt(z);const v=ox(n),R=v===document.scrollingElement||v===document.documentElement;let B=y;for(let $=0;$<3;$++){const H=i.getBoundingClientRect(),it=R?0:v.getBoundingClientRect().top,J=R?window.innerHeight:v.getBoundingClientRect().bottom,at=r.hidden?null:r.getBoundingClientRect(),Tt=at&&at.top<J?Math.max(it+60,at.top):J,nt=Jv(H.top+8,H.bottom-8,it,Tt,12,B);if(Math.abs(nt)<4)break;const ct=v.scrollTop;if(v.scrollTop+=nt,v.scrollTop===ct)break;B=!0}}function Gt(z,y){const v=d.nodes[z];return`<li><button type="button" class="fcc-conc-item" data-i="${z}"><span class="fcc-conc-dot" style="background:${gn[v.bucket]??gn.unknown}"></span><span class="fcc-date">${_n(Hr(v.date))}</span> <span class="fcc-conc-t">${_n(v.title)}</span>${y?`<span class="fcc-conc-why">${_n(y)}</span>`:""}</button></li>`}function re(z,y,v,R){const B=U.has(z),$=B?v:v.slice(0,rh);return`<section class="fcc-conc-sec k${z}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${z}"></span><b>${_n(y)}</b><span class="fcc-count">${v.length}</span></div>
      ${v.length?`<ol class="fcc-conc-list">${$.map(H=>Gt(H.j,H.note)).join("")}</ol>`:`<p class="fcc-note">${_n(R)}</p>`}
      ${v.length>rh?`<button type="button" class="fcc-conc-more" data-k="${z}">${B?"Show fewer":`Show all ${v.length}`}</button>`:""}
    </section>`}function O(){if(I<0){r.hidden=!0,r.innerHTML="";return}const z=d,y=z.nodes[I],[v,R,B]=z.links[I],$=(it,J)=>z.nodes[J].date.localeCompare(z.nodes[it].date),H=y.dockets[0]??"no docket";r.hidden=!1,r.innerHTML=`
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${gn[y.bucket]??gn.unknown}"></span>
        <span class="fcc-date">${_n(Hr(y.date))}</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${_n(y.title)}</div>
      <div class="fcc-note">Docket${y.dockets.length===1?"":"s"}: ${y.dockets.length?_n(y.dockets.join(", ")):"none"} · Group: ${_n(nh[y.bucket]??y.bucket)}</div>
      <a class="fcc-conc-link" href="${_n(sx(y.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${re(0,`Same docket · ${H}`,[...v].sort($).map(it=>({j:it})),"No other filing has this primary docket.")}
      ${re(1,`Same group · ${nh[y.bucket]??y.bucket}`,[...R].sort($).map(it=>({j:it})),y.bucket==="unknown"?"Unknown is not a group, so it has no group links.":"No other filing in this group outside its docket.")}
      ${re(2,"Loose association · strongest first",B.map(([it,J])=>({j:it,note:z.reasons[J]})),"No loose associations.")}`}function Ae(z,y=!1){if(I=z,O(),cancelAnimationFrame(P),z<0){A=1,vt();return}if(ee(z,y),oh()){A=1,vt();return}const v=performance.now(),R=B=>{A=Math.min(1,(B-v)/320),vt(),A<1&&(P=requestAnimationFrame(R))};A=0,P=requestAnimationFrame(R)}function It(){const z=W();l.max=String(z),l.value=String(w),o.innerHTML=M?eo.pause:eo.play,o.setAttribute("aria-label",M?"Pause timeline":"Play timeline"),o.classList.toggle("on",M),h.disabled=w>=z&&!M,c.textContent=w>=z?`All ${z} · to ${Hr(d.nodes[z-1].date)}`:w===0?"Start":`${w} · ${Hr(d.nodes[w-1].date)}`}function Ot(){M=!1,cancelAnimationFrame(N),clearTimeout(V)}function Mt(z){w=Math.max(0,Math.min(W(),z)),w<W()&&I>=0&&(I=-1,O()),vt(),It()}function ie(){if(!d)return;if(w>=W()&&Mt(0),M=!0,e.dataset.playMaxMs="0",It(),oh()){const R=()=>{if(Mt(Kv(E,w)),w>=W()){Ot(),It();return}V=window.setTimeout(R,nx)};V=window.setTimeout(R,0);return}const z=w,y=performance.now(),v=R=>{if(!M)return;const B=Zv(z,W(),R-y,ex*((W()-z)/W()));if(B!==w&&Mt(B),w>=W()){Ot(),It();return}N=requestAnimationFrame(v)};N=requestAnimationFrame(v)}o.addEventListener("click",()=>{M?(Ot(),It()):ie()}),l.addEventListener("input",()=>{Ot(),Mt(Number(l.value))}),h.addEventListener("click",()=>{Ot(),Mt(W())}),e.addEventListener("click",z=>{if(!d||!f)return;const y=e.getBoundingClientRect(),v=Pt((z.clientX-y.left)*f.w/y.width,(z.clientY-y.top)*f.h/y.height);if(w<W()){if(v<0)return;Ot(),Mt(W())}U.clear(),Ae(v===I?-1:v)}),r.addEventListener("click",z=>{const y=z.target.closest("button");if(y){if(y.classList.contains("fcc-conc-close")){U.clear(),Ae(-1);return}if(y.classList.contains("fcc-conc-more")){const v=Number(y.dataset.k);U.has(v)?U.delete(v):U.add(v),O();return}y.dataset.i&&(U.clear(),Ae(Number(y.dataset.i),!0))}}),fetch(je("data/fcc-concordance.json")).then(z=>z.ok?z.json():Promise.reject(new Error(String(z.status)))).then(z=>{var R,B;d=z,w=z.nodes.length,T=qv(z.loops),E=jv(z.nodes.map($=>$.date));const y=z.counts,{maxDegree:v}=eh(z.links,0,1);s.innerHTML=`${y.nodes} filings · ${y.pruned.total} loops drawn (${y.pruned.sameDocket} same docket, ${y.pruned.sameGroup} same group, ${y.pruned.loose} loose) out of ${y.unpruned.total.toLocaleString()} links.
        <span class="fcc-conc-size">Cell size: <i class="s0"></i><i class="s1"></i><i class="s2"></i> 0 to ${v} same-docket and same-group links (square-root scale).</span>`,a.hidden=!1,It(),new ResizeObserver(()=>Et()).observe(t),(B=(R=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener)==null||B.call(R,"change",()=>Et()),Et()}).catch(()=>{var z;(z=n.querySelector(".fcc-conc-wrap"))==null||z.remove(),a.remove(),s.textContent="Concordance data unavailable in this build."})}const cx={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International",transfer:"Transfers",ghzmid:"12 GHz & mid-band",debris:"Orbital debris",unknown:"Unknown"},Sl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function se(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function fs(n){const[t,e,i]=n.split("-");return`${Sl[Number(e)-1]} ${Number(i)}, ${t}`}function hx(n){const i=n.years,s=Math.max(1,...i.map(f=>f.count)),r=300/Math.max(1,i.length),a=i.map((f,_)=>{const x=f.count/s*56;return`<rect x="${(_*r+1.5).toFixed(1)}" y="${(70-x).toFixed(1)}" width="${(r-3).toFixed(1)}" height="${x.toFixed(1)}" rx="1.5"><title>${f.year}: ${f.count} (running ${f.cumulative})</title></rect><text x="${(_*r+r/2).toFixed(1)}" y="${(68-x).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text>`}).join(""),o=i.map((f,_)=>`${(_*r+r/2).toFixed(1)},${(70-f.cumulative/Math.max(1,n.total)*56).toFixed(1)}`).join(" "),l=i.filter((f,_)=>_===0||_===i.length-1||_%3===0).map(f=>`<text x="${(i.indexOf(f)*r+r/2).toFixed(1)}" y="80" text-anchor="middle">${f.year}</text>`).join(""),c=n.months,h=Math.max(1,...c.map(f=>f.count)),u=300/Math.max(1,c.length),d=c.map((f,_)=>{const x=f.count/h*34;return`<rect x="${(_*u+2).toFixed(1)}" y="${(46-x).toFixed(1)}" width="${(u-4).toFixed(1)}" height="${x.toFixed(1)}" rx="1.5"><title>${f.month}: ${f.count}</title></rect><text x="${(_*u+u/2).toFixed(1)}" y="${(44-x).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text><text x="${(_*u+u/2).toFixed(1)}" y="58" text-anchor="middle">${Sl[Number(f.month.slice(5))-1][0]}</text>`}).join("");return`
    <svg class="fcc-chart" viewBox="0 0 300 82" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${a}</g>
      <polyline class="cum" points="${o}"/>
      <g class="lbl">${l}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 300 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${d}</g>
    </svg>`}function Hs(n){const[t,e]=n.split("-");return`${Sl[Number(e)-1]} ${t}`}function ux(n,t){const e=n.monthly??[];if(!e.length||!(t!=null&&t.first)||!t.last)return"";const i=e.length,s=22,r=Math.max(1,...e),a=_=>(s-1-_/r*(s-6)).toFixed(2),o=e.map((_,x)=>`${x+.5},${a(_)}`).join(" "),l=t.first,c=_=>{const[x,g]=l.split("-").map(Number),[m,T]=_.split("-").map(Number);return(m-x)*12+(T-g)},h=n.fronts??[],u=h.map(_=>{const x=c(_.month)+.5;return`<line class="fcc-front" x1="${x}" x2="${x}" y1="0" y2="3.5"><title>${se(Hs(_.month))}: ${_.count} filings (12-month mean ${_.mean})</title></line>`}).join(""),d=`${n.label}: filings per month, ${Hs(l)} to ${Hs(t.last)}, peak ${r}`,f=h.length?`New front${h.length>1?"s":""}: ${h.map(_=>`${Hs(_.month)} (${_.count})`).join(", ")}`:"No new-front months";return`<div class="fcc-spark">
    <svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="${se(d)}">
      <polyline points="${o}" />${u}
    </svg>
    <div class="fcc-spark-axis"><span>${se(l.slice(0,4))}</span><span>${se(f)}</span><span>${se(t.last.slice(0,4))}</span></div>
  </div>`}function dx(n,t){var a;const e=o=>cx[o]??o,i=n.buckets.filter(o=>o.count>0).map(o=>`<span class="fcc-seg b-${se(o.id)}" style="flex:${o.count}" title="${se(o.label)}: ${o.count}"></span>`).join(""),s=n.buckets.map(o=>{const l=t?Math.round(o.count/t*100):0,c=o.topDockets.map(d=>`${se(d.docket)} (${d.count})`).join(", "),h=o.newest.map(d=>`<li><span class="fcc-date">${se(fs(d.date))}</span> <a href="${se(d.url)}" target="_blank" rel="noreferrer">${se(d.summary)}</a></li>`).join(""),u=o.id==="unknown"?`<p class="fcc-note">${n.unknown.none} matched no rule · ${n.unknown.conflict} matched rules from more than one bucket${Object.keys(n.unknown.pairs).length?` (${Object.entries(n.unknown.pairs).map(([d,f])=>`${se(d.split("+").map(e).join(" + "))}: ${f}`).join("; ")})`:""}.</p>`:"";return`<li class="fcc-bucket b-${se(o.id)}">
        ${o.description?`<div class="fcc-up"><p class="fcc-desc">${se(o.description)}</p></div>`:""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${se(o.label)}</b><span class="fcc-count">${o.count} · ${l}%</span></div>
          ${ux(o,n.monthRange)}
          ${c?`<div class="fcc-note">Busiest dockets: ${c}</div>`:""}
          ${u}
          ${h?`<details><summary>Newest ${o.newest.length}</summary><ol class="fcc-list">${h}</ol></details>`:""}
        </div>
      </li>`}).join(""),r=n.rules.map(o=>`<li><b>${se(e(o.bucket))}</b>: ${se(o.why)}</li>`).join("");return`
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${i}</div>
    <ul class="fcc-buckets">${s}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${se(n.unknownRule)}</p>
      ${n.frontRule?`<p class="fcc-note">Each row's faint line is that group's filings per month since ${se(Hs(((a=n.monthRange)==null?void 0:a.first)??""))}, scaled to its own busiest month; small marks above it are new-front months. ${se(n.frontRule)}</p>`:""}
      <ul class="fcc-note">${r}</ul>
    </details>`}function fx(n,t){const e=((n==null?void 0:n.dataAsOf)??t.generatedAt).slice(0,10),i=n!=null&&n.lastRun?n.lastRun.slice(0,10):null,s=n&&n.status!=="ok"?` · last check ${se(fs(i??e))} failed, showing earlier data`:"";return`<p class="fcc-updated">FCC data updated ${se(fs(e))}${s}</p>`}async function px(n){var e,i;const t=n.querySelector("#fcc-box");if(t)try{const s=await fetch(je("data/fcc.json"));if(!s.ok)throw new Error(String(s.status));const r=await s.json(),a=await fetch(je("data/fcc-status.json")).then(h=>h.ok?h.json():null).catch(()=>null),o=r.months.reduce((h,u)=>h+u.count,0),l=r.recent.map(h=>`<li><span class="fcc-date">${se(fs(h.date))}</span>${h.docket?` <span class="fcc-docket">${se(h.docket)}</span>`:""}${h.kind==="Order"?' <span class="fcc-order">FCC order</span>':""}<br><a href="${se(h.url)}" target="_blank" rel="noreferrer">${se(h.summary)}</a></li>`).join("");t.innerHTML=`
      <p class="fcc-total"><b>${r.total.toLocaleString()}</b> ECFS filings by SpaceX since ${se(fs(r.firstDate??""))} ·
        <b>${((e=r.years.at(-1))==null?void 0:e.count)??0}</b> in ${se(((i=r.years.at(-1))==null?void 0:i.year)??"")} · <b>${o}</b> in the last 12 months</p>
      ${hx(r)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${r.clusters?dx(r.clusters,r.total):""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${l}</ol>
      <p class="fcc-note">${se(r.method)} ${se(r.excludes)} Built ${se(fs(r.generatedAt.slice(0,10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${fx(a,r)}`;const c=t.querySelector("#fcc-conc");c&&lx(c)}catch{t.textContent="FCC filing list unavailable in this build."}}function mx(n,t){const e=Di(n[t*3],n[t*3+1],n[t*3+2]);return e[0]===0&&e[1]===0&&e[2]===0?null:e}function gx(n,t,e){const i=e[0]-n[0],s=e[1]-n[1],r=e[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*t[0]+s*t[1]+r*t[2])/a}function _x(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*n[0]+s*n[1]+r*n[2])/(e*a)}function vx(n,t,e,i,s,r=2){const a=[];for(let o=0;o<i.length;o++){const l=i[o];if(l.kind==="deorbit"||l.kind==="raising"||!s[l.kind])continue;const c=mx(e,o);if(!c||_x(n,c)<.02)continue;const h=gx(n,t,c);a.push({index:o,angleDeg:Math.acos(Math.min(1,Math.max(-1,h)))*180/Math.PI})}return a.sort((o,l)=>o.angleDeg-l.angleDeg),a.slice(0,Math.max(0,r))}function xx(n,t){const e=n*Math.PI/180,i=t*Math.PI/180,s=Math.cos(i);return[Math.sin(e)*s,Math.cos(e)*s,Math.sin(i)]}function yx(n,t,e,i){const[s,r,a]=xx(e,i),o=n*Math.PI/180,l=t*Math.PI/180,c=Math.sin(o),h=Math.cos(o),u=Math.sin(l),d=Math.cos(l),f=[-u,d,0],_=[-c*d,-c*u,h],x=[h*d,h*u,c],g=s*f[0]+r*_[0]+a*x[0],m=s*f[1]+r*_[1]+a*x[1],T=s*f[2]+r*_[2]+a*x[2],E=g,S=T,I=-m,A=Math.hypot(E,S,I)||1;return[E/A,S/A,I/A]}function Mx(n,t,e=.008){return kn(n,t,e)}function Sx(n,t,e){const i=kn(n,t,.01),s=e[0]-i[0],r=e[1]-i[1],a=e[2]-i[2],o=s,l=-a,c=r,h=n*Math.PI/180,u=t*Math.PI/180,d=Math.sin(h),f=Math.cos(h),_=Math.sin(u),x=Math.cos(u),g=[-_,x,0],m=[-d*x,-d*_,f],T=[f*x,f*_,d],E=o*g[0]+l*g[1]+c*g[2],S=o*m[0]+l*m[1]+c*m[2],I=o*T[0]+l*T[1]+c*T[2],A=Math.atan2(I,Math.hypot(E,S))*180/Math.PI;let P=Math.atan2(E,S)*180/Math.PI;return P<0&&(P+=360),{az:P,el:A}}const bx=Math.sin(25*Math.PI/180);function Ko(n,t){return Di(n[t*3],n[t*3+1],n[t*3+2])}function Ex(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=n[0]/e,s=n[1]/e,r=n[2]/e,a=t[0]-n[0],o=t[1]-n[1],l=t[2]-n[2],c=Math.hypot(a,o,l)||1;return(a*i+o*s+l*r)/c}function wx(n,t){return n.kind==="deorbit"||n.kind==="raising"?!1:t[n.kind]}function yu(n,t,e,i){let s=-1,r=bx;for(let a=0;a<e.length;a++){if(!wx(e[a],i))continue;const o=Ko(t,a);if(o[0]===0&&o[1]===0&&o[2]===0)continue;const l=Ex(n,o);l>r&&(r=l,s=a)}return s}function Tx(n,t,e){if(e.has(t))return[t];const i=new Map,s=new Map,r=[{i:t,d:0}];for(i.set(t,0);r.length;){let a=0;for(let c=1;c<r.length;c++)r[c].d<r[a].d&&(a=c);const o=r.splice(a,1)[0];if(o.d!==i.get(o.i))continue;if(e.has(o.i)){const c=[o.i];let h=s.get(o.i);for(;h!==void 0;)c.push(h),h=s.get(h);return c.reverse(),c}const l=n.get(o.i);if(l)for(const c of l){const h=o.d+1;h<(i.get(c)??1e9)&&(i.set(c,h),s.set(c,o.i),r.push({i:c,d:h}))}}return null}function Ax(n,t,e,i,s,r){const a=Hv(t,e,s,r),o=new Map,l=(d,f)=>{const _=o.get(d);_?_.includes(f)||_.push(f):o.set(d,[f])};for(const[d,f]of a)l(d,f),l(f,d);const c=new Map;for(const d of xu(t,e,i,r))c.set(d.sat,d.gateway);const h=new Set(c.keys()),u=[];for(const d of n){const f=kn(d.lat,d.lon,8);let _=-1;if(d.lockedServe!=null&&d.lockedServe>=0&&d.lockedServe<e.length){const A=Ko(t,d.lockedServe);A[0]===0&&A[1]===0&&A[2]===0||(_=d.lockedServe)}if(_<0&&(_=yu(f,t,e,r)),_<0)continue;const x=Tx(o,_,h)??[_],g=x[x.length-1],m=c.get(g),T=[{kind:"user",name:d.label??`User ${d.lat.toFixed(2)}°, ${d.lon.toFixed(2)}°`}],E=[f];for(const A of x)T.push({kind:"sat",name:e[A].name}),E.push(Ko(t,A));m&&(T.push({kind:"gateway",name:m.name}),E.push(kn(m.lat,m.lon,18)));const S=[],I=d.dish?1:0;for(let A=I;A<E.length-1;A++)S.push(E[A][0],E[A][1],E[A][2],E[A+1][0],E[A+1][1],E[A+1][2]);u.push({pin:d,hops:T,line:S})}return u}function Cs(){var t,e,i;const n=window.webkit;return((t=n==null?void 0:n.messageHandlers)==null?void 0:t.meshweave)??((e=n==null?void 0:n.messageHandlers)==null?void 0:e.globalweave)??((i=n==null?void 0:n.messageHandlers)==null?void 0:i.orbitweave)}const zn=document.querySelector("#globe"),ar=document.querySelector("#hud"),wt=new mv(zn);Cs()||document.documentElement.classList.add("web");const Zt=Object.fromEntries(Sn.map(n=>[n,!0])),Xt=kv(ar,(n,t)=>{Zt[n]=t,Xt.setPressed(n,t),Ms=!0,n==="orbit"&&t&&(Pe&&We>=0?fa(We,!0):fn>=0&&fa(fn,!0)),wt.setGalaxyLayer(Zt.galaxy),wt.setCoastLayer(Zt.coast),wt.setShellsLayer(Zt.shells),wt.setEarthLayer(Zt.earth)},Nx,Lx,(n,t)=>{wt.setLayerBright(n,t)},(n,t)=>{wt.setLayerHue(n,t)},Rx,()=>wt.frameSgrA(),()=>wt.clearSgrHold(),(n,t)=>{wt.setLayerOpacity(n,t)},n=>wt.setSgrScale(n),n=>wt.setScintillate(n?1:0));var mh,gh;{const n=(mh=window.matchMedia)==null?void 0:mh.call(window,"(prefers-reduced-motion: reduce)");wt.setReducedMotion((n==null?void 0:n.matches)??!1),(gh=n==null?void 0:n.addEventListener)==null||gh.call(n,"change",()=>wt.setReducedMotion(n.matches))}if(Cs()){const n=ar.querySelector("a.home-star");n&&(n.href="https://vibealive.us/")}if(location.search.includes("mwprobe")){const n=window;n.__mwProbe=t=>wt.skyProbe(new Date(t)),window.__mwMesh=()=>({lines:wt.islLineCount(),hop:Ss.length/2-El,workerMs:Su}),n.__mwCam=()=>wt.camera.position.length()}window.__meshweaveZoom=(n,t,e)=>{t!=null&&e!=null&&document.elementFromPoint(t,e)!==zn||wt.zoomBy(n)};const bl=new Set;zn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&bl.add(n.pointerId)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>bl.delete(t.pointerId));if(Cs())zn.addEventListener("wheel",n=>{n.preventDefault(),n.stopImmediatePropagation()},{capture:!0,passive:!1});else{let n=1;const t=i=>{i.preventDefault(),n=i.scale||1},e=i=>{if(i.preventDefault(),bl.size>=2)return;const s=i.scale||1;wt.zoomBy(n/s),n=s};zn.addEventListener("gesturestart",t,{passive:!1}),zn.addEventListener("gesturechange",e,{passive:!1}),zn.addEventListener("gestureend",(i=>i.preventDefault()),{passive:!1})}function Cx(n){var t;(t=Cs())==null||t.postMessage(n)}function Rx(){Xt.setStatus("Rendering 8K…"),wt.captureJpeg().then(n=>{if(Cs()){Cx({type:"capture",dataUrl:n});return}const t=document.createElement("a");t.href=n,t.download=`meshweave-${Date.now()}.jpg`,t.click()}).catch(()=>{Xt.setStatus("Could not render 8K capture")})}function Mu(n){const t=n.detail;t==="saved"?Xt.setStatus("Saved to Photos"):t==="denied"?Xt.setStatus("Photos access needed to save"):Xt.setStatus("Could not save to Photos")}window.addEventListener("meshweave-photos",Mu);window.addEventListener("globalweave-photos",Mu);function Lx(){for(const n of Sn)Zt[n]=!0,Xt.setPressed(n,!0);wt.setGalaxyLayer(!0),wt.setCoastLayer(!0),wt.setShellsLayer(!0),wt.setEarthLayer(!0),Ms=!0}let qt=[],wi=[],ri=new Float32Array(0),ps=new Float32Array(0),xn=new Float32Array(0),Zo=0,Jo=0,fn=-1,Ms=!0,lh=0,Ys=!1,ci=[],ch=0,Pe=!1,js=!1,Jr=null,We=-1,dn=nl,la=0,ca=!1,Li=-1,ha=0,Fn=null,le=null,hh=0,uh=0,nr=0;const Px=0,Pi=new Worker(new URL(""+new URL("worker-B-QfLc3x.js",import.meta.url).href,import.meta.url),{type:"module"}),Qo=new Worker(new URL(""+new URL("mesh-worker-EtrBX7Fn.js",import.meta.url).href,import.meta.url),{type:"module"});let Qr=0,tl=null,Ss=new Int32Array(0),El=0,Vs=0,Ws=!1,Su=0,Vr=0;const Dx={xyz:new Float32Array(0),kind:new Uint8Array(0),cross:new Uint8Array(0),seed:new Float32Array(0)};Qo.onmessage=n=>{const t=n.data;Vs=0,t.gen===Qr&&(Ss=t.idx,El=t.hop,Su=t.ms,Ws=!0)};function Ix(n,t){tl!==qt&&(Qr++,tl=qt,Ss=new Int32Array(0),Vs=0,Qo.postMessage({type:"sats",gen:Qr,kinds:qt.map(e=>e.kind),cls:new Uint8Array(qt.map(e=>$_[cu(e)]))})),!(Vs&&t-Vs<5e3)&&(Vs=t,Qo.postMessage({type:"build",gen:Qr,ecef:n.slice(),on:bs(),now:t}))}function dh(n){return!Zt.isl||tl!==qt||!Ss.length?Dx:Wv(n,qt,Ss,El,bs())}function bu(n){let t=Number.NaN;for(const e of n)e.epochMs<=t||(t=e.epochMs);return t}function bs(){return{leo53:Zt.leo53,leo43:Zt.leo43,vleo:Zt.vleo,polar:Zt.polar,raising:Zt.raising,deorbit:Zt.deorbit}}function ua(n){if(xn.length===0)return ri;if(ps.length!==xn.length)return ri.set(xn),ri;const t=Jo-Zo,e=t<=0?1:Math.max(0,Math.min(1,(n-Zo)/t)),i=xn.length;for(let s=0;s<i;s++)ri[s]=ps[s]+(xn[s]-ps[s])*e;return ri}function Ux(){if(!Ys||ri.length===0)return;const n=Date.now(),t=ua(n);wt.setSatellites(t,qt,Zt);const e=n-lh>2500||Ms;if(e){wt.setGateways(wi,Zt),wt.setOrbitLayer(Zt.orbit),wt.setGalaxyLayer(Zt.galaxy),wt.setCoastLayer(Zt.coast),wt.setShellsLayer(Zt.shells),wt.setEarthLayer(Zt.earth),Zt.isl&&Ix(t,n);const i=dh(t);Ws=!1,Vr=n;const s=Zt.feeder?$v(t,qt,wi,bs(),Zt.gateway):new Float32Array(0);wt.setLines(i.xyz,s,Zt.isl,Zt.feeder,i.kind,i.cross,i.seed),Xt.setCounts({leo53:qt.filter(r=>r.kind==="leo53").length,leo43:qt.filter(r=>r.kind==="leo43").length,vleo:qt.filter(r=>r.kind==="vleo").length,newest:qt.filter(r=>r.newest).length,dtc:qt.filter(r=>r.dtc).length,polar:qt.filter(r=>r.kind==="polar").length,raising:qt.filter(r=>r.kind==="raising").length,deorbit:qt.filter(r=>r.kind==="deorbit").length,gateway:wi.filter(r=>r.status==="operational").length,planned:wi.filter(r=>r.status!=="operational").length,isl:i.xyz.length/6,feeder:s.length/6,orbit:Zt.orbit&&(fn>=0||Pe&&We>=0)?1:0,earth:Zt.earth?1:0,coast:Zt.coast?1:0,shells:Zt.shells?ya.length:0,galaxy:Zt.galaxy?1:0}),lh=n,Ms=!1}else if(Zt.isl&&Ws){const i=dh(t);wt.setIsl(i.xyz,!0,i.kind,i.cross,i.seed),Xt.setCount("isl",i.xyz.length/6),Ws=!1,Vr=n}else Zt.isl&&n-Vr>100&&(wt.moveIsl(i=>Xv(t,qt,Ss,bs(),i))||(Ws=!0),Vr=n);Pe?n-la>200?(da(t),la=n):wt.updateDishLocks(Tu(t,n)):ci.length&&(n-ch>1e3||e)&&(Eu(t,n),ch=n),!Pe&&fn>=0&&n-hh>500&&(wl(fn,!1),hh=n)}function Eu(n,t){if(wt.setUsers([]),!ci.length){wt.setUserPath(new Float32Array(0));return}const e=Ax(ci,n,qt,wi,t,bs()),i=[];for(const l of e)i.push(...l.line);wt.setUserPath(new Float32Array(i));const r=e.find(l=>l.pin.dish)??e[e.length-1];if(!r||Pe)return;const a=r.hops.map(l=>l.name).join(" → "),o=Math.max(0,r.hops.filter(l=>l.kind==="sat").length-1);Xt.setInspect(`<b>Modeled user path</b><br>${a}<br>${o} laser hop${o===1?"":"s"}. Not live Starlink traffic.`)}function Nx(){if(Pe&&!js){js=!0,Xt.setDishMode("obscure");const n=ua(Date.now());ri.length?da(n):Xt.setStatus("GPS hidden");return}if(Pe){Fx();return}Pe=!0,js=!1,We=-1,dn=nl,la=0,ca=!1,Li=-1,ha=0,fn=-1,wt.setTrail(null),wt.setTracking(!0),wt.setUserPath(new Float32Array(0)),Xt.setDishMode("on"),Xt.setStatus("Polling this dish for GPS and look angle…"),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{Fn={lat:n.coords.latitude,lon:n.coords.longitude},Pe&&da(ua(Date.now()))},()=>{},{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}),fh(),Jr=window.setInterval(()=>void fh(),2500)}function Fx(){Pe=!1,js=!1,Xt.setDishMode("off"),Jr!=null&&(clearInterval(Jr),Jr=null),le=null,We=-1,dn=nl,la=0,ca=!1,Li=-1,ha=0,ci=ci.filter(n=>!n.dish),fn=-1,wt.setTrail(null),wt.setTracking(!1),wt.setDishLook(null),wt.setUsers(ci),Ms=!0,wt.setUserPath(new Float32Array(0)),Xt.setInspect(null),Xt.setStatus(qt.length?`${qt.length.toLocaleString()} spacecraft`:"Dish tracking off")}function wu(){return(le==null?void 0:le.lat)!=null&&(le==null?void 0:le.lon)!=null?{lat:le.lat,lon:le.lon}:(Fn==null?void 0:Fn.lat)!=null&&(Fn==null?void 0:Fn.lon)!=null?{lat:Fn.lat,lon:Fn.lon}:{}}async function fh(){if(!Pe)return;le=await ed();const t=ua(Date.now());if(!da(t))return;const{lat:e,lon:i}=wu();e==null||i==null||(ci=[{id:Px,lat:e,lon:i,dish:!0,label:"This dish",lockedServe:We>=0?We:void 0},...ci.filter(s=>!s.dish)],Eu(t,Date.now()))}function da(n){var T;const{lat:t,lon:e}=wu();if(t==null||e==null)return Xt.setStatus(le!=null&&le.reachable?"Dish reachable — waiting on GPS":"Dish not on LAN — enable location, or join Starlink Wi‑Fi"),!1;const i=Mx(t,e,((le==null?void 0:le.altKm)??0)+.012);let s=le==null?void 0:le.az,r=le==null?void 0:le.el;const a=bs();let o=!1;if(s==null||r==null){const E=n.length?yu(i,n,qt,a):-1;if(E>=0){const S=Di(n[E*3],n[E*3+1],n[E*3+2]),I=Sx(t,e,S);s=I.az,r=I.el}else s=0,r=90;o=!0}const l=yx(t,e,s,r),c=n.length?vx(i,l,n,qt,a,2):[],h=Date.now();dn=nd(dn,c.map(E=>E.index),h),We=dn.active;const u=Tu(n,h),d=((T=u.find(E=>E.role==="active"))==null?void 0:T.pos)??null;wt.setDishLook({lat:t,lon:e,altKm:((le==null?void 0:le.altKm)??0)+.012,az:s,el:r,dir:l,lock:d,locks:u,frame:!ca}),ca=!0;const f=c.find(E=>E.index===We);Ox(We,n,f==null?void 0:f.angleDeg);const _=le!=null&&le.reachable?le.lat!=null&&le.lon!=null?"dish GPS":"phone GPS + dish look":"phone GPS",x=o?"modeled look (no boresight)":"dish boresight",g=kx(f==null?void 0:f.angleDeg),m=js?"GPS hidden":`${t.toFixed(3)}°, ${e.toFixed(3)}°`;return Xt.setStatus(`${m} · ${s.toFixed(1)}° az ${r.toFixed(1)}° el · ${g} · ${_}, ${x}`),!0}function Tu(n,t){const e=[];for(const i of il(dn,t)){if(n.length<i.index*3+3)continue;const s=Di(n[i.index*3],n[i.index*3+1],n[i.index*3+2]);s[0]===0&&s[1]===0&&s[2]===0||e.push({pos:s,role:i.role,strength:i.strength})}return e}function kx(n){if(We<0||!qt[We])return"no TLE lock";const t=[`${qt[We].name}`];return n!=null&&Number.isFinite(n)&&t.push(`${n.toFixed(1)}° off axis`),dn.previous>=0&&qt[dn.previous]&&t.push(`prev ${qt[dn.previous].name}`),il(dn,Date.now()).some(i=>i.role==="fading")&&t.push("handover"),t.join(" · ")}function Au(n,t,e=""){const i=qt[n],[s,r,a]=t&&t.length>=n*3+3?Di(t[n*3],t[n*3+1],t[n*3+2]):wt.satScenePos(n),o=Math.hypot(s,r,a),l=o>1e-6?`${Math.max(0,Fu(o)-6378.137).toFixed(0)} km alt`:"alt —",c=[];i.dtc&&c.push('<span class="tag tag-dtc">Direct to Cell</span>'),i.newest?c.push(`<span class="tag tag-new">New · ${i.launchDate?`launched ${i.launchDate}`:"just launched"}</span>`):i.launchDate&&c.push(`<span class="tag">Launched ${i.launchDate}</span>`);const h=c.length?`<br>${c.join(" ")}`:"",u=`<br><span class="cap-line">${j_(i)}</span>`;return`<div class="inspect-card" data-layer="${i.newest?"newest":i.dtc?"dtc":i.kind}"><b>${i.name}</b><br>NORAD ${i.norad} · ${i.objectId}<br>${i.inc.toFixed(2)}° inc · ${l} · ${i.kind}${h}${u}${e}</div>`}function fa(n,t=!1){if(!Zt.orbit){wt.setTrail(null);return}const e=Date.now();!t&&n===Li&&e-ha<18e3||(Li=n,ha=e,Pi.postMessage({type:"trail",index:n,t:e,minutes:96,samples:128}))}function Ox(n,t,e){const i=il(dn,Date.now()).filter(r=>r.role!=="fading"&&qt[r.index]);if(!i.length||n<0||!qt[n]){Pe&&Xt.setInspect('<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>'),Li!==-1&&(wt.setTrail(null),Li=-1);return}fn=n;const s=i.map(r=>{const a=[r.role];return r.role==="active"&&e!=null&&Number.isFinite(e)&&a.push(`${e.toFixed(1)}° off boresight`),Au(r.index,t,`<br>${a.join(" · ")}`)});Xt.setInspect(s.join("")),fa(n)}function wl(n,t=!0){if(fn=n,n<0){Pe||(Xt.setInspect(null),wt.setTrail(null),Li=-1);return}Xt.setInspect(Au(n,null)),t&&fa(n,!0)}Pi.onerror=n=>{Xt.setLoading(null),Xt.setStatus(n.message||"Worker failed")};Pi.onmessage=n=>{const t=n.data;if(t.type==="ready"){Ys||Xt.setLoading("Propagating constellation"),fn=-1,wt.setTrail(null),Pe||Xt.setInspect(null),wt.allocateSats(t.count),ri=new Float32Array(t.count*3),ps=new Float32Array(0),xn=new Float32Array(0),Pi.postMessage({type:"tick",t:Date.now()});return}if(t.type==="state"){xn.length===0?(ps=new Float32Array(t.xyz),xn=new Float32Array(t.xyz)):(ps=xn,xn=new Float32Array(t.xyz)),Zo=Jo||t.t,Jo=t.t,Ys||(Ys=!0,Xt.setLoading(null),Ms=!0);return}t.type==="trail"&&(t.index===fn||Pe&&t.index===We)&&wt.setTrail(Zt.orbit?t.xyz:null)};const pa={x:0,y:0};zn.addEventListener("pointerdown",n=>{pa.x=n.clientX,pa.y=n.clientY});zn.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-pa.x,n.clientY-pa.y)>8||Pe)return;const t=wt.pick(n.clientX,n.clientY,qt,Zt);t>=0&&wl(t)});var _h;(_h=ar.querySelector("#inspect"))==null||_h.addEventListener("click",n=>{if(Pe)return;const t=n.target;t!=null&&t.closest(".inspect-card")&&(n.preventDefault(),wl(-1))});function ph(n){qt=n.sats,Xt.setSource(n.source,qt.length,bu(qt)),Xt.setStatus(""),Xt.setLoading("Initializing SGP4"),Pi.postMessage({type:"init",omm:n.omm})}async function Bx(){Xt.setLoading("Loading catalog");try{const[n,t]=await Promise.all([qu(),Ll()]);wi=t,ph(n);const e=()=>void Rl().then(i=>{i.omm.length<qt.length*.9||(qt=i.sats,Xt.setSource(i.source,i.sats.length,bu(i.sats)),Xt.setStatus(""),Pi.postMessage({type:"init",omm:i.omm}))}).catch(()=>{});window.setTimeout(e,3e3),window.setInterval(e,2*3600*1e3)}catch{try{const[n,t]=await Promise.all([Rl(),Ll()]);wi=t,ph(n)}catch(n){Xt.setLoading(null),Xt.setStatus(n instanceof Error?n.message:"Failed to load catalog")}}}function Tl(){if(document.hidden){nr=0;return}nr=requestAnimationFrame(Tl);try{const n=Date.now();wt.setSun(new Date(n)),n-uh>=250&&(Xt.setClock(new Date(n)),uh=n),Ys&&Ux()}catch(n){console.error(n),Xt.setStatus(n instanceof Error?n.message:"update failed")}wt.render()}document.addEventListener("visibilitychange",()=>{!document.hidden&&!nr&&(nr=requestAnimationFrame(Tl))});nr=requestAnimationFrame(Tl);Bx();const Cu=ar.querySelector(".chrome");px(Cu);Cs()&&Bv(ar,Cu);setInterval(()=>{qt.length&&Pi.postMessage({type:"tick",t:Date.now()})},1e3);
