var zu=Object.defineProperty;var Gu=(n,t,e)=>t in n?zu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var dt=(n,t,e)=>Gu(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Hu=.24,Il=.95;function Ul(n,t){const e=Math.max(0,n),i=Math.max(0,Math.min(1,t));return Math.min(1,Hu*Math.pow(e,1.45)*i)}function Vu(n){if(!n.length)return Il;const t=n.reduce((i,s)=>i+Math.max(0,s.lum),0)/n.length,e=n.reduce((i,s)=>i+Math.max(0,Math.min(1,s.opacity)),0)/n.length;return Math.min(1,Il*Math.pow(t,1.25)*e)}function Wu(n,t){const e=new Array(t).fill(0);for(let i=0;i+1<n.length;i+=2){const s=n[i],r=n[i+1];s<t&&e[s]++,r!==s&&r<t&&e[r]++}return e}const Ni=6378.137,Xu=398600.4418;function $u(n){const t=86400/n;return Math.cbrt(Xu*(t/(2*Math.PI))**2)-Ni}function Bi(n,t,e){const i=1/Ni;return[n*i,e*i,-t*i]}const qu=8*Math.PI/180,Ah=.0042,Ch=.001;function Rh(n){const t=Math.max(.0025,n*Math.tan(qu)),e=t/Ah;return{radial:e,length:n,satR:t,dishR:Ch*e}}function Yu(n,t){const{satR:e,dishR:i}=Rh(n),s=Math.max(0,Math.min(1,t));return i+(e-i)*s}function Gn(n,t,e=0){const i=n*Math.PI/180,s=t*Math.PI/180,r=(Ni+e)/Ni,a=Math.cos(i),o=r*a*Math.cos(s),l=r*a*Math.sin(s),c=r*Math.sin(i);return[o,c,-l]}function ju(n){const[t,e,i]=n.location,s=Math.hypot(t,e,i);if(s<1e-8)return[n.camera[0],n.camera[1],n.camera[2]];const a=cl(Math.hypot(n.camera[0],n.camera[1],n.camera[2]),n.minDist,n.maxDist)/s;return[t*a,e*a,i*a]}function Ku(n){return n*Ni}function cl(n,t,e){return Math.max(t,Math.min(e,n))}const Lh=26.2,Ph=.54,Zu=1/500;function Dh(n){const t=Math.max(n,1.01);return(t+Lh)/Math.sqrt(Math.max(t*t-1,.01))/Ph}function Ju(n){return Dh(n)*Zu}function Qu(n,t){const e=Ju(t),i=Dh(t),s=cl(n,0,1);return e+s*(i-e)}function td(n){const t=n%360;return t<0?t+360:t}function ed(n){return n.getTime()/864e5+24405875e-1}function nd(n){const e=(ed(n)-2451545)/36525;let i=67310.54841+(876600*3600+8640184812866e-6)*e+.093104*e*e-62e-7*e*e*e;return i=(i%86400+86400)%86400,i/240*(Math.PI/180)}function Ih(n,t,e,i,s,r,a=1.02){const o=i-n,l=s-t,c=r-e,h=o*o+l*l+c*c;if(h<1e-12)return!1;let d=-(n*o+t*l+e*c)/h;d=cl(d,0,1);const u=n+o*d,f=t+l*d,g=e+c*d;return u*u+f*f+g*g>a*a}function id(n){const t=$u(n.MEAN_MOTION),e=n.INCLINATION;let i;t<315?i="deorbit":t<400&&e<68?i="vleo":t<430?i="raising":e>=68?i="polar":e<48?i="leo43":i="leo53";const s=Date.parse(n.EPOCH),r=Math.round(e),a=Math.round((n.RA_OF_ASC_NODE%360+360)%360/5)%72;return{name:n.OBJECT_NAME.trim(),norad:n.NORAD_CAT_ID,objectId:n.OBJECT_ID,kind:i,inc:e,raan:n.RA_OF_ASC_NODE,ma0:n.MEAN_ANOMALY,meanMotion:n.MEAN_MOTION,epochMs:Number.isFinite(s)?s:Date.now(),plane:r*100+a,altEpochKm:t,launch:sd(n.OBJECT_ID),dtc:/\[DTC\]/i.test(n.OBJECT_NAME),newest:!1}}function sd(n){const t=/^(\d{4})-(\d{3})/.exec((n??"").trim());return t?`${t[1]}-${t[2]}`:""}function rd(n,t=3,e={}){const i=[...new Set(n.map(r=>r.launch).filter(Boolean))].sort().reverse().slice(0,t),s=new Set(i);for(const r of n){r.newest=s.has(r.launch);const a=e[r.launch];a&&(r.launchDate=a)}return i}function an(n){const t=n.replace(/^\//,"");return typeof document<"u"&&document.baseURI?new URL(t,document.baseURI).href:`/${t}`}async function xa(n,t){const e=new AbortController,i=setTimeout(()=>e.abort(),t);try{const s=await fetch(n,{signal:e.signal});if(!s.ok)throw new Error(`${n} → ${s.status}`);return await s.json()}finally{clearTimeout(i)}}function Uh(n){if(!Array.isArray(n))throw new Error("catalog is not an array");return n.filter(t=>t&&typeof t=="object"&&"MEAN_MOTION"in t)}let Nl=null;function ad(){return Nl??(Nl=xa(an("data/launch-dates.json"),8e3).then(n=>n&&typeof n=="object"?n:{}).catch(()=>({}))),Nl}async function Nh(n,t){const e=n.map(id),i=rd(e,3,await ad());return{omm:n,sats:e,source:t,fetchedAt:Date.now(),newest:i}}async function od(){const n=Uh(await xa(an("data/starlink-omm.json"),2e4));if(n.length<100)throw new Error(`cached catalog only ${n.length} records`);return await Nh(n,"cache")}async function Fl(){const n=[{url:an("api/supgp"),source:"supgp"},{url:an("api/gp"),source:"gp"}];let t=null;for(const e of n)try{const i=Uh(await xa(e.url,2e4));if(i.length<100)throw new Error(`only ${i.length} records`);return await Nh(i,e.source)}catch(i){t=i}throw t instanceof Error?t:new Error("live catalog failed")}async function kl(){const n=await xa(an("data/gateways.json"),1e4);return Array.isArray(n)?n.filter(t=>t&&typeof t.lat=="number"&&typeof t.lon=="number"):[]}function ld(n){if(n.length<5)return n;const t=n[0],e=(n[1]<<24|n[2]<<16|n[3]<<8|n[4])>>>0;return e===0&&n.length>5,(t&127)===0&&e>0&&5+e<=n.length?n.subarray(5,5+e):n}function wa(n,t){let e=0,i=0;for(;t<n.length;){const s=n[t++];if(e+=(s&127)*2**i,(s&128)===0)return[e,t];if(i+=7,i>56)break}return[e,t]}function Fh(n,t=0,e=n.length){const i=new Map,s=new DataView(n.buffer,n.byteOffset,n.byteLength);let r=t;for(;r<e;){const[a,o]=wa(n,r);r=o;const l=a>>>3,c=a&7;let h=null;if(c===0){const[u,f]=wa(n,r);r=f,h={k:"varint",n:u}}else if(c===1){if(r+8>e)break;h={k:"f64",n:s.getFloat64(r,!0)},r+=8}else if(c===2){const[u,f]=wa(n,r);if(r=f,r+u>e)break;h={k:"bytes",b:n.subarray(r,r+u)},r+=u}else if(c===5){if(r+4>e)break;h={k:"f32",n:s.getFloat32(r,!0)},r+=4}else break;if(!h)continue;const d=i.get(l);d?d.push(h):i.set(l,[h])}return i}function fe(n,t){var e;return(e=n.get(t))==null?void 0:e[0]}function Xn(n){return n&&n.k==="bytes"?Fh(n.b):null}function oi(n){if(n&&(n.k==="f32"&&Number.isFinite(n.n)||n.k==="f64"&&Number.isFinite(n.n)))return n.n}function gs(n){if(n&&(n.k==="f64"&&Number.isFinite(n.n)||n.k==="f32"&&Number.isFinite(n.n)))return n.n}function lo(n){return n&&n.k==="varint"?n.n:void 0}function ra(n){if(!(!n||n.k!=="bytes"))try{return new TextDecoder().decode(n.b)}catch{return}}function aa(n,t,e){if(!(n==null||!Number.isFinite(n))&&!(n<t||n>e))return n}function jr(n,t,e={}){const i=aa(n,-360,360),s=aa(t,-5,95);i!=null&&(e.az=(i%360+360)%360),s!=null&&(e.el=s)}function kh(n,t,e,i={}){const s=aa(n,-90,90),r=aa(t,-180,180);s!=null&&(i.lat=s),r!=null&&(i.lon=r),e!=null&&Number.isFinite(e)&&Math.abs(e)<2e4&&(i.altKm=e/1e3)}function cd(n,t){jr(oi(fe(n,1011)),oi(fe(n,1012)),t);const e=Xn(fe(n,1027));e&&(jr(oi(fe(e,4)),oi(fe(e,5)),t),(t.az==null||t.el==null)&&jr(oi(fe(e,8)),oi(fe(e,9)),t));const i=Xn(fe(n,1015));if(i){const r=lo(fe(i,1));r!=null&&(t.gpsValid=r!==0);const a=lo(fe(i,2));a!=null&&(t.gpsSats=a)}const s=Xn(fe(n,1));s&&(t.hardware=ra(fe(s,2))??t.hardware,t.software=ra(fe(s,3))??t.software)}function hd(n,t){const e=Xn(fe(n,1));e&&kh(gs(fe(e,1)),gs(fe(e,2)),gs(fe(e,3)),t)}function ud(n,t){t.hardware=ra(fe(n,2))??t.hardware,t.software=ra(fe(n,3))??t.software;const e=Xn(fe(n,8));if(e){const s=lo(fe(e,1));s!=null&&(t.locationEnabled=s!==0),s!==0&&kh(gs(fe(e,2)),gs(fe(e,3)),gs(fe(e,4)),t)}const i=Xn(fe(n,9));i&&jr(oi(fe(i,1)),oi(fe(i,2)),t)}function dd(n){const t=ld(n),e=Fh(t),i={},s=Xn(fe(e,2004));s&&cd(s,i);const r=Xn(fe(e,1017));r&&hd(r,i);const a=Xn(fe(e,6001));return a&&ud(a,i),i}function fd(n){const t={};for(const e of n)e.lat!=null&&(t.lat=e.lat),e.lon!=null&&(t.lon=e.lon),e.altKm!=null&&(t.altKm=e.altKm),e.az!=null&&(t.az=e.az),e.el!=null&&(t.el=e.el),e.gpsValid!=null&&(t.gpsValid=e.gpsValid),e.gpsSats!=null&&(t.gpsSats=e.gpsSats),e.hardware&&(t.hardware=e.hardware),e.software&&(t.software=e.software),e.locationEnabled!=null&&(t.locationEnabled=e.locationEnabled);return t}function pd(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}async function md(n=3500){const t=new AbortController,e=setTimeout(()=>t.abort(),n);try{const i=await fetch(an("api/dish"),{signal:t.signal,cache:"no-store"}),s=await i.json();if(!s.ok&&!s.status&&!s.diagnostics&&!s.location)return{reachable:!1,error:s.error||`dish ${i.status}`};const r=[];for(const l of["diagnostics","status","location"]){const c=s[l];if(c)try{r.push(dd(pd(c)))}catch{}}const a=fd(r),o=s.ok!==!1&&(a.az!=null||a.el!=null||a.lat!=null);return{...a,reachable:o,error:o?void 0:s.error}}catch(i){return{reachable:!1,error:i instanceof Error?i.message:"dish unreachable"}}finally{clearTimeout(e)}}const Oh=500,hl={active:-1,previous:-1,fading:-1,fadeUntil:0};function gd(n,t,e){const i=t[0]??-1;let s=_d(n,i,e);if(s.previous>=0&&t.length>0&&!t.includes(s.previous)&&s.previous!==s.active){const r=t.find(a=>a!==s.active)??-1;s={...s,previous:r}}if(s.previous<0){const r=t.find(a=>a!==s.active)??-1;r>=0&&(s={...s,previous:r})}return s}function _d(n,t,e){let{active:i,previous:s,fading:r,fadeUntil:a}=n;return r>=0&&e>=a&&(r=-1),t!==i&&(i>=0&&(s>=0&&s!==t&&s!==i&&(r=s,a=e+Oh),s=i),i=t),s===i&&(s=-1),(r===i||r===s)&&(r=-1),{active:i,previous:s,fading:r,fadeUntil:a}}function ul(n,t){const e=n.fading>=0&&t<n.fadeUntil?n.fading:-1,i=e>=0?(n.fadeUntil-t)/Oh:0,s=[];return n.active>=0&&s.push({index:n.active,role:"active",strength:1}),n.previous>=0&&s.push({index:n.previous,role:"previous",strength:.55}),e>=0&&s.push({index:e,role:"fading",strength:.35*i}),s}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="170",_s={ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vd=0,Ol=1,xd=2,Bh=1,yd=2,On=3,qn=0,He=1,xn=2,fi=0,Ii=1,rn=2,Bl=3,zl=4,Md=5,Ci=100,Sd=101,bd=102,Ed=103,wd=104,Td=200,Ad=201,Cd=202,Rd=203,co=204,ho=205,Ld=206,Pd=207,Dd=208,Id=209,Ud=210,Nd=211,Fd=212,kd=213,Od=214,uo=0,fo=1,po=2,bs=3,mo=4,go=5,_o=6,vo=7,zh=0,Bd=1,zd=2,pi=0,Gd=1,Hd=2,Vd=3,Wd=4,Xd=5,$d=6,qd=7,Gh=300,Es=301,ws=302,xo=303,yo=304,ya=306,sr=1e3,Hn=1001,Mo=1002,on=1003,Yd=1004,mr=1005,dn=1006,Ta=1007,Li=1008,Ln=1009,Hh=1010,Vh=1011,rr=1012,fl=1013,Fi=1014,Cn=1015,ur=1016,pl=1017,ml=1018,Ts=1020,Wh=35902,Xh=1021,$h=1022,fn=1023,qh=1024,Yh=1025,vs=1026,As=1027,gl=1028,_l=1029,jh=1030,vl=1031,xl=1033,Kr=33776,Zr=33777,Jr=33778,Qr=33779,So=35840,bo=35841,Eo=35842,wo=35843,To=36196,Ao=37492,Co=37496,Ro=37808,Lo=37809,Po=37810,Do=37811,Io=37812,Uo=37813,No=37814,Fo=37815,ko=37816,Oo=37817,Bo=37818,zo=37819,Go=37820,Ho=37821,ta=36492,Vo=36494,Wo=36495,Kh=36283,Xo=36284,$o=36285,qo=36286,jd=3200,Kd=3201,Zd=0,Jd=1,ci="",Be="srgb",Ds="srgb-linear",Ma="linear",ve="srgb",Vi=7680,Gl=519,Qd=512,tf=513,ef=514,Zh=515,nf=516,sf=517,rf=518,af=519,Hl=35044,Dn=35048,Vl="300 es",Vn=2e3,oa=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wl=1234567;const Qs=Math.PI/180,ar=180/Math.PI;function Is(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function yl(n,t){return(n%t+t)%t}function of(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lf(n,t,e){return n!==t?(e-n)/(t-n):0}function tr(n,t,e){return(1-e)*n+e*t}function cf(n,t,e,i){return tr(n,t,1-Math.exp(-e*i))}function hf(n,t=1){return t-Math.abs(yl(n,t*2)-t)}function uf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function df(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ff(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pf(n,t){return n+Math.random()*(t-n)}function mf(n){return n*(.5-Math.random())}function gf(n){n!==void 0&&(Wl=n);let t=Wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _f(n){return n*Qs}function vf(n){return n*ar}function xf(n){return(n&n-1)===0&&n!==0}function yf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const cs={DEG2RAD:Qs,RAD2DEG:ar,generateUUID:Is,clamp:$e,euclideanModulo:yl,mapLinear:of,inverseLerp:lf,lerp:tr,damp:cf,pingpong:hf,smoothstep:uf,smootherstep:df,randInt:ff,randFloat:pf,randFloatSpread:mf,seededRandom:gf,degToRad:_f,radToDeg:vf,isPowerOfTwo:xf,ceilPowerOfTwo:yf,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:Sf,normalize:je,denormalize:ls};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,s,r,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],y=s[7],I=s[2],T=s[5],R=s[8];return r[0]=a*_+o*b+l*I,r[3]=a*m+o*M+l*T,r[6]=a*p+o*y+l*R,r[1]=c*_+h*b+d*I,r[4]=c*m+h*M+d*T,r[7]=c*p+h*y+d*R,r[2]=u*_+f*b+g*I,r[5]=u*m+f*M+g*T,r[8]=u*p+f*y+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new Wt;function Jh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bf(){const n=or("canvas");return n.style.display="block",n}const Xl={};function Xs(n){n in Xl||(Xl[n]=!0,console.warn(n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function wf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ci?Ma:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const $l=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Yl=[.3127,.329],jl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Ds]:{primaries:$l,whitePoint:Yl,transfer:Ma,toXYZ:jl,fromXYZ:Kl,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:$l,whitePoint:Yl,transfer:ve,toXYZ:jl,fromXYZ:Kl,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Wi;class Af{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=or("canvas")),Wi.width=t.width,Wi.height=t.height;const i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cf=0;class Qh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Af.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rf=0;class qe extends zi{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=Hn,s=Hn,r=dn,a=Li,o=fn,l=Ln,c=qe.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Is(),this.name="",this.source=new Qh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Gh;qe.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,i=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(f+1)/2,I=(p+1)/2,T=(h+u)/4,R=(d+_)/4,P=(g+m)/4;return M>y&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=R/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lf extends zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Lf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class tu extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const I=Math.sqrt(M),T=Math.atan2(I,p*b);m=Math.sin(m*T)/I,o=Math.sin(o*T)/I}const y=o*b;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+_*y,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new U,Zl=new _i;class Gi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),_r.subVectors(this.max,ks),Xi.subVectors(t.a,ks),$i.subVectors(t.b,ks),qi.subVectors(t.c,ks),ti.subVectors($i,Xi),ei.subVectors(qi,$i),yi.subVectors(Xi,qi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-yi.z,yi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,yi.z,0,-yi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-yi.y,yi.x,0];return!La(e,Xi,$i,qi,_r)||(e=[1,0,0,0,1,0,0,0,1],!La(e,Xi,$i,qi,_r))?!1:(vr.crossVectors(ti,ei),e=[vr.x,vr.y,vr.z],La(e,Xi,$i,qi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new U,new U,new U,new U,new U,new U,new U,new U],gn=new U,gr=new Gi,Xi=new U,$i=new U,qi=new U,ti=new U,ei=new U,yi=new U,ks=new U,_r=new U,vr=new U,Mi=new U;function La(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mi.fromArray(n,r);const o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=i.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Df=new Gi,Os=new U,Pa=new U;class Hi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Df.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Pa)),this.expandByPoint(Os.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new U,Da=new U,xr=new U,ni=new U,Ia=new U,yr=new U,Ua=new U;class dr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Da.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=ni.dot(this.direction),l=-ni.dot(xr),c=ni.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Da).addScaledVector(xr,u),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,s,r){Ia.subVectors(e,t),yr.subVectors(i,t),Ua.crossVectors(Ia,yr);let a=this.direction.dot(Ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(yr.crossVectors(ni,yr));if(l<0)return null;const c=o*this.direction.dot(Ia.cross(ni));if(c<0||l+c>a)return null;const h=-o*ni.dot(Ua);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Uf)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(i,nn),ii.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(i,nn)),ii.normalize(),Mr.crossVectors(nn,ii),s[0]=ii.x,s[4]=Mr.x,s[8]=nn.x,s[1]=ii.y,s[5]=Mr.y,s[9]=nn.y,s[2]=ii.z,s[6]=Mr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],y=i[11],I=i[15],T=s[0],R=s[4],P=s[8],E=s[12],v=s[1],L=s[5],$=s[9],W=s[13],Z=s[2],q=s[6],Y=s[10],ht=s[14],j=s[3],at=s[7],St=s[11],Mt=s[15];return r[0]=a*T+o*v+l*Z+c*j,r[4]=a*R+o*L+l*q+c*at,r[8]=a*P+o*$+l*Y+c*St,r[12]=a*E+o*W+l*ht+c*Mt,r[1]=h*T+d*v+u*Z+f*j,r[5]=h*R+d*L+u*q+f*at,r[9]=h*P+d*$+u*Y+f*St,r[13]=h*E+d*W+u*ht+f*Mt,r[2]=g*T+_*v+m*Z+p*j,r[6]=g*R+_*L+m*q+p*at,r[10]=g*P+_*$+m*Y+p*St,r[14]=g*E+_*W+m*ht+p*Mt,r[3]=b*T+M*v+y*Z+I*j,r[7]=b*R+M*L+y*q+I*at,r[11]=b*P+M*$+y*Y+I*St,r[15]=b*E+M*W+y*ht+I*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,M=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,y=h*_*c-g*d*c+g*o*f-a*_*f-h*o*p+a*d*p,I=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,T=e*b+i*M+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=b*R,t[1]=(_*u*r-d*m*r-_*s*f+i*m*f+d*s*p-i*u*p)*R,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*R,t[4]=M*R,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*R,t[8]=y*R,t[9]=(g*d*r-h*_*r-g*i*f+e*_*f+h*i*p-e*d*p)*R,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*R,t[12]=I*R,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*m+e*d*m)*R,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,b=l*c,M=l*h,y=l*d,I=i.x,T=i.y,R=i.z;return s[0]=(1-(_+p))*I,s[1]=(f+y)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+M)*R,s[9]=(m-b)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Yi.set(s[0],s[1],s[2]).length();const a=Yi.set(s[4],s[5],s[6]).length(),o=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/r,h=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Vn){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,g;if(o===Vn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Vn){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*c,f=(i+s)*h;let g,_;if(o===Vn)g=(a+r)*d,_=-2*d;else if(o===oa)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Yi=new U,_n=new ye,If=new U(0,0,0),Uf=new U(1,1,1),ii=new U,Mr=new U,nn=new U,Jl=new ye,Ql=new _i;class Yn{constructor(t=0,e=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nf=0;const tc=new U,ji=new _i,Nn=new ye,Sr=new U,Bs=new U,Ff=new U,kf=new _i,ec=new U(1,0,0),nc=new U(0,1,0),ic=new U(0,0,1),sc={type:"added"},Of={type:"removed"},Ki={type:"childadded",child:null},Na={type:"childremoved",child:null};class Ye extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new U,e=new Yn,i=new _i,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Wt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Bs,Sr,this.up):Nn.lookAt(Sr,Bs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Nn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Of),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new U(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new U,Fn=new U,Fa=new U,kn=new U,Zi=new U,Ji=new U,rc=new U,ka=new U,Oa=new U,Ba=new U,za=new Ce,Ga=new Ce,Ha=new Ce;class yn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vn.subVectors(s,e),Fn.subVectors(i,e),Fa.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Fn),l=vn.dot(Fa),c=Fn.dot(Fn),h=Fn.dot(Fa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return za.setScalar(0),Ga.setScalar(0),Ha.setScalar(0),za.fromBufferAttribute(t,e),Ga.fromBufferAttribute(t,i),Ha.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(za,r.x),a.addScaledVector(Ga,r.y),a.addScaledVector(Ha,r.z),a}static isFrontFacing(t,e,i,s){return vn.subVectors(i,e),Fn.subVectors(t,e),vn.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),vn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Zi.subVectors(s,i),Ji.subVectors(r,i),ka.subVectors(t,i);const l=Zi.dot(ka),c=Ji.dot(ka);if(l<=0&&c<=0)return e.copy(i);Oa.subVectors(t,s);const h=Zi.dot(Oa),d=Ji.dot(Oa);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Zi,a);Ba.subVectors(t,r);const f=Zi.dot(Ba),g=Ji.dot(Ba);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ji,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return rc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(rc,o);const p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},br={h:0,s:0,l:0};function Va(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=yl(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Va(a,r,t+1/3),this.g=Va(a,r,t),this.b=Va(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=eu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return he.fromWorkingColorSpace(Xe.copy(this),t),Math.round($e(Xe.r*255,0,255))*65536+Math.round($e(Xe.g*255,0,255))*256+Math.round($e(Xe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Xe.copy(this),e);const i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Be){he.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,s=Xe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(br);const i=tr(si.h,br.h,e),s=tr(si.s,br.s,e),r=tr(si.l,br.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Gt;Gt.NAMES=eu;let Bf=0;class Us extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Is(),this.name="",this.blending=Ii,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==co&&(i.blendSrc=this.blendSrc),this.blendDst!==ho&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends Us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new U,Er=new zt;class ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}}class nu extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class iu extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Me extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let zf=0;const cn=new ye,Wa=new Ye,Qi=new U,sn=new Gi,zs=new Gi,ke=new U;class be extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(sn.min,zs.min),sn.expandByPoint(ke),ke.addVectors(sn.max,zs.max),sn.expandByPoint(ke)):(sn.expandByPoint(zs.min),sn.expandByPoint(zs.max))}sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),ke.add(Qi)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;const c=new U,h=new U,d=new U,u=new zt,f=new zt,g=new zt,_=new U,m=new U;function p(P,E,v){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[E].add(_),o[v].add(_),l[P].add(m),l[E].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){const v=b[P],L=v.start,$=v.count;for(let W=L,Z=L+$;W<Z;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new U,y=new U,I=new U,T=new U;function R(P){I.fromBufferAttribute(s,P),T.copy(I);const E=o[P];M.copy(E),M.sub(I.multiplyScalar(I.dot(E))).normalize(),y.crossVectors(T,E);const L=y.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,E=b.length;P<E;++P){const v=b[P],L=v.start,$=v.count;for(let W=L,Z=L+$;W<Z;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ee(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ac=new ye,Si=new dr,wr=new Hi,oc=new U,Tr=new U,Ar=new U,Cr=new U,Xa=new U,Rr=new U,lc=new U,Lr=new U;class Ae extends Ye{constructor(t=new be,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Xa.fromBufferAttribute(d,t),a?Rr.addScaledVector(Xa,h):Rr.addScaledVector(Xa.sub(e),h))}e.add(Rr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(wr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(wr,oc)===null||Si.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(ac.copy(r).invert(),Si.copy(t.ray).applyMatrix4(ac),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){const T=o.getX(y),R=o.getX(y+1),P=o.getX(y+2);s=Pr(this,p,t,i,c,h,d,T,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Pr(this,a,t,i,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){const T=y,R=y+1,P=y+2;s=Pr(this,p,t,i,c,h,d,T,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,M=m+1,y=m+2;s=Pr(this,a,t,i,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Gf(n,t,e,i,s,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:n}}function Pr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Tr),n.getVertexPosition(l,Ar),n.getVertexPosition(c,Cr);const h=Gf(n,t,e,i,Tr,Ar,Cr,lc);if(h){const d=new U;yn.getBarycoord(lc,Tr,Ar,Cr,d),s&&(h.uv=yn.getInterpolatedAttribute(s,o,l,c,d,new zt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,o,l,c,d,new zt)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};yn.getNormal(Tr,Ar,Cr,u.normal),h.face=u,h.barycoord=d}return h}class fr extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2));function g(_,m,p,b,M,y,I,T,R,P,E){const v=y/R,L=I/P,$=y/2,W=I/2,Z=T/2,q=R+1,Y=P+1;let ht=0,j=0;const at=new U;for(let St=0;St<Y;St++){const Mt=St*L-W;for(let Nt=0;Nt<q;Nt++){const Jt=Nt*v-$;at[_]=Jt*b,at[m]=Mt*M,at[p]=Z,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),d.push(Nt/R),d.push(1-St/P),ht+=1}}for(let St=0;St<P;St++)for(let Mt=0;Mt<R;Mt++){const Nt=u+Mt+q*St,Jt=u+Mt+q*(St+1),nt=u+(Mt+1)+q*(St+1),ot=u+(Mt+1)+q*St;l.push(Nt,Jt,ot),l.push(Jt,nt,ot),j+=6}o.addGroup(f,j,E),f+=j,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){const t={};for(let e=0;e<n.length;e++){const i=Cs(n[e]);for(const s in i)t[s]=i[s]}return t}function Hf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function su(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Vf={clone:Cs,merge:Ze};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ru extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new U,cc=new zt,hc=new zt;class hn extends ru{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class $f extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(ts,es,t,e);s.layers=this.layers,this.add(s);const r=new hn(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new hn(ts,es,t,e);a.layers=this.layers,this.add(a);const o=new hn(ts,es,t,e);o.layers=this.layers,this.add(o);const l=new hn(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new hn(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class au extends qe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qf extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new au(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:fi});r.uniforms.tEquirect.value=e;const a=new Ae(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=dn),new $f(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const $a=new U,Yf=new U,jf=new Wt;class li{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=$a.subVectors(i,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||jf.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new Hi,Dr=new U;class ou{constructor(t=new li,e=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,m-f,y-p).normalize(),i[1].setComponents(l+r,u+c,m+f,y+p).normalize(),i[2].setComponents(l+a,u+h,m+g,y+b).normalize(),i[3].setComponents(l-a,u-h,m-g,y-b).normalize(),i[4].setComponents(l-o,u-d,m-_,y-M).normalize(),e===Vn)i[5].setComponents(l+o,u+d,m+_,y+M).normalize();else if(e===oa)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kf(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Sa extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*u-a;for(let M=0;M<c;M++){const y=M*d-r;g.push(y,-b,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const M=b+c*p,y=b+c*(p+1),I=b+1+c*(p+1),T=b+1+c*p;f.push(M,y,T),f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:_p,color_pars_vertex:vp,color_vertex:xp,common:yp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Rp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Pp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Vp,envmap_vertex:Ip,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:Fp,fog_pars_fragment:kp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:$p,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:jp,lights_fragment_begin:Kp,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:vm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Im,shadowmap_vertex:Um,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:km,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Gm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:$m,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:jm,background_vert:Km,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:vg,meshphong_frag:xg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:Eg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Cg,sprite_frag:Rg},yt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([yt.points,yt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([yt.common,yt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([yt.sprite,yt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([yt.lights,yt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Tn.physical={uniforms:Ze([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ir={r:0,b:0,g:0},Ei=new Yn,Lg=new ye;function Pg(n,t,e,i,s,r,a){const o=new Gt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const y=g(b);y===null?p(o,l):y&&y.isColor&&(p(y,1),M=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===ya)?(h===void 0&&(h=new Ae(new fr(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Cs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(M.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(Ei)),h.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new Sa(2,2),new Ue({name:"BackgroundMaterial",uniforms:Cs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ir,su(n)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m}}function Dg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(v,L,$,W,Z){let q=!1;const Y=d(W,$,L);r!==Y&&(r=Y,c(r.object)),q=f(v,W,$,Z),q&&g(v,W,$,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(v,L,$,W),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,L,$){const W=$.wireframe===!0;let Z=i[v.id];Z===void 0&&(Z={},i[v.id]=Z);let q=Z[L.id];q===void 0&&(q={},Z[L.id]=q);let Y=q[W];return Y===void 0&&(Y=u(l()),q[W]=Y),Y}function u(v){const L=[],$=[],W=[];for(let Z=0;Z<e;Z++)L[Z]=0,$[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:$,attributeDivisors:W,object:v,attributes:{},index:null}}function f(v,L,$,W){const Z=r.attributes,q=L.attributes;let Y=0;const ht=$.getAttributes();for(const j in ht)if(ht[j].location>=0){const St=Z[j];let Mt=q[j];if(Mt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Mt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Mt=v.instanceColor)),St===void 0||St.attribute!==Mt||Mt&&St.data!==Mt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function g(v,L,$,W){const Z={},q=L.attributes;let Y=0;const ht=$.getAttributes();for(const j in ht)if(ht[j].location>=0){let St=q[j];St===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(St=v.instanceColor));const Mt={};Mt.attribute=St,St&&St.data&&(Mt.data=St.data),Z[j]=Mt,Y++}r.attributes=Z,r.attributesNum=Y,r.index=W}function _(){const v=r.newAttributes;for(let L=0,$=v.length;L<$;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){const $=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;$[v]=1,W[v]===0&&(n.enableVertexAttribArray(v),W[v]=1),Z[v]!==L&&(n.vertexAttribDivisor(v,L),Z[v]=L)}function b(){const v=r.newAttributes,L=r.enabledAttributes;for(let $=0,W=L.length;$<W;$++)L[$]!==v[$]&&(n.disableVertexAttribArray($),L[$]=0)}function M(v,L,$,W,Z,q,Y){Y===!0?n.vertexAttribIPointer(v,L,$,Z,q):n.vertexAttribPointer(v,L,$,W,Z,q)}function y(v,L,$,W){_();const Z=W.attributes,q=$.getAttributes(),Y=L.defaultAttributeValues;for(const ht in q){const j=q[ht];if(j.location>=0){let at=Z[ht];if(at===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const St=at.normalized,Mt=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;const Jt=Nt.buffer,nt=Nt.type,ot=Nt.bytesPerElement,bt=nt===n.INT||nt===n.UNSIGNED_INT||at.gpuType===fl;if(at.isInterleavedBufferAttribute){const _t=at.data,Et=_t.stride,kt=at.offset;if(_t.isInstancedInterleavedBuffer){for(let Ft=0;Ft<j.locationSize;Ft++)p(j.location+Ft,_t.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<j.locationSize;Ft++)m(j.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let Ft=0;Ft<j.locationSize;Ft++)M(j.location+Ft,Mt/j.locationSize,nt,St,Et*ot,(kt+Mt/j.locationSize*Ft)*ot,bt)}else{if(at.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)p(j.location+_t,at.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let _t=0;_t<j.locationSize;_t++)m(j.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let _t=0;_t<j.locationSize;_t++)M(j.location+_t,Mt/j.locationSize,nt,St,Mt*ot,Mt/j.locationSize*_t*ot,bt)}}else if(Y!==void 0){const St=Y[ht];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(j.location,St);break;case 3:n.vertexAttrib3fv(j.location,St);break;case 4:n.vertexAttrib4fv(j.location,St);break;default:n.vertexAttrib1fv(j.location,St)}}}}b()}function I(){P();for(const v in i){const L=i[v];for(const $ in L){const W=L[$];for(const Z in W)h(W[Z].object),delete W[Z];delete L[$]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;const L=i[v.id];for(const $ in L){const W=L[$];for(const Z in W)h(W[Z].object),delete W[Z];delete L[$]}delete i[v.id]}function R(v){for(const L in i){const $=i[L];if($[v.id]===void 0)continue;const W=$[v.id];for(const Z in W)h(W[Z].object),delete W[Z];delete $[v.id]}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Ig(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ug(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==fn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ln&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Cn&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function Ng(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new li,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,M=b*4;let y=p.clippingState||null;l.value=y,y=h(g,u,M,f);for(let I=0;I!==M;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Fg(n){let t=new WeakMap;function e(a,o){return o===xo?a.mapping=Es:o===yo&&(a.mapping=ws),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xo||o===yo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new qf(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class kg extends ru{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const fs=4,uc=[.125,.215,.35,.446,.526,.582],Ri=20,qa=new kg,dc=new Gt;let Ya=null,ja=0,Ka=0,Za=!1;const Ti=(1+Math.sqrt(5))/2,ns=1/Ti,fc=[new U(-Ti,ns,0),new U(Ti,ns,0),new U(-ns,0,Ti),new U(ns,0,Ti),new U(0,Ti,-ns),new U(0,Ti,ns),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,ja,Ka),this._renderer.xr.enabled=Za,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ur,format:fn,colorSpace:Ds,depthBuffer:!1},s=mc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,i,s){const o=new hn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(dc),h.toneMapping=pi,h.autoClear=!1;const f=new Rn({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Ae(new fr,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(dc),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Ur(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Es||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,qa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fc[(s-r-1)%fc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ae(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let b=0;for(let R=0;R<Ri;++R){const P=R/_,E=Math.exp(-P*P/2);p.push(E),R===0?b+=E:R<m&&(b+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const y=this._sizeLods[s],I=3*y*(s>M-fs?s-M+fs:0),T=4*(this._cubeSize-y);Ur(e,I,T,3*y,2*y),l.setRenderTarget(e),l.render(d,qa)}}function Og(n){const t=[],e=[],i=[];let s=n;const r=n-fs+1+uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-fs?l=uc[a-n+fs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,P=T>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(E,_*g*T),M.set(u,m*g*T);const v=[T,T,T,T,T,T];y.set(v,p*g*T)}const I=new be;I.setAttribute("position",new ee(b,_)),I.setAttribute("uv",new ee(M,m)),I.setAttribute("faceIndex",new ee(y,p)),t.push(I),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mc(n,t,e){const i=new gi(n,t,e);return i.texture.mapping=ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bg(n,t,e){const i=new Float32Array(Ri),s=new U(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function gc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function _c(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function zg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===xo||l===yo,h=l===Es||l===ws;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new pc(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new pc(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Gg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hg(n,t,e,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let M=0,y=b.length;M<y;M+=3){const I=b[M+0],T=b[M+1],R=b[M+2];u.push(I,T,T,R,R,I)}}else if(g!==void 0){const b=g.array;_=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){const I=M+0,T=M+1,R=M+2;u.push(I,T,T,R,R,I)}}else return;const m=new(Jh(u)?iu:nu)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Vg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*a,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Wg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xg(n,t,e){const i=new WeakMap,s=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*I*4*d),R=new tu(T,y,I,d);R.type=Cn,R.needsUpdate=!0;const P=M*4;for(let v=0;v<d;v++){const L=m[v],$=p[v],W=b[v],Z=y*I*4*v;for(let q=0;q<L.count;q++){const Y=q*P;f===!0&&(s.fromBufferAttribute(L,q),T[Z+Y+0]=s.x,T[Z+Y+1]=s.y,T[Z+Y+2]=s.z,T[Z+Y+3]=0),g===!0&&(s.fromBufferAttribute($,q),T[Z+Y+4]=s.x,T[Z+Y+5]=s.y,T[Z+Y+6]=s.z,T[Z+Y+7]=0),_===!0&&(s.fromBufferAttribute(W,q),T[Z+Y+8]=s.x,T[Z+Y+9]=s.y,T[Z+Y+10]=s.z,T[Z+Y+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new zt(y,I)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class cu extends qe{constructor(t,e,i,s,r,a,o,l,c,h=vs){if(h!==vs&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vs&&(i=Fi),i===void 0&&h===As&&(i=Ts),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hu=new qe,vc=new cu(1,1),uu=new tu,du=new Pf,fu=new au,xc=[],yc=[],Mc=new Float32Array(16),Sc=new Float32Array(9),bc=new Float32Array(4);function Ns(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ba(n,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function Zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;bc.set(i),n.uniformMatrix2fv(this.addr,!1,bc),Fe(e,i)}}function Jg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Sc.set(i),n.uniformMatrix3fv(this.addr,!1,Sc),Fe(e,i)}}function Qg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Mc.set(i),n.uniformMatrix4fv(this.addr,!1,Mc),Fe(e,i)}}function t0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function e0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function s0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function r0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function a0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function o0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function l0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vc.compareFunction=Zh,r=vc):r=hu,e.setTexture2D(t||r,s)}function c0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||du,s)}function h0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||fu,s)}function u0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uu,s)}function d0(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return jg;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(n,t){n.uniform1fv(this.addr,t)}function p0(n,t){const e=Ns(t,this.size,2);n.uniform2fv(this.addr,e)}function m0(n,t){const e=Ns(t,this.size,3);n.uniform3fv(this.addr,e)}function g0(n,t){const e=Ns(t,this.size,4);n.uniform4fv(this.addr,e)}function _0(n,t){const e=Ns(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v0(n,t){const e=Ns(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function x0(n,t){const e=Ns(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y0(n,t){n.uniform1iv(this.addr,t)}function M0(n,t){n.uniform2iv(this.addr,t)}function S0(n,t){n.uniform3iv(this.addr,t)}function b0(n,t){n.uniform4iv(this.addr,t)}function E0(n,t){n.uniform1uiv(this.addr,t)}function w0(n,t){n.uniform2uiv(this.addr,t)}function T0(n,t){n.uniform3uiv(this.addr,t)}function A0(n,t){n.uniform4uiv(this.addr,t)}function C0(n,t,e){const i=this.cache,s=t.length,r=ba(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hu,r[a])}function R0(n,t,e){const i=this.cache,s=t.length,r=ba(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||du,r[a])}function L0(n,t,e){const i=this.cache,s=t.length,r=ba(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||fu,r[a])}function P0(n,t,e){const i=this.cache,s=t.length,r=ba(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uu,r[a])}function D0(n){switch(n){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return _0;case 35675:return v0;case 35676:return x0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return b0;case 5125:return E0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return P0}}class I0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d0(e.type)}}class U0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D0(e.type)}}class N0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Ec(n,t){n.seq.push(t),n.map[t.id]=t}function F0(n,t,e){const i=n.name,s=i.length;for(Ja.lastIndex=0;;){const r=Ja.exec(i),a=Ja.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ec(e,c===void 0?new I0(o,n,t):new U0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new N0(o),Ec(e,d)),e=d}}}class ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);F0(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function wc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const k0=37297;let O0=0;function B0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Tc=new Wt;function z0(n){he._getMatrix(Tc,he.workingColorSpace,n);const t=`mat3( ${Tc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ac(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B0(n.getShaderSource(t),a)}else return s}function G0(n,t){const e=z0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H0(n,t){let e;switch(t){case Gd:e="Linear";break;case Hd:e="Reinhard";break;case Vd:e="Cineon";break;case Wd:e="ACESFilmic";break;case $d:e="AgX";break;case qd:e="Neutral";break;case Xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new U;function V0(){he.getLuminanceCoefficients(Nr);const n=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function X0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $s(n){return n!==""}function Cc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(q0,j0)}const Y0=new Map;function j0(n,t){let e=$t[t];if(e===void 0){const i=Y0.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}const K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(n){return n.replace(K0,Z0)}function Z0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function J0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Q0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case ws:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case zd:t="ENVMAP_BLENDING_ADD";break}return t}function n_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function i_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=J0(e),c=Q0(e),h=t_(e),d=e_(e),u=n_(e),f=W0(e),g=X0(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`)):(m=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?$t.tonemapping_pars_fragment:"",e.toneMapping!==pi?H0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,G0("linearToOutputTexel",e.outputColorSpace),V0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Yo(a),a=Cc(a,e),a=Rc(a,e),o=Yo(o),o=Cc(o,e),o=Rc(o,e),a=Lc(a),o=Lc(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+a,y=b+p+o,I=wc(s,s.VERTEX_SHADER,M),T=wc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(n.debug.checkShaderErrors){const $=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(I).trim(),Z=s.getShaderInfoLog(T).trim();let q=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,T);else{const ht=Ac(s,I,"vertex"),j=Ac(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+ht+`
`+j)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||Z==="")&&(Y=!1);Y&&(L.diagnostics={runnable:q,programLog:$,vertexShader:{log:W,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(I),s.deleteShader(T),P=new ea(s,_),E=$0(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,k0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=T,this}let s_=0;class r_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new a_(t),e.set(t,i)),i}}class a_{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}}function o_(n,t,e,i,s,r,a){const o=new Ml,l=new r_,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,v,L,$,W){const Z=$.fog,q=W.geometry,Y=E.isMeshStandardMaterial?$.environment:null,ht=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),j=ht&&ht.mapping===ya?ht.image.height:null,at=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=St!==void 0?St.length:0;let Nt=0;q.morphAttributes.position!==void 0&&(Nt=1),q.morphAttributes.normal!==void 0&&(Nt=2),q.morphAttributes.color!==void 0&&(Nt=3);let Jt,nt,ot,bt;if(at){const te=Tn[at];Jt=te.vertexShader,nt=te.fragmentShader}else Jt=E.vertexShader,nt=E.fragmentShader,l.update(E),ot=l.getVertexShaderID(E),bt=l.getFragmentShaderID(E);const _t=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),kt=W.isInstancedMesh===!0,Ft=W.isBatchedMesh===!0,oe=!!E.map,Qt=!!E.matcap,me=!!ht,O=!!E.aoMap,Ee=!!E.lightMap,jt=!!E.bumpMap,Vt=!!E.normalMap,Tt=!!E.displacementMap,Kt=!!E.emissiveMap,Dt=!!E.metalnessMap,A=!!E.roughnessMap,x=E.anisotropy>0,z=E.clearcoat>0,tt=E.dispersion>0,lt=E.iridescence>0,Q=E.sheen>0,N=E.transmission>0,F=x&&!!E.anisotropyMap,H=z&&!!E.clearcoatMap,rt=z&&!!E.clearcoatNormalMap,G=z&&!!E.clearcoatRoughnessMap,et=lt&&!!E.iridescenceMap,ut=lt&&!!E.iridescenceThicknessMap,mt=Q&&!!E.sheenColorMap,ct=Q&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,wt=!!E.specularColorMap,Xt=!!E.specularIntensityMap,D=N&&!!E.transmissionMap,pt=N&&!!E.thicknessMap,K=!!E.gradientMap,it=!!E.alphaMap,vt=E.alphaTest>0,gt=!!E.alphaHash,Ot=!!E.extensions;let le=pi;E.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(le=n.toneMapping);const we={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:Jt,fragmentShader:nt,defines:E.defines,customVertexShaderID:ot,customFragmentShaderID:bt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&W._colorsTexture!==null,instancing:kt,instancingColor:kt&&W.instanceColor!==null,instancingMorph:kt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ds,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:Qt,envMap:me,envMapMode:me&&ht.mapping,envMapCubeUVHeight:j,aoMap:O,lightMap:Ee,bumpMap:jt,normalMap:Vt,displacementMap:u&&Tt,emissiveMap:Kt,normalMapObjectSpace:Vt&&E.normalMapType===Jd,normalMapTangentSpace:Vt&&E.normalMapType===Zd,metalnessMap:Dt,roughnessMap:A,anisotropy:x,anisotropyMap:F,clearcoat:z,clearcoatMap:H,clearcoatNormalMap:rt,clearcoatRoughnessMap:G,dispersion:tt,iridescence:lt,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Q,sheenColorMap:mt,sheenRoughnessMap:ct,specularMap:Pt,specularColorMap:wt,specularIntensityMap:Xt,transmission:N,transmissionMap:D,thicknessMap:pt,gradientMap:K,opaque:E.transparent===!1&&E.blending===Ii&&E.alphaToCoverage===!1,alphaMap:it,alphaTest:vt,alphaHash:gt,combine:E.combine,mapUv:oe&&_(E.map.channel),aoMapUv:O&&_(E.aoMap.channel),lightMapUv:Ee&&_(E.lightMap.channel),bumpMapUv:jt&&_(E.bumpMap.channel),normalMapUv:Vt&&_(E.normalMap.channel),displacementMapUv:Tt&&_(E.displacementMap.channel),emissiveMapUv:Kt&&_(E.emissiveMap.channel),metalnessMapUv:Dt&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:F&&_(E.anisotropyMap.channel),clearcoatMapUv:H&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ct&&_(E.sheenRoughnessMap.channel),specularMapUv:Pt&&_(E.specularMap.channel),specularColorMapUv:wt&&_(E.specularColorMap.channel),specularIntensityMapUv:Xt&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:pt&&_(E.thicknessMap.channel),alphaMapUv:it&&_(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Vt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!q.attributes.uv&&(oe||it),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:W.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&he.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:Kt&&E.emissiveMap.isVideoTexture===!0&&he.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xn,flipSided:E.side===He,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ot&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&E.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)v.push(L),v.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(b(v,E),M(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function b(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function M(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const v=g[E.type];let L;if(v){const $=Tn[v];L=Vf.clone($.uniforms)}else L=E.uniforms;return L}function I(E,v){let L;for(let $=0,W=h.length;$<W;$++){const Z=h[$];if(Z.cacheKey===v){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new i_(n,v,E,r),h.push(L)),L}function T(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function l_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function c_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ic(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,f,g,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||c_),i.length>1&&i.sort(u||Dc),s.length>1&&s.sort(u||Dc)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function h_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ic,n.set(i,[a])):s>=r.length?(a=new Ic,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function u_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function d_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let f_=0;function p_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function m_(n){const t=new u_,e=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new ye,a=new ye;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,M=0,y=0,I=0,T=0,R=0;c.sort(p_);for(let E=0,v=c.length;E<v;E++){const L=c[E],$=L.color,W=L.intensity,Z=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=$.r*W,d+=$.g*W,u+=$.b*W;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],W);R++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ht=L.shadow,j=e.get(L);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=L.shadow.matrix,b++}i.directional[f]=Y,f++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy($).multiplyScalar(W),Y.distance=Z,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[_]=Y;const ht=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,ht.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[_]=ht.matrix,L.castShadow){const j=e.get(L);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=q,y++}_++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy($).multiplyScalar(W),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Y,m++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const ht=L.shadow,j=e.get(L);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,j.shadowCameraNear=ht.camera.near,j.shadowCameraFar=ht.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(W),Y.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=R,i.version=f_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Uc(n){const t=new m_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function g_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Uc(n),t.set(s,[o])):r>=a.length?(o=new Uc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class __ extends Us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v_ extends Us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function M_(n,t,e){let i=new ou;const s=new zt,r=new zt,a=new Ce,o=new __({depthPacking:Kd}),l=new v_,c={},h=e.maxTextureSize,d={[qn]:He,[He]:qn,[xn]:xn},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),$=n.state;$.setBlending(fi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const W=p!==On&&this.type===On,Z=p===On&&this.type!==On;for(let q=0,Y=T.length;q<Y;q++){const ht=T[q],j=ht.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const at=j.getFrameExtents();if(s.multiply(at),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,j.mapSize.y=r.y)),j.map===null||W===!0||Z===!0){const Mt=this.type!==On?{minFilter:on,magFilter:on}:{};j.map!==null&&j.map.dispose(),j.map=new gi(s.x,s.y,Mt),j.map.texture.name=ht.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const St=j.getViewportCount();for(let Mt=0;Mt<St;Mt++){const Nt=j.getViewport(Mt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),$.viewport(a),j.updateMatrices(ht,Mt),i=j.getFrustum(),y(R,P,j.camera,ht,this.type)}j.isPointLightShadow!==!0&&this.type===On&&b(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,v,L)};function b(T,R){const P=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,P,f,_,null)}function M(T,R,P,E){let v=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)v=L;else if(v=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const $=v.uuid,W=R.uuid;let Z=c[$];Z===void 0&&(Z={},c[$]=Z);let q=Z[W];q===void 0&&(q=v.clone(),Z[W]=q,R.addEventListener("dispose",I)),v=q}if(v.visible=R.visible,v.wireframe=R.wireframe,E===On?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const $=n.properties.get(v);$.light=P}return v}function y(T,R,P,E,v){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===On)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const W=t.update(T),Z=T.material;if(Array.isArray(Z)){const q=W.groups;for(let Y=0,ht=q.length;Y<ht;Y++){const j=q[Y],at=Z[j.materialIndex];if(at&&at.visible){const St=M(T,at,E,v);T.onBeforeShadow(n,T,R,P,W,St,j),n.renderBufferDirect(P,null,W,St,T,j),T.onAfterShadow(n,T,R,P,W,St,j)}}}else if(Z.visible){const q=M(T,Z,E,v);T.onBeforeShadow(n,T,R,P,W,q,null),n.renderBufferDirect(P,null,W,q,T,null),T.onAfterShadow(n,T,R,P,W,q,null)}}const $=T.children;for(let W=0,Z=$.length;W<Z;W++)y($[W],R,P,E,v)}function I(T){T.target.removeEventListener("dispose",I);for(const P in c){const E=c[P],v=T.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const S_={[uo]:fo,[po]:_o,[mo]:vo,[bs]:go,[fo]:uo,[_o]:po,[vo]:mo,[go]:bs};function b_(n,t){function e(){let D=!1;const pt=new Ce;let K=null;const it=new Ce(0,0,0,0);return{setMask:function(vt){K!==vt&&!D&&(n.colorMask(vt,vt,vt,vt),K=vt)},setLocked:function(vt){D=vt},setClear:function(vt,gt,Ot,le,we){we===!0&&(vt*=le,gt*=le,Ot*=le),pt.set(vt,gt,Ot,le),it.equals(pt)===!1&&(n.clearColor(vt,gt,Ot,le),it.copy(pt))},reset:function(){D=!1,K=null,it.set(-1,0,0,0)}}}function i(){let D=!1,pt=!1,K=null,it=null,vt=null;return{setReversed:function(gt){if(pt!==gt){const Ot=t.get("EXT_clip_control");pt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const le=vt;vt=null,this.setClear(le)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?_t(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!D&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(pt&&(gt=S_[gt]),it!==gt){switch(gt){case uo:n.depthFunc(n.NEVER);break;case fo:n.depthFunc(n.ALWAYS);break;case po:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=gt}},setLocked:function(gt){D=gt},setClear:function(gt){vt!==gt&&(pt&&(gt=1-gt),n.clearDepth(gt),vt=gt)},reset:function(){D=!1,K=null,it=null,vt=null,pt=!1}}}function s(){let D=!1,pt=null,K=null,it=null,vt=null,gt=null,Ot=null,le=null,we=null;return{setTest:function(te){D||(te?_t(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(te){pt!==te&&!D&&(n.stencilMask(te),pt=te)},setFunc:function(te,Re,Ve){(K!==te||it!==Re||vt!==Ve)&&(n.stencilFunc(te,Re,Ve),K=te,it=Re,vt=Ve)},setOp:function(te,Re,Ve){(gt!==te||Ot!==Re||le!==Ve)&&(n.stencilOp(te,Re,Ve),gt=te,Ot=Re,le=Ve)},setLocked:function(te){D=te},setClear:function(te){we!==te&&(n.clearStencil(te),we=te)},reset:function(){D=!1,pt=null,K=null,it=null,vt=null,gt=null,Ot=null,le=null,we=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,y=null,I=null,T=null,R=new Gt(0,0,0),P=0,E=!1,v=null,L=null,$=null,W=null,Z=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ht=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=ht>=1):j.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=ht>=2);let at=null,St={};const Mt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),Jt=new Ce().fromArray(Mt),nt=new Ce().fromArray(Nt);function ot(D,pt,K,it){const vt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(D,gt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<K;Ot++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(pt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return gt}const bt={};bt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(bs),jt(!1),Vt(Ol),_t(n.CULL_FACE),O(fi);function _t(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function kt(D,pt){return d[D]!==pt?(n.bindFramebuffer(D,pt),d[D]=pt,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ft(D,pt){let K=f,it=!1;if(D){K=u.get(pt),K===void 0&&(K=[],u.set(pt,K));const vt=D.textures;if(K.length!==vt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ot=vt.length;gt<Ot;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=vt.length,it=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,it=!0);it&&n.drawBuffers(K)}function oe(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Qt={[Ci]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};Qt[Ed]=n.MIN,Qt[wd]=n.MAX;const me={[Td]:n.ZERO,[Ad]:n.ONE,[Cd]:n.SRC_COLOR,[co]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[ho]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Nd]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,pt,K,it,vt,gt,Ot,le,we,te){if(D===fi){_===!0&&(Et(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),D!==Md){if(D!==m||te!==E){if((p!==Ci||y!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,y=Ci),te)switch(D){case Ii:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ii:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,I=null,T=null,R.set(0,0,0),P=0,m=D,E=te}return}vt=vt||pt,gt=gt||K,Ot=Ot||it,(pt!==p||vt!==y)&&(n.blendEquationSeparate(Qt[pt],Qt[vt]),p=pt,y=vt),(K!==b||it!==M||gt!==I||Ot!==T)&&(n.blendFuncSeparate(me[K],me[it],me[gt],me[Ot]),b=K,M=it,I=gt,T=Ot),(le.equals(R)===!1||we!==P)&&(n.blendColor(le.r,le.g,le.b,we),R.copy(le),P=we),m=D,E=!1}function Ee(D,pt){D.side===xn?Et(n.CULL_FACE):_t(n.CULL_FACE);let K=D.side===He;pt&&(K=!K),jt(K),D.blending===Ii&&D.transparent===!1?O(fi):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const it=D.stencilWrite;o.setTest(it),it&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function Vt(D){D!==vd?(_t(n.CULL_FACE),D!==L&&(D===Ol?n.cullFace(n.BACK):D===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),L=D}function Tt(D){D!==$&&(Y&&n.lineWidth(D),$=D)}function Kt(D,pt,K){D?(_t(n.POLYGON_OFFSET_FILL),(W!==pt||Z!==K)&&(n.polygonOffset(pt,K),W=pt,Z=K)):Et(n.POLYGON_OFFSET_FILL)}function Dt(D){D?_t(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+q-1),at!==D&&(n.activeTexture(D),at=D)}function x(D,pt,K){K===void 0&&(at===null?K=n.TEXTURE0+q-1:K=at);let it=St[K];it===void 0&&(it={type:void 0,texture:void 0},St[K]=it),(it.type!==D||it.texture!==pt)&&(at!==K&&(n.activeTexture(K),at=K),n.bindTexture(D,pt||bt[D]),it.type=D,it.texture=pt)}function z(){const D=St[at];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(D){Jt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Jt.copy(D))}function ct(D){nt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),nt.copy(D))}function Pt(D,pt){let K=c.get(pt);K===void 0&&(K=new WeakMap,c.set(pt,K));let it=K.get(D);it===void 0&&(it=n.getUniformBlockIndex(pt,D.name),K.set(D,it))}function wt(D,pt){const it=c.get(pt).get(D);l.get(pt)!==it&&(n.uniformBlockBinding(pt,it,D.__bindingPointIndex),l.set(pt,it))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,St={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,y=null,I=null,T=null,R=new Gt(0,0,0),P=0,E=!1,v=null,L=null,$=null,W=null,Z=null,Jt.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Et,bindFramebuffer:kt,drawBuffers:Ft,useProgram:oe,setBlending:O,setMaterial:Ee,setFlipSided:jt,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:Kt,setScissorTest:Dt,activeTexture:A,bindTexture:x,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:lt,texImage2D:et,texImage3D:ut,updateUBOMapping:Pt,uniformBlockBinding:wt,texStorage2D:rt,texStorage3D:G,texSubImage2D:Q,texSubImage3D:N,compressedTexSubImage2D:F,compressedTexSubImage3D:H,scissor:mt,viewport:ct,reset:Xt}}function Nc(n,t,e,i){const s=E_(i);switch(e){case Xh:return n*t;case qh:return n*t;case Yh:return n*t*2;case gl:return n*t/s.components*s.byteLength;case _l:return n*t/s.components*s.byteLength;case jh:return n*t*2/s.components*s.byteLength;case vl:return n*t*2/s.components*s.byteLength;case $h:return n*t*3/s.components*s.byteLength;case fn:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case Kr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bo:case wo:return Math.max(n,16)*Math.max(t,8)/4;case So:case Eo:return Math.max(n,8)*Math.max(t,8)/2;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ta:case Vo:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kh:case Xo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $o:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E_(n){switch(n){case Ln:case Hh:return{byteLength:1,components:1};case rr:case Vh:case ur:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Fi:case fl:case Cn:return{byteLength:4,components:1};case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function w_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):or("canvas")}function _(A,x,z){let tt=1;const lt=Dt(A);if((lt.width>z||lt.height>z)&&(tt=z/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(tt*lt.width),N=Math.floor(tt*lt.height);d===void 0&&(d=g(Q,N));const F=x?g(Q,N):d;return F.width=Q,F.height=N,F.getContext("2d").drawImage(A,0,0,Q,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+N+")."),F}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,x,z,tt,lt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=x;if(x===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),x===n.RGBA){const N=lt?Ma:he.getTransfer(tt);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=N===ve?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,x){let z;return A?x===null||x===Fi||x===Ts?z=n.DEPTH24_STENCIL8:x===Cn?z=n.DEPTH32F_STENCIL8:x===rr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Fi||x===Ts?z=n.DEPTH_COMPONENT24:x===Cn?z=n.DEPTH_COMPONENT32F:x===rr&&(z=n.DEPTH_COMPONENT16),z}function I(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function T(A){const x=A.target;x.removeEventListener("dispose",T),P(x),x.isVideoTexture&&h.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),v(x)}function P(A){const x=i.get(A);if(x.__webglInit===void 0)return;const z=A.source,tt=u.get(z);if(tt){const lt=tt[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(A),Object.keys(tt).length===0&&u.delete(z)}i.remove(A)}function E(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const z=A.source,tt=u.get(z);delete tt[x.__cacheKey],a.memory.textures--}function v(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let lt=0;lt<x.__webglFramebuffer[tt].length;lt++)n.deleteFramebuffer(x.__webglFramebuffer[tt][lt]);else n.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)n.deleteFramebuffer(x.__webglFramebuffer[tt]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=A.textures;for(let tt=0,lt=z.length;tt<lt;tt++){const Q=i.get(z[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(z[tt])}i.remove(A)}let L=0;function $(){L=0}function W(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function Z(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function q(A,x){const z=i.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(z,A,x);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function Y(A,x){const z=i.get(A);if(A.version>0&&z.__version!==A.version){nt(z,A,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function ht(A,x){const z=i.get(A);if(A.version>0&&z.__version!==A.version){nt(z,A,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function j(A,x){const z=i.get(A);if(A.version>0&&z.__version!==A.version){ot(z,A,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const at={[sr]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},St={[on]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Mt={[Qd]:n.NEVER,[af]:n.ALWAYS,[tf]:n.LESS,[Zh]:n.LEQUAL,[ef]:n.EQUAL,[rf]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function Nt(A,x){if(x.type===Cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===dn||x.magFilter===Ta||x.magFilter===mr||x.magFilter===Li||x.minFilter===dn||x.minFilter===Ta||x.minFilter===mr||x.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,at[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,at[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,at[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,St[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,St[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===on||x.minFilter!==mr&&x.minFilter!==Li||x.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Jt(A,x){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",T));const tt=x.source;let lt=u.get(tt);lt===void 0&&(lt={},u.set(tt,lt));const Q=Z(x);if(Q!==A.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),lt[Q].usedTimes++;const N=lt[A.__cacheKey];N!==void 0&&(lt[A.__cacheKey].usedTimes--,N.usedTimes===0&&E(x)),A.__cacheKey=Q,A.__webglTexture=lt[Q].texture}return z}function nt(A,x,z){let tt=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=n.TEXTURE_3D);const lt=Jt(A,x),Q=x.source;e.bindTexture(tt,A.__webglTexture,n.TEXTURE0+z);const N=i.get(Q);if(Q.version!==N.__version||lt===!0){e.activeTexture(n.TEXTURE0+z);const F=he.getPrimaries(he.workingColorSpace),H=x.colorSpace===ci?null:he.getPrimaries(x.colorSpace),rt=x.colorSpace===ci||F===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let G=_(x.image,!1,s.maxTextureSize);G=Kt(x,G);const et=r.convert(x.format,x.colorSpace),ut=r.convert(x.type);let mt=M(x.internalFormat,et,ut,x.colorSpace,x.isVideoTexture);Nt(tt,x);let ct;const Pt=x.mipmaps,wt=x.isVideoTexture!==!0,Xt=N.__version===void 0||lt===!0,D=Q.dataReady,pt=I(x,G);if(x.isDepthTexture)mt=y(x.format===As,x.type),Xt&&(wt?e.texStorage2D(n.TEXTURE_2D,1,mt,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,mt,G.width,G.height,0,et,ut,null));else if(x.isDataTexture)if(Pt.length>0){wt&&Xt&&e.texStorage2D(n.TEXTURE_2D,pt,mt,Pt[0].width,Pt[0].height);for(let K=0,it=Pt.length;K<it;K++)ct=Pt[K],wt?D&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ct.width,ct.height,et,ut,ct.data):e.texImage2D(n.TEXTURE_2D,K,mt,ct.width,ct.height,0,et,ut,ct.data);x.generateMipmaps=!1}else wt?(Xt&&e.texStorage2D(n.TEXTURE_2D,pt,mt,G.width,G.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,et,ut,G.data)):e.texImage2D(n.TEXTURE_2D,0,mt,G.width,G.height,0,et,ut,G.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){wt&&Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,mt,Pt[0].width,Pt[0].height,G.depth);for(let K=0,it=Pt.length;K<it;K++)if(ct=Pt[K],x.format!==fn)if(et!==null)if(wt){if(D)if(x.layerUpdates.size>0){const vt=Nc(ct.width,ct.height,x.format,x.type);for(const gt of x.layerUpdates){const Ot=ct.data.subarray(gt*vt/ct.data.BYTES_PER_ELEMENT,(gt+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,gt,ct.width,ct.height,1,et,Ot)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,G.depth,et,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,mt,ct.width,ct.height,G.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,G.depth,et,ut,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,mt,ct.width,ct.height,G.depth,0,et,ut,ct.data)}else{wt&&Xt&&e.texStorage2D(n.TEXTURE_2D,pt,mt,Pt[0].width,Pt[0].height);for(let K=0,it=Pt.length;K<it;K++)ct=Pt[K],x.format!==fn?et!==null?wt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ct.width,ct.height,et,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,K,mt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?D&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ct.width,ct.height,et,ut,ct.data):e.texImage2D(n.TEXTURE_2D,K,mt,ct.width,ct.height,0,et,ut,ct.data)}else if(x.isDataArrayTexture)if(wt){if(Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,mt,G.width,G.height,G.depth),D)if(x.layerUpdates.size>0){const K=Nc(G.width,G.height,x.format,x.type);for(const it of x.layerUpdates){const vt=G.data.subarray(it*K/G.data.BYTES_PER_ELEMENT,(it+1)*K/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,G.width,G.height,1,et,ut,vt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,et,ut,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,G.width,G.height,G.depth,0,et,ut,G.data);else if(x.isData3DTexture)wt?(Xt&&e.texStorage3D(n.TEXTURE_3D,pt,mt,G.width,G.height,G.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,et,ut,G.data)):e.texImage3D(n.TEXTURE_3D,0,mt,G.width,G.height,G.depth,0,et,ut,G.data);else if(x.isFramebufferTexture){if(Xt)if(wt)e.texStorage2D(n.TEXTURE_2D,pt,mt,G.width,G.height);else{let K=G.width,it=G.height;for(let vt=0;vt<pt;vt++)e.texImage2D(n.TEXTURE_2D,vt,mt,K,it,0,et,ut,null),K>>=1,it>>=1}}else if(Pt.length>0){if(wt&&Xt){const K=Dt(Pt[0]);e.texStorage2D(n.TEXTURE_2D,pt,mt,K.width,K.height)}for(let K=0,it=Pt.length;K<it;K++)ct=Pt[K],wt?D&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,et,ut,ct):e.texImage2D(n.TEXTURE_2D,K,mt,et,ut,ct);x.generateMipmaps=!1}else if(wt){if(Xt){const K=Dt(G);e.texStorage2D(n.TEXTURE_2D,pt,mt,K.width,K.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et,ut,G)}else e.texImage2D(n.TEXTURE_2D,0,mt,et,ut,G);m(x)&&p(tt),N.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ot(A,x,z){if(x.image.length!==6)return;const tt=Jt(A,x),lt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const Q=i.get(lt);if(lt.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+z);const N=he.getPrimaries(he.workingColorSpace),F=x.colorSpace===ci?null:he.getPrimaries(x.colorSpace),H=x.colorSpace===ci||N===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const rt=x.isCompressedTexture||x.image[0].isCompressedTexture,G=x.image[0]&&x.image[0].isDataTexture,et=[];for(let it=0;it<6;it++)!rt&&!G?et[it]=_(x.image[it],!0,s.maxCubemapSize):et[it]=G?x.image[it].image:x.image[it],et[it]=Kt(x,et[it]);const ut=et[0],mt=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),Pt=M(x.internalFormat,mt,ct,x.colorSpace),wt=x.isVideoTexture!==!0,Xt=Q.__version===void 0||tt===!0,D=lt.dataReady;let pt=I(x,ut);Nt(n.TEXTURE_CUBE_MAP,x);let K;if(rt){wt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Pt,ut.width,ut.height);for(let it=0;it<6;it++){K=et[it].mipmaps;for(let vt=0;vt<K.length;vt++){const gt=K[vt];x.format!==fn?mt!==null?wt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,gt.width,gt.height,mt,ct,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Pt,gt.width,gt.height,0,mt,ct,gt.data)}}}else{if(K=x.mipmaps,wt&&Xt){K.length>0&&pt++;const it=Dt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Pt,it.width,it.height)}for(let it=0;it<6;it++)if(G){wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,et[it].width,et[it].height,mt,ct,et[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Pt,et[it].width,et[it].height,0,mt,ct,et[it].data);for(let vt=0;vt<K.length;vt++){const Ot=K[vt].image[it].image;wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,Ot.width,Ot.height,mt,ct,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Pt,Ot.width,Ot.height,0,mt,ct,Ot.data)}}else{wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,mt,ct,et[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Pt,mt,ct,et[it]);for(let vt=0;vt<K.length;vt++){const gt=K[vt];wt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,mt,ct,gt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Pt,mt,ct,gt.image[it])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),Q.__version=lt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function bt(A,x,z,tt,lt,Q){const N=r.convert(z.format,z.colorSpace),F=r.convert(z.type),H=M(z.internalFormat,N,F,z.colorSpace),rt=i.get(x),G=i.get(z);if(G.__renderTarget=x,!rt.__hasExternalTextures){const et=Math.max(1,x.width>>Q),ut=Math.max(1,x.height>>Q);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,H,et,ut,x.depth,0,N,F,null):e.texImage2D(lt,Q,H,et,ut,0,N,F,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,lt,G.__webglTexture,0,jt(x)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,lt,G.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(A,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const tt=x.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,Q=y(x.stencilBuffer,lt),N=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=jt(x);Vt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,F,Q,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,F,Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,A)}else{const tt=x.textures;for(let lt=0;lt<tt.length;lt++){const Q=tt[lt],N=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),H=M(Q.internalFormat,N,F,Q.colorSpace),rt=jt(x);z&&Vt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,H,x.width,x.height):Vt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,H,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,H,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(x.depthTexture);tt.__renderTarget=x,(!tt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const lt=tt.__webglTexture,Q=jt(x);if(x.depthTexture.format===vs)Vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(x.depthTexture.format===As)Vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function kt(A){const x=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){const lt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),x.__depthDisposeCallback=lt}x.__boundDepthTexture=tt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Et(x.__webglFramebuffer,A)}else if(z){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=n.createRenderbuffer(),_t(x.__webglDepthbuffer[tt],A,!1);else{const lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),_t(x.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(A,x,z){const tt=i.get(A);x!==void 0&&bt(tt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&kt(A)}function oe(A){const x=A.texture,z=i.get(A),tt=i.get(x);A.addEventListener("dispose",R);const lt=A.textures,Q=A.isWebGLCubeRenderTarget===!0,N=lt.length>1;if(N||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=x.version,a.memory.textures++),Q){z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[F]=[];for(let H=0;H<x.mipmaps.length;H++)z.__webglFramebuffer[F][H]=n.createFramebuffer()}else z.__webglFramebuffer[F]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)z.__webglFramebuffer[F]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(N)for(let F=0,H=lt.length;F<H;F++){const rt=i.get(lt[F]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Vt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let F=0;F<lt.length;F++){const H=lt[F];z.__webglColorRenderbuffer[F]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[F]);const rt=r.convert(H.format,H.colorSpace),G=r.convert(H.type),et=M(H.internalFormat,rt,G,H.colorSpace,A.isXRRenderTarget===!0),ut=jt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,z.__webglColorRenderbuffer[F])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)bt(z.__webglFramebuffer[F][H],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,H);else bt(z.__webglFramebuffer[F],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(N){for(let F=0,H=lt.length;F<H;F++){const rt=lt[F],G=i.get(rt);e.bindTexture(n.TEXTURE_2D,G.__webglTexture),Nt(n.TEXTURE_2D,rt),bt(z.__webglFramebuffer,A,rt,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,0),m(rt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let F=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(F=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,tt.__webglTexture),Nt(F,x),x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)bt(z.__webglFramebuffer[H],A,x,n.COLOR_ATTACHMENT0,F,H);else bt(z.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,F,0);m(x)&&p(F),e.unbindTexture()}A.depthBuffer&&kt(A)}function Qt(A){const x=A.textures;for(let z=0,tt=x.length;z<tt;z++){const lt=x[z];if(m(lt)){const Q=b(A),N=i.get(lt).__webglTexture;e.bindTexture(Q,N),p(Q),e.unbindTexture()}}}const me=[],O=[];function Ee(A){if(A.samples>0){if(Vt(A)===!1){const x=A.textures,z=A.width,tt=A.height;let lt=n.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=i.get(A),F=x.length>1;if(F)for(let H=0;H<x.length;H++)e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let H=0;H<x.length;H++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),F){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,N.__webglColorRenderbuffer[H]);const rt=i.get(x[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,z,tt,0,0,z,tt,lt,n.NEAREST),l===!0&&(me.length=0,O.length=0,me.push(n.COLOR_ATTACHMENT0+H),A.depthBuffer&&A.resolveDepthBuffer===!1&&(me.push(Q),O.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),F)for(let H=0;H<x.length;H++){e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,N.__webglColorRenderbuffer[H]);const rt=i.get(x[H]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function jt(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){const x=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Kt(A,x){const z=A.colorSpace,tt=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ds&&z!==ci&&(he.getTransfer(z)===ve?(tt!==fn||lt!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=$,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=ht,this.setTextureCube=j,this.rebindTextures=Ft,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Vt}function T_(n,t){function e(i,s=ci){let r;const a=he.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===$h)return n.RGB;if(i===fn)return n.RGBA;if(i===qh)return n.LUMINANCE;if(i===Yh)return n.LUMINANCE_ALPHA;if(i===vs)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===gl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===jh)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Kr||i===Zr||i===Jr||i===Qr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===So||i===bo||i===Eo||i===wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===Ao||i===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===To||i===Ao)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Co)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ro||i===Lo||i===Po||i===Do||i===Io||i===Uo||i===No||i===Fo||i===ko||i===Oo||i===Bo||i===zo||i===Go||i===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ro)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ta||i===Vo||i===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ta)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Xo||i===$o||i===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class A_ extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pi extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`;class P_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:R_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Sa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends zi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new P_,m=e.getContextAttributes();let p=null,b=null;const M=[],y=[],I=new zt;let T=null;const R=new hn;R.viewport=new Ce;const P=new hn;P.viewport=new Ce;const E=[R,P],v=new A_;let L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ot=M[nt];return ot===void 0&&(ot=new Qa,M[nt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(nt){let ot=M[nt];return ot===void 0&&(ot=new Qa,M[nt]=ot),ot.getGripSpace()},this.getHand=function(nt){let ot=M[nt];return ot===void 0&&(ot=new Qa,M[nt]=ot),ot.getHandSpace()};function W(nt){const ot=y.indexOf(nt.inputSource);if(ot===-1)return;const bt=M[ot];bt!==void 0&&(bt.update(nt.inputSource,nt.frame,c||a),bt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",q);for(let nt=0;nt<M.length;nt++){const ot=y[nt];ot!==null&&(y[nt]=null,M[nt].disconnect(ot))}L=null,$=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gi(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,bt=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?As:vs,bt=m.stencil?Ts:Fi);const Et={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new gi(u.textureWidth,u.textureHeight,{format:fn,type:Ln,depthTexture:new cu(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(nt){for(let ot=0;ot<nt.removed.length;ot++){const bt=nt.removed[ot],_t=y.indexOf(bt);_t>=0&&(y[_t]=null,M[_t].disconnect(bt))}for(let ot=0;ot<nt.added.length;ot++){const bt=nt.added[ot];let _t=y.indexOf(bt);if(_t===-1){for(let kt=0;kt<M.length;kt++)if(kt>=y.length){y.push(bt),_t=kt;break}else if(y[kt]===null){y[kt]=bt,_t=kt;break}if(_t===-1)break}const Et=M[_t];Et&&Et.connect(bt)}}const Y=new U,ht=new U;function j(nt,ot,bt){Y.setFromMatrixPosition(ot.matrixWorld),ht.setFromMatrixPosition(bt.matrixWorld);const _t=Y.distanceTo(ht),Et=ot.projectionMatrix.elements,kt=bt.projectionMatrix.elements,Ft=Et[14]/(Et[10]-1),oe=Et[14]/(Et[10]+1),Qt=(Et[9]+1)/Et[5],me=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],Ee=(kt[8]+1)/kt[0],jt=Ft*O,Vt=Ft*Ee,Tt=_t/(-O+Ee),Kt=Tt*-O;if(ot.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Kt),nt.translateZ(Tt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Et[10]===-1)nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Dt=Ft+Tt,A=oe+Tt,x=jt-Kt,z=Vt+(_t-Kt),tt=Qt*oe/A*Dt,lt=me*oe/A*Dt;nt.projectionMatrix.makePerspective(x,z,tt,lt,Dt,A),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function at(nt,ot){ot===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ot.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ot=nt.near,bt=nt.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),v.near=P.near=R.near=ot,v.far=P.far=R.far=bt,(L!==v.near||$!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,$=v.far),R.layers.mask=nt.layers.mask|2,P.layers.mask=nt.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;const _t=nt.parent,Et=v.cameras;at(v,_t);for(let kt=0;kt<Et.length;kt++)at(Et[kt],_t);Et.length===2?j(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),St(nt,v,_t)};function St(nt,ot,bt){bt===null?nt.matrix.copy(ot.matrixWorld):(nt.matrix.copy(bt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ot.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ar*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Mt=null;function Nt(nt,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let _t=!1;bt.length!==v.cameras.length&&(v.cameras.length=0,_t=!0);for(let kt=0;kt<bt.length;kt++){const Ft=bt[kt];let oe=null;if(f!==null)oe=f.getViewport(Ft);else{const me=d.getViewSubImage(u,Ft);oe=me.viewport,kt===0&&(t.setRenderTargetTextures(b,me.colorTexture,u.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(b))}let Qt=E[kt];Qt===void 0&&(Qt=new hn,Qt.layers.enable(kt),Qt.viewport=new Ce,E[kt]=Qt),Qt.matrix.fromArray(Ft.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ft.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(oe.x,oe.y,oe.width,oe.height),kt===0&&(v.matrix.copy(Qt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_t===!0&&v.cameras.push(Qt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const kt=d.getDepthInformation(bt[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,s.renderState)}}for(let bt=0;bt<M.length;bt++){const _t=y[bt],Et=M[bt];_t!==null&&Et!==void 0&&Et.update(_t,ot,c||a)}Mt&&Mt(nt,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Jt=new lu;Jt.setAnimationLoop(Nt),this.setAnimationLoop=function(nt){Mt=nt},this.dispose=function(){}}}const wi=new Yn,I_=new ye;function U_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,su(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,wi.copy(y),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const y=M.program;i.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const I=M.program;i.updateUBOMapping(b,I);const T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){const M=d();b.__bindingPointIndex=M;const y=n.createBuffer(),I=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const M=s[b.id],y=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,R=y.length;T<R;T++){const P=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,v=P.length;E<v;E++){const L=P[E];if(f(L,T,E,I)===!0){const $=L.__offset,W=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let q=0;q<W.length;q++){const Y=W[q],ht=_(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,$+Z,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,Z),Z+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,y,I){const T=b.value,R=M+"_"+y;if(I[R]===void 0)return typeof T=="number"||typeof T=="boolean"?I[R]=T:I[R]=T.clone(),!0;{const P=I[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return I[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){const M=b.uniforms;let y=0;const I=16;for(let R=0,P=M.length;R<P;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let v=0,L=E.length;v<L;v++){const $=E[v],W=Array.isArray($.value)?$.value:[$.value];for(let Z=0,q=W.length;Z<q;Z++){const Y=W[Z],ht=_(Y),j=y%I,at=j%ht.boundary,St=j+at;y+=at,St!==0&&I-St<ht.storage&&(y+=I-St),$.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=ht.storage}}}const T=y%I;return T>0&&(y+=I-T),b.__size=y,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class F_{constructor(t={}){const{canvas:e=bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=pi,this.toneMappingExposure=1;const y=this;let I=!1,T=0,R=0,P=null,E=-1,v=null;const L=new Ce,$=new Ce;let W=null;const Z=new Gt(0);let q=0,Y=e.width,ht=e.height,j=1,at=null,St=null;const Mt=new Ce(0,0,Y,ht),Nt=new Ce(0,0,Y,ht);let Jt=!1;const nt=new ou;let ot=!1,bt=!1;const _t=new ye,Et=new ye,kt=new U,Ft=new Ce,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function me(){return P===null?j:1}let O=i;function Ee(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){const k="webgl2";if(O=Ee(k,S),O===null)throw Ee(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let jt,Vt,Tt,Kt,Dt,A,x,z,tt,lt,Q,N,F,H,rt,G,et,ut,mt,ct,Pt,wt,Xt,D;function pt(){jt=new Gg(O),jt.init(),wt=new T_(O,jt),Vt=new Ug(O,jt,t,wt),Tt=new b_(O,jt),Vt.reverseDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),Kt=new Wg(O),Dt=new l_,A=new w_(O,jt,Tt,Dt,Vt,wt,Kt),x=new Fg(y),z=new zg(y),tt=new Kf(O),Xt=new Dg(O,tt),lt=new Hg(O,tt,Kt,Xt),Q=new $g(O,lt,tt,Kt),mt=new Xg(O,Vt,A),G=new Ng(Dt),N=new o_(y,x,z,jt,Vt,Xt,G),F=new U_(y,Dt),H=new h_,rt=new g_(jt),ut=new Pg(y,x,z,Tt,Q,f,l),et=new M_(y,Q,Vt),D=new N_(O,Kt,Vt,Tt),ct=new Ig(O,jt,Kt),Pt=new Vg(O,jt,Kt),Kt.programs=N.programs,y.capabilities=Vt,y.extensions=jt,y.properties=Dt,y.renderLists=H,y.shadowMap=et,y.state=Tt,y.info=Kt}pt();const K=new D_(y,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(Y,ht,!1))},this.getSize=function(S){return S.set(Y,ht)},this.setSize=function(S,k,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=S,ht=k,e.width=Math.floor(S*j),e.height=Math.floor(k*j),V===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Y*j,ht*j).floor()},this.setDrawingBufferSize=function(S,k,V){Y=S,ht=k,j=V,e.width=Math.floor(S*V),e.height=Math.floor(k*V),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,k,V,X){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,k,V,X),Tt.viewport(L.copy(Mt).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,k,V,X){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,k,V,X),Tt.scissor($.copy(Nt).multiplyScalar(j).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(S){Tt.setScissorTest(Jt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){St=S},this.getClearColor=function(S){return S.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(S=!0,k=!0,V=!0){let X=0;if(S){let B=!1;if(P!==null){const ft=P.texture.format;B=ft===xl||ft===vl||ft===_l}if(B){const ft=P.texture.type,xt=ft===Ln||ft===Fi||ft===rr||ft===Ts||ft===pl||ft===ml,At=ut.getClearColor(),Ct=ut.getClearAlpha(),Bt=At.r,Ht=At.g,Rt=At.b;xt?(g[0]=Bt,g[1]=Ht,g[2]=Rt,g[3]=Ct,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Bt,_[1]=Ht,_[2]=Rt,_[3]=Ct,O.clearBufferiv(O.COLOR,0,_))}else X|=O.COLOR_BUFFER_BIT}k&&(X|=O.DEPTH_BUFFER_BIT),V&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),H.dispose(),rt.dispose(),Dt.dispose(),x.dispose(),z.dispose(),Q.dispose(),Xt.dispose(),D.dispose(),N.dispose(),K.dispose(),K.removeEventListener("sessionstart",jn),K.removeEventListener("sessionend",vi),Je.stop()};function it(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const S=Kt.autoReset,k=et.enabled,V=et.autoUpdate,X=et.needsUpdate,B=et.type;pt(),Kt.autoReset=S,et.enabled=k,et.autoUpdate=V,et.needsUpdate=X,et.type=B}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ot(S){const k=S.target;k.removeEventListener("dispose",Ot),le(k)}function le(S){we(S),Dt.remove(S)}function we(S){const k=Dt.get(S).programs;k!==void 0&&(k.forEach(function(V){N.releaseProgram(V)}),S.isShaderMaterial&&N.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,V,X,B,ft){k===null&&(k=oe);const xt=B.isMesh&&B.matrixWorld.determinant()<0,At=Zn(S,k,V,X,B);Tt.setMaterial(X,xt);let Ct=V.index,Bt=1;if(X.wireframe===!0){if(Ct=lt.getWireframeAttribute(V),Ct===void 0)return;Bt=2}const Ht=V.drawRange,Rt=V.attributes.position;let ie=Ht.start*Bt,pe=(Ht.start+Ht.count)*Bt;ft!==null&&(ie=Math.max(ie,ft.start*Bt),pe=Math.min(pe,(ft.start+ft.count)*Bt)),Ct!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Ct.count)):Rt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Rt.count));const ge=pe-ie;if(ge<0||ge===1/0)return;Xt.setup(B,X,At,V,Ct);let Oe,w=ct;if(Ct!==null&&(Oe=tt.get(Ct),w=Pt,w.setIndex(Oe)),B.isMesh)X.wireframe===!0?(Tt.setLineWidth(X.wireframeLinewidth*me()),w.setMode(O.LINES)):w.setMode(O.TRIANGLES);else if(B.isLine){let C=X.linewidth;C===void 0&&(C=1),Tt.setLineWidth(C*me()),B.isLineSegments?w.setMode(O.LINES):B.isLineLoop?w.setMode(O.LINE_LOOP):w.setMode(O.LINE_STRIP)}else B.isPoints?w.setMode(O.POINTS):B.isSprite&&w.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)w.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))w.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const C=B._multiDrawStarts,J=B._multiDrawCounts,st=B._multiDrawCount,Lt=Ct?tt.get(Ct).bytesPerElement:1,se=Dt.get(X).currentProgram.getUniforms();for(let re=0;re<st;re++)se.setValue(O,"_gl_DrawID",re),w.render(C[re]/Lt,J[re])}else if(B.isInstancedMesh)w.renderInstances(ie,ge,B.count);else if(V.isInstancedBufferGeometry){const C=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,J=Math.min(V.instanceCount,C);w.renderInstances(ie,ge,J)}else w.render(ie,ge)};function te(S,k,V){S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=He,S.needsUpdate=!0,Zt(S,k,V),S.side=qn,S.needsUpdate=!0,Zt(S,k,V),S.side=xn):Zt(S,k,V)}this.compile=function(S,k,V=null){V===null&&(V=S),p=rt.get(V),p.init(k),M.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==V&&S.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ft=B.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){const At=ft[xt];te(At,V,B),X.add(At)}else te(ft,V,B),X.add(ft)}),M.pop(),p=null,X},this.compileAsync=function(S,k,V=null){const X=this.compile(S,k,V);return new Promise(B=>{function ft(){if(X.forEach(function(xt){Dt.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){B(S);return}setTimeout(ft,10)}jt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Re=null;function Ve(S){Re&&Re(S)}function jn(){Je.stop()}function vi(){Je.start()}const Je=new lu;Je.setAnimationLoop(Ve),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(S){Re=S,K.setAnimationLoop(S),S===null?Je.stop():Je.start()},K.addEventListener("sessionstart",jn),K.addEventListener("sessionend",vi),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,k,P),p=rt.get(S,M.length),p.init(k),M.push(p),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),nt.setFromProjectionMatrix(Et),bt=this.localClippingEnabled,ot=G.init(this.clippingPlanes,bt),m=H.get(S,b.length),m.init(),b.push(m),K.enabled===!0&&K.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&Pn(ft,k,-1/0,y.sortObjects)}Pn(S,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,St),Qt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Qt&&ut.addToRenderList(m,S),this.info.render.frame++,ot===!0&&G.beginShadows();const V=p.state.shadowsArray;et.render(V,S,k),ot===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ft=k.cameras;if(B.length>0)for(let xt=0,At=ft.length;xt<At;xt++){const Ct=ft[xt];mn(X,B,S,Ct)}Qt&&ut.render(S);for(let xt=0,At=ft.length;xt<At;xt++){const Ct=ft[xt];pn(m,S,Ct,Ct.viewport)}}else B.length>0&&mn(X,B,S,k),Qt&&ut.render(S),pn(m,S,k);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,k),Xt.resetDefaultState(),E=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&G.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Pn(S,k,V,X){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||nt.intersectsSprite(S)){X&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Et);const xt=Q.update(S),At=S.material;At.visible&&m.push(S,xt,At,V,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||nt.intersectsObject(S))){const xt=Q.update(S),At=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Et)),Array.isArray(At)){const Ct=xt.groups;for(let Bt=0,Ht=Ct.length;Bt<Ht;Bt++){const Rt=Ct[Bt],ie=At[Rt.materialIndex];ie&&ie.visible&&m.push(S,xt,ie,V,Ft.z,Rt)}}else At.visible&&m.push(S,xt,At,V,Ft.z,null)}}const ft=S.children;for(let xt=0,At=ft.length;xt<At;xt++)Pn(ft[xt],k,V,X)}function pn(S,k,V,X){const B=S.opaque,ft=S.transmissive,xt=S.transparent;p.setupLightsView(V),ot===!0&&G.setGlobalState(y.clippingPlanes,V),X&&Tt.viewport(L.copy(X)),B.length>0&&bn(B,k,V),ft.length>0&&bn(ft,k,V),xt.length>0&&bn(xt,k,V),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function mn(S,k,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new gi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?ur:Ln,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ft=p.state.transmissionRenderTarget[X.id],xt=X.viewport||L;ft.setSize(xt.z,xt.w);const At=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(Z),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Qt&&ut.render(V);const Ct=y.toneMapping;y.toneMapping=pi;const Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ot===!0&&G.setGlobalState(y.clippingPlanes,X),bn(S,V,X),A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Rt=0,ie=k.length;Rt<ie;Rt++){const pe=k[Rt],ge=pe.object,Oe=pe.geometry,w=pe.material,C=pe.group;if(w.side===xn&&ge.layers.test(X.layers)){const J=w.side;w.side=He,w.needsUpdate=!0,Le(ge,V,X,Oe,w,C),w.side=J,w.needsUpdate=!0,Ht=!0}}Ht===!0&&(A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft))}y.setRenderTarget(At),y.setClearColor(Z,q),Bt!==void 0&&(X.viewport=Bt),y.toneMapping=Ct}function bn(S,k,V){const X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ft=S.length;B<ft;B++){const xt=S[B],At=xt.object,Ct=xt.geometry,Bt=X===null?xt.material:X,Ht=xt.group;At.layers.test(V.layers)&&Le(At,k,V,Ct,Bt,Ht)}}function Le(S,k,V,X,B,ft){S.onBeforeRender(y,k,V,X,B,ft),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(y,k,V,X,S,ft),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=He,B.needsUpdate=!0,y.renderBufferDirect(V,k,X,B,S,ft),B.side=qn,B.needsUpdate=!0,y.renderBufferDirect(V,k,X,B,S,ft),B.side=xn):y.renderBufferDirect(V,k,X,B,S,ft),S.onAfterRender(y,k,V,X,B,ft)}function Zt(S,k,V){k.isScene!==!0&&(k=oe);const X=Dt.get(S),B=p.state.lights,ft=p.state.shadowsArray,xt=B.state.version,At=N.getParameters(S,B.state,ft,k,V),Ct=N.getProgramCacheKey(At);let Bt=X.programs;X.environment=S.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(S.isMeshStandardMaterial?z:x).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",Ot),Bt=new Map,X.programs=Bt);let Ht=Bt.get(Ct);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===xt)return Kn(S,At),Ht}else At.uniforms=N.getUniforms(S),S.onBeforeCompile(At,y),Ht=N.acquireProgram(At,Ct),Bt.set(Ct,Ht),X.uniforms=At.uniforms;const Rt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=G.uniform),Kn(S,At),X.needsLights=Jn(S),X.lightsStateVersion=xt,X.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMap.value=B.state.directionalShadowMap,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotShadowMap.value=B.state.spotShadowMap,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMap.value=B.state.pointShadowMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function ce(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=ea.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Kn(S,k){const V=Dt.get(S);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function Zn(S,k,V,X,B){k.isScene!==!0&&(k=oe),A.resetTextureUnits();const ft=k.fog,xt=X.isMeshStandardMaterial?k.environment:null,At=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ds,Ct=(X.isMeshStandardMaterial?z:x).get(X.envMap||xt),Bt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,pe=!!V.morphAttributes.color;let ge=pi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=y.toneMapping);const Oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,w=Oe!==void 0?Oe.length:0,C=Dt.get(X),J=p.state.lights;if(ot===!0&&(bt===!0||S!==v)){const Se=S===v&&X.id===E;G.setState(X,S,Se)}let st=!1;X.version===C.__version?(C.needsLights&&C.lightsStateVersion!==J.state.version||C.outputColorSpace!==At||B.isBatchedMesh&&C.batching===!1||!B.isBatchedMesh&&C.batching===!0||B.isBatchedMesh&&C.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&C.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&C.instancing===!1||!B.isInstancedMesh&&C.instancing===!0||B.isSkinnedMesh&&C.skinning===!1||!B.isSkinnedMesh&&C.skinning===!0||B.isInstancedMesh&&C.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&C.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&C.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&C.instancingMorph===!1&&B.morphTexture!==null||C.envMap!==Ct||X.fog===!0&&C.fog!==ft||C.numClippingPlanes!==void 0&&(C.numClippingPlanes!==G.numPlanes||C.numIntersection!==G.numIntersection)||C.vertexAlphas!==Bt||C.vertexTangents!==Ht||C.morphTargets!==Rt||C.morphNormals!==ie||C.morphColors!==pe||C.toneMapping!==ge||C.morphTargetsCount!==w)&&(st=!0):(st=!0,C.__version=X.version);let Lt=C.currentProgram;st===!0&&(Lt=Zt(X,k,B));let se=!1,re=!1,Te=!1;const It=Lt.getUniforms(),_e=C.uniforms;if(Tt.useProgram(Lt.program)&&(se=!0,re=!0,Te=!0),X.id!==E&&(E=X.id,re=!0),se||v!==S){Tt.buffers.depth.getReversed()?(_t.copy(S.projectionMatrix),wf(_t),Tf(_t),It.setValue(O,"projectionMatrix",_t)):It.setValue(O,"projectionMatrix",S.projectionMatrix),It.setValue(O,"viewMatrix",S.matrixWorldInverse);const en=It.map.cameraPosition;en!==void 0&&en.setValue(O,kt.setFromMatrixPosition(S.matrixWorld)),Vt.logarithmicDepthBuffer&&It.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&It.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,re=!0,Te=!0)}if(B.isSkinnedMesh){It.setOptional(O,B,"bindMatrix"),It.setOptional(O,B,"bindMatrixInverse");const Se=B.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),It.setValue(O,"boneTexture",Se.boneTexture,A))}B.isBatchedMesh&&(It.setOptional(O,B,"batchingTexture"),It.setValue(O,"batchingTexture",B._matricesTexture,A),It.setOptional(O,B,"batchingIdTexture"),It.setValue(O,"batchingIdTexture",B._indirectTexture,A),It.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&It.setValue(O,"batchingColorTexture",B._colorsTexture,A));const De=V.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&mt.update(B,V,Lt),(re||C.receiveShadow!==B.receiveShadow)&&(C.receiveShadow=B.receiveShadow,It.setValue(O,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_e.envMap.value=Ct,_e.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(_e.envMapIntensity.value=k.environmentIntensity),re&&(It.setValue(O,"toneMappingExposure",y.toneMappingExposure),C.needsLights&&xi(_e,Te),ft&&X.fog===!0&&F.refreshFogUniforms(_e,ft),F.refreshMaterialUniforms(_e,X,j,ht,p.state.transmissionRenderTarget[S.id]),ea.upload(O,ce(C),_e,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ea.upload(O,ce(C),_e,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&It.setValue(O,"center",B.center),It.setValue(O,"modelViewMatrix",B.modelViewMatrix),It.setValue(O,"normalMatrix",B.normalMatrix),It.setValue(O,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Se=X.uniformsGroups;for(let en=0,Yt=Se.length;en<Yt;en++){const ln=Se[en];D.update(ln,Lt),D.bind(ln,Lt)}}return Lt}function xi(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Jn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,V){Dt.get(S.texture).__webglTexture=k,Dt.get(S.depthTexture).__webglTexture=V;const X=Dt.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const V=Dt.get(S);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,V=0){P=S,T=k,R=V;let X=!0,B=null,ft=!1,xt=!1;if(S){const Ct=Dt.get(S);if(Ct.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Ct.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Ct.__hasExternalTextures)A.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Rt=S.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Dt.has(Rt)&&(S.width!==Rt.image.width||S.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const Ht=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?B=Ht[k][V]:B=Ht[k],ft=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?B=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[V]:B=Ht,L.copy(S.viewport),$.copy(S.scissor),W=S.scissorTest}else L.copy(Mt).multiplyScalar(j).floor(),$.copy(Nt).multiplyScalar(j).floor(),W=Jt;if(Tt.bindFramebuffer(O.FRAMEBUFFER,B)&&X&&Tt.drawBuffers(S,B),Tt.viewport(L),Tt.scissor($),Tt.setScissorTest(W),ft){const Ct=Dt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,V)}else if(xt){const Ct=Dt.get(S.texture),Bt=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,V||0,Bt)}E=-1},this.readRenderTargetPixels=function(S,k,V,X,B,ft,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){Tt.bindFramebuffer(O.FRAMEBUFFER,At);try{const Ct=S.texture,Bt=Ct.format,Ht=Ct.type;if(!Vt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-X&&V>=0&&V<=S.height-B&&O.readPixels(k,V,X,B,wt.convert(Bt),wt.convert(Ht),ft)}finally{const Ct=P!==null?Dt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,k,V,X,B,ft,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){const Ct=S.texture,Bt=Ct.format,Ht=Ct.type;if(!Vt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-X&&V>=0&&V<=S.height-B){Tt.bindFramebuffer(O.FRAMEBUFFER,At);const Rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(k,V,X,B,wt.convert(Bt),wt.convert(Ht),0);const ie=P!==null?Dt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,ie);const pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ef(O,pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.deleteBuffer(Rt),O.deleteSync(pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,V=0){S.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-V),B=Math.floor(S.image.width*X),ft=Math.floor(S.image.height*X),xt=k!==null?k.x:0,At=k!==null?k.y:0;A.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,xt,At,B,ft),Tt.unbindTexture()},this.copyTextureToTexture=function(S,k,V=null,X=null,B=0){S.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],k=arguments[2],B=arguments[3]||0,V=null);let ft,xt,At,Ct,Bt,Ht,Rt,ie,pe;const ge=S.isCompressedTexture?S.mipmaps[B]:S.image;V!==null?(ft=V.max.x-V.min.x,xt=V.max.y-V.min.y,At=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Bt=V.min.y,Ht=V.isBox3?V.min.z:0):(ft=ge.width,xt=ge.height,At=ge.depth||1,Ct=0,Bt=0,Ht=0),X!==null?(Rt=X.x,ie=X.y,pe=X.z):(Rt=0,ie=0,pe=0);const Oe=wt.convert(k.format),w=wt.convert(k.type);let C;k.isData3DTexture?(A.setTexture3D(k,0),C=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),C=O.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),C=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const J=O.getParameter(O.UNPACK_ROW_LENGTH),st=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Lt=O.getParameter(O.UNPACK_SKIP_PIXELS),se=O.getParameter(O.UNPACK_SKIP_ROWS),re=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),O.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ht);const Te=S.isDataArrayTexture||S.isData3DTexture,It=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const _e=Dt.get(S),De=Dt.get(k),Se=Dt.get(_e.__renderTarget),en=Dt.get(De.__renderTarget);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Se.__webglFramebuffer),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Yt=0;Yt<At;Yt++)Te&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,B,Ht+Yt),S.isDepthTexture?(It&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(k).__webglTexture,B,pe+Yt),O.blitFramebuffer(Ct,Bt,ft,xt,Rt,ie,ft,xt,O.DEPTH_BUFFER_BIT,O.NEAREST)):It?O.copyTexSubImage3D(C,B,Rt,ie,pe+Yt,Ct,Bt,ft,xt):O.copyTexSubImage2D(C,B,Rt,ie,pe+Yt,Ct,Bt,ft,xt);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else It?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(C,B,Rt,ie,pe,ft,xt,At,Oe,w,ge.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(C,B,Rt,ie,pe,ft,xt,At,Oe,ge.data):O.texSubImage3D(C,B,Rt,ie,pe,ft,xt,At,Oe,w,ge):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,Rt,ie,ft,xt,Oe,w,ge.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,Rt,ie,ge.width,ge.height,Oe,ge.data):O.texSubImage2D(O.TEXTURE_2D,B,Rt,ie,ft,xt,Oe,w,ge);O.pixelStorei(O.UNPACK_ROW_LENGTH,J),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),O.pixelStorei(O.UNPACK_SKIP_ROWS,se),O.pixelStorei(O.UNPACK_SKIP_IMAGES,re),B===0&&k.generateMipmaps&&O.generateMipmap(C),Tt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,V=null,X=null,B=0){return S.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,S=arguments[2],k=arguments[3],B=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,V,X,B)},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,Tt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class k_ extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pu extends qe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=on,h=on,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fc extends ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new ye,kc=new ye,Fr=[],Oc=new Gi,O_=new ye,Gs=new Ae,Hs=new Hi;class Bc extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Oc.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Hs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),kc.multiplyMatrices(i,is),Gs.matrixWorld=kc,Gs.raycast(t,Fr);for(let a=0,o=Fr.length;a<o;a++){const l=Fr[a];l.instanceId=r,l.object=this,e.push(l)}Fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pu(new Float32Array(s*this.count),s,this.count,gl,Cn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class B_ extends Us{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const la=new U,ca=new U,zc=new ye,Vs=new dr,kr=new Hi,to=new U,Gc=new U;class mu extends Ye{constructor(t=new be,e=new B_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=la.distanceTo(ca);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;zc.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(zc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),b=h.getX(_+1),M=Or(this,t,Vs,l,p,b);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Or(this,t,Vs,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=Or(this,t,Vs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Or(this,t,Vs,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Or(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(la.fromBufferAttribute(a,s),ca.fromBufferAttribute(a,r),e.distanceSqToSegment(la,ca,to,Gc)>i)return;to.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(to);if(!(l<t.near||l>t.far))return{distance:l,point:Gc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Hc=new U,Vc=new U;class ss extends mu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Hc.fromBufferAttribute(e,s),Vc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hc.distanceTo(Vc);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z_ extends Us{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wc=new ye,jo=new dr,Br=new Hi,zr=new U;class eo extends Ye{constructor(t=new be,e=new z_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Wc.copy(s).invert(),jo.copy(t.ray).applyMatrix4(Wc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);zr.fromBufferAttribute(d,m),Xc(zr,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)zr.fromBufferAttribute(d,g),Xc(zr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xc(n,t,e,i,s,r,a){const o=jo.distanceSqToPoint(n);if(o<e){const l=new U;jo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bl extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class er extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function b(){const y=new U,I=new U;let T=0;const R=(e-t)/i;for(let P=0;P<=r;P++){const E=[],v=P/r,L=v*(e-t)+t;for(let $=0;$<=s;$++){const W=$/s,Z=W*l+o,q=Math.sin(Z),Y=Math.cos(Z);I.x=L*q,I.y=-v*i+m,I.z=L*Y,d.push(I.x,I.y,I.z),y.set(q,R,Y).normalize(),u.push(y.x,y.y,y.z),f.push(W,1-v),E.push(g++)}_.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const v=_[E][P],L=_[E+1][P],$=_[E+1][P+1],W=_[E][P+1];(t>0||E!==0)&&(h.push(v,L,W),T+=3),(e>0||E!==r-1)&&(h.push(L,$,W),T+=3)}c.addGroup(p,T,0),p+=T}function M(y){const I=g,T=new zt,R=new U;let P=0;const E=y===!0?t:e,v=y===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;const L=g;for(let $=0;$<=s;$++){const Z=$/s*l+o,q=Math.cos(Z),Y=Math.sin(Z);R.x=E*Y,R.y=m*v,R.z=E*q,d.push(R.x,R.y,R.z),u.push(0,v,0),T.x=q*.5+.5,T.y=Y*.5*v+.5,f.push(T.x,T.y),g++}for(let $=0;$<s;$++){const W=I+$,Z=L+$;y===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class El extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new U,y=new U,I=new U;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],I),l(M,y,I,b)}function l(b,M,y,I){const T=I+1,R=[];for(let P=0;P<=T;P++){R[P]=[];const E=b.clone().lerp(y,P/T),v=M.clone().lerp(y,P/T),L=T-P;for(let $=0;$<=L;$++)$===0&&P===T?R[P][$]=E:R[P][$]=E.clone().lerp(v,$/L)}for(let P=0;P<T;P++)for(let E=0;E<2*(T-P)-1;E++){const v=Math.floor(E/2);E%2===0?(u(R[P][v+1]),u(R[P+1][v]),u(R[P][v])):(u(R[P][v+1]),u(R[P+1][v+1]),u(R[P+1][v]))}}function c(b){const M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const b=new U;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const y=m(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;a.push(y,1-I)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){const M=a[b+0],y=a[b+2],I=a[b+4],T=Math.max(M,y,I),R=Math.min(M,y,I);T>.9&&R<.1&&(M<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),I<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){const y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){const b=new U,M=new U,y=new U,I=new U,T=new zt,R=new zt,P=new zt;for(let E=0,v=0;E<r.length;E+=9,v+=6){b.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),T.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),I.copy(b).add(M).add(y).divideScalar(3);const L=m(I);_(T,v+0,b,L),_(R,v+2,M,L),_(P,v+4,y,L)}}function _(b,M,y,I){I<0&&b.x===1&&(a[M]=b.x-1),y.x===0&&y.z===0&&(a[M]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.vertices,t.indices,t.radius,t.details)}}class lr extends El{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lr(t.radius,t.detail)}}class wl extends be{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new U,g=new zt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,M=b,y=b+i+1,I=b+i+2,T=b+1;o.push(M,y,T),o.push(y,I,T)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],M=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){const T=I/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+y,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const M=h[p][b+1],y=h[p][b],I=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(M,y,T),(p!==i-1||l<Math.PI)&&f.push(y,I,T)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const $c={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class G_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const H_=new G_;class Tl{constructor(t){this.manager=t!==void 0?t:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";class V_ extends Tl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=$c.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=or("img");function l(){h(),$c.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Ko extends Tl{constructor(t){super(t)}load(t,e,i,s){const r=new qe,a=new V_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}const qc=new ye;class Yc{constructor(t,e,i=0,s=1/0){this.ray=new dr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(t,e=!0,i=[]){return Zo(t,this,i,e),i.sort(jc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zo(t[s],this,i,e);return i.sort(jc),i}}function jc(n,t){return n.distance-t.distance}function Zo(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Zo(r[a],t,e,!0)}}class Kc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos($e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class W_ extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);const Zc={type:"change"},Al={type:"start"},gu={type:"end"},Gr=new dr,Jc=new li,X_=Math.cos(70*cs.DEG2RAD),Ie=new U,Qe=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},no=1e-6;class $_ extends W_{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new _i,this._lastTargetPosition=new U,this._quat=new _i().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kc,this._sphericalDelta=new Kc,this._scale=1,this._panOffset=new U,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new U,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y_.bind(this),this._onPointerDown=q_.bind(this),this._onPointerUp=j_.bind(this),this._onContextMenu=nv.bind(this),this._onMouseWheel=J_.bind(this),this._onKeyDown=Q_.bind(this),this._onTouchStart=tv.bind(this),this._onTouchMove=ev.bind(this),this._onMouseDown=K_.bind(this),this._onMouseMove=Z_.bind(this),this._interceptControlDown=iv.bind(this),this._interceptControlUp=sv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zc),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Qe:i>Math.PI&&(i-=Qe),s<-Math.PI?s+=Qe:s>Math.PI&&(s-=Qe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ie.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gr.origin.copy(this.object.position),Gr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gr.direction))<X_?this.object.lookAt(this.target):(Jc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gr.intersectPlane(Jc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>no||8*(1-this._lastQuaternion.dot(this.object.quaternion))>no||this._lastTargetPosition.distanceToSquared(this.target)>no?(this.dispatchEvent(Zc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function q_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Y_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function j_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gu),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function K_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case _s.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case _s.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Al)}function Z_(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function J_(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(Al),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gu))}function Q_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function tv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Al)}function ev(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function nv(n){this.enabled!==!1&&n.preventDefault()}function iv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ha(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(s=>s+s).join(""):t,i=parseInt(e,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function _u(n,t,e){const i=Math.max(n,t,e),s=Math.min(n,t,e),r=(i+s)/2;if(i===s)return{h:0,s:0,l:r};const a=i-s,o=r>.5?a/(2-i-s):a/(i+s);let l=0;return i===n?l=((t-e)/a+(t<e?6:0))/6:i===t?l=((e-n)/a+2)/6:l=((n-t)/a+4)/6,{h:l*360,s:o,l:r}}function rv(n,t,e){const i=(n%360+360)%360/360;if(t<=1e-6)return[e,e,e];const s=(o,l,c)=>{let h=c;return h<0&&(h+=1),h>1&&(h-=1),h<1/6?o+(l-o)*6*h:h<1/2?l:h<2/3?o+(l-o)*(2/3-h)*6:o},r=e<.5?e*(1+t):e+t-e*t,a=2*e-r;return[s(a,r,i+1/3),s(a,r,i),s(a,r,i-1/3)]}function Jo(n){return _u(n[0],n[1],n[2]).h}function hs(n){return Jo(ha(n))}function Ke(n,t,e){const{h:i,s,l:r}=_u(n[0],n[1],n[2]),a=Math.abs((t-i+540)%360-180),o=Math.max(0,Math.min(1,a/16)),l=s+(Math.max(s,.78)-s)*o,c=r+(Math.min(r,.54)-r)*o,[h,d,u]=rv(t,l,c),f=Math.max(0,e);return[h*f,d*f,u*f]}function io(n,t,e){const[i,s,r]=Ke(ha(n),t,Math.max(.35,Math.min(1.35,e))),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));return`rgb(${a(i)}, ${a(s)}, ${a(r)})`}const av={unknown:0,"v1.0":1,"v1.5":2,"V2 Mini":3};function vu(n){const t=n.launchDate??(/^\d{4}-\d{3}/.test(n.launch)?`${n.launch.slice(0,4)}-07-01`:"");return t?t<"2021-09-01"?"v1.0":t<"2023-02-27"?"v1.5":"V2 Mini":"unknown"}const hi={v2MiniDownGbps:96,v3DownGbps:1024,laserSustainedGbps:100,laserPeakGbps:200},Qc=1361,ov=.18,lv=.22;function xu(n){return[n*Qc*ov/1e3,n*Qc*lv/1e3]}const yu=[{id:"v1",name:"v1.0 / v1.5",arrays:"one wing, 8.1 × 2.8 m",areaM2:22.68,areaNote:"SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",comms:"Ku/Ka; v1.5 added lasers, v1.0 mostly flew without"},{id:"v2mini",name:"V2 Mini",arrays:"two wings, 12.8 × 4.1 m each (≈52.5 m²)",areaM2:104.96,areaNote:"SpaceX FCC filing (F9-2); Mallama 2023",comms:`~${hi.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${hi.laserSustainedGbps} Gbps sustained, ${hi.laserPeakGbps} Gbps peak`},{id:"v2opt",name:"V2 Mini optimized",arrays:"array size not published; assumed same as V2 Mini",areaM2:104.96,areaNote:"assumption, not a filed figure",comms:`V2 Mini class (~${hi.v2MiniDownGbps} Gbps per SpaceX)`},{id:"dtc",name:"Direct to Cell (V2 Mini bus)",arrays:"two wings, 12.8 × 4.1 m each",areaM2:105,areaNote:"SpaceX FCC filing (F9-3 SCS)",comms:"phone-band payload plus V2 Mini backhaul and lasers"},{id:"v3",name:"V3 (Starship)",arrays:"two wings, 20.2 × 6.36 m each (Starship form factor as filed)",areaM2:256.94,areaNote:"SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",comms:`>1 Tbps downlink (${hi.v3DownGbps} Gbps design target, SpaceX); not yet in service`}];function Hr(n){return yu.find(t=>t.id===n)}function Vr(n){if(n.areaM2==null)return"solar power not published";const[t,e]=xu(n.areaM2);return`solar est. ${t.toFixed(0)}–${e.toFixed(0)} kW (BOL, ${n.areaM2} m²)`}function cv(n){const t=vu(n);if(n.dtc){const e=Hr("dtc");return`Direct to Cell on a V2 Mini bus · ${Vr(e)} · lasers ${hi.laserSustainedGbps} Gbps sustained`}return t==="V2 Mini"?`V2 Mini or V2 Mini optimized (inferred from launch date) · ~${hi.v2MiniDownGbps} Gbps downlink · lasers ${hi.laserSustainedGbps} Gbps sustained · ${Vr(Hr("v2mini"))}`:t==="v1.5"?`v1.5 (inferred from launch date) · laser links · ${Vr(Hr("v1"))}`:t==="v1.0"?`v1.0 (inferred from launch date) · most flew without lasers · ${Vr(Hr("v1"))}`:"Class unknown (no launch date)"}const Ea=[{altKm:340,incDeg:53},{altKm:345,incDeg:48},{altKm:350,incDeg:38},{altKm:355,incDeg:43},{altKm:360,incDeg:96.9},{altKm:365,incDeg:32,note:"or 28°"},{altKm:475,incDeg:32,note:"or 28°"},{altKm:480,incDeg:53},{altKm:485,incDeg:43}],ps=["newest","polar","leo53","leo43","vleo","dtc","raising","deorbit","gateway","planned","feeder","orbit"],ms=["earth","coast","shells","galaxy"],un=[...ps,...ms],Ai={polar:"Polar / SSO",leo53:"53° shell",leo43:"43° shell",vleo:"VLEO shell",newest:"Newest launches",dtc:"Direct to Cell",raising:"Raising",deorbit:"Deorbit",gateway:"Gateway",planned:"Planned GW",feeder:"Feeder",orbit:"Orbital path",earth:"Earth",coast:"Continents",galaxy:"Galactic center",shells:"FCC shells"},so={leo53:"Operational Starlink in the ~53° shells",leo43:"Operational Starlink in the ~43° shells",vleo:"Operational Starlink in the ~330–370 km VLEO shells",newest:"Strobes the spacecraft from the three most recent Starlink launches in the catalog",dtc:'Direct to Cell satellites ("[DTC]" in the CelesTrak name) with a cell-tower ripple',polar:"70° and sun-synchronous planes",raising:"Below shell altitude, still climbing",deorbit:"Low altitude, likely leaving orbit",gateway:"Live Ka/E-band gateway earth stations",planned:"Filed or reported, not confirmed live",feeder:"One gateway to one satellite above a 25° mask",orbit:"96-minute SGP4 trail of the selected spacecraft",earth:"Night globe: hue and luminosity of city lights",coast:"Glowing continent outlines on the night globe",galaxy:"Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",shells:"Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)"},hv={newest:{name:"Newest launches",type:"Fresh Starlink batches",capabilities:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",detail:"Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too."},dtc:{name:"Direct to Cell",type:"Cell towers in space",capabilities:'Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them "[DTC]".',detail:"They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure)."},polar:{name:"Polar / SSO",type:"High-latitude satellites",capabilities:"These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",detail:"Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map."},leo53:{name:"53° shell",type:"Working mid-latitude satellites",capabilities:"Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",detail:"Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Its laser links on the globe take this tile’s colour and brightness. Positions are public SGP4 — not SpaceX’s internal ephemeris."},leo43:{name:"43° shell",type:"Working lower-inclination satellites",capabilities:"Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",detail:"Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Its laser links on the globe take this tile’s colour and brightness."},vleo:{name:"VLEO shell",type:"Very-low working satellites",capabilities:"Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",detail:"Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Its laser links on the globe take this tile’s colour and brightness. Below ~315 km is Deorbit, not VLEO."},raising:{name:"Raising",type:"Satellites still climbing",capabilities:"Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",detail:"Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them."},deorbit:{name:"Deorbit",type:"Satellites coming down",capabilities:"Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",detail:"Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders."},gateway:{name:"Gateway",type:"Live ground station",capabilities:"Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",detail:"Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map."},planned:{name:"Planned GW",type:"Filed or reported ground station",capabilities:"Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",detail:"Shown for siting context only. The modeled dish path will not end here."},feeder:{name:"Feeder",type:"Modeled gateway uplink",capabilities:"Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",detail:"One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover."},orbit:{name:"Orbital path",type:"One-orbit trail",capabilities:"Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",detail:"Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it."},earth:{name:"Earth",type:"Night globe",capabilities:"The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",detail:"Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky."},coast:{name:"Continents",type:"Land outlines",capabilities:"Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",detail:"Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow."},galaxy:{name:"Galactic center",type:"Milky Way sky overlay",capabilities:"Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",detail:"Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render."},shells:{name:"FCC-authorized shells",type:"Reference rings, not satellites",capabilities:"One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",detail:"The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own."}},rs={leo53:[.749,.89,1],leo43:[.55,.82,.95],vleo:[.96,.64,.36],polar:[.58,.42,.98],raising:[.37,.92,.82],deorbit:[.98,.45,.52]},ze={leo53:"#bfe3ff",leo43:"#8cd1f2",vleo:"#f4a35c",newest:"#fff4c2",dtc:"#ff5edb",polar:"#9470fa",raising:"#5eebcf",deorbit:"#fb7385",gateway:"#3ee07a",planned:"#1ee8d6",feeder:"#2ee0c8",orbit:"#8af0ff",earth:"#d4b07a",coast:"#e7e4dc",galaxy:"#ffd36a",shells:"#9fb4ff"},Mu={leo53:6.8,leo43:6.8,vleo:7,polar:7.2,raising:5.8,deorbit:5.4},Qo=Mu.leo53*3,uv=Qo*.75,dv=[.243,.878,.478],fv=[.118,.91,.839],as=[.9,.66,.16],ro=[.12,.82,.74];function th(n){const t=n.toLowerCase();return/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(t)?3:t==="operational"||t==="online"||t==="active"?1:t==="planned"||t==="filed"||t==="proposed"?2:3}const pv=`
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
`,mv=`
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`,gv=`
  attribute vec3 aColor;
  attribute float aT;
  attribute float aSeed;
  attribute float aCross;
  attribute vec3 aOther;
  attribute float aAlpha;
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
    vAlpha = smoothstep(0.04, 0.45, facing) * uOpacity * aAlpha;
    vCol = aColor;
    vT = aT;
    vSeed = aSeed;
    vCross = aCross;
    /* Both ends past the limb: park both vertices outside the clip volume so the whole segment is
       dropped before rasterising, instead of shading it and discarding every fragment. */
    if (facing < 0.04 && otherFacing < 0.04) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    else gl_Position = projectionMatrix * viewMatrix * world;
  }
`,_v=`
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
`,vv=`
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
`,xv=`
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
`,yv=`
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
`,Mv=`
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
`,Sv=.61,bv=.7,Ev=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,wv=`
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
`,Tv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Av=`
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
`;function Wr(n,t){const e=new Ue({uniforms:{uCam:{value:new U},uColor:{value:n},uOpacity:{value:t}},vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,depthTest:!0,blending:rn});return e.defaultAttributeValues.aColor=[1,1,1],e}function Cv(n,t){return new Ue({uniforms:{uColor:{value:n},uOpacity:{value:t}},vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:rn})}const Rv=["polar","leo53","leo43","vleo"];class Lv{constructor(t){dt(this,"renderer");dt(this,"scene",new k_);dt(this,"camera");dt(this,"controls");dt(this,"earthMat");dt(this,"earthMesh");dt(this,"atmoMesh");dt(this,"earthOn",!0);dt(this,"satGeo");dt(this,"satMat");dt(this,"strobeGeo");dt(this,"strobeMat");dt(this,"strobeIdx",new Int32Array(0));dt(this,"strobeKey","");dt(this,"islGeo");dt(this,"feederGeo");dt(this,"trailGeo");dt(this,"trailLine");dt(this,"gwGeo");dt(this,"gwPoints");dt(this,"gwN",0);dt(this,"gwKind",new Uint8Array(400));dt(this,"gwPhase",new Float32Array(400));dt(this,"bright",Object.fromEntries(un.map(t=>[t,1])));dt(this,"opacity",Object.fromEntries(un.map(t=>[t,1])));dt(this,"hue",Object.fromEntries(un.map(t=>[t,hs(ze[t])])));dt(this,"islShown",!1);dt(this,"islKind",new Uint8Array(0));dt(this,"feederShown",!1);dt(this,"pathShown",!1);dt(this,"orbitOn",!0);dt(this,"trailHeld",!1);dt(this,"islMat");dt(this,"feederMat");dt(this,"pathMat");dt(this,"pathGeo");dt(this,"islSegs");dt(this,"feederSegs");dt(this,"pathSegs");dt(this,"userMesh");dt(this,"coastMat");dt(this,"coastLine");dt(this,"coastOn",!0);dt(this,"shellsOn",!0);dt(this,"shellMat",Wr(new Gt(10466559),.5));dt(this,"shellHaloMat",Wr(new Gt(10466559),.16));dt(this,"shellGroup",new Pi);dt(this,"atmoMat");dt(this,"dishGroup",new Pi);dt(this,"dishPanel");dt(this,"dishStem");dt(this,"holoBeams",[]);dt(this,"packets");dt(this,"size2",new zt);dt(this,"satCount",0);dt(this,"satScene",new Float32Array(0));dt(this,"dummy",new Ye);dt(this,"dishLook",null);dt(this,"tracking",!1);dt(this,"fly",null);dt(this,"nadirHold",!1);dt(this,"sgrHold",!1);dt(this,"sgrDist",0);dt(this,"sgrScale",1);dt(this,"starShell");dt(this,"galaxyGroup");dt(this,"galaxyEquatorMat");dt(this,"galaxyDonut");dt(this,"galaxyDonutMat");dt(this,"sgrLocal");dt(this,"shellInv",new ye);dt(this,"sgrWorld",new U);dt(this,"galaxyOn",!1);dt(this,"gaia8k",null);dt(this,"gaia8kTried",!1);dt(this,"worldUp",new U(0,1,0));dt(this,"nadir",new U);dt(this,"ahead",new U);dt(this,"lookDir",new U);dt(this,"visualUp",new U);dt(this,"frameMs",0);dt(this,"satStyleKey","");dt(this,"satRgb",{});dt(this,"gwStyleKey","");dt(this,"dampBase",.08);dt(this,"scint",0);dt(this,"reducedMotion",!1);dt(this,"scintWanted",0);this.renderer=new F_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.frameMs=performance.now(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Be,this.camera=new hn(42,window.innerWidth/window.innerHeight,.008,80),this.camera.up.set(0,1,0),this.camera.position.set(.2,.45,1),this.controls=new $_(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=this.dampBase,this.controls.enablePan=!1,this.controls.enableRotate=!0,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.2,this.controls.screenSpacePanning=!1,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.rotateSpeed=.6,this.controls.touches.ONE=di.ROTATE,this.controls.touches.TWO=di.DOLLY_ROTATE,this.controls.addEventListener("start",()=>{this.nadirHold=!1,this.clearSgrHold()}),this.applyZoomLimits(!0);const e=new Ko().load(an("textures/earth-night.jpg"));e.colorSpace=Be,e.anisotropy=8,this.earthMat=new Ue({uniforms:{uNight:{value:e},uTint:{value:new Gt(13938810)},uLum:{value:1},uMix:{value:0}},vertexShader:`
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
      `}),this.earthMesh=new Ae(new Ui(1,96,96),this.earthMat),this.scene.add(this.earthMesh),this.coastMat=new Ue({uniforms:{uCam:{value:new U},uColor:{value:new Gt(15197404)},uOpacity:{value:1}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:rn}),this.coastLine=new ss(new be,this.coastMat),this.coastLine.frustumCulled=!1,this.coastLine.renderOrder=2,this.coastLine.scale.setScalar(1.004),this.scene.add(this.coastLine),this.loadCoastlines(this.coastLine),this.buildFccShells(),this.atmoMat=new Ue({uniforms:{uTint:{value:new Gt(.16,.28,.62)},uLum:{value:1}},vertexShader:`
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
      `,side:He,transparent:!0,depthWrite:!1}),this.atmoMesh=new Ae(new Ui(1.028,64,64),this.atmoMat),this.scene.add(this.atmoMesh),this.applyEarthLook(),this.sgrLocal=zv(Ov,Bv,1);const i=Gv(this.sgrLocal);this.galaxyGroup=i.group,this.galaxyEquatorMat=i.equatorMat,this.galaxyDonut=i.donut,this.galaxyDonutMat=i.donutMat,this.starShell=Hv(l=>{this.galaxyDonutMat.uniforms.uGaia.value=l,this.renderer.capabilities.maxTextureSize>=8192&&window.setTimeout(()=>void this.upgradeSkyTo8k(),4e3)}),this.scene.add(this.starShell),this.starShell.add(this.galaxyGroup),this.galaxyOn=!0,this.galaxyGroup.visible=!0,this.syncLensScale(),this.satGeo=new be,this.satGeo.setAttribute("position",new ee(new Float32Array(3),3)),this.satGeo.setAttribute("aColor",new ee(new Float32Array(3),3)),this.satGeo.setAttribute("aSize",new ee(new Float32Array(1),1)),this.satMat=new Ue({uniforms:{uScale:{value:1},uScint:{value:0},uTime:{value:0}},vertexShader:vv,fragmentShader:xv,transparent:!0,depthWrite:!1,blending:rn});const s=new eo(this.satGeo,this.satMat);s.frustumCulled=!1,this.scene.add(s),this.strobeGeo=new be,this.strobeGeo.setAttribute("position",new ee(new Float32Array(3),3)),this.strobeGeo.setAttribute("aKind",new ee(new Float32Array(1),1)),this.strobeGeo.setAttribute("aPhase",new ee(new Float32Array(1),1)),this.strobeGeo.setDrawRange(0,0),this.strobeMat=new Ue({uniforms:{uScale:{value:1},uTime:{value:0},uNew:{value:new U(1,.96,.76)},uDtc:{value:new U(1,.37,.86)}},vertexShader:yv,fragmentShader:Mv,transparent:!0,depthWrite:!1,blending:rn});const r=new eo(this.strobeGeo,this.strobeMat);r.frustumCulled=!1,r.renderOrder=2,this.scene.add(r),this.islMat=new Ue({uniforms:{uCam:{value:new U},uColor:{value:new Gt(14726202)},uOpacity:{value:.26},uTime:{value:0},uFlow:{value:1},uScint:{value:0}},vertexShader:gv,fragmentShader:_v,transparent:!0,depthWrite:!1,depthTest:!0,blending:rn}),this.islMat.defaultAttributeValues.aColor=[1,1,1],this.islMat.defaultAttributeValues.aT=0,this.islMat.defaultAttributeValues.aSeed=0,this.islMat.defaultAttributeValues.aCross=0,this.islMat.defaultAttributeValues.aOther=[0,0,0],this.islMat.defaultAttributeValues.aAlpha=[.24],this.feederMat=Wr(new Gt(3072200),.82),this.pathMat=Wr(new Gt(16773544),.95),this.islGeo=new be,this.feederGeo=new be,this.pathGeo=new be,this.islSegs=new ss(this.islGeo,this.islMat),this.feederSegs=new ss(this.feederGeo,this.feederMat),this.pathSegs=new ss(this.pathGeo,this.pathMat),this.islSegs.frustumCulled=!1,this.feederSegs.frustumCulled=!1,this.pathSegs.frustumCulled=!1,this.pathSegs.renderOrder=3,this.scene.add(this.islSegs,this.feederSegs,this.pathSegs),this.userMesh=new Bc(new Ui(.016,12,10),new Rn({color:10414079}),8),this.userMesh.count=0,this.userMesh.instanceMatrix.setUsage(Dn),this.scene.add(this.userMesh),this.dishPanel=new Ae(new er(.011,.011,.0024,6),new Rn({color:15258762})),this.dishStem=new Ae(new er(.0012,.0018,.012,6),new Rn({color:12886602}));const a=new er(Ah,Ch,1,28,1,!0);for(let l=0;l<3;l++){const c=Dv(a,l===0?1:.7);this.holoBeams.push(c),this.dishGroup.add(c.cone,c.mark,c.markWire,...c.rings)}this.packets=new Bc(new lr(.0024,0),new Rn({vertexColors:!0,transparent:!0,opacity:.95,blending:rn,depthWrite:!1}),16),this.packets.instanceMatrix.setUsage(Dn),this.packets.count=0,this.packets.frustumCulled=!1;const o=new Gt;for(let l=0;l<16;l++)o.set(12186879),this.packets.setColorAt(l,o);this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0),this.dishGroup.add(this.dishPanel,this.dishStem,this.packets),this.dishGroup.visible=!1,this.dishGroup.renderOrder=4,this.scene.add(this.dishGroup),this.trailGeo=new be,this.trailLine=new mu(this.trailGeo,Cv(new Gt(9105663),.92)),this.trailLine.renderOrder=5,this.trailLine.visible=!1,this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this.gwGeo=new be,this.gwGeo.setAttribute("position",new ee(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aColor",new ee(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aSize",new ee(new Float32Array(400),1)),this.gwGeo.setDrawRange(0,0),this.gwPoints=new eo(this.gwGeo,this.satMat),this.gwPoints.frustumCulled=!1,this.scene.add(this.gwPoints);for(let l=0;l<400;l++)this.gwPhase[l]=Math.random()*Math.PI*2;window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&new ResizeObserver(()=>this.resize()).observe(t),window.addEventListener("orientationchange",()=>{requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),350)}),this.syncSatScale()}viewSize(){const t=this.renderer.domElement;return{w:t.clientWidth||window.innerWidth,h:t.clientHeight||window.innerHeight}}resize(){const{w:t,h:e}=this.viewSize();this.camera.aspect=t/e||1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.syncSatScale(),this.applyZoomLimits(!1)}syncSatScale(){this.satMat.uniforms.uScale.value=this.renderer.getSize(this.size2).y*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value}coverDistance(){const t=this.camera.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*Math.max(this.camera.aspect,.05));return 1.02/Math.tan(Math.min(t,e)/2)}zoomLimits(){const t=this.coverDistance();return{min:1.048,max:Math.max(t*4.2,12),cover:t}}applyZoomLimits(t){const{min:e,max:i,cover:s}=this.zoomLimits();this.controls.target.set(0,0,0),this.controls.minDistance=e,this.controls.maxDistance=i;const r=this.camera.position.clone();r.lengthSq()<1e-8&&r.set(.2,.45,1);const a=t?s:cs.clamp(r.length(),e,i);r.setLength(a),this.camera.position.copy(r),this.controls.update(),this.syncLensScale()}syncLensScale(){if(!this.galaxyDonut)return;const t=this.zoomLimits().max;this.galaxyDonut.scale.setScalar(Qu(this.sgrScale,t))}setTracking(t){if(this.tracking===t)return;this.tracking=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.25:2));const{w:e,h:i}=this.viewSize();this.renderer.setSize(e,i,!1),this.syncSatScale()}allocateSats(t){this.satCount=t,this.satScene=new Float32Array(t*3);const e=new ee(new Float32Array(t*3),3),i=new ee(new Float32Array(t*3),3),s=new ee(new Float32Array(t),1);e.setUsage(Dn),i.setUsage(Dn),s.setUsage(Dn),this.satGeo.setAttribute("position",e),this.satGeo.setAttribute("aColor",i),this.satGeo.setAttribute("aSize",s),this.satGeo.setDrawRange(0,t),this.satStyleKey=""}setSatellites(t,e,i){const s=this.satGeo.getAttribute("position"),r=this.satGeo.getAttribute("aColor"),a=this.satGeo.getAttribute("aSize"),o=s.array,l=a.array,c=r.array,h=Math.min(e.length,this.satCount),d=1/Ni,u=this.refreshSatStyle(i);for(let f=0;f<h;f++){const g=f*3,_=t[g]*d,m=t[g+2]*d,p=-t[g+1]*d;this.satScene[g]=_,this.satScene[g+1]=m,this.satScene[g+2]=p,o[g]=_,o[g+1]=m,o[g+2]=p;const b=e[f].kind,M=this.bright[b]??1,y=this.opacity[b]??1,I=i[b]&&M>.02&&y>.02&&(_!==0||m!==0||p!==0)&&Math.hypot(_,m,p)>1.02;if(l[f]=I?Mu[b]*Math.max(.22,Math.min(2.2,M)):0,u){const T=this.satRgb[b];c[g]=T[0],c[g+1]=T[1],c[g+2]=T[2]}}s.needsUpdate=!0,a.needsUpdate=!0,u&&(r.needsUpdate=!0),this.updateStrobes(e,i,h)}updateStrobes(t,e,i){var o,l;const s=`${i}:${e.newest?1:0}:${e.dtc?1:0}:${((o=t[0])==null?void 0:o.norad)??0}:${((l=t[i-1])==null?void 0:l.norad)??0}`;if(s!==this.strobeKey){this.strobeKey=s;const c=[],h=[];for(let g=0;g<i;g++){const _=t[g];e[_.kind]&&(e.newest&&_.newest?(c.push(g),h.push(1)):e.dtc&&_.dtc&&(c.push(g),h.push(2)))}this.strobeIdx=Int32Array.from(c);const d=c.length,u=new Float32Array(Math.max(1,d));for(let g=0;g<d;g++){const _=t[c[g]];u[g]=h[g]===1?_.ma0/360*.6%1:(_.plane*.618%1+_.norad%7*.05)%1}const f=new ee(Float32Array.from(h.length?h:[0]),1);this.strobeGeo.setAttribute("position",new ee(new Float32Array(Math.max(1,d)*3),3)),this.strobeGeo.setAttribute("aKind",f),this.strobeGeo.setAttribute("aPhase",new ee(u,1)),this.strobeGeo.setDrawRange(0,d)}const r=this.strobeGeo.getAttribute("position").array,a=this.strobeIdx;for(let c=0;c<a.length;c++){const h=a[c]*3,d=this.satScene[h],u=this.satScene[h+1],f=this.satScene[h+2],g=Math.hypot(d,u,f)>1.02;r[c*3]=g?d:0,r[c*3+1]=g?u:0,r[c*3+2]=g?f:0}this.strobeGeo.getAttribute("position").needsUpdate=!0}applyStrobeLook(){const t=(e,i)=>{const s=ha(ze[e]),r=this.bright[e]??1,a=this.opacity[e]??1,o=Ke(s,this.hue[e]??hs(ze[e]),r);i.set(o[0]*a,o[1]*a,o[2]*a)};t("newest",this.strobeMat.uniforms.uNew.value),t("dtc",this.strobeMat.uniforms.uDtc.value)}refreshSatStyle(t){let e="";for(const i of Object.keys(rs))e+=`${i}:${t[i]?1:0}:${this.hue[i]}:${this.bright[i]}:${this.opacity[i]}|`;if(e===this.satStyleKey)return!1;this.satStyleKey=e;for(const i of Object.keys(rs)){const s=this.bright[i]??1,r=this.opacity[i]??1,a=Ke(rs[i],this.hue[i]??Jo(rs[i]),s);this.satRgb[i]=[a[0]*r,a[1]*r,a[2]*r]}return!0}setGateways(t,e){var a,o;const i=Math.min(t.length,400),s=`${i}:${e.gateway?1:0}:${e.planned?1:0}:${((a=t[0])==null?void 0:a.name)??""}:${((o=t[i-1])==null?void 0:o.name)??""}`;if(s===this.gwStyleKey&&this.gwN===i){for(let l=0;l<i;l++){const c=th(t[l].status),h=c===1?e.gateway:c===2?e.planned:e.gateway||e.planned;this.gwKind[l]=h?c:0}return}this.gwStyleKey=s,this.gwN=i;const r=this.gwGeo.getAttribute("position");for(let l=0;l<i;l++){const c=t[l],h=th(c.status),d=h===1?e.gateway:h===2?e.planned:e.gateway||e.planned,[u,f,g]=Gn(c.lat,c.lon,18);r.setXYZ(l,u,f,g),this.gwKind[l]=d?h:0}r.needsUpdate=!0,this.gwGeo.setDrawRange(0,i)}pulseGateways(t){if(this.gwN===0)return;const e=this.gwGeo.getAttribute("aColor"),i=this.gwGeo.getAttribute("aSize");for(let s=0;s<this.gwN;s++){const r=this.gwKind[s];if(r===0){i.setX(s,0);continue}const a=this.gwPhase[s],o=.5+.5*Math.sin(t*7.4+a)*Math.sin(t*3.05+a*1.8),l=r===2?"planned":"gateway",c=this.bright[l]??1,h=this.hue[l]??140,d=this.opacity[l]??1;if(c<=.02||d<=.02){i.setX(s,0);continue}const u=c;if(r===3){const f=.5+.5*Math.sin(t*5.8+a),g=[as[0]+(ro[0]-as[0])*f,as[1]+(ro[1]-as[1])*f,as[2]+(ro[2]-as[2])*f],_=Ke(g,h,c);e.setXYZ(s,_[0]*d,_[1]*d,_[2]*d),i.setX(s,Qo*(.72+.5*o)*u)}else if(r===1){const f=.72+.4*o,g=Ke(dv,h,c*f);e.setXYZ(s,g[0]*d,g[1]*d,g[2]*d),i.setX(s,Qo*(.78+.34*o)*u)}else{const f=.7+.35*o,g=Ke(fv,h,c*f);e.setXYZ(s,g[0]*d,g[1]*d,g[2]*d),i.setX(s,uv*(.8+.3*o)*u)}}e.needsUpdate=!0,i.needsUpdate=!0}setLines(t,e,i,s,r=new Uint8Array(0),a=new Uint8Array(0),o){this.setIsl(t,i,r,a,o),nh(this.feederGeo,e),this.feederGeo.computeBoundingSphere(),this.feederShown=s,this.applyLinkBright()}setIsl(t,e,i=new Uint8Array(0),s=new Uint8Array(0),r){const a=new ee(new Float32Array(t),3);a.setUsage(Dn),this.islGeo.setAttribute("position",a),this.islGeo.setDrawRange(0,t.length/3);const o=t.length/3,l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o);for(let u=0;u+1<o;u+=2){l[u+1]=1;const f=u>>1,g=r?r[f]:Math.abs(Math.sin(t[u*3]*91.7+t[u*3+1]*47.3+t[u*3+2]*13.1)*43758.5453)%1;c[u]=g,c[u+1]=g;const _=s[f]??0?.55:0;h[u]=_,h[u+1]=_}this.islGeo.setAttribute("aT",new ee(l,1)),this.islGeo.setAttribute("aSeed",new ee(c,1)),this.islGeo.setAttribute("aCross",new ee(h,1));const d=new ee(new Float32Array(t.length),3);d.setUsage(Dn),this.islGeo.setAttribute("aOther",d),this.syncIslOther(),this.islKind=i,this.islShown=e,this.applyLinkBright()}moveIsl(t){const e=this.islGeo.getAttribute("position");if(!e)return!1;const i=e.array,s=i.length/6;return t(i)!==s?!1:(e.needsUpdate=!0,this.syncIslOther(),!0)}islLineCount(){const t=this.islGeo.getAttribute("position");return t?t.count/2:0}syncIslOther(){const t=this.islGeo.getAttribute("position"),e=this.islGeo.getAttribute("aOther");if(!t||!e)return;const i=t.array,s=e.array;for(let r=0;r+5<i.length;r+=6)s[r]=i[r+3],s[r+1]=i[r+4],s[r+2]=i[r+5],s[r+3]=i[r],s[r+4]=i[r+1],s[r+5]=i[r+2];e.needsUpdate=!0}setLayerBright(t,e){this.bright[t]=e,this.applyLayerLook(t)}setLayerOpacity(t,e){this.opacity[t]=Math.max(0,Math.min(1,e)),this.applyLayerLook(t)}applyLayerLook(t){(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&(this.paintIslColors(),this.applyPathLook()),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setLayerHue(t,e){this.hue[t]=(e%360+360)%360,(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&(this.paintIslColors(),this.applyPathLook()),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setGalaxyLayer(t){this.galaxyOn!==t&&(this.galaxyOn=t,t?this.applyGalaxyLook():(this.galaxyGroup.visible=!1,this.galaxyEquatorMat.uniforms.uOpacity.value=0,this.galaxyDonutMat.uniforms.uGain.value=0,this.clearSgrHold()))}setEarthLayer(t){this.earthOn!==t&&(this.earthOn=t,this.applyEarthLook())}setCoastLayer(t){this.coastOn!==t&&(this.coastOn=t,t?this.applyCoastLook():(this.coastLine.visible=!1,this.coastMat.uniforms.uOpacity.value=0))}setShellsLayer(t){this.shellsOn!==t&&(this.shellsOn=t,this.applyShellsLook())}buildFccShells(){const e=[];Ea.forEach((r,a)=>{const o=r.incDeg*Math.PI/180,l=a*40,c=h=>{const d=Math.asin(Math.sin(o)*Math.sin(h))*180/Math.PI,u=l+Math.atan2(Math.cos(o)*Math.sin(h),Math.cos(h))*180/Math.PI;return Gn(d,u,r.altKm)};for(let h=0;h<192;h++)e.push(...c(h/192*Math.PI*2),...c((h+1)/192*Math.PI*2))});const i=new be;i.setAttribute("position",new Me(e,3));const s=new ss(i,this.shellMat);s.frustumCulled=!1,this.shellGroup.add(s);for(const r of[.9975,1.0025]){const a=new ss(i,this.shellHaloMat);a.scale.setScalar(r),a.frustumCulled=!1,this.shellGroup.add(a)}this.shellGroup.renderOrder=1,this.scene.add(this.shellGroup),this.applyShellsLook()}applyShellsLook(){const t=this.bright.shells??1,e=this.opacity.shells??1,i=Ke([.62,.71,1],this.hue.shells??hs(ze.shells),Math.max(0,t)),s=this.shellsOn&&t>.02&&e>.02;this.shellMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellHaloMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellMat.uniforms.uOpacity.value=s?Math.min(.9,.5*Math.pow(t,.8)*e):0,this.shellHaloMat.uniforms.uOpacity.value=s?Math.min(.35,.16*Math.pow(t,.8)*e):0,this.shellGroup.visible=s}async captureJpeg(){await this.ensureGaia8k();const t=this.renderer.domElement,e=Math.max(.25,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight)),i=this.renderer.getContext(),s=Math.min(8192,Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE))||8192,Number(i.getParameter(i.MAX_TEXTURE_SIZE))||8192),r=s>=8192?[8192,4096]:[Math.min(s,4096)];for(const a of r){const o=this.captureAt(a,e);if(o)return o}return this.render(),this.renderer.domElement.toDataURL("image/jpeg",.92)}async upgradeSkyTo8k(){await this.ensureGaia8k();const t=this.gaia8k;if(!t)return;const e=this.starShell.material,i=e.map;i!==t&&(e.map=t,e.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=t,i==null||i.dispose())}setReducedMotion(t){this.reducedMotion=t,this.setMeshFlow(t?0:1),this.setScintillate(t?0:this.scintWanted)}setScintillate(t){this.reducedMotion||(this.scintWanted=Math.max(0,Math.min(1,t))),this.scint=this.reducedMotion?0:Math.max(0,Math.min(1,t)),this.satMat.uniforms.uScint.value=this.scint,this.islMat.uniforms.uScint.value=this.scint,ua.uScint.value=this.scint*.9}setMeshFlow(t){this.islMat.uniforms.uFlow.value=Math.max(0,Math.min(1,t))}zoomBy(t){if(!Number.isFinite(t)||t<=0)return;const{min:e,max:i}=this.zoomLimits();if(this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold){this.sgrDist=cs.clamp(this.sgrDist*t,e,i),this.updateSgrWorld(),this.poseSgrLock();return}const s=cs.clamp(this.camera.position.length()*t,e,i);this.camera.position.setLength(s),this.controls.update()}async ensureGaia8k(){if(this.gaia8k||this.gaia8kTried)return;this.gaia8kTried=!0;const e=this.starShell.material.map;await new Promise(i=>{new Ko().load(an("textures/gaia-starmap-8k.jpg"),s=>{s.colorSpace=Be,s.anisotropy=8,s.flipY=!0,s.wrapS=sr,s.wrapT=Hn,this.gaia8k=s,i()},void 0,()=>i())}),e&&this.gaia8k}captureAt(t,e){const i=e>=1?t:Math.max(1,Math.round(t*e)),s=e>=1?Math.max(1,Math.round(t/e)):t,r=this.starShell.material,a=r.map,o=this.galaxyDonutMat.uniforms.uGaia.value,l=new gi(i,s,{minFilter:dn,magFilter:dn,format:fn,type:Ln,colorSpace:Be}),c=this.renderer.getPixelRatio(),h=this.camera.aspect,d=this.satMat.uniforms.uScale.value;try{this.gaia8k&&(r.map=this.gaia8k,r.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=this.gaia8k),this.renderer.setPixelRatio(1),this.renderer.setRenderTarget(l),this.camera.aspect=i/s,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=s*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,this.renderer.render(this.scene,this.camera);const u=new Uint8Array(i*s*4);this.renderer.readRenderTargetPixels(l,0,0,i,s,u);const f=document.createElement("canvas");f.width=i,f.height=s;const g=f.getContext("2d");if(!g)return null;const _=g.createImageData(i,s),m=i*4;for(let p=0;p<s;p++){const b=(s-1-p)*m;_.data.set(u.subarray(b,b+m),p*m)}return g.putImageData(_,0,0),f.toDataURL("image/jpeg",.9)}catch{return null}finally{this.renderer.setRenderTarget(null),this.renderer.setPixelRatio(c),this.camera.aspect=h,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=d,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,a&&(r.map=a,r.needsUpdate=!0),this.galaxyDonutMat.uniforms.uGaia.value=o,l.dispose()}}setOrbitLayer(t){this.orbitOn!==t&&(this.orbitOn=t,t?this.applyTrailBright():this.trailLine.visible=!1)}applyTrailBright(){const t=this.bright.orbit??1,e=this.opacity.orbit??1,i=Ke([.12,.72,.92],this.hue.orbit??188,t),s=this.trailLine.material;s.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),s.uniforms.uOpacity.value=Math.min(1,.92*Math.pow(t,1.2)*e),this.trailLine.visible=this.orbitOn&&this.trailHeld&&t>.02&&e>.02}applyGalaxyLook(){const t=this.bright.galaxy??1,e=this.opacity.galaxy??1,i=Ke([1,.694,.29],this.hue.galaxy??32,t);this.galaxyEquatorMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.galaxyEquatorMat.uniforms.uOpacity.value=Math.min(1,.92*e),this.galaxyDonutMat.uniforms.uTint.value.set(i[0],i[1],i[2]),this.galaxyDonutMat.uniforms.uGain.value=Math.min(1.35,Math.pow(t,.7))*e,this.galaxyGroup.visible=this.galaxyOn&&(t>.02||e>.02)&&e>.02}applyEarthLook(){const t=this.bright.earth??1,e=this.opacity.earth??1,i=hs(ze.earth),s=this.hue.earth??i,r=Ke(ha(ze.earth),s,1),a=Math.abs((s-i+540)%360-180),o=Math.max(0,Math.min(1,a/18));this.earthMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.earthMat.uniforms.uLum.value=Math.max(0,t)*e,this.earthMat.uniforms.uMix.value=o,this.atmoMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.atmoMat.uniforms.uLum.value=Math.max(0,t)*e;const l=this.earthOn&&t>.02&&e>.02;this.earthMesh.visible=l,this.atmoMesh.visible=l}applyCoastLook(){const t=this.bright.coast??1,e=this.opacity.coast??1,i=Ke([.91,.89,.86],this.hue.coast??hs(ze.coast),Math.max(0,t)),s=.55+.9*Math.pow(Math.max(0,t),.65);this.coastMat.uniforms.uColor.value.setRGB(i[0]*s,i[1]*s,i[2]*s),this.coastMat.uniforms.uOpacity.value=this.coastOn&&t>.02&&e>.02?Math.min(1,(.42+.58*Math.pow(t,.5))*e):0,this.coastLine.visible=this.coastOn&&t>.02&&e>.02}applyLinkBright(){const t=this.bright.feeder??1,e=this.opacity.feeder??1,i=Ke([.18,.878,.784],this.hue.feeder??174,t);this.islMat.uniforms.uOpacity.value=this.islShown?1:0,this.feederMat.uniforms.uOpacity.value=this.feederShown&&t>.02&&e>.02?Math.min(1,.78*Math.pow(t,1.25)*e):0,this.islMat.uniforms.uColor.value.setRGB(1,1,1),this.feederMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.islSegs.visible=this.islShown,this.feederSegs.visible=this.feederShown&&t>.02&&e>.02,this.paintIslColors(),this.applyPathLook()}applyPathLook(){if(!this.pathShown)return;const t=Ke([1,.945,.659],44,1);this.pathMat.uniforms.uOpacity.value=Vu(Rv.map(e=>({lum:this.bright[e]??1,opacity:this.opacity[e]??1}))),this.pathMat.uniforms.uColor.value.setRGB(t[0],t[1],t[2]),this.pathSegs.visible=!0}paintIslColors(){const t=this.islGeo.getAttribute("position"),e=t?t.count:0;if(e<=0)return;let i=this.islGeo.getAttribute("aColor");(!i||i.count!==e)&&(i=new ee(new Float32Array(e*3),3),i.setUsage(Dn),this.islGeo.setAttribute("aColor",i));let s=this.islGeo.getAttribute("aAlpha");(!s||s.count!==e)&&(s=new ee(new Float32Array(e),1),s.setUsage(Dn),this.islGeo.setAttribute("aAlpha",s));const r=i.array,a=s.array,o=["leo53","leo43","polar","raising","deorbit","vleo"],l=Ke([.878,.706,.227],44,1);for(let c=0;c<e;c++){const h=o[this.islKind[c]],d=h?Ke(rs[h],this.hue[h]??Jo(rs[h]),1):l,u=c*3;r[u]=d[0],r[u+1]=d[1],r[u+2]=d[2],a[c]=h?Ul(this.bright[h]??1,this.opacity[h]??1):Ul(1,1)}i.needsUpdate=!0,s.needsUpdate=!0}setUsers(t){this.userMesh.count=t.length;for(let e=0;e<t.length;e++){const[i,s,r]=Gn(t[e].lat,t[e].lon,24);this.dummy.position.set(i,s,r),this.dummy.quaternion.identity(),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.userMesh.setMatrixAt(e,this.dummy.matrix)}this.userMesh.instanceMatrix.needsUpdate=!0}setUserPath(t){nh(this.pathGeo,t),this.pathGeo.computeBoundingSphere(),this.pathShown=t.length>=6,this.pathShown?this.applyLinkBright():(this.pathMat.uniforms.uOpacity.value=0,this.pathSegs.visible=!1)}setDishLook(t){if(!t){this.dishGroup.visible=!1,this.dishLook=null,this.packets.count=0;for(const a of this.holoBeams)Xr(a);this.fly=null,this.nadirHold=!1,this.clearSgrHold(),this.controls.enabled=!0;return}const e=new U(...Gn(t.lat,t.lon,t.altKm??.012)),i=new U(t.dir[0],t.dir[1],t.dir[2]).normalize();this.dishLook={origin:e,boresight:i,locks:Pv(t)},this.dishGroup.visible=!0;const s=new U(0,1,0);this.dishGroup.position.copy(e),this.dishPanel.quaternion.setFromUnitVectors(s,i),this.dishPanel.position.copy(i.clone().multiplyScalar(.004));const r=e.clone().normalize();this.dishStem.position.copy(r.clone().multiplyScalar(-.006)),this.dishStem.quaternion.setFromUnitVectors(s,r),t.frame&&this.frameToDish(e,i)}frameToDish(t,e){this.clearSgrHold();const{min:i,max:s}=this.zoomLimits(),[r,a,o]=ju({location:[t.x,t.y,t.z],camera:[this.camera.position.x,this.camera.position.y,this.camera.position.z],minDist:i,maxDist:s});this.startFly(new U(r,a,o))}frameSgrA(){if(!this.galaxyOn){this.clearSgrHold();return}this.updateSgrWorld();const{min:t,max:e}=this.zoomLimits();this.sgrDist=cs.clamp(e,t,e),this.sgrHold=!0,this.controls.enableZoom=!0,this.syncLensScale(),this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist))}setSgrZoom(t){if(!this.galaxyOn){this.clearSgrHold();return}const{min:e,max:i}=this.zoomLimits(),s=Math.max(0,Math.min(1,t));this.sgrDist=i+s*(e-i),this.sgrHold=!0,this.nadirHold=!0,this.controls.enableZoom=!0,this.fly=null,this.controls.enabled=!0,this.updateSgrWorld(),this.poseSgrLock()}sgrZoomT(){const{min:t,max:e}=this.zoomLimits();return e<=t?0:Math.max(0,Math.min(1,(e-this.sgrDist)/(e-t)))}setSgrScale(t){this.sgrScale=Math.max(0,Math.min(1,t)),this.syncLensScale()}sgrScaleT(){return this.sgrScale}skyProbe(t){this.setSun(t),this.updateSgrWorld(),this.galaxyDonut.updateMatrixWorld(!0);const e=new U().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();return{sgr:this.sgrWorld.toArray(),marker:e.toArray(),shell:this.starShell.matrixWorld.toArray()}}updateSgrWorld(){this.starShell.updateMatrixWorld(!0),this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize()}poseSgrLock(){this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist),this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)}clearSgrHold(){this.sgrHold&&this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold&&(this.nadirHold=!1),this.sgrHold=!1,this.controls.enableZoom=!0}startFly(t){this.nadirHold=!0,!(t.distanceToSquared(this.camera.position)<1e-8)&&(this.fly={from:this.camera.position.clone(),to:t,t:0},this.controls.enabled=!1)}updateDishLocks(t){this.dishLook&&(this.dishLook.locks=t.map(e=>({pos:new U(...e.pos),role:e.role,strength:e.strength})))}pickEarth(t,e){const i=this.renderer.domElement.getBoundingClientRect(),s=new zt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),r=new Yc;r.setFromCamera(s,this.camera);const a=r.ray.origin,o=r.ray.direction,l=o.dot(o),c=2*a.dot(o),h=a.dot(a)-1,d=c*c-4*l*h;if(d<0)return null;const u=Math.sqrt(d);let f=(-c-u)/(2*l);if(f<0&&(f=(-c+u)/(2*l)),f<0)return null;const g=a.x+o.x*f,_=a.y+o.y*f,m=a.z+o.z*f,p=g,b=-m,y=Math.atan2(_,Math.hypot(p,b))*180/Math.PI,I=Math.atan2(b,p)*180/Math.PI;return{lat:y,lon:I}}setTrail(t){if(!t||t.length<6){this.trailHeld=!1,this.trailLine.visible=!1;return}const e=t.length/3,i=new Float32Array(e*3);let s=0;for(let r=0;r<e;r++){const a=t[r*3],o=t[r*3+1],l=t[r*3+2];if(a===0&&o===0&&l===0)continue;const[c,h,d]=Bi(a,o,l);i[s*3]=c,i[s*3+1]=h,i[s*3+2]=d,s++}if(s<2){this.trailHeld=!1,this.trailLine.visible=!1;return}this.trailGeo.setAttribute("position",new ee(i,3)),this.trailGeo.setDrawRange(0,s),this.trailGeo.computeBoundingSphere(),this.trailHeld=!0,this.applyTrailBright()}pick(t,e,i,s){const r=this.renderer.domElement.getBoundingClientRect(),a=new zt((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),o=new Yc;o.setFromCamera(a,this.camera);const l=o.ray.origin,c=o.ray.direction;let h=-1,d=.03;const u=this.camera.position.length();d*=u*.45;for(let f=0;f<this.satCount;f++){if(!s[i[f].kind])continue;const g=this.satScene[f*3],_=this.satScene[f*3+1],m=this.satScene[f*3+2];if(Math.hypot(g,_,m)<1.02)continue;const b=g-l.x,M=_-l.y,y=m-l.z,I=b*c.x+M*c.y+y*c.z;if(I<0)continue;const T=l.x+c.x*I-g,R=l.y+c.y*I-_,P=l.z+c.z*I-m,E=Math.hypot(T,R,P);E<d&&(d=E,h=f)}return h}satScenePos(t){return[this.satScene[t*3],this.satScene[t*3+1],this.satScene[t*3+2]]}async loadCoastlines(t){try{const e=await fetch(an("data/coastline.bin"));if(!e.ok)return;const i=new Float32Array(await e.arrayBuffer()),s=new be;s.setAttribute("position",new ee(i,3)),t.geometry.dispose(),t.geometry=s,this.applyCoastLook()}catch{}}setSun(t){this.starShell.rotation.y=-nd(t)}applyHorizonGrab(){const t=this.camera.position.length();if(t<1e-6)return;const{min:e,cover:i}=this.zoomLimits(),s=i*.92,r=e+.012;let a=0;if(t<=r)a=1;else if(t<s){const c=(s-t)/(s-r);a=c*c*(3-2*c)}if(this.controls.rotateSpeed=.6*(1-.42*a),this.camera.up.copy(this.worldUp),a<=.001){this.camera.lookAt(0,0,0);return}this.nadir.copy(this.camera.position).multiplyScalar(1/t),this.ahead.copy(this.worldUp).addScaledVector(this.nadir,-this.worldUp.dot(this.nadir)),this.ahead.lengthSq()<1e-8&&(this.ahead.set(1,0,0).addScaledVector(this.nadir,-this.nadir.x),this.ahead.lengthSq()<1e-8&&this.ahead.set(0,0,1).addScaledVector(this.nadir,-this.nadir.z)),this.ahead.normalize();const o=Math.asin(Math.min(.999,1/t)),l=a*o;this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(l)).addScaledVector(this.ahead,Math.sin(l)),this.visualUp.copy(this.worldUp).lerp(this.nadir,a).normalize(),this.camera.up.copy(this.visualUp),this.camera.lookAt(this.camera.position.x+this.lookDir.x,this.camera.position.y+this.lookDir.y,this.camera.position.z+this.lookDir.z)}render(){const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.frameMs)/1e3));if(this.frameMs=t,this.controls.dampingFactor=1-Math.pow(1-this.dampBase,e*60),this.camera.up.copy(this.worldUp),this.controls.target.set(0,0,0),this.fly){this.fly.t=Math.min(1,this.fly.t+e/.45);const a=1-(1-this.fly.t)**3;this.camera.position.lerpVectors(this.fly.from,this.fly.to,a);const o=this.fly.from.length(),l=this.fly.to.length();this.camera.position.setLength(o+(l-o)*a),this.camera.lookAt(0,0,0),this.fly.t>=1&&(this.fly=null,this.controls.enabled=!0,this.controls.update())}else this.sgrHold||this.controls.update();if(this.sgrHold&&!this.fly){this.controls.update();const{min:a,max:o}=this.zoomLimits();this.sgrDist=cs.clamp(this.camera.position.length(),a,o),this.updateSgrWorld(),this.poseSgrLock()}else this.fly||this.nadirHold?(this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)):this.applyHorizonGrab();const i=this.camera.position,s=t*.001;this.islMat.uniforms.uCam.value.copy(i),this.feederMat.uniforms.uCam.value.copy(i),this.pathMat.uniforms.uCam.value.copy(i),this.coastMat.uniforms.uCam.value.copy(i),this.shellMat.uniforms.uCam.value.copy(i),this.shellHaloMat.uniforms.uCam.value.copy(i),this.pulseGateways(s);const r=this.reducedMotion?12.5:s;this.strobeMat.uniforms.uTime.value=r,this.islMat.uniforms.uTime.value=r,this.satMat.uniforms.uTime.value=r,ua.uTime.value=r,this.dishLook&&this.poseHoloBeams(s),this.galaxyOn&&(this.galaxyDonut.lookAt(i),this.starShell.updateMatrixWorld(!0),this.shellInv.copy(this.starShell.matrixWorld).invert(),this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv),this.galaxyDonutMat.uniforms.uTime.value=s,this.galaxyEquatorMat.uniforms.uTime.value=this.reducedMotion?0:s),this.renderer.render(this.scene,this.camera)}poseHoloBeams(t){const e=this.dishLook;if(!e)return;const{origin:i,boresight:s,locks:r}=e,a=[8,6,2];let o=0;if(r.length===0){const l=Uv(i,s,Iv);o+=eh(this.holoBeams[0],this.dummy,this.packets,s,l,t,.7,o,6,!1);for(let c=1;c<this.holoBeams.length;c++)Xr(this.holoBeams[c]);this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0);return}for(let l=0;l<this.holoBeams.length;l++){const c=r[l],h=this.holoBeams[l];if(!c||c.strength<.02){Xr(h);continue}const d=c.pos.clone().sub(i),u=Math.max(.035,d.length());if(d.lengthSq()<1e-10){Xr(h);continue}d.normalize(),o+=eh(h,this.dummy,this.packets,d,u,t,c.strength,o,a[l]??0,!0)}this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0)}}function Pv(n){var t;return(t=n.locks)!=null&&t.length?n.locks.map(e=>({pos:new U(...e.pos),role:e.role,strength:e.strength})):n.lock?[{pos:new U(...n.lock),role:"active",strength:1}]:[]}function Dv(n,t){const e=Nv(8317183,16769162,t),i=new Ae(n,e);i.frustumCulled=!1,i.visible=!1;const s=[];for(let o=0;o<5;o++)s.push(Fv(10285055));const r=new Ae(new lr(.01,0),new Rn({color:8317183,transparent:!0,opacity:.95,blending:rn,depthWrite:!1})),a=new Ae(new lr(.016,0),new Rn({color:16726858,transparent:!0,opacity:.55,blending:rn,depthWrite:!1,wireframe:!0}));return r.visible=!1,a.visible=!1,{cone:i,coneMat:e,rings:s,mark:r,markWire:a}}function Xr(n){n.cone.visible=!1,n.mark.visible=!1,n.markWire.visible=!1;for(const t of n.rings)t.visible=!1}function eh(n,t,e,i,s,r,a,o,l,c){const h=new U(0,1,0),d=new _i().setFromUnitVectors(h,i);n.cone.visible=!0,n.coneMat.uniforms.uOpacity.value=.9*a,n.coneMat.uniforms.uTime.value=r,n.cone.position.copy(i).multiplyScalar(s*.5),n.cone.quaternion.copy(d);const u=Rh(s);n.cone.scale.set(u.radial,u.length,u.radial);const f=n.rings.length;for(let _=0;_<f;_++){const m=(r*.22+_/f)%1,p=.012+m*Math.max(.02,s-.02),b=Math.min(1,p/Math.max(s,1e-4));n.rings[_].visible=!0,kv(n.rings[_],i,d,p,Yu(s,b),(1-m)*.8*a)}if(c){const _=i.clone().multiplyScalar(s);n.mark.visible=!0,n.markWire.visible=!0,n.mark.position.copy(_),n.markWire.position.copy(_);const m=1+.18*Math.sin(r*5);n.mark.scale.setScalar(m*(.72+.28*a)),n.markWire.scale.setScalar((1.15+.2*Math.sin(r*3.4+1.2))*(.72+.28*a)),n.mark.material.opacity=.95*a,n.markWire.material.opacity=.55*a,n.mark.material.color.set(a>.8?8317183:16769162)}else n.mark.visible=!1,n.markWire.visible=!1;const g=new Gt(a>.8?12186879:16769162);for(let _=0;_<l;_++){const p=.01+(r*.42+_/Math.max(1,l))%1*Math.max(.02,s-.02);t.position.copy(i).multiplyScalar(p),t.quaternion.copy(d),t.scale.setScalar(.75+.25*a),t.updateMatrix(),e.setMatrixAt(o+_,t.matrix),e.setColorAt(o+_,g)}return l}const Iv=1.094;function Uv(n,t,e){const i=2*n.dot(t),s=n.lengthSq()-e*e,r=i*i-4*s;if(r<=0)return .086;const a=Math.sqrt(r),o=(-i+a)/2;return!Number.isFinite(o)||o<.03?.086:Math.min(o,.16)}function Nv(n,t,e){return new Ue({uniforms:{uTime:{value:0},uColor:{value:new Gt(n)},uTip:{value:new Gt(t)},uOpacity:{value:.9},uFlow:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:xn,blending:rn})}function Fv(n){const t=new Ae(new wl(.9,1,48),new Rn({color:n,transparent:!0,opacity:.7,side:xn,blending:rn,depthWrite:!1}));return t.frustumCulled=!1,t}function kv(n,t,e,i,s,r){n.position.copy(t).multiplyScalar(i),n.quaternion.copy(e),n.scale.set(s,s,s),n.material.opacity=r}function nh(n,t){n.setAttribute("position",new ee(t,3)),n.setDrawRange(0,t.length/3)}const Ov=(17+45/60+40.04/3600)/24*Math.PI*2,Bv=-29.00781111111111*Math.PI/180;function zv(n,t,e){const i=Math.cos(t)*Math.cos(n),s=Math.sin(t),r=Math.cos(t)*Math.sin(n);return new U(i,s,r).multiplyScalar(e)}function Gv(n){const t=new Pi,e=new pu(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;const i=new Ue({uniforms:{uColor:{value:new Gt(16757066)},uOpacity:{value:.92},uTime:{value:0}},vertexShader:Tv,fragmentShader:Av,transparent:!0,depthWrite:!1,depthTest:!0,side:He,toneMapped:!1}),s=new Ae(new Ui(27.92,96,72),i);s.frustumCulled=!1,s.renderOrder=-5,t.add(s);const r=new Ue({uniforms:{uGaia:{value:e},uSgr:{value:n.clone().normalize()},uWorldToShell:{value:new Wt},uTint:{value:new Gt(1,.694,.29)},uGain:{value:1},uTime:{value:0},uBsh:{value:Ph},uBph:{value:bv},uBph2:{value:Sv}},vertexShader:Ev,fragmentShader:wv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ii,side:qn,toneMapped:!1}),a=new Ae(new bl(1,128),r);return a.position.copy(n).multiplyScalar(Lh),a.lookAt(0,0,0),a.renderOrder=-4,a.frustumCulled=!1,t.add(a),t.frustumCulled=!1,{group:t,equator:s,equatorMat:i,donut:a,donutMat:r}}const ua={uScint:{value:0},uTime:{value:0}};function Hv(n){const t=new Rn({side:He,depthWrite:!1,depthTest:!1,fog:!1,color:0});t.onBeforeCompile=i=>{i.uniforms.uScint=ua.uScint,i.uniforms.uTime=ua.uTime,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float uScint;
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
        #endif`)},new Ko().load(an("textures/gaia-starmap.jpg"),i=>{i.colorSpace=Be,i.anisotropy=8,i.flipY=!0,i.wrapS=sr,i.wrapT=Hn,t.map=i,t.color.setRGB(1.38,1.34,1.42),t.needsUpdate=!0,n==null||n(i)});const e=new Ae(new Ui(28,96,72),t);return e.frustumCulled=!1,e.renderOrder=-10,e}const Vv={power:"#F4C7A1",data:"#AFCBFA",orbit:"#D3BEF5",device:"#D4E8A6",place:"#F5B8D0",month:"#F1E2A0",year:"#9FE0DA"},$r=String.raw`~?\d[\d,.]*(?:\s?[–-]\s?\d[\d,.]*)?`,os=n=>String.raw`\b(?:${n})\b`,Wv="January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec",Xv="United States|USA|Earth|Ukraine|Canada|Mexico|Alaska|Hawaii|Puerto Rico|Guam|Australia|New Zealand|Japan|Europe|Africa|Asia|Antarctica|Arctic|Pacific|Atlantic|equator|polar|regions?|countries|country",Su=[["power",String.raw`${$r}\s?(?:kW|MW|dBW|W\/m²|W)(?![A-Za-z])`],["data",String.raw`${$r}\s?(?:Tbps|Gbps|Mbps|kbps|PB|TB|GHz|MHz)(?![A-Za-z])`],["orbit",String.raw`${$r}\s?(?:km\/s|m\/s|km|mph)(?![A-Za-z])`],["place",String.raw`${$r}°`],["device",os("V2 Mini|V2 mini|V2|V3|[vV]1\\.5|[vV]1\\.0|Gen ?2|Gen ?1|Direct to Cell|DTC|satellites?|spacecraft|phones?|handsets?|dish(?:es)?|terminals?|gateways?|lasers?|laser links?|payloads?")],["power",os("EIRP|PFD|dBW|solar (?:power|output|arrays?)|power|watts?")],["data",os("capacity|throughput|downlink|uplink|bandwidth|spectrum|mmWave|mid-band|broadband")],["orbit",os("altitudes?|orbits?|orbital|planes?|LEO|apogee|perigee|deorbit(?:ed|ing)?|terminator")],["place",os(`shells?|inclinations?|${Xv}`)],["place",String.raw`\bU\.S\.(?![A-Za-z])`],["month",os(Wv)],["year",String.raw`(?<![\d.,/–-])(?:19[6-9]\d|20[0-3]\d)(?![\d,.%°/–-]|\s?(?:MHz|GHz|km|kW|W)\b)`]],$v=new RegExp(Su.map(([,n])=>`(${n})`).join("|"),"g");function qv(n){const t=[];let e=0;for(const i of n.matchAll($v)){const s=i.slice(1).findIndex(r=>r!==void 0);s<0||!i[0]||(i.index>e&&t.push({text:n.slice(e,i.index)}),t.push({text:i[0],cat:Su[s][0]}),e=i.index+i[0].length)}return e<n.length&&t.push({text:n.slice(e)}),t}const bu="a, h2, h3, .brand, summary, [data-notint], button.conc-back, .fcc-conc-tl, script, style, svg, canvas, input, textarea, select, .tn";function ih(n){const t=n.nodeValue??"";if(!/[A-Za-z0-9]/.test(t))return;const e=n.parentElement;if(!e||e.closest(bu))return;const i=qv(t);if(!i.some(r=>r.cat))return;const s=document.createDocumentFragment();for(const r of i){if(!r.cat){s.append(r.text);continue}const a=document.createElement("span");a.className=`tn tn-${r.cat}`,a.textContent=r.text,s.append(a)}n.replaceWith(s)}function sh(n){if(n.nodeType===Node.TEXT_NODE){ih(n);return}if(!(n instanceof Element)||n.closest(bu))return;const t=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(let i=t.nextNode();i;i=t.nextNode())e.push(i);e.forEach(ih)}function Yv(n){const t=document.documentElement.style;for(const[s,r]of Object.entries(Vv))t.setProperty(`--tn-${s}`,r);sh(n);const e=new Set;let i=0;new MutationObserver(s=>{for(const r of s)r.addedNodes.forEach(a=>e.add(a));i||!e.size||(i=requestAnimationFrame(()=>{i=0;const r=[...e];e.clear();for(const a of r)a.isConnected&&sh(a)}))}).observe(n,{childList:!0,subtree:!0})}const jv=1;function Kv(n,t){const e={},i={};for(const s of n)e[s]=t(s),i[s]=!0;return{looks:e,visible:i,sgrScale:jv}}function rh(n,t,e){const i=n.map(([o,l])=>o.length+l.length),s=Math.max(1,...i),r=Math.max(0,e-t);return{sizes:i.map(o=>t+r*Math.sqrt(o)/Math.sqrt(s)),degree:i,maxDegree:s}}function Zv(n){return[...n].sort((t,e)=>t[1]-e[1]||t[0]-e[0])}function Jv(n,t){let e=0,i=n.length;for(;e<i;){const s=e+i>>1;n[s][1]<t?e=s+1:i=s}return e}function Qv(n){const t=[];return n.forEach((e,i)=>{i>0&&e.slice(0,4)!==n[i-1].slice(0,4)&&t.push(i)}),t.push(n.length),t}function tx(n,t){return n.find(e=>e>t)??n[n.length-1]}function ex(n,t,e,i){return Math.max(0,Math.min(t,Math.floor(n+Math.max(0,e)/i*t)))}function nx(n,t,e,i,s=12,r=!1){const a=e+s,o=i-s;return!r&&n>=a&&t<=o?0:(n+t)/2-(a+o)/2}function ix(n,t,e,i){const[s,r,a]=t[i],o=(h,d)=>n[d].localeCompare(n[h])||d-h,l=[];for(const[h,d]of a){const u=(e[d]??"").split(" · ").filter(f=>f!=="same day").join(" · ");u&&l.push({j:h,note:u})}const c=[];return n.forEach((h,d)=>{d!==i&&h===n[i]&&c.push(d)}),{docket:[...s].sort(o),group:[...r].sort(o),shared:l,sameDay:c}}const En={d2c:"#6fd3ff",launch:"#ff9a5c",intl:"#b59cff",transfer:"#ffd36a",ghzmid:"#5fe0a8",debris:"#c9c3a8",unknown:"#6e6e74"},ah={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International coordination",transfer:"Third-party transfers",ghzmid:"12 GHz & mid-band spectrum",debris:"Orbital debris",unknown:"Unknown"},oh="#cfc9bb",sx="#050506",rx=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],lh=22,ch=6,ax=12e3,ox=900,lx=900,cx=5,hh=[{w:1.6,a:.55},{w:1,a:.4},{w:.6,a:.22}],ao={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>'},wn=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ws=n=>{const[t,e,i]=n.split("-");return`${rx[Number(e)-1]} ${Number(i)}, ${t}`},hx=n=>`https://www.fcc.gov/ecfs/document/${encodeURIComponent(n)}/1`,uh=()=>{var n;return((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1};function ux(n,t,e){const s=Math.max(12,Math.floor((n-12)/18)),r=(n-12)/s,a=Math.max(8,Math.min(13,r-5)),o=a+15,l=34,c=Math.ceil(t/s),h=l+a/2,d=h+(c-1)*o+a/2+15;return{w:n,h:Math.ceil(d+30),dpr:e,cols:s,px:r,py:o,cell:a,x0:6+r/2,y0:h}}function dx(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function oo(n){const t=document.createElement("canvas");t.width=Math.round(n.w*n.dpr),t.height=Math.round(n.h*n.dpr);const e=t.getContext("2d");return e.scale(n.dpr,n.dpr),e.lineCap="round",[t,e]}function fx(n){for(let t=n.parentElement;t;t=t.parentElement){const e=getComputedStyle(t).overflowY;if((e==="auto"||e==="scroll")&&t.scrollHeight>t.clientHeight+2)return t}return document.scrollingElement??document.documentElement}let ys=null,na=null,tl=null,el=null,px=null;const mx=()=>px??(px=fetch(an("data/fcc-concordance.json")).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))));function gx(n){const t=/fcc\.gov\/ecfs\/document\/([^/?#]+)/i.exec(n);return t?decodeURIComponent(t[1]):null}function _x(n){return tl==null||tl.has(n)}function vx(n){el=n}function xx(){ys==null||ys.clear()}function yx(n){ys?ys.focus(n):na=n}function Eu(n,t={primary:!0}){n.innerHTML=`
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <div class="fcc-conc-tl" hidden>
      <button type="button" class="fcc-conc-play" aria-label="Play timeline">${ao.play}</button>
      <input type="range" class="fcc-conc-scrub" min="0" value="0" step="1" aria-label="Timeline: filings shown up to">
      <span class="fcc-conc-when" aria-live="polite"></span>
      <button type="button" class="fcc-conc-today">Today</button>
    </div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;const e=n.querySelector(".fcc-conc-wrap"),i=n.querySelector(".fcc-conc-canvas"),s=n.querySelector(".fcc-conc-mark"),r=n.querySelector(".fcc-conc-counts"),a=n.querySelector(".fcc-conc-readout"),o=n.querySelector(".fcc-conc-tl"),l=n.querySelector(".fcc-conc-play"),c=n.querySelector(".fcc-conc-scrub"),h=n.querySelector(".fcc-conc-when"),d=n.querySelector(".fcc-conc-today"),u=i.getContext("2d");let f=null,g=null,_=null,m=[],p=[],b=[],M=[],y=[],I=new Map,T=-1,R=1,P=0;const E=new Set;let v=0,L=!1,$=0,W=0,Z=null;const q=()=>(f==null?void 0:f.nodes.length)??0,Y=N=>{var F;return(F=t.primary?el:t.onCellTap)==null?void 0:F(N)},ht=()=>(t.primary?el:t.onCellTap)!=null;let j=null,at=null;function St(N,F,H){const rt=m[N],G=m[F],et=g,ut=dx(N*7919+F*104729),mt=new Path2D,ct=G.x-rt.x,Pt=G.y-rt.y,wt=Math.hypot(ct,Pt)||1,Xt=-Pt/wt,D=ct/wt,pt=5,K=et.h-5,it=3,vt=et.w-3,gt=Le=>Math.max(pt,Math.min(K,Le)),Ot=Le=>Math.max(it,Math.min(vt,Le));if(wt<et.px*1.2){const Le=(rt.x+G.x)/2,Zt=Math.max(pt+10,(rt.y+G.y)/2-et.cell*.55);return mt.moveTo(rt.x,rt.y),mt.bezierCurveTo(rt.x,Zt-6,Le+6,Zt-9,Le+3,Zt),mt.bezierCurveTo(Le,Zt+6,Le-7,Zt-4,Le-2,Zt-7),mt.bezierCurveTo(Le+4,Zt-11,G.x,Zt-6,G.x,G.y),{path:mt,len:wt+40}}const le=Math.min(90,10+wt*.32)*(ut()<.5?1:-1)*(.75+ut()*.5),we=Ot(rt.x+ct*.25+Xt*le),te=gt(rt.y+Pt*.25+D*le),Re=Ot(rt.x+ct*.75+Xt*le),Ve=gt(rt.y+Pt*.75+D*le),jn=Math.max(10,Math.min(48,Math.round(wt/9))),vi=1.5+ut()*2.5,Je=1+Math.min(3.2,wt/90),Pn=ut()*6.283;let pn=rt.x,mn=rt.y,bn=0;mt.moveTo(rt.x,rt.y);for(let Le=1;Le<=jn;Le++){const Zt=Le/jn,ce=1-Zt,Kn=ce*ce*ce*rt.x+3*ce*ce*Zt*we+3*ce*Zt*Zt*Re+Zt*Zt*Zt*G.x,Zn=ce*ce*ce*rt.y+3*ce*ce*Zt*te+3*ce*Zt*Zt*Ve+Zt*Zt*Zt*G.y,xi=3*ce*ce*(we-rt.x)+6*ce*Zt*(Re-we)+3*Zt*Zt*(G.x-Re),Jn=3*ce*ce*(te-rt.y)+6*ce*Zt*(Ve-te)+3*Zt*Zt*(G.y-Ve),S=Math.hypot(xi,Jn)||1,k=Math.sin(Zt*Math.PI)*Je*Math.sin(Pn+Zt*vi*6.283),V=Math.max(it,Math.min(vt,Kn-Jn/S*k)),X=Math.max(pt,Math.min(K,Zn+xi/S*k));Le===jn?mt.quadraticCurveTo(pn,mn,G.x,G.y):mt.quadraticCurveTo(pn,mn,(pn+V)/2,(mn+X)/2),bn+=Math.hypot(V-pn,X-mn),pn=V,mn=X}return{path:mt,len:bn}}function Mt(N,F){const H=N<F?`${N}-${F}`:`${F}-${N}`;let rt=I.get(H);return rt||I.set(H,rt=St(Math.min(N,F),Math.max(N,F))),rt}function Nt(N,F){const{x:H,y:rt}=m[F],G=p[F]??g.cell;N.beginPath(),N.roundRect?N.roundRect(H-G/2,rt-G/2,G,G,Math.min(3,G/4)):N.rect(H-G/2,rt-G/2,G,G)}function Jt(N,F){N.fillStyle=En[f.nodes[F].bucket]??En.unknown,Nt(N,F),N.fill()}function nt(N,[F,H,rt]){const G=f,et=G.nodes[F].bucket,ut=G.nodes[H].bucket;N.lineWidth=hh[rt].w,N.globalAlpha=hh[rt].a,N.strokeStyle=rt===2?oh:rt===1||et===ut?En[ut]:"#9a978f",N.stroke(Mt(F,H).path),N.globalAlpha=1}function ot(N){const F=f,H=g;N.font="600 8.5px ui-monospace, Menlo, monospace",b=[];let rt=-1,G=-1e9,et="";F.nodes.forEach((ut,mt)=>{const ct=ut.date.slice(0,4);if(ct===et)return;et=ct;const Pt=Math.floor(mt/H.cols),wt="’"+ct.slice(2),Xt=N.measureText(wt).width;let D=m[mt].x-H.cell/2;Pt===rt&&D<G+3&&(D=G+3),b.push({i:mt,x:D,y:m[mt].y+H.cell/2+10.5,text:wt,w:Xt}),rt=Pt,G=D+Xt})}function bt(N,F){const H=g;N.font="600 8.5px ui-monospace, Menlo, monospace",N.textBaseline="alphabetic",N.fillStyle="rgba(5,5,6,0.82)",N.fillRect(F.x-1.5,F.y-8,F.w+3,10),N.fillStyle="#a8a397",N.fillText(F.text,F.x,F.y),N.fillRect(m[F.i].x-H.cell/2,m[F.i].y+H.cell/2+1.5,1,2.5)}function _t(){const N=f,[F,H]=oo(g);ot(H);for(const rt of[2,1,0])for(const G of N.loops)G[2]===rt&&nt(H,G);N.nodes.forEach((rt,G)=>Jt(H,G));for(const rt of b)bt(H,rt);_=F}function Et(){const[N,F]=oo(g),[H,rt]=oo(g);Z={loops:N,lctx:F,cells:H,cctx:rt,k:0,l:0}}function kt(N){(!Z||N<Z.k)&&Et();const F=Z,H=Jv(M,N);for(;F.l<H;F.l++)nt(F.lctx,M[F.l]);for(const rt of b)rt.i>=F.k&&rt.i<N&&bt(F.cctx,rt);for(;F.k<N;F.k++)Jt(F.cctx,F.k)}function Ft(N){const[F,H,rt]=f.links[N];return[...rt.map(([G])=>({kind:2,j:G})),...H.map(G=>({kind:1,j:G})),...F.map(G=>({kind:0,j:G}))]}function oe(){const N=performance.now();Qt();const F=performance.now()-N;i.dataset.drawMs=F.toFixed(2),L&&(i.dataset.playMaxMs=Math.max(Number(i.dataset.playMaxMs??0),F).toFixed(2))}function Qt(){if(!f||!g||!_)return;const N=g;if(u.setTransform(N.dpr,0,0,N.dpr,0,0),u.globalAlpha=1,u.fillStyle=sx,u.fillRect(0,0,N.w,N.h),v<q()){if(kt(v),u.drawImage(Z.loops,0,0,N.w,N.h),u.drawImage(Z.cells,0,0,N.w,N.h),v>0){const{x:ut,y:mt}=m[v-1],ct=N.cell+5;u.strokeStyle="rgba(231,228,220,0.55)",u.lineWidth=1,u.beginPath(),u.roundRect?u.roundRect(ut-ct/2,mt-ct/2,ct,ct,4):u.rect(ut-ct/2,mt-ct/2,ct,ct),u.stroke()}return}if(u.drawImage(_,0,0,N.w,N.h),T<0)return;u.fillStyle="rgba(5,5,6,0.8)",u.fillRect(0,0,N.w,N.h);const F=Ft(T),H=En[f.nodes[T].bucket]??En.unknown;u.lineCap="round";for(const{kind:ut,j:mt}of F){const ct=Mt(T,mt);u.globalAlpha=ut===2?.45:.92,u.strokeStyle=ut===2?oh:ut===0?"#ffffff":H,u.lineWidth=ut===0?2:ut===1?1.4:.9,R<1&&u.setLineDash([ct.len*R,ct.len+50]),u.stroke(ct.path)}u.setLineDash([]),u.globalAlpha=1;for(const{j:ut}of F)Jt(u,ut);Jt(u,T),u.strokeStyle="#ffffff",u.lineWidth=2;const{x:rt,y:G}=m[T],et=Math.max(p[T],7)+6;u.beginPath(),u.roundRect?u.roundRect(rt-et/2,G-et/2,et,et,4):u.rect(rt-et/2,G-et/2,et,et),u.stroke()}function me(){if(!f)return;const N=Math.floor(e.clientWidth),F=Math.min(3,window.devicePixelRatio||1);if(N<120||g&&g.w===N&&g.dpr===F)return;g=ux(N,f.nodes.length,F),m=f.nodes.map((rt,G)=>({x:g.x0+G%g.cols*g.px,y:g.y0+Math.floor(G/g.cols)*g.py})),p=rh(f.links,cx,g.cell).sizes,I=new Map,i.width=Math.round(g.w*F),i.height=Math.round(g.h*F),i.style.width=`${g.w}px`,i.style.height=`${g.h}px`;const H=performance.now();_t(),i.dataset.layerMs=(performance.now()-H).toFixed(1),Z=null,oe(),T>=0&&Ee(T)}function O(N,F){const H=g,rt=q(),G=Math.round((N-H.x0)/H.px),et=Math.round((F-H.y0)/H.py);let ut=-1,mt=lh*lh;for(let ct=et-1;ct<=et+1;ct++)for(let Pt=G-1;Pt<=G+1;Pt++){if(ct<0||Pt<0||Pt>=H.cols)continue;const wt=ct*H.cols+Pt;if(wt>=rt||wt>=v)continue;const Xt=(m[wt].x-N)**2+(m[wt].y-F)**2;Xt<mt&&(mt=Xt,ut=wt)}return ut}function Ee(N){s.style.left=`${m[N].x-22}px`,s.style.top=`${m[N].y-22}px`}function jt(N,F){Ee(N);const H=fx(n),rt=H===document.scrollingElement||H===document.documentElement;let G=F;for(let et=0;et<3;et++){const ut=s.getBoundingClientRect(),mt=rt?0:H.getBoundingClientRect().top,ct=rt?window.innerHeight:H.getBoundingClientRect().bottom,Pt=a.hidden?null:a.getBoundingClientRect(),wt=Pt&&Pt.top<ct?Math.max(mt+60,Pt.top):ct,Xt=nx(ut.top+8,ut.bottom-8,mt,wt,12,G);if(Math.abs(Xt)<4)break;const D=H.scrollTop;if(H.scrollTop+=Xt,H.scrollTop===D)break;G=!0}}function Vt(N,F){const H=f.nodes[N];return`<li><button type="button" class="fcc-conc-item" data-i="${N}"><span class="fcc-conc-dot" style="background:${En[H.bucket]??En.unknown}"></span><span class="fcc-date">${wn(Ws(H.date))}</span> <span class="fcc-conc-t">${wn(H.title)}</span>${F?`<span class="fcc-conc-why">${wn(F)}</span>`:""}</button></li>`}function Tt(N,F,H,rt){const G=E.has(N),et=G?H:H.slice(0,ch);return`<section class="fcc-conc-sec k${N}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${N}"></span><b>${wn(F)}</b><span class="fcc-count">${H.length}</span></div>
      ${H.length?`<ol class="fcc-conc-list">${et.map(ut=>Vt(ut.j,ut.note)).join("")}</ol>`:`<p class="fcc-note">${wn(rt)}</p>`}
      ${H.length>ch?`<button type="button" class="fcc-conc-more" data-k="${N}">${G?"Show fewer":`Show all ${H.length}`}</button>`:""}
    </section>`}function Kt(){if(T<0){a.hidden=!0,a.innerHTML="";return}const N=f,F=N.nodes[T],H=ix(N.nodes.map(et=>et.date),N.links,N.reasons,T),rt=F.dockets[0]??"no docket",G=new Set([...H.docket,...H.group,...H.shared.map(et=>et.j),...H.sameDay]).size;a.hidden=!1,a.innerHTML=`
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${En[F.bucket]??En.unknown}"></span>
        <span class="fcc-date">${wn(Ws(F.date))}</span>
        <span class="fcc-count fcc-conc-total">${G} related</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${wn(F.title)}</div>
      <div class="fcc-note">Docket${F.dockets.length===1?"":"s"}: ${F.dockets.length?wn(F.dockets.join(", ")):"none"} · Group: ${wn(ah[F.bucket]??F.bucket)}</div>
      <a class="fcc-conc-link" href="${wn(hx(F.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${Tt(0,`Same docket chain · ${rt}`,H.docket.map(et=>({j:et})),"No other filing has this primary docket.")}
      ${Tt(1,`Same group · ${ah[F.bucket]??F.bucket}`,H.group.map(et=>({j:et})),F.bucket==="unknown"?"Unknown is not a group, so it has no group links.":"No other filing in this group outside its docket.")}
      ${Tt(2,"Shared secondary docket, band or topic",H.shared,"No shared secondary docket, band or topic.")}
      ${Tt(3,`Same day · ${Ws(F.date)}`,H.sameDay.map(et=>({j:et})),"No other filing on this day.")}`}const Dt=()=>n.closest(".conc-focus")!=null;function A(N,F=!1){if(T=N,Kt(),cancelAnimationFrame(P),N<0){R=1,oe();return}if(Dt()?(Ee(N),F&&s.scrollIntoView({block:"nearest"})):jt(N,F),uh()){R=1,oe();return}const H=performance.now(),rt=G=>{R=Math.min(1,(G-H)/320),oe(),R<1&&(P=requestAnimationFrame(rt))};R=0,P=requestAnimationFrame(rt)}function x(){const N=q();c.max=String(N),c.value=String(v),l.innerHTML=L?ao.pause:ao.play,l.setAttribute("aria-label",L?"Pause timeline":"Play timeline"),l.classList.toggle("on",L),d.disabled=v>=N&&!L,h.textContent=v>=N?`All ${N} · to ${Ws(f.nodes[N-1].date)}`:v===0?"Start":`${v} · ${Ws(f.nodes[v-1].date)}`}function z(){L=!1,cancelAnimationFrame($),clearTimeout(W)}function tt(N){v=Math.max(0,Math.min(q(),N)),v<q()&&T>=0&&(T=-1,Kt()),oe(),x()}function lt(){if(!f)return;v>=q()&&tt(0),L=!0,i.dataset.playMaxMs="0",x();const N=()=>{W=window.setTimeout(()=>{L&&(tt(0),lt())},lx)};if(uh()){const G=()=>{if(tt(tx(y,v)),v>=q()){N();return}W=window.setTimeout(G,ox)};W=window.setTimeout(G,0);return}const F=v,H=performance.now(),rt=G=>{if(!L)return;const et=ex(F,q(),G-H,ax*((q()-F)/q()));if(et!==v&&tt(et),v>=q()){N();return}$=requestAnimationFrame(rt)};$=requestAnimationFrame(rt)}l.addEventListener("click",()=>{L?(z(),x()):lt()}),c.addEventListener("input",()=>{z(),tt(Number(c.value))}),d.addEventListener("click",()=>{z(),tt(q())}),i.addEventListener("click",N=>{if(!f||!g)return;const F=i.getBoundingClientRect(),H=O((N.clientX-F.left)*g.w/F.width,(N.clientY-F.top)*g.h/F.height);if(v<q()){if(H<0)return;z(),tt(q())}if(H<0){Dt()||(E.clear(),A(-1));return}if(H===T&&!Dt()&&!ht()){E.clear(),A(-1);return}Y(f.nodes[H].id),H!==T&&(E.clear(),A(H))}),a.addEventListener("click",N=>{const F=N.target.closest("button");if(F){if(F.classList.contains("fcc-conc-close")){E.clear(),A(-1);return}if(F.classList.contains("fcc-conc-more")){const H=Number(F.dataset.k);E.has(H)?E.delete(H):E.add(H),Kt();return}F.dataset.i&&(E.clear(),A(Number(F.dataset.i),!0))}});const Q={focus(N){j&&j(N)||(at=N)},clear(){E.clear(),T>=0&&A(-1)},pause(){L&&(z(),f&&x())}};return t.primary&&(ys=Q,na&&(at=na,na=null)),mx().then(N=>{var rt,G;f=N,v=N.nodes.length,M=Zv(N.loops),y=Qv(N.nodes.map(et=>et.date));const F=N.counts,{maxDegree:H}=rh(N.links,0,1);if(r.innerHTML=`${F.nodes} filings · ${F.pruned.total} loops drawn (${F.pruned.sameDocket} same docket, ${F.pruned.sameGroup} same group, ${F.pruned.loose} loose) out of ${F.unpruned.total.toLocaleString()} links.
        <span class="fcc-conc-size">Cell size: <i class="s0"></i><i class="s1"></i><i class="s2"></i> 0 to ${H} same-docket and same-group links (square-root scale).</span>`,o.hidden=!1,x(),new ResizeObserver(()=>me()).observe(e),(G=(rt=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener)==null||G.call(rt,"change",()=>me()),me(),tl=new Set(N.nodes.map(et=>et.id)),j=et=>{const ut=N.nodes.findIndex(mt=>mt.id===et);return ut<0?!1:(z(),v<q()&&tt(q()),E.clear(),A(ut),!0)},at){const et=at;at=null,requestAnimationFrame(()=>j==null?void 0:j(et))}}).catch(()=>{var N;(N=n.querySelector(".fcc-conc-wrap"))==null||N.remove(),o.remove(),r.textContent="Concordance data unavailable in this build."}),Q}const wu=`<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;function ai(n){return`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${wu}${n}</svg>`}function qr(n){return`<text x="13" y="24.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.2" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${n}</text>`}const nl={leo53:ai(qr("53")),leo43:ai(qr("43")),vleo:ai(qr("V")),newest:ai(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${qr("NEW")}`),dtc:ai('<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>'),polar:ai('<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>'),raising:ai('<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>'),deorbit:ai('<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>'),gateway:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
    <path d="M9.6 8.2a4.6 4.6 0 0 1 6.8 0"/>
    <path d="M11.1 6.4a2.7 2.7 0 0 1 3.8 0"/>
  </svg>`,planned:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 1.6">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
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
  </svg>`},Mx=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${wu}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${ze.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${ze.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${ze.leo43}" stroke="none"/>
</svg>`,Sx=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`,bx=`<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`,Ex=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`,wx=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`,Tx=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8.1 7.2a7.35 7.35 0 1 1-1.55 5.55"/>
  <path d="M8.1 3.4v4.5H3.6"/>
</svg>`,Ax={newest:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, picked by international designator. A fresh batch is released low as a tight train, then spreads out along its plane as each satellite climbs to its working shell. Recent batches have gone to 53°, 70°, sun-synchronous and a new ~30° plane.",polar:"Starlink planes near 70° inclination and sun-synchronous orbits, which cross close to the poles. They cover the far north and south that the 53° and 43° shells never reach, which is what high-latitude dishes, ships and aircraft rely on. Same user beams, gateway links and laser links as the rest of the fleet.",leo53:"The original and largest Starlink shell family, at 53° and 53.2° inclination, drawn here as the thick ~450–570 km band. A dish in the U.S. or Europe is usually served by one of these. Each satellite beams to user dishes, relays over laser links to its neighbours, and lands traffic at a ground gateway when one is in view.",leo43:"Gen2 Starlink satellites on flatter ~43° paths around ~550 km. A lower inclination keeps them over the tropics and warmer mid-latitudes for more of each orbit, adding capacity where people live. Same radios and laser links as the 53° fleet.",vleo:"Working satellites flying very low, about 315–400 km at 43° and 53°, including Direct to Cell. Flying lower shortens the signal path and tightens the beam on the ground, and thicker air there pulls any satellite that fails down out of orbit far sooner. Public catalogs don’t label generation, so this layer is chosen by altitude.",dtc:"Starlink satellites that carry a phone-band payload as well as broadband, acting as cell towers in space for ordinary LTE phones in dead zones. In the U.S. the partner is T-Mobile (T-Satellite) on PCS G-block spectrum approved by the FCC in DA 24-1193; service began with text messaging. CelesTrak tags these satellites [DTC]. They fly in the low ~340–360 km planes at 53° and 43°; the pink ripple is a style, not a coverage map.",raising:"New satellites still climbing. Starlink deploys each batch below its working shell and the satellites raise their own orbits with on-board electric (Hall-effect) thrusters, a climb that takes weeks to months. A low release also means a satellite that fails a checkout falls back to Earth quickly. Shown, but skipped as serving satellites and laser hops.",deorbit:"Objects below ~315 km, coming down. At the end of a satellite’s life SpaceX lowers it with its own thrusters so the atmosphere takes it; Starlink satellites are designed to burn up completely on re-entry. Failed satellites at these heights decay on their own. Shown for completeness and left out of routing.",gateway:"Live ground stations: large Ka- and E-band dishes that hand satellite traffic into fiber and the internet, from public FCC and community lists. In this app the gold dish path exits through one of these. Laser links let traffic cross oceans and remote areas between gateways. Live load is not public.",planned:"Gateway sites that are filed, reported or under construction, not confirmed live. Drawn dimmer for siting context and never used as the dish path’s exit.",feeder:"A modeled gateway uplink: each live gateway locks to one satellite overhead, preferring the highest one above a 25° elevation mask. It shows where traffic plausibly lands on Earth, not a live map of any session.",orbit:"About 96 minutes of the selected or dish-locked satellite’s path, roughly one trip around Earth. Built from public SGP4 elements; Earth turns underneath during that time, so the trail does not close on itself.",earth:"The night Earth with city lights and its atmosphere. Turning it off leaves satellites and coastlines hanging in empty sky.",coast:"Glowing outlines of the continents on the night globe: map-style coastlines, not political borders.",shells:"Soft rings, one per Gen2 shell the FCC authorized in DA 26-36 (Space Bureau, January 2026), each drawn at its altitude and tilt. Reference only, not satellites. The bands: "+Ea.map(n=>`${n.altKm} km at ${n.incDeg}°${n.note?` (${n.note})`:""}`).join("; ")+".",galaxy:"The Milky Way band along the galactic equator in the Gaia star map, with Sagittarius A*, the supermassive black hole at the centre of our galaxy, drawn as a lensed ring."};function Cx(){const n=t=>`<button type="button" class="ui-pick" data-pick="${t}" aria-label="${Ai[t]}" style="color:${ze[t]}">${nl[t]}</button>`;return`
    <nav class="ui-stack" id="ui-stack" aria-label="Equipment stack reference">
      <div class="ui-stack-fleet">${ps.map(n).join("")}</div>
      <div class="ui-stack-globe">${ms.map(n).join("")}</div>
    </nav>
    <article class="ui-pick-desc" id="ui-pick-desc" aria-live="polite"></article>
  `}const Rx=`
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
`,Lx=1,Px=1,Bn=0,qs=2.25,Tu="meshweave.layerLook.v1",Dx=["globalweave.layerLook.v1","orbitweave.layerLook.v1"];function us(n){return Math.max(Bn,Math.min(qs,n))}function ds(n){return(n%360+360)%360}function Ys(n){return Math.max(0,Math.min(1,n))}function il(n){return{lum:Lx,hue:hs(ze[n]),opacity:Px}}function Ix(){const n=Object.fromEntries(un.map(t=>[t,il(t)]));try{const t=[Tu,...Dx].map(i=>localStorage.getItem(i)).find(i=>i),e=JSON.parse(t||"");if(e&&typeof e=="object")for(const i of un){const s=e[i];if(!s||typeof s!="object")continue;const r=Number(s.lum),a=Number(s.hue),o=Number(s.opacity);Number.isFinite(r)&&(n[i].lum=us(r)),Number.isFinite(a)&&(n[i].hue=ds(a)),Number.isFinite(o)&&(n[i].opacity=Ys(o))}}catch{}return n}function dh(n){try{localStorage.setItem(Tu,JSON.stringify(n))}catch{}}function Ux(n,t,e,i,s,r,a,o,l,c,h,d=()=>{}){var Ht,Rt,ie,pe,ge,Oe;n.innerHTML=`
    <div class="chrome">
      <div class="toolbar">
        <a class="tool home-star" href="/"><span class="home-v">V</span></a>
        <button type="button" class="tool ui-btn" id="ui-toggle" aria-expanded="false" aria-controls="ui-sheet" title="Ui — gestures and controls">
          <span class="tool-letters" aria-hidden="true">Ui</span><span class="sr">Ui</span>
        </button>
        <button type="button" class="tool starlink-btn" id="starlink-toggle" aria-expanded="false" aria-controls="starlink-sheet" title="Starlink — capacity, shells and FCC filings">
          <span class="tool-letters" aria-hidden="true">S</span><span class="sr">Starlink</span>
        </button>
        <button type="button" class="tool conc-btn" id="conc-toggle" aria-expanded="false" aria-controls="conc-sheet" title="Concordance of FCC filings">
          <span class="tool-letters" aria-hidden="true">C</span><span class="sr">Concordance</span>
        </button>
        <button type="button" class="tool dish-btn" id="dish-toggle" aria-pressed="false" title="Location — this dish">
          ${Sx}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${Mx}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${bx}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — share the globe image or save it to Photos">
          ${Ex}<span class="sr">Capture</span>
        </button>
      </div>
      <section class="data-sheet" id="conc-sheet" aria-label="Concordance of FCC filings">
        <article class="info-body">
          <button type="button" class="conc-back" aria-label="Back to the full concordance">‹ Concordance</button>
          <div class="fcc-conc" id="conc-only"></div>
        </article>
      </section>
      <section class="data-sheet" id="starlink-sheet">
        <article class="info-body">
          <button type="button" class="conc-back" aria-label="Back to the full Starlink page">‹ Starlink</button>
          <p class="brand">Starlink</p>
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
            ${yu.map(w=>{const C=w.areaM2==null?"not published":`est. ${xu(w.areaM2).map(J=>J.toFixed(0)).join("–")} kW`;return`<tr><td>${w.name}</td><td>${w.arrays}${w.areaM2!=null?` · ${w.areaM2} m²`:""}<br><small>${w.areaNote}</small></td><td>${C}</td><td>${w.comms}</td></tr>`}).join("")}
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
          
        </article>
      </section>
      <section class="data-sheet" id="ui-sheet">
        <div class="ui-scroll" id="ui-scroll">
          <article class="info-body ui-guide">
          <p class="brand">MeshWeave</p>
          <p>
            Live positions of every published Starlink spacecraft on a black Earth,
            propagated with SGP4 from public orbital data. Version 1.0.
          </p>
          <h2>Sky</h2>
          <p>
            Positions come first from SpaceX’s own data: <a href="https://celestrak.org/" target="_blank" rel="noreferrer">CelesTrak</a> Supplemental GP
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
            and turns with sidereal time. Visualizations by Ernie Wright (USRA).
            Gaia DR2: ESA/Gaia/DPAC.
            Constellation figures based on those developed for the IAU by Alan MacRobert
            of Sky and Telescope magazine (Roger Sinnott and Rick Fienberg).
          </p>
          <h2>Ground</h2>
          <p>
            Gateway markers come from
            <a href="https://huggingface.co/datasets/juliensimon/starlink-ground-stations" target="_blank" rel="noreferrer">juliensimon/starlink-ground-stations</a>
            (Hugging Face, 2026, CC-BY-4.0): 250 operational, 53 planned. That dataset is compiled from
            FCC IBFS earth-station filings, the community list at
            <a href="https://starlinkinsider.com/starlink-gateway-locations/" target="_blank" rel="noreferrer">Starlink Insider</a>, and OpenStreetMap Nominatim.
          </p>
          <h2>This dish</h2>
          <p>
            On the iPhone and iPad app, join Starlink Wi-Fi so this device can reach the
            user terminal at 192.168.100.1. The app then reads GPS and look angle
            (azimuth and elevation) on the LAN only. That look vector is drawn as beams
            from the dish into space and matched to the nearest cataloged spacecraft.
            The display holds the active satellite and the previous one (make-before-break);
            a third beam can flash briefly at handover. The gold path is a modeled route,
            kept on the active bird: from the dish to that serving satellite, through laser
            hops between neighbours in the same orbital plane, to a satellite locked to a
            gateway. It uses its own in-plane chain, not the lit links of the mesh drawn on
            the globe. Consumer firmware does not publish the live hop chain or a satellite
            ID, so the lock is geometric and the hops are modeled.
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
            Starlink does not publish live laser traffic, so this is not a live view of SpaceX
            routing. It is an accurate picture of the laser mesh as this app models it at any
            moment. Only working birds in the polar/SSO, 53°, 43° and VLEO shells are linked;
            raising and deorbit birds never are. Each bird links to its nearest neighbours in its
            own shell, shortest first, with at most three lasers per bird, and about every
            hundredth bird also reaches the nearest bird in the shell just above or below it.
            Links that would pass through Earth are dropped, and links wholly behind the globe
            are not drawn. The mesh is rebuilt every few seconds as the birds move, and each link
            is lit or left idle by a steady random roll that holds for about 45 seconds; short
            links, the main shells and higher-capacity classes are lit more often, so the web
            never saturates. A link takes its colours from the shells at its two ends and its
            brightness from their luminosity and opacity, and turning a shell off removes its
            links. With Scintillate off, every lit link carries one bright pulse running end to
            end with a glint at each satellite, and shell-to-shell links are drawn dimmer. Seen
            together the pulses look like packets hopping from bird to bird, but each link's
            pulse keeps its own timing and does not hand anything on to the next link. With
            Scintillate on, the links and satellites also flicker. Reduce Motion stills the
            pulses.
          </p>
          <h2>Error</h2>
          <p>
            SGP4 is an approximation. Maneuvers, drag, and stale elements show up as
            kilometers of error — typically about a degree at shell altitude. Tap a
            spacecraft for name, NORAD id, and current altitude.
          </p>
            ${Rx}
          </article>
        </div>
        ${Cx()}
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
  `;const u=n.querySelector("#dock"),f=n.querySelector("#bright-panel"),g=n.querySelector("#hue-slide"),_=n.querySelector("#hue-thumb"),m=n.querySelector("#opacity-slide"),p=n.querySelector("#opacity-fill"),b=n.querySelector("#opacity-thumb"),M=n.querySelector("#lum-slide"),y=n.querySelector("#lum-fill"),I=n.querySelector("#lum-thumb"),T=n.querySelector("#hue-readout"),R=n.querySelector("#lum-readout"),P=n.querySelector("#opacity-readout"),E=n.querySelector("#sgr-scale"),v=n.querySelector("#sgr-scale-slide"),L=n.querySelector("#sgr-scale-fill"),$=n.querySelector("#sgr-scale-thumb"),W=n.querySelector("#clock");let Z="";const q=Ix();let Y=null;const ht=Object.fromEntries(un.map(w=>[w,!0])),j=()=>un.some(w=>ht[w]),at=n.querySelector("#tray"),St=n.querySelector("#copy-pane"),Mt=n.querySelector("#layer-info"),Nt=n.querySelector("#layer-hold"),Jt=n.querySelector("#dock-tiles"),nt=n.querySelector("#dock-globe"),ot=n.querySelector(".chrome"),bt=n.querySelector(".toolbar"),_t=n.querySelector("#floor"),Et=n.querySelector("#starlink-sheet");Yv(Et.querySelector(".info-body"));const kt=n.querySelector("#starlink-toggle"),Ft=n.querySelector("#conc-sheet"),oe=n.querySelector("#conc-toggle"),Qt=()=>{Ft.classList.contains("conc-focus")||(Ft.classList.add("conc-focus"),Ft.scrollTop=0)},me=Eu(n.querySelector("#conc-only"),{onCellTap:()=>Qt()}),O=n.querySelector("#ui-sheet"),Ee=n.querySelector("#ui-toggle"),jt=n.querySelector("#capture-toggle"),Vt=n.querySelector("#net-toggle"),Tt=()=>{var se;if(!ot.isConnected)return;const w=ot.getBoundingClientRect(),C=Ee.getBoundingClientRect(),J=bt.getBoundingClientRect(),st=_t.getBoundingClientRect();C.width&&ot.style.setProperty("--pane-w",`${Math.round(C.right+10)}px`),J.height&&ot.style.setProperty("--pane-top",`${Math.round(J.bottom-w.top+8)}px`),st.height&&ot.style.setProperty("--pane-bottom",`${Math.round(w.bottom-st.top+6)}px`);const Lt=jt.getBoundingClientRect();if(Lt.width){const re=Lt.bottom-w.top+8,Te=(st.height?st.top:w.bottom)-w.top-8;ot.style.setProperty("--hold-top",`${Math.round(re)}px`),ot.style.setProperty("--hold-avail",`${Math.max(90,Math.round(Te-re))}px`);const It=Nt.getBoundingClientRect().width||Lt.width;let _e=Lt.left+Lt.width/2;const De=u.getBoundingClientRect(),Se=((se=u.querySelector(".dock-icons"))==null?void 0:se.getBoundingClientRect().width)??0,en=u.classList.contains("expanded")||f.classList.contains("open"),Yt=Se?De.right-(en?2:1)*Se:De.left;De.width&&_e+It/2>Yt-6&&(_e=Yt-6-It/2),ot.style.setProperty("--hold-x",`${Math.round(_e-w.left)}px`)}};u.addEventListener("transitionend",()=>{Nt.classList.contains("open")&&Tt()}),window.addEventListener("resize",Tt),window.addEventListener("orientationchange",()=>window.setTimeout(Tt,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>Tt()).observe(ot);const Kt=n.querySelector("#hold-card"),Dt=500;let A=0,x=!1,z={x:0,y:0};const tt=()=>{Kt.classList.remove("open"),Kt.textContent=""},lt=w=>{Kt.textContent=w.getAttribute("title")??"",Kt.style.setProperty("--look",getComputedStyle(w).color||"var(--gold)"),Kt.classList.add("open");const C=w.getBoundingClientRect(),J=ot.getBoundingClientRect(),st=Kt.getBoundingClientRect(),Lt=8;let se,re;C.top<J.top+120?(se=C.left+C.width/2-st.width/2,re=C.bottom+6):(se=C.left+C.width/2>window.innerWidth/2?C.left-st.width-8:C.right+8,re=C.top+C.height/2-st.height/2),se=Math.max(J.left+Lt,Math.min(se,J.right-st.width-Lt)),re=Math.max(J.top+Lt,Math.min(re,J.bottom-st.height-Lt)),Kt.style.left=`${Math.round(se-J.left)}px`,Kt.style.top=`${Math.round(re-J.top)}px`},Q=()=>{window.clearTimeout(A),A=0};ot.addEventListener("pointerdown",w=>{tt(),x=!1,Q();const C=w.target.closest("button[title], a[title], .hold-split[title]");!C||!ot.contains(C)||!C.getAttribute("title")||(z={x:w.clientX,y:w.clientY},A=window.setTimeout(()=>{A=0,x=!0,lt(C)},Dt))}),ot.addEventListener("pointermove",w=>{A&&Math.hypot(w.clientX-z.x,w.clientY-z.y)>10&&Q()}),ot.addEventListener("pointerup",Q),ot.addEventListener("pointercancel",Q),ot.addEventListener("contextmenu",w=>{w.target.closest("button, a, .hold-split")&&w.preventDefault()}),ot.addEventListener("click",w=>{x&&(x=!1,w.stopPropagation(),w.preventDefault())},!0),document.addEventListener("pointerdown",w=>{ot.contains(w.target)||tt()});const N=()=>{const w=Mt.classList.contains("open");St.classList.toggle("open",w),Nt.classList.toggle("open",w),w&&Tt()},F=()=>{n.classList.toggle("sheet-open",Et.classList.contains("open")||Ft.classList.contains("open")||O.classList.contains("open"))},H=()=>{Et.classList.contains("conc-focus")&&(Et.classList.remove("conc-focus"),xx())},rt=()=>{Ft.classList.contains("conc-focus")&&(Ft.classList.remove("conc-focus"),me.clear())},G=()=>{rt(),me.pause(),Ft.classList.remove("open"),oe.classList.remove("on"),oe.setAttribute("aria-expanded","false")},et=()=>{H(),Et.classList.remove("open"),kt.classList.remove("on"),kt.setAttribute("aria-expanded","false"),G(),F()},ut=()=>{O.classList.remove("open"),Ee.classList.remove("on"),Ee.setAttribute("aria-expanded","false"),F()},mt=w=>io(ze[w],q[w].hue,q[w].lum),ct=w=>{const C=n.querySelector(`.dock .layer[data-layer="${w}"]`);C&&(C.style.color=mt(w))},Pt=w=>{const C=mt(w);if(ct(w),Y===w){f.style.setProperty("--bright",C),f.style.setProperty("--look-base",io(ze[w],q[w].hue,1)),Mt.style.setProperty("--look",C),Nt.style.setProperty("--look",C);const J=Nt.querySelector(".sheet-mark");J&&(J.style.color=C)}for(const J of n.querySelectorAll(`.inspect-card[data-layer="${w}"]`))J.style.color=C},wt=w=>{const C=ds(w)/360;_.style.bottom=`${C*100}%`;const J=Math.round(ds(w));g.setAttribute("aria-valuenow",String(J)),g.setAttribute("aria-valuetext",`${J} degrees`),T.textContent=`${J}°`},Xt=w=>{const C=(us(w)-Bn)/(qs-Bn);y.style.height=`${C*100}%`,I.style.bottom=`${C*100}%`,M.setAttribute("aria-valuenow",String(Math.round(C*100)));const J=Math.round(us(w)*100);M.setAttribute("aria-valuetext",`${J} percent luminosity`),M.style.setProperty("--glow",C.toFixed(3)),R.textContent=`${J}%`},D=w=>{const C=Ys(w);p.style.height=`${C*100}%`,b.style.bottom=`${C*100}%`,m.setAttribute("aria-valuenow",String(Math.round(C*100))),m.setAttribute("aria-valuetext",`${Math.round(C*100)} percent opacity`),P.textContent=`${Math.round(C*100)}%`},pt=w=>{const C=Math.max(0,Math.min(1,w));L.style.height=`${C*100}%`,$.style.bottom=`${C*100}%`,v.setAttribute("aria-valuenow",String(Math.round(C*100)))},K=w=>{E.classList.toggle("open",w),u.classList.toggle("sgr-locked",w)},it=w=>{var J,st;const C=Nt.querySelector(".sheet-mark");C&&(C.classList.toggle("is-on",w),C.classList.toggle("is-off",!w),(J=C.querySelector(".half-on"))==null||J.setAttribute("aria-pressed",String(w)),(st=C.querySelector(".half-off"))==null||st.setAttribute("aria-pressed",String(!w)))},vt=(w,C,J)=>{q[w].opacity=Ys(C),c(w,q[w].opacity),Pt(w),Y===w&&D(q[w].opacity)},gt=(w,C,J)=>{q[w].lum=us(C),s(w,q[w].lum),Pt(w),Y===w&&Xt(q[w].lum)},Ot=(w,C,J)=>{q[w].hue=ds(C),r(w,q[w].hue),Pt(w),Y===w&&wt(q[w].hue)},le=()=>{(Y==="galaxy"||Mt.dataset.layer==="galaxy")&&l(),Mt.classList.remove("open"),Mt.innerHTML="",Mt.dataset.layer="",Nt.innerHTML="";for(const w of n.querySelectorAll(".dock .layer[data-layer]"))w.classList.remove("picked");tt(),f.classList.remove("open"),u.classList.remove("expanded"),K(!1),Y=null,N()},we=()=>{at.classList.remove("dismissing"),at.style.transition="",at.style.transform="",at.style.opacity=""},te=()=>{we(),at.classList.add("open"),n.classList.add("tray-open"),Vt.setAttribute("aria-expanded","true")},Re=()=>{we(),at.classList.remove("open"),n.classList.remove("tray-open"),Vt.setAttribute("aria-expanded","false"),le()},Ve=()=>{if(!at.classList.contains("open")||at.classList.contains("dismissing"))return;at.classList.add("dismissing");const w=Math.max(at.getBoundingClientRect().height,280);at.style.transition="transform 0.34s ease-in, opacity 0.34s ease-in",at.style.transform=`translateY(${-w}px)`,at.style.opacity="0";let C=!1;const J=()=>{C||(C=!0,at.removeEventListener("transitionend",J),Re())};at.addEventListener("transitionend",J),window.setTimeout(J,420)},jn=w=>{var Te,It,_e,De,Se,en;const C=hv[w];et(),ut(),te();for(const Yt of n.querySelectorAll(".dock .layer[data-layer]"))Yt.classList.toggle("picked",Yt.dataset.layer===w);Mt.dataset.layer=w,Mt.classList.add("open"),Y=w,f.classList.add("open"),u.classList.add("expanded"),K(w==="galaxy"),w==="galaxy"?(pt(1),h(1),(It=(Te=n.querySelector('.layer[data-layer="galaxy"]'))==null?void 0:Te.closest(".chip"))==null||It.scrollIntoView({block:"nearest"})):l();const J=q[w],st=mt(w);f.style.setProperty("--bright",st),f.style.setProperty("--look-base",io(ze[w],J.hue,1));{const Yt=il(w);f.style.setProperty("--factory-hue",(ds(Yt.hue)/360).toFixed(4)),f.style.setProperty("--factory-lum",((us(Yt.lum)-Bn)/(qs-Bn)).toFixed(4)),f.style.setProperty("--factory-opacity",Ys(Yt.opacity).toFixed(4))}Mt.style.setProperty("--look",st),Nt.style.setProperty("--look",st),wt(J.hue),D(J.opacity),Xt(J.lum);const Lt=ht[w],se=(Yt,ln,Qn,ku,Ou,Bu="")=>`
        <div class="sheet-btn hold-split ${Yt}"${Bu} title="${Qn}">
          ${ln}
          <button type="button" class="half half-off" aria-label="${ku}"></button>
          <button type="button" class="half half-on" aria-label="${Ou}"></button>
        </div>`;Nt.innerHTML=se("sheet-mark",nl[w],Ai[w],`${Ai[w]} off`,`${Ai[w]} on`,` style="color:${st}"`)+`<button type="button" class="sheet-btn sheet-save hold-solo" id="bright-save" title="Save">${wx}<span class="sr">Save</span></button><button type="button" class="sheet-btn sheet-reset hold-solo" id="bright-reset" title="Reset everything to factory defaults">${Tx}<span class="sr">Reset everything</span></button>`,Mt.innerHTML=`<section class="sheet">
      <h2>${C.name}</h2>
      ${w==="shells"?`<ul class="fcc-bands">${Ea.map(Yt=>`<li>${Yt.altKm} km · ${Yt.incDeg}°${Yt.note?` (${Yt.note})`:""}</li>`).join("")}</ul>`:`<p class="sheet-detail">${so[w]}</p>`}
    </section>`,it(Lt);const re=(Yt,ln)=>{Yt&&(Yt.classList.add("flash"),window.setTimeout(()=>Yt.classList.remove("flash"),ln))};(_e=Nt.querySelector(".sheet-mark .half-on"))==null||_e.addEventListener("click",Yt=>{Yt.stopPropagation(),t(w,!0),w==="galaxy"&&(K(!0),o())}),(De=Nt.querySelector(".sheet-mark .half-off"))==null||De.addEventListener("click",Yt=>{Yt.stopPropagation(),t(w,!1),w==="galaxy"&&(K(!1),l())}),(Se=Nt.querySelector("#bright-save"))==null||Se.addEventListener("click",Yt=>{Yt.stopPropagation(),dh(q),Pt(w),re(Yt.currentTarget,720),f.classList.add("saved"),window.setTimeout(()=>f.classList.remove("saved"),720)}),(en=Nt.querySelector("#bright-reset"))==null||en.addEventListener("click",Yt=>{Yt.stopPropagation();const ln=Kv(un,il);for(const Qn of un)Ot(Qn,ln.looks[Qn].hue),vt(Qn,ln.looks[Qn].opacity),gt(Qn,ln.looks[Qn].lum);dh(q),i(),it(ht[w]),w==="galaxy"&&K(!0),pt(ln.sgrScale),h(ln.sgrScale),pn(),re(Yt.currentTarget,520)}),N()},vi=(w,C)=>{var st;const J=document.createElement("div");J.className="chip",J.innerHTML=`
      <button type="button" class="layer tile" data-layer="${C}" aria-pressed="true" aria-label="${Ai[C]}" title="${so[C]}" style="color:${ze[C]}">
        ${nl[C]}<span class="sr" data-count>0</span>
      </button>
    `,w.appendChild(J),(st=J.querySelector(".layer"))==null||st.addEventListener("click",()=>{if(Mt.classList.contains("open")&&Mt.dataset.layer===C){le();return}C==="galaxy"&&(t(C,!0),o()),jn(C)})};for(const w of ps)vi(Jt,w);for(const w of ms)vi(nt,w);{const w=n.querySelector(".dock-icons"),C=document.createElement("div");C.className="dock-left",C.innerHTML='<div class="dock-tiles dock-tiles-left"></div>',w.appendChild(C);const J=C.firstElementChild,st=ps.slice(0,Math.floor((ps.length+ms.length)/2)),Lt=Te=>{var It,_e;return((It=Jt.querySelector(`.layer[data-layer="${Te}"]`))==null?void 0:It.closest(".chip"))??((_e=J.querySelector(`.layer[data-layer="${Te}"]`))==null?void 0:_e.closest(".chip"))};let se=!1;const re=()=>{const Te=document.documentElement,It=Te.dataset.duoPosture==="open"&&window.innerWidth>window.innerHeight;if(It===se)return;se=It,Te.classList.toggle("duo-split",It);const _e=ps.length-st.length;if(Te.style.setProperty("--split-left",String(st.length)),Te.style.setProperty("--split-gap",String(Math.max(0,_e+ms.length-st.length))),Te.style.setProperty("--split-fleet",String(_e)),Te.style.setProperty("--split-globe",String(ms.length)),It)for(const De of st){const Se=Lt(De);Se&&J.appendChild(Se)}else for(const De of[...st].reverse()){const Se=Lt(De);Se&&Jt.prepend(Se)}Tt()};re(),window.addEventListener("duoposture",re),window.addEventListener("resize",re),window.addEventListener("orientationchange",()=>window.setTimeout(re,350))}const Je=(w,C)=>{const J=w.querySelector(".bright-track").getBoundingClientRect();return J.height<=0?0:Math.max(0,Math.min(1,(J.bottom-C)/J.height))},Pn=(w,C,J,st=()=>{})=>{let Lt=!1;w.addEventListener("keydown",It=>{if(!Y)return;const _e=It.shiftKey?.1:.02,De={ArrowUp:_e,ArrowRight:_e,ArrowDown:-_e,ArrowLeft:-_e};It.key in De&&(It.preventDefault(),C(Y,Math.max(0,Math.min(1,J(Y)+De[It.key]))),st(Y))});const se=It=>{Y&&(Lt=!0,w.classList.add("dragging"),w.setPointerCapture(It.pointerId),C(Y,Je(w,It.clientY)),It.preventDefault(),It.stopPropagation())},re=It=>{!Lt||!Y||(C(Y,Je(w,It.clientY)),It.preventDefault(),It.stopPropagation())},Te=It=>{if(Lt){Lt=!1,w.classList.remove("dragging");try{w.releasePointerCapture(It.pointerId)}catch{}It.stopPropagation()}};w.addEventListener("pointerdown",se),w.addEventListener("pointermove",re),w.addEventListener("pointerup",Te),w.addEventListener("pointercancel",Te)};Pn(g,(w,C)=>Ot(w,C*360),w=>ds(q[w].hue)/360),Pn(m,(w,C)=>vt(w,C),w=>Ys(q[w].opacity)),Pn(M,(w,C)=>gt(w,Bn+C*(qs-Bn)),w=>(us(q[w].lum)-Bn)/(qs-Bn));{let w=!1;const C=Lt=>{w=!0,v.classList.add("dragging"),v.setPointerCapture(Lt.pointerId);const se=Je(v,Lt.clientY);pt(se),h(se),Lt.preventDefault(),Lt.stopPropagation()},J=Lt=>{if(!w)return;const se=Je(v,Lt.clientY);pt(se),h(se),Lt.preventDefault(),Lt.stopPropagation()},st=Lt=>{if(w){w=!1,v.classList.remove("dragging");try{v.releasePointerCapture(Lt.pointerId)}catch{}Lt.stopPropagation()}};v.addEventListener("pointerdown",C),v.addEventListener("pointermove",J),v.addEventListener("pointerup",st),v.addEventListener("pointercancel",st)}for(const w of un)s(w,q[w].lum),r(w,q[w].hue),c(w,q[w].opacity),ct(w);const pn=()=>{const w=j();Vt.classList.toggle("on",w),Vt.setAttribute("aria-pressed",String(w))};Vt.addEventListener("click",()=>{j()||i(),at.classList.contains("open")?Ve():(et(),ut(),le(),te()),pn()}),(Ht=n.querySelector("#dish-toggle"))==null||Ht.addEventListener("click",()=>{et(),ut(),e()});const mn=(w,C)=>{w.addEventListener("click",()=>{if(C.classList.contains("conc-focus")){C===Ft?rt():H(),C.scrollTop=0;return}const J=!C.classList.contains("open");et(),J&&(ut(),le(),at.classList.contains("open")&&Re(),C.classList.add("open"),n.classList.add("sheet-open"),w.classList.add("on"),w.setAttribute("aria-expanded","true"))})};mn(kt,Et),mn(oe,Ft),(Rt=Ft.querySelector(".conc-back"))==null||Rt.addEventListener("click",()=>{rt(),Ft.scrollTop=0});const bn=()=>{Et.classList.contains("open")||kt.click(),!Et.classList.contains("conc-focus")&&(Et.classList.add("conc-focus"),Et.scrollTop=0)},Le=w=>{bn(),yx(w)};vx(()=>bn()),(ie=Et.querySelector(".conc-back"))==null||ie.addEventListener("click",()=>{H(),Et.scrollTop=0}),document.addEventListener("click",w=>{var st,Lt;const C=(Lt=(st=w.target)==null?void 0:st.closest)==null?void 0:Lt.call(st,"a[href]");if(!C||C.classList.contains("fcc-conc-link"))return;const J=gx(C.href);!J||!_x(J)||(w.preventDefault(),w.stopPropagation(),Le(J))},!0);{const w="meshweave.scintillate.v1",C=n.querySelector("#scint-toggle"),J=(pe=window.matchMedia)==null?void 0:pe.call(window,"(prefers-reduced-motion: reduce)");let st=!1;try{st=localStorage.getItem(w)==="1"}catch{}const Lt=()=>{C==null||C.classList.toggle("on",st),C==null||C.setAttribute("aria-pressed",String(st));const se=(J==null?void 0:J.matches)??!1;C==null||C.setAttribute("title",se?"Scintillate — paused while Reduce Motion is on":st?"Scintillate on — tap to calm the sky":"Scintillate — stars and satellites twinkle"),C==null||C.classList.toggle("still",se)};C==null||C.addEventListener("click",()=>{st=!st;try{localStorage.setItem(w,st?"1":"0")}catch{}Lt(),d(st)}),(ge=J==null?void 0:J.addEventListener)==null||ge.call(J,"change",Lt),Lt(),d(st)}(Oe=n.querySelector("#capture-toggle"))==null||Oe.addEventListener("click",()=>{et(),ut(),at.classList.contains("open")&&Re();const w=n.querySelector("#capture-toggle");w==null||w.classList.add("on"),window.setTimeout(()=>w==null?void 0:w.classList.remove("on"),420),a()});const Zt=n.querySelector("#ui-stack"),ce=n.querySelector("#ui-pick-desc");let Kn=null;const Zn=()=>{if(!Kn||!ce.clientHeight)return;let w=14,C=72;for(;C-w>.5;){const J=(w+C)/2;ce.style.fontSize=`${J}px`,ce.scrollHeight<=ce.clientHeight+1&&ce.scrollWidth<=ce.clientWidth+1?w=J:C=J}ce.style.fontSize=`${Math.floor(w)}px`},xi=w=>{Kn=w;for(const C of Zt.querySelectorAll(".ui-pick")){const J=C.dataset.pick===w;C.classList.toggle("selected",J),C.setAttribute("aria-pressed",String(J)),J&&(C.classList.remove("pulse"),C.offsetWidth,C.classList.add("pulse"))}if(O.classList.toggle("picked",w!=null),!w){ce.innerHTML="";return}ce.style.setProperty("--look",ze[w]),ce.innerHTML=`<h2>${Ai[w]}</h2><p>${Ax[w]}</p>`,requestAnimationFrame(Zn)};Zt.addEventListener("click",w=>{const C=w.target.closest(".ui-pick");if(!C)return;w.stopPropagation();const J=C.dataset.pick;xi(Kn===J?null:J)}),window.addEventListener("resize",()=>requestAnimationFrame(Zn)),window.addEventListener("orientationchange",()=>window.setTimeout(Zn,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>Zn()).observe(ce),Ee.addEventListener("click",()=>{if(!O.classList.contains("open")){xi(null),et(),le(),at.classList.contains("open")&&Re(),O.classList.add("open"),n.classList.add("sheet-open"),Ee.classList.add("on"),Ee.setAttribute("aria-expanded","true");return}ut()});let Jn=0,S=0,k=!1,V=!1;const X=w=>{w.touches.length!==1||at.classList.contains("dismissing")||(k=!0,V=!1,S=w.touches[0].clientX,Jn=w.touches[0].clientY,at.style.transition="none")},B=w=>{if(!k||w.touches.length!==1||Jt.scrollTop>1)return;const C=w.touches[0].clientX-S,J=w.touches[0].clientY-Jn;if(!V){if(J>-10||Math.abs(J)<=Math.abs(C)*1.15)return;V=!0}const st=Math.min(0,J);at.style.transform=`translateY(${st}px)`,at.style.opacity=String(Math.max(.2,1+st/260))},ft=w=>{if(!k)return;k=!1;const C=w.changedTouches[0],J=C.clientX-S,st=C.clientY-Jn,Lt=st<-56&&Math.abs(st)>Math.abs(J)*1.15;(V||Lt)&&(Lt||st<-48?Ve():(at.style.transition="transform 0.22s ease-out, opacity 0.22s ease-out",at.style.transform="",at.style.opacity="")),V=!1},xt=n.querySelector(".dock-icons");xt.addEventListener("touchstart",X,{passive:!0}),xt.addEventListener("touchmove",B,{passive:!0}),xt.addEventListener("touchend",ft,{passive:!0}),xt.addEventListener("touchcancel",ft,{passive:!0});const At={},Ct={},Bt=(w,C)=>{const J=At[C]??0,st=Ct[C];w.title=`${Ai[C]} · ${J.toLocaleString()}${st!=null?` · ${st.toLocaleString()} laser links lit`:""} — ${so[C]}`};return{setStatus(w){const C=n.querySelector("#status-line");C&&(C.textContent=w)},setSource(w,C,J){const st=n.querySelector("#source-line");if(!st)return;const se=[w==="supgp"?"SpaceX SupGP":w==="gp"?"GP fallback":"Bundled snapshot"];if(C!=null&&se.push(C.toLocaleString()),J!=null&&Number.isFinite(J)){const re=Math.max(0,(Date.now()-J)/36e5);se.push(re<1?"<1 h old":`${re.toFixed(0)} h old`)}st.textContent=se.join(" · "),st.title="Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort."},setLoading(w){const C=n.querySelector("#load"),J=n.querySelector("#load-text");C&&(w==null?C.classList.add("hide"):(C.classList.remove("hide"),J&&(J.textContent=w)))},setCounts(w){for(const C of n.querySelectorAll(".dock .layer[data-layer]")){const J=C.dataset.layer,st=w[J]??0;At[J]=st;const Lt=C.querySelector("[data-count]");Lt&&(Lt.textContent=st.toLocaleString()),Bt(C,J)}},setMeshLinks(w){for(const C of Object.keys(w)){Ct[C]=w[C]??0;const J=n.querySelector(`.dock .layer[data-layer="${C}"]`);J&&Bt(J,C)}},setCount(w,C){const J=n.querySelector(`.dock .layer[data-layer="${w}"]`),st=J==null?void 0:J.querySelector("[data-count]");st&&(st.textContent=C.toLocaleString())},setPressed(w,C){var Lt;ht[w]=C,(Lt=n.querySelector(`.dock .layer[data-layer="${w}"]`))==null||Lt.setAttribute("aria-pressed",String(C)),Y===w&&it(C);const J=j(),st=n.querySelector("#net-toggle");st==null||st.classList.toggle("on",J),st==null||st.setAttribute("aria-pressed",String(J))},setClock(w){const C=`${w.toISOString().slice(0,19).replace("T"," ")}Z`;C!==Z&&(Z=C,W&&(W.textContent=C))},setInspect(w){const C=n.querySelector("#inspect");if(C){if(!w){C.classList.remove("show"),C.innerHTML="";return}C.classList.add("show"),C.innerHTML=w;for(const J of C.querySelectorAll("[data-layer]")){const st=J.dataset.layer;st in q&&(J.style.color=mt(st))}}},setDishMode(w){const C=n.querySelector("#dish-toggle");C&&(n.classList.toggle("dish-on",w!=="off"),C.classList.toggle("on",w!=="off"),C.classList.toggle("obscure",w==="obscure"),C.setAttribute("aria-pressed",String(w!=="off")),C.setAttribute("title",w==="off"?"Location — this dish":w==="on"?"Location — hide GPS":"Location — stop tracking"))}}}function Nx(n,t){const e=Math.min(n,t),i=Math.max(n,t);return e>=420&&e<600&&i/e<1.6}function Fx(n,t){var i;const e=()=>{const s=Nx(document.documentElement.clientWidth||window.innerWidth,document.documentElement.clientHeight||window.innerHeight);document.documentElement.classList.toggle("duo-front",s),s?t.isConnected&&t.remove():t.isConnected||n.prepend(t)};e(),window.addEventListener("resize",e),(i=window.visualViewport)==null||i.addEventListener("resize",e),window.addEventListener("orientationchange",()=>window.setTimeout(e,350)),typeof ResizeObserver<"u"&&new ResizeObserver(e).observe(document.documentElement)}const fh=.48,kx=fh*fh,Ox=Math.sin(25*Math.PI/180);function cr(n,t){return Bi(n[t*3],n[t*3+1],n[t*3+2])}function ph(n,t){const e=(t-n.epochMs)/864e5;return td(n.ma0+n.meanMotion*360*e)}function Bx(n,t,e,i){const s=t.length,r=new Map;for(let l=0;l<s;l++){const c=t[l];if(c.kind==="deorbit"||c.kind==="raising"||!i[c.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0)continue;const d=`${c.kind}:${c.plane}`,u=r.get(d);u?u.push(l):r.set(d,[l])}const a=[],o=(l,c)=>{const[h,d,u]=cr(n,l),[f,g,_]=cr(n,c),m=h-f,p=d-g,b=u-_,M=m*m+p*p+b*b;M>kx||M<1e-6||Ih(h,d,u,f,g,_,1.03)&&a.push([l,c])};for(const l of r.values()){l.sort((h,d)=>ph(t[h],e)-ph(t[d],e));const c=l.length;if(!(c<2)){for(let h=0;h<c-1;h++)o(l[h],l[h+1]);c>=3&&o(l[0],l[c-1])}}return a}function Au(n,t,e,i){const s=t.length,r=[],a=[];for(const h of e)h.status==="operational"&&a.push(h);for(let h=0;h<a.length;h++){const d=a[h],u=Gn(d.lat,d.lon,18),f=Math.hypot(u[0],u[1],u[2])||1,g=u[0]/f,_=u[1]/f,m=u[2]/f;for(let p=0;p<s;p++){const b=t[p];if(b.kind==="deorbit"||b.kind==="raising"||!i[b.kind])continue;const M=cr(n,p);if(M[0]===0&&M[1]===0&&M[2]===0)continue;const y=M[0]-u[0],I=M[1]-u[1],T=M[2]-u[2],R=Math.hypot(y,I,T)||1,P=(y*g+I*_+T*m)/R;P<Ox||Ih(u[0],u[1],u[2],M[0],M[1],M[2],.99)&&r.push({gi:h,sat:p,sinEl:P,gwPos:u,satPos:M})}}r.sort((h,d)=>d.sinEl-h.sinEl);const o=new Set,l=new Set,c=[];for(const h of r)o.has(h.gi)||l.has(h.sat)||(o.add(h.gi),l.add(h.sat),c.push({gateway:a[h.gi],sat:h.sat,gwPos:h.gwPos,satPos:h.satPos}));return c}const mh={leo53:0,leo43:1,polar:2,raising:3,deorbit:4,vleo:5};function zx(n,t){const e=Math.min(n,t),i=Math.max(n,t);return Math.abs(Math.sin(e*12.9898+i*78.233)*43758.5453)%1}function Gx(n,t,e,i,s){const r=e.length>>1,a=new Float32Array(r*6),o=new Uint8Array(r*2),l=new Uint8Array(r),c=new Float32Array(r);let h=0;for(let d=0;d<r;d++){const u=e[d*2],f=e[d*2+1],g=t[u],_=t[f];if(!g||!_||!s[g.kind]||!s[_.kind]||n[u*3]===0&&n[u*3+1]===0&&n[u*3+2]===0||n[f*3]===0&&n[f*3+1]===0&&n[f*3+2]===0)continue;const[m,p,b]=cr(n,u),[M,y,I]=cr(n,f),T=h*6;a[T]=m,a[T+1]=p,a[T+2]=b,a[T+3]=M,a[T+4]=y,a[T+5]=I,o[h*2]=mh[g.kind],o[h*2+1]=mh[_.kind],l[h]=d>=i?1:0,c[h]=zx(u,f),h++}return{xyz:a.subarray(0,h*6),kind:o.subarray(0,h*2),cross:l.subarray(0,h),seed:c.subarray(0,h)}}function Hx(n,t,e,i,s){const r=e.length>>1;let a=0;for(let o=0;o<r&&a*6<s.length;o++){const l=e[o*2],c=e[o*2+1],h=t[l],d=t[c];if(!h||!d||!i[h.kind]||!i[d.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0||n[c*3]===0&&n[c*3+1]===0&&n[c*3+2]===0)continue;const u=1/Ni,f=a*6;s[f]=n[l*3]*u,s[f+1]=n[l*3+2]*u,s[f+2]=-n[l*3+1]*u,s[f+3]=n[c*3]*u,s[f+4]=n[c*3+2]*u,s[f+5]=-n[c*3+1]*u,a++}return a}function Vx(n,t,e,i,s){if(!s)return new Float32Array(0);const r=Au(n,t,e,i),a=new Float32Array(r.length*6);let o=0;for(const l of r)a[o++]=l.gwPos[0],a[o++]=l.gwPos[1],a[o++]=l.gwPos[2],a[o++]=l.satPos[0],a[o++]=l.satPos[1],a[o++]=l.satPos[2];return a}const Wx={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International",transfer:"Transfers",ghzmid:"12 GHz & mid-band",debris:"Orbital debris",unknown:"Unknown"},Cl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ue(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ms(n){const[t,e,i]=n.split("-");return`${Cl[Number(e)-1]} ${Number(i)}, ${t}`}function Xx(n){const i=n.years,s=Math.max(1,...i.map(f=>f.count)),r=300/Math.max(1,i.length),a=i.map((f,g)=>{const _=f.count/s*56;return`<rect x="${(g*r+1.5).toFixed(1)}" y="${(70-_).toFixed(1)}" width="${(r-3).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.year}: ${f.count} (running ${f.cumulative})</title></rect><text x="${(g*r+r/2).toFixed(1)}" y="${(68-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text>`}).join(""),o=i.map((f,g)=>`${(g*r+r/2).toFixed(1)},${(70-f.cumulative/Math.max(1,n.total)*56).toFixed(1)}`).join(" "),l=i.filter((f,g)=>g===0||g===i.length-1||g%3===0).map(f=>`<text x="${(i.indexOf(f)*r+r/2).toFixed(1)}" y="80" text-anchor="middle">${f.year}</text>`).join(""),c=n.months,h=Math.max(1,...c.map(f=>f.count)),d=300/Math.max(1,c.length),u=c.map((f,g)=>{const _=f.count/h*34;return`<rect x="${(g*d+2).toFixed(1)}" y="${(46-_).toFixed(1)}" width="${(d-4).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.month}: ${f.count}</title></rect><text x="${(g*d+d/2).toFixed(1)}" y="${(44-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text><text x="${(g*d+d/2).toFixed(1)}" y="58" text-anchor="middle">${Cl[Number(f.month.slice(5))-1][0]}</text>`}).join("");return`
    <svg class="fcc-chart" viewBox="0 0 300 82" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${a}</g>
      <polyline class="cum" points="${o}"/>
      <g class="lbl">${l}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 300 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${u}</g>
    </svg>`}function js(n){const[t,e]=n.split("-");return`${Cl[Number(e)-1]} ${t}`}function $x(n,t){const e=n.monthly??[];if(!e.length||!(t!=null&&t.first)||!t.last)return"";const i=e.length,s=22,r=Math.max(1,...e),a=g=>(s-1-g/r*(s-6)).toFixed(2),o=e.map((g,_)=>`${_+.5},${a(g)}`).join(" "),l=t.first,c=g=>{const[_,m]=l.split("-").map(Number),[p,b]=g.split("-").map(Number);return(p-_)*12+(b-m)},h=n.fronts??[],d=h.map(g=>{const _=c(g.month)+.5;return`<line class="fcc-front" x1="${_}" x2="${_}" y1="0" y2="3.5"><title>${ue(js(g.month))}: ${g.count} filings (12-month mean ${g.mean})</title></line>`}).join(""),u=`${n.label}: filings per month, ${js(l)} to ${js(t.last)}, peak ${r}`,f=h.length?`New front${h.length>1?"s":""}: ${h.map(g=>`${js(g.month)} (${g.count})`).join(", ")}`:"No new-front months";return`<div class="fcc-spark">
    <svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="${ue(u)}">
      <polyline points="${o}" />${d}
    </svg>
    <div class="fcc-spark-axis"><span>${ue(l.slice(0,4))}</span><span>${ue(f)}</span><span>${ue(t.last.slice(0,4))}</span></div>
  </div>`}function qx(n,t){var a;const e=o=>Wx[o]??o,i=n.buckets.filter(o=>o.count>0).map(o=>`<span class="fcc-seg b-${ue(o.id)}" style="flex:${o.count}" title="${ue(o.label)}: ${o.count}"></span>`).join(""),s=n.buckets.map(o=>{const l=t?Math.round(o.count/t*100):0,c=o.topDockets.map(u=>`${ue(u.docket)} (${u.count})`).join(", "),h=o.newest.map(u=>`<li><span class="fcc-date">${ue(Ms(u.date))}</span> <a href="${ue(u.url)}" target="_blank" rel="noreferrer">${ue(u.summary)}</a></li>`).join(""),d=o.id==="unknown"?`<p class="fcc-note">${n.unknown.none} matched no rule · ${n.unknown.conflict} matched rules from more than one bucket${Object.keys(n.unknown.pairs).length?` (${Object.entries(n.unknown.pairs).map(([u,f])=>`${ue(u.split("+").map(e).join(" + "))}: ${f}`).join("; ")})`:""}.</p>`:"";return`<li class="fcc-bucket b-${ue(o.id)}">
        ${o.description?`<div class="fcc-up"><p class="fcc-desc">${ue(o.description)}</p></div>`:""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${ue(o.label)}</b><span class="fcc-count">${o.count} · ${l}%</span></div>
          ${$x(o,n.monthRange)}
          ${c?`<div class="fcc-note">Busiest dockets: ${c}</div>`:""}
          ${d}
          ${h?`<details><summary>Newest ${o.newest.length}</summary><ol class="fcc-list">${h}</ol></details>`:""}
        </div>
      </li>`}).join(""),r=n.rules.map(o=>`<li><b>${ue(e(o.bucket))}</b>: ${ue(o.why)}</li>`).join("");return`
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${i}</div>
    <ul class="fcc-buckets">${s}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${ue(n.unknownRule)}</p>
      ${n.frontRule?`<p class="fcc-note">Each row's faint line is that group's filings per month since ${ue(js(((a=n.monthRange)==null?void 0:a.first)??""))}, scaled to its own busiest month; small marks above it are new-front months. ${ue(n.frontRule)}</p>`:""}
      <ul class="fcc-note">${r}</ul>
    </details>`}function Yx(n,t){const e=((n==null?void 0:n.dataAsOf)??t.generatedAt).slice(0,10),i=n!=null&&n.lastRun?n.lastRun.slice(0,10):null,s=n&&n.status!=="ok"?` · last check ${ue(Ms(i??e))} failed, showing earlier data`:"";return`<p class="fcc-updated">FCC data updated ${ue(Ms(e))}${s}</p>`}async function jx(n){var e,i;const t=n.querySelector("#fcc-box");if(t)try{const s=await fetch(an("data/fcc.json"));if(!s.ok)throw new Error(String(s.status));const r=await s.json(),a=await fetch(an("data/fcc-status.json")).then(h=>h.ok?h.json():null).catch(()=>null),o=r.months.reduce((h,d)=>h+d.count,0),l=r.recent.map(h=>`<li><span class="fcc-date">${ue(Ms(h.date))}</span>${h.docket?` <span class="fcc-docket">${ue(h.docket)}</span>`:""}${h.kind==="Order"?' <span class="fcc-order">FCC order</span>':""}<br><a href="${ue(h.url)}" target="_blank" rel="noreferrer">${ue(h.summary)}</a></li>`).join("");t.innerHTML=`
      <p class="fcc-total"><b>${r.total.toLocaleString()}</b> ECFS filings by SpaceX since ${ue(Ms(r.firstDate??""))} ·
        <b>${((e=r.years.at(-1))==null?void 0:e.count)??0}</b> in ${ue(((i=r.years.at(-1))==null?void 0:i.year)??"")} · <b>${o}</b> in the last 12 months</p>
      ${Xx(r)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${r.clusters?qx(r.clusters,r.total):""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${l}</ol>
      <p class="fcc-note">${ue(r.method)} ${ue(r.excludes)} Built ${ue(Ms(r.generatedAt.slice(0,10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${Yx(a,r)}`;const c=t.querySelector("#fcc-conc");c&&Eu(c)}catch{t.textContent="FCC filing list unavailable in this build."}}function Kx(n,t){const e=Bi(n[t*3],n[t*3+1],n[t*3+2]);return e[0]===0&&e[1]===0&&e[2]===0?null:e}function Zx(n,t,e){const i=e[0]-n[0],s=e[1]-n[1],r=e[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*t[0]+s*t[1]+r*t[2])/a}function Jx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*n[0]+s*n[1]+r*n[2])/(e*a)}function Qx(n,t,e,i,s,r=2){const a=[];for(let o=0;o<i.length;o++){const l=i[o];if(l.kind==="deorbit"||l.kind==="raising"||!s[l.kind])continue;const c=Kx(e,o);if(!c||Jx(n,c)<.02)continue;const h=Zx(n,t,c);a.push({index:o,angleDeg:Math.acos(Math.min(1,Math.max(-1,h)))*180/Math.PI})}return a.sort((o,l)=>o.angleDeg-l.angleDeg),a.slice(0,Math.max(0,r))}function ty(n,t){const e=n*Math.PI/180,i=t*Math.PI/180,s=Math.cos(i);return[Math.sin(e)*s,Math.cos(e)*s,Math.sin(i)]}function ey(n,t,e,i){const[s,r,a]=ty(e,i),o=n*Math.PI/180,l=t*Math.PI/180,c=Math.sin(o),h=Math.cos(o),d=Math.sin(l),u=Math.cos(l),f=[-d,u,0],g=[-c*u,-c*d,h],_=[h*u,h*d,c],m=s*f[0]+r*g[0]+a*_[0],p=s*f[1]+r*g[1]+a*_[1],b=s*f[2]+r*g[2]+a*_[2],M=m,y=b,I=-p,T=Math.hypot(M,y,I)||1;return[M/T,y/T,I/T]}function ny(n,t,e=.008){return Gn(n,t,e)}function iy(n,t,e){const i=Gn(n,t,.01),s=e[0]-i[0],r=e[1]-i[1],a=e[2]-i[2],o=s,l=-a,c=r,h=n*Math.PI/180,d=t*Math.PI/180,u=Math.sin(h),f=Math.cos(h),g=Math.sin(d),_=Math.cos(d),m=[-g,_,0],p=[-u*_,-u*g,f],b=[f*_,f*g,u],M=o*m[0]+l*m[1]+c*m[2],y=o*p[0]+l*p[1]+c*p[2],I=o*b[0]+l*b[1]+c*b[2],T=Math.atan2(I,Math.hypot(M,y))*180/Math.PI;let R=Math.atan2(M,y)*180/Math.PI;return R<0&&(R+=360),{az:R,el:T}}const sy=Math.sin(25*Math.PI/180);function sl(n,t){return Bi(n[t*3],n[t*3+1],n[t*3+2])}function ry(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=n[0]/e,s=n[1]/e,r=n[2]/e,a=t[0]-n[0],o=t[1]-n[1],l=t[2]-n[2],c=Math.hypot(a,o,l)||1;return(a*i+o*s+l*r)/c}function ay(n,t){return n.kind==="deorbit"||n.kind==="raising"?!1:t[n.kind]}function Cu(n,t,e,i){let s=-1,r=sy;for(let a=0;a<e.length;a++){if(!ay(e[a],i))continue;const o=sl(t,a);if(o[0]===0&&o[1]===0&&o[2]===0)continue;const l=ry(n,o);l>r&&(r=l,s=a)}return s}function oy(n,t,e){if(e.has(t))return[t];const i=new Map,s=new Map,r=[{i:t,d:0}];for(i.set(t,0);r.length;){let a=0;for(let c=1;c<r.length;c++)r[c].d<r[a].d&&(a=c);const o=r.splice(a,1)[0];if(o.d!==i.get(o.i))continue;if(e.has(o.i)){const c=[o.i];let h=s.get(o.i);for(;h!==void 0;)c.push(h),h=s.get(h);return c.reverse(),c}const l=n.get(o.i);if(l)for(const c of l){const h=o.d+1;h<(i.get(c)??1e9)&&(i.set(c,h),s.set(c,o.i),r.push({i:c,d:h}))}}return null}function ly(n,t,e,i,s,r){const a=Bx(t,e,s,r),o=new Map,l=(u,f)=>{const g=o.get(u);g?g.includes(f)||g.push(f):o.set(u,[f])};for(const[u,f]of a)l(u,f),l(f,u);const c=new Map;for(const u of Au(t,e,i,r))c.set(u.sat,u.gateway);const h=new Set(c.keys()),d=[];for(const u of n){const f=Gn(u.lat,u.lon,8);let g=-1;if(u.lockedServe!=null&&u.lockedServe>=0&&u.lockedServe<e.length){const T=sl(t,u.lockedServe);T[0]===0&&T[1]===0&&T[2]===0||(g=u.lockedServe)}if(g<0&&(g=Cu(f,t,e,r)),g<0)continue;const _=oy(o,g,h)??[g],m=_[_.length-1],p=c.get(m),b=[{kind:"user",name:u.label??`User ${u.lat.toFixed(2)}°, ${u.lon.toFixed(2)}°`}],M=[f];for(const T of _)b.push({kind:"sat",name:e[T].name}),M.push(sl(t,T));p&&(b.push({kind:"gateway",name:p.name}),M.push(Gn(p.lat,p.lon,18)));const y=[],I=u.dish?1:0;for(let T=I;T<M.length-1;T++)y.push(M[T][0],M[T][1],M[T][2],M[T+1][0],M[T+1][1],M[T+1][2]);d.push({pin:u,hops:b,line:y})}return d}function Fs(){var t,e,i;const n=window.webkit;return((t=n==null?void 0:n.messageHandlers)==null?void 0:t.meshweave)??((e=n==null?void 0:n.messageHandlers)==null?void 0:e.globalweave)??((i=n==null?void 0:n.messageHandlers)==null?void 0:i.orbitweave)}const Wn=document.querySelector("#globe"),pr=document.querySelector("#hud"),Ut=new Lv(Wn);Fs()||document.documentElement.classList.add("web");const ae=Object.fromEntries(un.map(n=>[n,!0])),qt=Ux(pr,(n,t)=>{ae[n]=t,qt.setPressed(n,t),Rs=!0,n==="orbit"&&t&&(Ge&&tn>=0?_a(tn,!0):Sn>=0&&_a(Sn,!0)),Ut.setGalaxyLayer(ae.galaxy),Ut.setCoastLayer(ae.coast),Ut.setShellsLayer(ae.shells),Ut.setEarthLayer(ae.earth)},gy,uy,(n,t)=>{Ut.setLayerBright(n,t)},(n,t)=>{Ut.setLayerHue(n,t)},hy,()=>Ut.frameSgrA(),()=>Ut.clearSgrHold(),(n,t)=>{Ut.setLayerOpacity(n,t)},n=>Ut.setSgrScale(n),n=>Ut.setScintillate(n?1:0));var Eh,wh;{const n=(Eh=window.matchMedia)==null?void 0:Eh.call(window,"(prefers-reduced-motion: reduce)");Ut.setReducedMotion((n==null?void 0:n.matches)??!1),(wh=n==null?void 0:n.addEventListener)==null||wh.call(n,"change",()=>Ut.setReducedMotion(n.matches))}if(Fs()){const n=pr.querySelector("a.home-star");n&&(n.href="https://vibealive.us/")}if(location.search.includes("mwprobe")){const n=window;n.__mwProbe=t=>Ut.skyProbe(new Date(t)),window.__mwMesh=()=>({lines:Ut.islLineCount(),hop:Ls.length/2-Ll,workerMs:Lu}),n.__mwCam=()=>Ut.camera.position.length()}window.__meshweaveZoom=(n,t,e)=>{t!=null&&e!=null&&document.elementFromPoint(t,e)!==Wn||Ut.zoomBy(n)};const Rl=new Set;Wn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Rl.add(n.pointerId)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>Rl.delete(t.pointerId));if(Fs())Wn.addEventListener("wheel",n=>{n.preventDefault(),n.stopImmediatePropagation()},{capture:!0,passive:!1});else{let n=1;const t=i=>{i.preventDefault(),n=i.scale||1},e=i=>{if(i.preventDefault(),Rl.size>=2)return;const s=i.scale||1;Ut.zoomBy(n/s),n=s};Wn.addEventListener("gesturestart",t,{passive:!1}),Wn.addEventListener("gesturechange",e,{passive:!1}),Wn.addEventListener("gestureend",(i=>i.preventDefault()),{passive:!1})}function cy(n){var t;(t=Fs())==null||t.postMessage(n)}function hy(){qt.setStatus("Rendering 8K…"),Ut.captureJpeg().then(n=>{var e;if(Fs()){const i=(e=document.querySelector("#capture-toggle"))==null?void 0:e.getBoundingClientRect();qt.setStatus(""),cy({type:"capture",dataUrl:n,rect:i?{x:i.left,y:i.top,w:i.width,h:i.height}:null});return}const t=document.createElement("a");t.href=n,t.download=`meshweave-${Date.now()}.jpg`,t.click()}).catch(()=>{qt.setStatus("Could not render 8K capture")})}function Ru(n){const t=n.detail;t==="saved"?qt.setStatus("Saved to Photos"):t==="shared"?qt.setStatus("Shared"):t==="cancelled"?qt.setStatus(""):qt.setStatus("Could not share the capture")}window.addEventListener("meshweave-photos",Ru);window.addEventListener("globalweave-photos",Ru);function uy(){for(const n of un)ae[n]=!0,qt.setPressed(n,!0);Ut.setGalaxyLayer(!0),Ut.setCoastLayer(!0),Ut.setShellsLayer(!0),Ut.setEarthLayer(!0),Rs=!0}let ne=[],Di=[],ui=new Float32Array(0),Ss=new Float32Array(0),An=new Float32Array(0),rl=0,al=0,Sn=-1,Rs=!0,gh=0,nr=!1,mi=[],_h=0,Ge=!1,ir=!1,ia=null,tn=-1,Mn=hl,da=0,fa=!1,ki=-1,pa=0,zn=null,de=null,vh=0,xh=0,hr=0;const dy=0,Oi=new Worker(new URL(""+new URL("worker-B-QfLc3x.js",import.meta.url).href,import.meta.url),{type:"module"}),ol=new Worker(new URL(""+new URL("mesh-worker-EtrBX7Fn.js",import.meta.url).href,import.meta.url),{type:"module"});let sa=0,ll=null,Ls=new Int32Array(0),Ll=0,Ks=0,Zs=!1,Lu=0,Yr=0;const fy={xyz:new Float32Array(0),kind:new Uint8Array(0),cross:new Uint8Array(0),seed:new Float32Array(0)};ol.onmessage=n=>{const t=n.data;Ks=0,t.gen===sa&&(Ls=t.idx,Ll=t.hop,Lu=t.ms,Zs=!0)};function py(n,t){ll!==ne&&(sa++,ll=ne,Ls=new Int32Array(0),Ks=0,ol.postMessage({type:"sats",gen:sa,kinds:ne.map(e=>e.kind),cls:new Uint8Array(ne.map(e=>av[vu(e)]))})),!(Ks&&t-Ks<5e3)&&(Ks=t,ol.postMessage({type:"build",gen:sa,ecef:n.slice(),on:Ps(),now:t}))}function yh(n){return!Js()||ll!==ne||!Ls.length?fy:Gx(n,ne,Ls,Ll,Ps())}function Pu(n){let t=Number.NaN;for(const e of n)e.epochMs<=t||(t=e.epochMs);return t}function Mh(n){const t=Wu(n,6);qt.setMeshLinks({leo53:t[0],leo43:t[1],polar:t[2],vleo:t[5]})}function Js(){return ae.polar||ae.leo53||ae.leo43||ae.vleo}function Ps(){return{leo53:ae.leo53,leo43:ae.leo43,vleo:ae.vleo,polar:ae.polar,raising:ae.raising,deorbit:ae.deorbit}}function ma(n){if(An.length===0)return ui;if(Ss.length!==An.length)return ui.set(An),ui;const t=al-rl,e=t<=0?1:Math.max(0,Math.min(1,(n-rl)/t)),i=An.length;for(let s=0;s<i;s++)ui[s]=Ss[s]+(An[s]-Ss[s])*e;return ui}function my(){if(!nr||ui.length===0)return;const n=Date.now(),t=ma(n);Ut.setSatellites(t,ne,ae);const e=n-gh>2500||Rs;if(e){Ut.setGateways(Di,ae),Ut.setOrbitLayer(ae.orbit),Ut.setGalaxyLayer(ae.galaxy),Ut.setCoastLayer(ae.coast),Ut.setShellsLayer(ae.shells),Ut.setEarthLayer(ae.earth),Js()&&py(t,n);const i=yh(t);Zs=!1,Yr=n;const s=ae.feeder?Vx(t,ne,Di,Ps(),ae.gateway):new Float32Array(0);Ut.setLines(i.xyz,s,Js(),ae.feeder,i.kind,i.cross,i.seed),Mh(i.kind),qt.setCounts({leo53:ne.filter(r=>r.kind==="leo53").length,leo43:ne.filter(r=>r.kind==="leo43").length,vleo:ne.filter(r=>r.kind==="vleo").length,newest:ne.filter(r=>r.newest).length,dtc:ne.filter(r=>r.dtc).length,polar:ne.filter(r=>r.kind==="polar").length,raising:ne.filter(r=>r.kind==="raising").length,deorbit:ne.filter(r=>r.kind==="deorbit").length,gateway:Di.filter(r=>r.status==="operational").length,planned:Di.filter(r=>r.status!=="operational").length,feeder:s.length/6,orbit:ae.orbit&&(Sn>=0||Ge&&tn>=0)?1:0,earth:ae.earth?1:0,coast:ae.coast?1:0,shells:ae.shells?Ea.length:0,galaxy:ae.galaxy?1:0}),gh=n,Rs=!1}else if(Js()&&Zs){const i=yh(t);Ut.setIsl(i.xyz,!0,i.kind,i.cross,i.seed),Mh(i.kind),Zs=!1,Yr=n}else Js()&&n-Yr>100&&(Ut.moveIsl(i=>Hx(t,ne,Ls,Ps(),i))||(Zs=!0),Yr=n);Ge?n-da>200?(ga(t),da=n):Ut.updateDishLocks(Uu(t,n)):mi.length&&(n-_h>1e3||e)&&(Du(t,n),_h=n),!Ge&&Sn>=0&&n-vh>500&&(Pl(Sn,!1),vh=n)}function Du(n,t){if(Ut.setUsers([]),!mi.length){Ut.setUserPath(new Float32Array(0));return}const e=ly(mi,n,ne,Di,t,Ps()),i=[];for(const l of e)i.push(...l.line);Ut.setUserPath(new Float32Array(i));const r=e.find(l=>l.pin.dish)??e[e.length-1];if(!r||Ge)return;const a=r.hops.map(l=>l.name).join(" → "),o=Math.max(0,r.hops.filter(l=>l.kind==="sat").length-1);qt.setInspect(`<b>Modeled user path</b><br>${a}<br>${o} laser hop${o===1?"":"s"}. Not live Starlink traffic.`)}function gy(){if(Ge&&!ir){ir=!0,qt.setDishMode("obscure");const n=ma(Date.now());ui.length?ga(n):qt.setStatus("GPS hidden");return}if(Ge){_y();return}Ge=!0,ir=!1,tn=-1,Mn=hl,da=0,fa=!1,ki=-1,pa=0,Sn=-1,Ut.setTrail(null),Ut.setTracking(!0),Ut.setUserPath(new Float32Array(0)),qt.setDishMode("on"),qt.setStatus("Polling this dish for GPS and look angle…"),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{zn={lat:n.coords.latitude,lon:n.coords.longitude},Ge&&ga(ma(Date.now()))},()=>{},{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}),Sh(),ia=window.setInterval(()=>void Sh(),2500)}function _y(){Ge=!1,ir=!1,qt.setDishMode("off"),ia!=null&&(clearInterval(ia),ia=null),de=null,tn=-1,Mn=hl,da=0,fa=!1,ki=-1,pa=0,mi=mi.filter(n=>!n.dish),Sn=-1,Ut.setTrail(null),Ut.setTracking(!1),Ut.setDishLook(null),Ut.setUsers(mi),Rs=!0,Ut.setUserPath(new Float32Array(0)),qt.setInspect(null),qt.setStatus(ne.length?`${ne.length.toLocaleString()} spacecraft`:"Dish tracking off")}function Iu(){return(de==null?void 0:de.lat)!=null&&(de==null?void 0:de.lon)!=null?{lat:de.lat,lon:de.lon}:(zn==null?void 0:zn.lat)!=null&&(zn==null?void 0:zn.lon)!=null?{lat:zn.lat,lon:zn.lon}:{}}async function Sh(){if(!Ge)return;de=await md();const t=ma(Date.now());if(!ga(t))return;const{lat:e,lon:i}=Iu();e==null||i==null||(mi=[{id:dy,lat:e,lon:i,dish:!0,label:"This dish",lockedServe:tn>=0?tn:void 0},...mi.filter(s=>!s.dish)],Du(t,Date.now()))}function ga(n){var b;const{lat:t,lon:e}=Iu();if(t==null||e==null)return qt.setStatus(de!=null&&de.reachable?"Dish reachable — waiting on GPS":"Dish not on LAN — enable location, or join Starlink Wi‑Fi"),!1;const i=ny(t,e,((de==null?void 0:de.altKm)??0)+.012);let s=de==null?void 0:de.az,r=de==null?void 0:de.el;const a=Ps();let o=!1;if(s==null||r==null){const M=n.length?Cu(i,n,ne,a):-1;if(M>=0){const y=Bi(n[M*3],n[M*3+1],n[M*3+2]),I=iy(t,e,y);s=I.az,r=I.el}else s=0,r=90;o=!0}const l=ey(t,e,s,r),c=n.length?Qx(i,l,n,ne,a,2):[],h=Date.now();Mn=gd(Mn,c.map(M=>M.index),h),tn=Mn.active;const d=Uu(n,h),u=((b=d.find(M=>M.role==="active"))==null?void 0:b.pos)??null;Ut.setDishLook({lat:t,lon:e,altKm:((de==null?void 0:de.altKm)??0)+.012,az:s,el:r,dir:l,lock:u,locks:d,frame:!fa}),fa=!0;const f=c.find(M=>M.index===tn);xy(tn,n,f==null?void 0:f.angleDeg);const g=de!=null&&de.reachable?de.lat!=null&&de.lon!=null?"dish GPS":"phone GPS + dish look":"phone GPS",_=o?"modeled look (no boresight)":"dish boresight",m=vy(f==null?void 0:f.angleDeg),p=ir?"GPS hidden":`${t.toFixed(3)}°, ${e.toFixed(3)}°`;return qt.setStatus(`${p} · ${s.toFixed(1)}° az ${r.toFixed(1)}° el · ${m} · ${g}, ${_}`),!0}function Uu(n,t){const e=[];for(const i of ul(Mn,t)){if(n.length<i.index*3+3)continue;const s=Bi(n[i.index*3],n[i.index*3+1],n[i.index*3+2]);s[0]===0&&s[1]===0&&s[2]===0||e.push({pos:s,role:i.role,strength:i.strength})}return e}function vy(n){if(tn<0||!ne[tn])return"no TLE lock";const t=[`${ne[tn].name}`];return n!=null&&Number.isFinite(n)&&t.push(`${n.toFixed(1)}° off axis`),Mn.previous>=0&&ne[Mn.previous]&&t.push(`prev ${ne[Mn.previous].name}`),ul(Mn,Date.now()).some(i=>i.role==="fading")&&t.push("handover"),t.join(" · ")}function Nu(n,t,e=""){const i=ne[n],[s,r,a]=t&&t.length>=n*3+3?Bi(t[n*3],t[n*3+1],t[n*3+2]):Ut.satScenePos(n),o=Math.hypot(s,r,a),l=o>1e-6?`${Math.max(0,Ku(o)-6378.137).toFixed(0)} km alt`:"alt —",c=[];i.dtc&&c.push('<span class="tag tag-dtc">Direct to Cell</span>'),i.newest?c.push(`<span class="tag tag-new">New · ${i.launchDate?`launched ${i.launchDate}`:"just launched"}</span>`):i.launchDate&&c.push(`<span class="tag">Launched ${i.launchDate}</span>`);const h=c.length?`<br>${c.join(" ")}`:"",d=`<br><span class="cap-line">${cv(i)}</span>`;return`<div class="inspect-card" data-layer="${i.newest?"newest":i.dtc?"dtc":i.kind}"><b>${i.name}</b><br>NORAD ${i.norad} · ${i.objectId}<br>${i.inc.toFixed(2)}° inc · ${l} · ${i.kind}${h}${d}${e}</div>`}function _a(n,t=!1){if(!ae.orbit){Ut.setTrail(null);return}const e=Date.now();!t&&n===ki&&e-pa<18e3||(ki=n,pa=e,Oi.postMessage({type:"trail",index:n,t:e,minutes:96,samples:128}))}function xy(n,t,e){const i=ul(Mn,Date.now()).filter(r=>r.role!=="fading"&&ne[r.index]);if(!i.length||n<0||!ne[n]){Ge&&qt.setInspect('<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>'),ki!==-1&&(Ut.setTrail(null),ki=-1);return}Sn=n;const s=i.map(r=>{const a=[r.role];return r.role==="active"&&e!=null&&Number.isFinite(e)&&a.push(`${e.toFixed(1)}° off boresight`),Nu(r.index,t,`<br>${a.join(" · ")}`)});qt.setInspect(s.join("")),_a(n)}function Pl(n,t=!0){if(Sn=n,n<0){Ge||(qt.setInspect(null),Ut.setTrail(null),ki=-1);return}qt.setInspect(Nu(n,null)),t&&_a(n,!0)}Oi.onerror=n=>{qt.setLoading(null),qt.setStatus(n.message||"Worker failed")};Oi.onmessage=n=>{const t=n.data;if(t.type==="ready"){nr||qt.setLoading("Propagating constellation"),Sn=-1,Ut.setTrail(null),Ge||qt.setInspect(null),Ut.allocateSats(t.count),ui=new Float32Array(t.count*3),Ss=new Float32Array(0),An=new Float32Array(0),Oi.postMessage({type:"tick",t:Date.now()});return}if(t.type==="state"){An.length===0?(Ss=new Float32Array(t.xyz),An=new Float32Array(t.xyz)):(Ss=An,An=new Float32Array(t.xyz)),rl=al||t.t,al=t.t,nr||(nr=!0,qt.setLoading(null),Rs=!0);return}t.type==="trail"&&(t.index===Sn||Ge&&t.index===tn)&&Ut.setTrail(ae.orbit?t.xyz:null)};const va={x:0,y:0};Wn.addEventListener("pointerdown",n=>{va.x=n.clientX,va.y=n.clientY});Wn.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-va.x,n.clientY-va.y)>8||Ge)return;const t=Ut.pick(n.clientX,n.clientY,ne,ae);t>=0&&Pl(t)});var Th;(Th=pr.querySelector("#inspect"))==null||Th.addEventListener("click",n=>{if(Ge)return;const t=n.target;t!=null&&t.closest(".inspect-card")&&(n.preventDefault(),Pl(-1))});function bh(n){ne=n.sats,qt.setSource(n.source,ne.length,Pu(ne)),qt.setStatus(""),qt.setLoading("Initializing SGP4"),Oi.postMessage({type:"init",omm:n.omm})}async function yy(){qt.setLoading("Loading catalog");try{const[n,t]=await Promise.all([od(),kl()]);Di=t,bh(n);const e=()=>void Fl().then(i=>{i.omm.length<ne.length*.9||(ne=i.sats,qt.setSource(i.source,i.sats.length,Pu(i.sats)),qt.setStatus(""),Oi.postMessage({type:"init",omm:i.omm}))}).catch(()=>{});window.setTimeout(e,3e3),window.setInterval(e,2*3600*1e3)}catch{try{const[n,t]=await Promise.all([Fl(),kl()]);Di=t,bh(n)}catch(n){qt.setLoading(null),qt.setStatus(n instanceof Error?n.message:"Failed to load catalog")}}}function Dl(){if(document.hidden){hr=0;return}hr=requestAnimationFrame(Dl);try{const n=Date.now();Ut.setSun(new Date(n)),n-xh>=250&&(qt.setClock(new Date(n)),xh=n),nr&&my()}catch(n){console.error(n),qt.setStatus(n instanceof Error?n.message:"update failed")}Ut.render()}document.addEventListener("visibilitychange",()=>{!document.hidden&&!hr&&(hr=requestAnimationFrame(Dl))});hr=requestAnimationFrame(Dl);yy();const Fu=pr.querySelector(".chrome");jx(Fu);Fs()&&Fx(pr,Fu);setInterval(()=>{ne.length&&Oi.postMessage({type:"tick",t:Date.now()})},1e3);
