var Xu=Object.defineProperty;var $u=(n,t,e)=>t in n?Xu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var lt=(n,t,e)=>$u(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ri=6378.137,qu=398600.4418;function Yu(n){const t=86400/n;return Math.cbrt(qu*(t/(2*Math.PI))**2)-Ri}function Ii(n,t,e){const i=1/Ri;return[n*i,e*i,-t*i]}const ju=8*Math.PI/180,Eh=.0042,wh=.001;function Th(n){const t=Math.max(.0025,n*Math.tan(ju)),e=t/Eh;return{radial:e,length:n,satR:t,dishR:wh*e}}function Ku(n,t){const{satR:e,dishR:i}=Th(n),s=Math.max(0,Math.min(1,t));return i+(e-i)*s}function Nn(n,t,e=0){const i=n*Math.PI/180,s=t*Math.PI/180,r=(Ri+e)/Ri,a=Math.cos(i),o=r*a*Math.cos(s),l=r*a*Math.sin(s),c=r*Math.sin(i);return[o,c,-l]}function Zu(n){const[t,e,i]=n.location,s=Math.hypot(t,e,i);if(s<1e-8)return[n.camera[0],n.camera[1],n.camera[2]];const a=ll(Math.hypot(n.camera[0],n.camera[1],n.camera[2]),n.minDist,n.maxDist)/s;return[t*a,e*a,i*a]}function Ju(n){return n*Ri}function ll(n,t,e){return Math.max(t,Math.min(e,n))}const Ah=26.2,Ch=.54,Qu=1/500;function Rh(n){const t=Math.max(n,1.01);return(t+Ah)/Math.sqrt(Math.max(t*t-1,.01))/Ch}function td(n){return Rh(n)*Qu}function ed(n,t){const e=td(t),i=Rh(t),s=ll(n,0,1);return e+s*(i-e)}function nd(n){const t=n%360;return t<0?t+360:t}function id(n){return n.getTime()/864e5+24405875e-1}function sd(n){const e=(id(n)-2451545)/36525;let i=67310.54841+(876600*3600+8640184812866e-6)*e+.093104*e*e-62e-7*e*e*e;return i=(i%86400+86400)%86400,i/240*(Math.PI/180)}function Lh(n,t,e,i,s,r,a=1.02){const o=i-n,l=s-t,c=r-e,h=o*o+l*l+c*c;if(h<1e-12)return!1;let d=-(n*o+t*l+e*c)/h;d=ll(d,0,1);const u=n+o*d,f=t+l*d,g=e+c*d;return u*u+f*f+g*g>a*a}function rd(n){const t=Yu(n.MEAN_MOTION),e=n.INCLINATION;let i;t<315?i="deorbit":t<400&&e<68?i="vleo":t<430?i="raising":e>=68?i="polar":e<48?i="leo43":i="leo53";const s=Date.parse(n.EPOCH),r=Math.round(e),a=Math.round((n.RA_OF_ASC_NODE%360+360)%360/5)%72;return{name:n.OBJECT_NAME.trim(),norad:n.NORAD_CAT_ID,objectId:n.OBJECT_ID,kind:i,inc:e,raan:n.RA_OF_ASC_NODE,ma0:n.MEAN_ANOMALY,meanMotion:n.MEAN_MOTION,epochMs:Number.isFinite(s)?s:Date.now(),plane:r*100+a,altEpochKm:t,launch:ad(n.OBJECT_ID),dtc:/\[DTC\]/i.test(n.OBJECT_NAME),newest:!1}}function ad(n){const t=/^(\d{4})-(\d{3})/.exec((n??"").trim());return t?`${t[1]}-${t[2]}`:""}function od(n,t=3,e={}){const i=[...new Set(n.map(r=>r.launch).filter(Boolean))].sort().reverse().slice(0,t),s=new Set(i);for(const r of n){r.newest=s.has(r.launch);const a=e[r.launch];a&&(r.launchDate=a)}return i}function Ze(n){const t=n.replace(/^\//,"");return typeof document<"u"&&document.baseURI?new URL(t,document.baseURI).href:`/${t}`}async function ba(n,t){const e=new AbortController,i=setTimeout(()=>e.abort(),t);try{const s=await fetch(n,{signal:e.signal});if(!s.ok)throw new Error(`${n} → ${s.status}`);return await s.json()}finally{clearTimeout(i)}}function Ph(n){if(!Array.isArray(n))throw new Error("catalog is not an array");return n.filter(t=>t&&typeof t=="object"&&"MEAN_MOTION"in t)}let Nl=null;function ld(){return Nl??(Nl=ba(Ze("data/launch-dates.json"),8e3).then(n=>n&&typeof n=="object"?n:{}).catch(()=>({}))),Nl}async function Dh(n,t){const e=n.map(rd),i=od(e,3,await ld());return{omm:n,sats:e,source:t,fetchedAt:Date.now(),newest:i}}async function cd(){const n=Ph(await ba(Ze("data/starlink-omm.json"),2e4));if(n.length<100)throw new Error(`cached catalog only ${n.length} records`);return await Dh(n,"cache")}async function Fl(){const n=[{url:Ze("api/supgp"),source:"supgp"},{url:Ze("api/gp"),source:"gp"}];let t=null;for(const e of n)try{const i=Ph(await ba(e.url,2e4));if(i.length<100)throw new Error(`only ${i.length} records`);return await Dh(i,e.source)}catch(i){t=i}throw t instanceof Error?t:new Error("live catalog failed")}async function Ol(){const n=await ba(Ze("data/gateways.json"),1e4);return Array.isArray(n)?n.filter(t=>t&&typeof t.lat=="number"&&typeof t.lon=="number"):[]}function hd(n){if(n.length<5)return n;const t=n[0],e=(n[1]<<24|n[2]<<16|n[3]<<8|n[4])>>>0;return e===0&&n.length>5,(t&127)===0&&e>0&&5+e<=n.length?n.subarray(5,5+e):n}function Ra(n,t){let e=0,i=0;for(;t<n.length;){const s=n[t++];if(e+=(s&127)*2**i,(s&128)===0)return[e,t];if(i+=7,i>56)break}return[e,t]}function Ih(n,t=0,e=n.length){const i=new Map,s=new DataView(n.buffer,n.byteOffset,n.byteLength);let r=t;for(;r<e;){const[a,o]=Ra(n,r);r=o;const l=a>>>3,c=a&7;let h=null;if(c===0){const[u,f]=Ra(n,r);r=f,h={k:"varint",n:u}}else if(c===1){if(r+8>e)break;h={k:"f64",n:s.getFloat64(r,!0)},r+=8}else if(c===2){const[u,f]=Ra(n,r);if(r=f,r+u>e)break;h={k:"bytes",b:n.subarray(r,r+u)},r+=u}else if(c===5){if(r+4>e)break;h={k:"f32",n:s.getFloat32(r,!0)},r+=4}else break;if(!h)continue;const d=i.get(l);d?d.push(h):i.set(l,[h])}return i}function oe(n,t){var e;return(e=n.get(t))==null?void 0:e[0]}function Bn(n){return n&&n.k==="bytes"?Ih(n.b):null}function ei(n){if(n&&(n.k==="f32"&&Number.isFinite(n.n)||n.k==="f64"&&Number.isFinite(n.n)))return n.n}function fs(n){if(n&&(n.k==="f64"&&Number.isFinite(n.n)||n.k==="f32"&&Number.isFinite(n.n)))return n.n}function ho(n){return n&&n.k==="varint"?n.n:void 0}function aa(n){if(!(!n||n.k!=="bytes"))try{return new TextDecoder().decode(n.b)}catch{return}}function oa(n,t,e){if(!(n==null||!Number.isFinite(n))&&!(n<t||n>e))return n}function Kr(n,t,e={}){const i=oa(n,-360,360),s=oa(t,-5,95);i!=null&&(e.az=(i%360+360)%360),s!=null&&(e.el=s)}function Uh(n,t,e,i={}){const s=oa(n,-90,90),r=oa(t,-180,180);s!=null&&(i.lat=s),r!=null&&(i.lon=r),e!=null&&Number.isFinite(e)&&Math.abs(e)<2e4&&(i.altKm=e/1e3)}function ud(n,t){Kr(ei(oe(n,1011)),ei(oe(n,1012)),t);const e=Bn(oe(n,1027));e&&(Kr(ei(oe(e,4)),ei(oe(e,5)),t),(t.az==null||t.el==null)&&Kr(ei(oe(e,8)),ei(oe(e,9)),t));const i=Bn(oe(n,1015));if(i){const r=ho(oe(i,1));r!=null&&(t.gpsValid=r!==0);const a=ho(oe(i,2));a!=null&&(t.gpsSats=a)}const s=Bn(oe(n,1));s&&(t.hardware=aa(oe(s,2))??t.hardware,t.software=aa(oe(s,3))??t.software)}function dd(n,t){const e=Bn(oe(n,1));e&&Uh(fs(oe(e,1)),fs(oe(e,2)),fs(oe(e,3)),t)}function fd(n,t){t.hardware=aa(oe(n,2))??t.hardware,t.software=aa(oe(n,3))??t.software;const e=Bn(oe(n,8));if(e){const s=ho(oe(e,1));s!=null&&(t.locationEnabled=s!==0),s!==0&&Uh(fs(oe(e,2)),fs(oe(e,3)),fs(oe(e,4)),t)}const i=Bn(oe(n,9));i&&Kr(ei(oe(i,1)),ei(oe(i,2)),t)}function pd(n){const t=hd(n),e=Ih(t),i={},s=Bn(oe(e,2004));s&&ud(s,i);const r=Bn(oe(e,1017));r&&dd(r,i);const a=Bn(oe(e,6001));return a&&fd(a,i),i}function md(n){const t={};for(const e of n)e.lat!=null&&(t.lat=e.lat),e.lon!=null&&(t.lon=e.lon),e.altKm!=null&&(t.altKm=e.altKm),e.az!=null&&(t.az=e.az),e.el!=null&&(t.el=e.el),e.gpsValid!=null&&(t.gpsValid=e.gpsValid),e.gpsSats!=null&&(t.gpsSats=e.gpsSats),e.hardware&&(t.hardware=e.hardware),e.software&&(t.software=e.software),e.locationEnabled!=null&&(t.locationEnabled=e.locationEnabled);return t}function gd(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}async function _d(n=3500){const t=new AbortController,e=setTimeout(()=>t.abort(),n);try{const i=await fetch(Ze("api/dish"),{signal:t.signal,cache:"no-store"}),s=await i.json();if(!s.ok&&!s.status&&!s.diagnostics&&!s.location)return{reachable:!1,error:s.error||`dish ${i.status}`};const r=[];for(const l of["diagnostics","status","location"]){const c=s[l];if(c)try{r.push(pd(gd(c)))}catch{}}const a=md(r),o=s.ok!==!1&&(a.az!=null||a.el!=null||a.lat!=null);return{...a,reachable:o,error:o?void 0:s.error}}catch(i){return{reachable:!1,error:i instanceof Error?i.message:"dish unreachable"}}finally{clearTimeout(e)}}const Nh=500,cl={active:-1,previous:-1,fading:-1,fadeUntil:0};function vd(n,t,e){const i=t[0]??-1;let s=xd(n,i,e);if(s.previous>=0&&t.length>0&&!t.includes(s.previous)&&s.previous!==s.active){const r=t.find(a=>a!==s.active)??-1;s={...s,previous:r}}if(s.previous<0){const r=t.find(a=>a!==s.active)??-1;r>=0&&(s={...s,previous:r})}return s}function xd(n,t,e){let{active:i,previous:s,fading:r,fadeUntil:a}=n;return r>=0&&e>=a&&(r=-1),t!==i&&(i>=0&&(s>=0&&s!==t&&s!==i&&(r=s,a=e+Nh),s=i),i=t),s===i&&(s=-1),(r===i||r===s)&&(r=-1),{active:i,previous:s,fading:r,fadeUntil:a}}function hl(n,t){const e=n.fading>=0&&t<n.fadeUntil?n.fading:-1,i=e>=0?(n.fadeUntil-t)/Nh:0,s=[];return n.active>=0&&s.push({index:n.active,role:"active",strength:1}),n.previous>=0&&s.push({index:n.previous,role:"previous",strength:.55}),e>=0&&s.push({index:e,role:"fading",strength:.35*i}),s}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="170",ps={ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,kl=1,Md=2,Fh=1,Sd=2,Pn=3,Hn=0,Ue=1,un=2,oi=0,Ai=1,Ke=2,Bl=3,zl=4,bd=5,Si=100,Ed=101,wd=102,Td=103,Ad=104,Cd=200,Rd=201,Ld=202,Pd=203,uo=204,fo=205,Dd=206,Id=207,Ud=208,Nd=209,Fd=210,Od=211,kd=212,Bd=213,zd=214,po=0,mo=1,go=2,xs=3,_o=4,vo=5,xo=6,yo=7,Oh=0,Gd=1,Hd=2,li=0,Vd=1,Wd=2,Xd=3,$d=4,qd=5,Yd=6,jd=7,kh=300,ys=301,Ms=302,Mo=303,So=304,Ea=306,ir=1e3,Fn=1001,bo=1002,Je=1003,Kd=1004,pr=1005,rn=1006,La=1007,Ei=1008,bn=1009,Bh=1010,zh=1011,sr=1012,dl=1013,Li=1014,Mn=1015,hr=1016,fl=1017,pl=1018,Ss=1020,Gh=35902,Hh=1021,Vh=1022,an=1023,Wh=1024,Xh=1025,ms=1026,bs=1027,ml=1028,gl=1029,$h=1030,_l=1031,vl=1033,Zr=33776,Jr=33777,Qr=33778,ta=33779,Eo=35840,wo=35841,To=35842,Ao=35843,Co=36196,Ro=37492,Lo=37496,Po=37808,Do=37809,Io=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,ko=37815,Bo=37816,zo=37817,Go=37818,Ho=37819,Vo=37820,Wo=37821,ea=36492,Xo=36494,$o=36495,qh=36283,qo=36284,Yo=36285,jo=36286,Zd=3200,Jd=3201,Qd=0,tf=1,ii="",Pe="srgb",Cs="srgb-linear",wa="linear",ue="srgb",Bi=7680,Gl=519,ef=512,nf=513,sf=514,Yh=515,rf=516,af=517,of=518,lf=519,Ko=35044,qn=35048,Hl="300 es",On=2e3,la=2001;class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const Js=Math.PI/180,rr=180/Math.PI;function zn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function xl(n,t){return(n%t+t)%t}function cf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function hf(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function uf(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function df(n,t=1){return t-Math.abs(xl(n,t*2)-t)}function ff(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function pf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function mf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function gf(n,t){return n+Math.random()*(t-n)}function _f(n){return n*(.5-Math.random())}function vf(n){n!==void 0&&(Vl=n);let t=Vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xf(n){return n*Js}function yf(n){return n*rr}function Mf(n){return(n&n-1)===0&&n!==0}function Sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ef(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ls={DEG2RAD:Js,RAD2DEG:rr,generateUUID:zn,clamp:Be,euclideanModulo:xl,mapLinear:cf,inverseLerp:hf,lerp:Qs,damp:uf,pingpong:df,smoothstep:ff,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:_f,seededRandom:vf,degToRad:xf,radToDeg:yf,isPowerOfTwo:Mf,ceilPowerOfTwo:Sf,floorPowerOfTwo:bf,setQuaternionFromProperEuler:Ef,normalize:ce,denormalize:dn};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,i,s,r,a,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],x=s[7],U=s[2],T=s[5],C=s[8];return r[0]=a*_+o*b+l*U,r[3]=a*m+o*M+l*T,r[6]=a*p+o*x+l*C,r[1]=c*_+h*b+d*U,r[4]=c*m+h*M+d*T,r[7]=c*p+h*x+d*C,r[2]=u*_+f*b+g*U,r[5]=u*m+f*M+g*T,r[8]=u*p+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new Vt;function jh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){const n=ar("canvas");return n.style.display="block",n}const Wl={};function Ws(n){n in Wl||(Wl[n]=!0,console.warn(n))}function Tf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Af(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=gs(n.r),n.g=gs(n.g),n.b=gs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ii?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Xl=[.64,.33,.3,.6,.15,.06],$l=[.2126,.7152,.0722],ql=[.3127,.329],Yl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Cs]:{primaries:Xl,whitePoint:ql,transfer:wa,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:$l,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Xl,whitePoint:ql,transfer:ue,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:$l,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let zi;class Rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=ar("canvas")),zi.width=t.width,zi.height=t.height;const i=zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lf=0;class Kh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Da(s[a].image)):r.push(Da(s[a]))}else r=Da(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pf=0;class Ne extends Ui{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,i=Fn,s=Fn,r=rn,a=Ei,o=an,l=bn,c=Ne.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=zn(),this.name="",this.source=new Kh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=kh;Ne.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,U=(p+1)/2,T=(h+u)/4,C=(d+_)/4,P=(g+m)/4;return M>x&&M>U?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=C/i):x>U?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=P/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=C/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Df extends Ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ne(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Kh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Df{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zh extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class If extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class di{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const U=Math.sqrt(M),T=Math.atan2(U,p*b);m=Math.sin(m*T)/U,o=Math.sin(o*T)/U}const x=o*b;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+_*x,m===1-o){const U=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=U,c*=U,h*=U,d*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new D,Kl=new di;class Ni{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),gr.subVectors(this.max,Us),Gi.subVectors(t.a,Us),Hi.subVectors(t.b,Us),Vi.subVectors(t.c,Us),Yn.subVectors(Hi,Gi),jn.subVectors(Vi,Hi),pi.subVectors(Gi,Vi);let e=[0,-Yn.z,Yn.y,0,-jn.z,jn.y,0,-pi.z,pi.y,Yn.z,0,-Yn.x,jn.z,0,-jn.x,pi.z,0,-pi.x,-Yn.y,Yn.x,0,-jn.y,jn.x,0,-pi.y,pi.x,0];return!Ua(e,Gi,Hi,Vi,gr)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,Gi,Hi,Vi,gr))?!1:(_r.crossVectors(Yn,jn),e=[_r.x,_r.y,_r.z],Ua(e,Gi,Hi,Vi,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Tn=[new D,new D,new D,new D,new D,new D,new D,new D],ln=new D,mr=new Ni,Gi=new D,Hi=new D,Vi=new D,Yn=new D,jn=new D,pi=new D,Us=new D,gr=new D,_r=new D,mi=new D;function Ua(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mi.fromArray(n,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=i.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Uf=new Ni,Ns=new D,Na=new D;class Fi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Uf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Na)),this.expandByPoint(Ns.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new D,Fa=new D,vr=new D,Kn=new D,Oa=new D,xr=new D,ka=new D;class ur{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Fa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(vr),o=Kn.dot(this.direction),l=-Kn.dot(vr),c=Kn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fa).addScaledVector(vr,u),f}intersectSphere(t,e){An.subVectors(t.center,this.origin);const i=An.dot(this.direction),s=An.dot(An)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,s,r){Oa.subVectors(e,t),xr.subVectors(i,t),ka.crossVectors(Oa,xr);let a=this.direction.dot(ka),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(xr.crossVectors(Kn,xr));if(l<0)return null;const c=o*this.direction.dot(Oa.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(ka);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Ff)}lookAt(t,e,i){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Zn.crossVectors(i,Ye),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Zn.crossVectors(i,Ye)),Zn.normalize(),yr.crossVectors(Ye,Zn),s[0]=Zn.x,s[4]=yr.x,s[8]=Ye.x,s[1]=Zn.y,s[5]=yr.y,s[9]=Ye.y,s[2]=Zn.z,s[6]=yr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],x=i[11],U=i[15],T=s[0],C=s[4],P=s[8],E=s[12],y=s[1],R=s[5],H=s[9],W=s[13],Z=s[2],N=s[6],I=s[10],z=s[14],L=s[3],X=s[7],tt=s[11],it=s[15];return r[0]=a*T+o*y+l*Z+c*L,r[4]=a*C+o*R+l*N+c*X,r[8]=a*P+o*H+l*I+c*tt,r[12]=a*E+o*W+l*z+c*it,r[1]=h*T+d*y+u*Z+f*L,r[5]=h*C+d*R+u*N+f*X,r[9]=h*P+d*H+u*I+f*tt,r[13]=h*E+d*W+u*z+f*it,r[2]=g*T+_*y+m*Z+p*L,r[6]=g*C+_*R+m*N+p*X,r[10]=g*P+_*H+m*I+p*tt,r[14]=g*E+_*W+m*z+p*it,r[3]=b*T+M*y+x*Z+U*L,r[7]=b*C+M*R+x*N+U*X,r[11]=b*P+M*H+x*I+U*tt,r[15]=b*E+M*W+x*z+U*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,M=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,x=h*_*c-g*d*c+g*o*f-a*_*f-h*o*p+a*d*p,U=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,T=e*b+i*M+s*x+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=b*C,t[1]=(_*u*r-d*m*r-_*s*f+i*m*f+d*s*p-i*u*p)*C,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*C,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*C,t[4]=M*C,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*C,t[8]=x*C,t[9]=(g*d*r-h*_*r-g*i*f+e*_*f+h*i*p-e*d*p)*C,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*C,t[12]=U*C,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*m+e*d*m)*C,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,b=l*c,M=l*h,x=l*d,U=i.x,T=i.y,C=i.z;return s[0]=(1-(_+p))*U,s[1]=(f+x)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+M)*C,s[9]=(m-b)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const c=1/r,h=1/a,d=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=On){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,g;if(o===On)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=On){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*c,f=(i+s)*h;let g,_;if(o===On)g=(a+r)*d,_=-2*d;else if(o===la)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Wi=new D,cn=new fe,Nf=new D(0,0,0),Ff=new D(1,1,1),Zn=new D,yr=new D,Ye=new D,Zl=new fe,Jl=new di;class Vn{constructor(t=0,e=0,i=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Of=0;const Ql=new D,Xi=new di,Cn=new fe,Mr=new D,Fs=new D,kf=new D,Bf=new di,tc=new D(1,0,0),ec=new D(0,1,0),nc=new D(0,0,1),ic={type:"added"},zf={type:"removed"},$i={type:"childadded",child:null},Ba={type:"childremoved",child:null};class Fe extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new D,e=new Vn,i=new di,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Vt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mr.copy(t):Mr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Fs,Mr,this.up):Cn.lookAt(Mr,Fs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new D(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new D,Rn=new D,za=new D,Ln=new D,qi=new D,Yi=new D,sc=new D,Ga=new D,Ha=new D,Va=new D,Wa=new be,Xa=new be,$a=new be;class sn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hn.subVectors(s,e),Rn.subVectors(i,e),za.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Rn),l=hn.dot(za),c=Rn.dot(Rn),h=Rn.dot(za),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Wa.setScalar(0),Xa.setScalar(0),$a.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,i),$a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,i,s){return hn.subVectors(i,e),Rn.subVectors(t,e),hn.cross(Rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),hn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,i),Yi.subVectors(r,i),Ga.subVectors(t,i);const l=qi.dot(Ga),c=Yi.dot(Ga);if(l<=0&&c<=0)return e.copy(i);Ha.subVectors(t,s);const h=qi.dot(Ha),d=Yi.dot(Ha);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(qi,a);Va.subVectors(t,r);const f=qi.dot(Va),g=Yi.dot(Va);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Yi,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return sc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(sc,o);const p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function qa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=xl(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=Jh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Qt.fromWorkingColorSpace(ke.copy(this),t),Math.round(Be(ke.r*255,0,255))*65536+Math.round(Be(ke.g*255,0,255))*256+Math.round(Be(ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(ke.copy(this),e);const i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Pe){Qt.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,s=ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Sr);const i=Qs(Jn.h,Sr.h,e),s=Qs(Jn.s,Sr.s,e),r=Qs(Jn.l,Sr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new kt;kt.NAMES=Jh;let Gf=0;class Oi extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=zn(),this.name="",this.blending=Ai,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==fo&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sn extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new D,br=new Dt;class Kt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ko,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=dn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}}class Qh extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class tu extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Hf=0;const tn=new fe,Ya=new Fe,ji=new D,je=new Ni,Os=new Ni,Le=new D;class _e extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?tu:Qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(je.min,Os.min),je.expandByPoint(Le),Le.addVectors(je.max,Os.max),je.expandByPoint(Le)):(je.expandByPoint(Os.min),je.expandByPoint(Os.max))}je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Le.add(ji)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,d=new D,u=new Dt,f=new Dt,g=new Dt,_=new D,m=new D;function p(P,E,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,y),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(_),o[E].add(_),o[y].add(_),l[P].add(m),l[E].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){const y=b[P],R=y.start,H=y.count;for(let W=R,Z=R+H;W<Z;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new D,x=new D,U=new D,T=new D;function C(P){U.fromBufferAttribute(s,P),T.copy(U);const E=o[P];M.copy(E),M.sub(U.multiplyScalar(U.dot(E))).normalize(),x.crossVectors(T,E);const R=x.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,E=b.length;P<E;++P){const y=b[P],R=y.start,H=y.count;for(let W=R,Z=R+H;W<Z;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Kt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new fe,gi=new ur,Er=new Fi,ac=new D,wr=new D,Tr=new D,Ar=new D,ja=new D,Cr=new D,oc=new D,Rr=new D;class Se extends Fe{constructor(t=new _e,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(ja.fromBufferAttribute(d,t),a?Cr.addScaledVector(ja,h):Cr.addScaledVector(ja.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(Er.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Er,ac)===null||gi.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(r).invert(),gi.copy(t.ray).applyMatrix4(rc),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,U=M;x<U;x+=3){const T=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);s=Lr(this,p,t,i,c,h,d,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Lr(this,a,t,i,c,h,d,b,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,U=M;x<U;x+=3){const T=x,C=x+1,P=x+2;s=Lr(this,p,t,i,c,h,d,T,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,M=m+1,x=m+2;s=Lr(this,a,t,i,c,h,d,b,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Vf(n,t,e,i,s,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:n}}function Lr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,wr),n.getVertexPosition(l,Tr),n.getVertexPosition(c,Ar);const h=Vf(n,t,e,i,wr,Tr,Ar,oc);if(h){const d=new D;sn.getBarycoord(oc,wr,Tr,Ar,d),s&&(h.uv=sn.getInterpolatedAttribute(s,o,l,c,d,new Dt)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,d,new Dt)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};sn.getNormal(wr,Tr,Ar,u.normal),h.face=u,h.barycoord=d}return h}class dr extends _e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function g(_,m,p,b,M,x,U,T,C,P,E){const y=x/C,R=U/P,H=x/2,W=U/2,Z=T/2,N=C+1,I=P+1;let z=0,L=0;const X=new D;for(let tt=0;tt<I;tt++){const it=tt*R-W;for(let ft=0;ft<N;ft++){const At=ft*y-H;X[_]=At*b,X[m]=it*M,X[p]=Z,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(ft/C),d.push(1-tt/P),z+=1}}for(let tt=0;tt<P;tt++)for(let it=0;it<C;it++){const ft=u+it+N*tt,At=u+it+N*(tt+1),Y=u+(it+1)+N*(tt+1),et=u+(it+1)+N*tt;l.push(ft,At,et),l.push(At,Y,et),L+=6}o.addGroup(f,L,E),f+=L,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){const t={};for(let e=0;e<n.length;e++){const i=Es(n[e]);for(const s in i)t[s]=i[s]}return t}function Wf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Xf={clone:Es,merge:He};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class nu extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new D,lc=new Dt,cc=new Dt;class nn extends nu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,Zi=1;class Yf extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Ki,Zi,t,e);s.layers=this.layers,this.add(s);const r=new nn(Ki,Zi,t,e);r.layers=this.layers,this.add(r);const a=new nn(Ki,Zi,t,e);a.layers=this.layers,this.add(a);const o=new nn(Ki,Zi,t,e);o.layers=this.layers,this.add(o);const l=new nn(Ki,Zi,t,e);l.layers=this.layers,this.add(l);const c=new nn(Ki,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class iu extends Ne{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jf extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new iu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:oi});r.uniforms.tEquirect.value=e;const a=new Se(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=rn),new Yf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Ka=new D,Kf=new D,Zf=new Vt;class ni{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ka.subVectors(i,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Fi,Pr=new D;class su{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,m-f,x-p).normalize(),i[1].setComponents(l+r,u+c,m+f,x+p).normalize(),i[2].setComponents(l+a,u+h,m+g,x+b).normalize(),i[3].setComponents(l-a,u-h,m-g,x-b).normalize(),i[4].setComponents(l-o,u-d,m-_,x-M).normalize(),e===On)i[5].setComponents(l+o,u+d,m+_,x+M).normalize();else if(e===la)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ru(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jf(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ta extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*u-a;for(let M=0;M<c;M++){const x=M*d-r;g.push(x,-b,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const M=b+c*p,x=b+c*(p+1),U=b+1+c*(p+1),T=b+1+c*p;f.push(M,x,T),f.push(x,U,T)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Qf,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:_p,color_fragment:vp,color_pars_fragment:xp,color_pars_vertex:yp,color_vertex:Mp,common:Sp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Cp,colorspace_fragment:Rp,colorspace_pars_fragment:Lp,envmap_fragment:Pp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Ip,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Xp,envmap_vertex:Np,fog_vertex:Fp,fog_pars_vertex:Op,fog_fragment:kp,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Wp,lights_toon_fragment:$p,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Qp,lights_fragment_end:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:am,map_particle_fragment:om,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:_m,normal_pars_fragment:vm,normal_pars_vertex:xm,normal_vertex:ym,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:wm,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Cm,project_vertex:Rm,dithering_fragment:Lm,dithering_pars_fragment:Pm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Nm,shadowmap_vertex:Fm,shadowmask_pars_fragment:Om,skinbase_vertex:km,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:$m,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:jm,uv_vertex:Km,worldpos_vertex:Zm,background_vert:Jm,background_frag:Qm,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:ag,distanceRGBA_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:_g,meshnormal_vert:vg,meshnormal_frag:xg,meshphong_vert:yg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:bg,meshtoon_vert:Eg,meshtoon_frag:wg,points_vert:Tg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Lg,sprite_frag:Pg},dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},xn={basic:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:He([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:He([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:He([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:He([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:He([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:He([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:He([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:He([dt.lights,dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};xn.physical={uniforms:He([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Dr={r:0,b:0,g:0},vi=new Vn,Dg=new fe;function Ig(n,t,e,i,s,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const x=g(b);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===Ea)?(h===void 0&&(h=new Se(new dr(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Es(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(M.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(vi)),h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ue,(d!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Se(new Ta(2,2),new Ae({name:"BackgroundMaterial",uniforms:Es(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Dr,eu(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m}}function Ug(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(y,R,H,W,Z){let N=!1;const I=d(W,H,R);r!==I&&(r=I,c(r.object)),N=f(y,W,H,Z),N&&g(y,W,H,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(y,R,H,W),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,R,H){const W=H.wireframe===!0;let Z=i[y.id];Z===void 0&&(Z={},i[y.id]=Z);let N=Z[R.id];N===void 0&&(N={},Z[R.id]=N);let I=N[W];return I===void 0&&(I=u(l()),N[W]=I),I}function u(y){const R=[],H=[],W=[];for(let Z=0;Z<e;Z++)R[Z]=0,H[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:W,object:y,attributes:{},index:null}}function f(y,R,H,W){const Z=r.attributes,N=R.attributes;let I=0;const z=H.getAttributes();for(const L in z)if(z[L].location>=0){const tt=Z[L];let it=N[L];if(it===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;I++}return r.attributesNum!==I||r.index!==W}function g(y,R,H,W){const Z={},N=R.attributes;let I=0;const z=H.getAttributes();for(const L in z)if(z[L].location>=0){let tt=N[L];tt===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor));const it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),Z[L]=it,I++}r.attributes=Z,r.attributesNum=I,r.index=W}function _(){const y=r.newAttributes;for(let R=0,H=y.length;R<H;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const H=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;H[y]=1,W[y]===0&&(n.enableVertexAttribArray(y),W[y]=1),Z[y]!==R&&(n.vertexAttribDivisor(y,R),Z[y]=R)}function b(){const y=r.newAttributes,R=r.enabledAttributes;for(let H=0,W=R.length;H<W;H++)R[H]!==y[H]&&(n.disableVertexAttribArray(H),R[H]=0)}function M(y,R,H,W,Z,N,I){I===!0?n.vertexAttribIPointer(y,R,H,Z,N):n.vertexAttribPointer(y,R,H,W,Z,N)}function x(y,R,H,W){_();const Z=W.attributes,N=H.getAttributes(),I=R.defaultAttributeValues;for(const z in N){const L=N[z];if(L.location>=0){let X=Z[z];if(X===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){const tt=X.normalized,it=X.itemSize,ft=t.get(X);if(ft===void 0)continue;const At=ft.buffer,Y=ft.type,et=ft.bytesPerElement,mt=Y===n.INT||Y===n.UNSIGNED_INT||X.gpuType===dl;if(X.isInterleavedBufferAttribute){const ht=X.data,Tt=ht.stride,Ut=X.offset;if(ht.isInstancedInterleavedBuffer){for(let Ft=0;Ft<L.locationSize;Ft++)p(L.location+Ft,ht.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ft=0;Ft<L.locationSize;Ft++)m(L.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Ft=0;Ft<L.locationSize;Ft++)M(L.location+Ft,it/L.locationSize,Y,tt,Tt*et,(Ut+it/L.locationSize*Ft)*et,mt)}else{if(X.isInstancedBufferAttribute){for(let ht=0;ht<L.locationSize;ht++)p(L.location+ht,X.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<L.locationSize;ht++)m(L.location+ht);n.bindBuffer(n.ARRAY_BUFFER,At);for(let ht=0;ht<L.locationSize;ht++)M(L.location+ht,it/L.locationSize,Y,tt,it*et,it/L.locationSize*ht*et,mt)}}else if(I!==void 0){const tt=I[z];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(L.location,tt);break;case 3:n.vertexAttrib3fv(L.location,tt);break;case 4:n.vertexAttrib4fv(L.location,tt);break;default:n.vertexAttrib1fv(L.location,tt)}}}}b()}function U(){P();for(const y in i){const R=i[y];for(const H in R){const W=R[H];for(const Z in W)h(W[Z].object),delete W[Z];delete R[H]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const H in R){const W=R[H];for(const Z in W)h(W[Z].object),delete W[Z];delete R[H]}delete i[y.id]}function C(y){for(const R in i){const H=i[R];if(H[y.id]===void 0)continue;const W=H[y.id];for(const Z in W)h(W[Z].object),delete W[Z];delete H[y.id]}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Ng(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==an&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==bn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mn&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:U,maxSamples:T}}function Og(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ni,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,M=b*4;let x=p.clippingState||null;l.value=x,x=h(g,u,M,f);for(let U=0;U!==M;++U)x[U]=e[U];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function kg(n){let t=new WeakMap;function e(a,o){return o===Mo?a.mapping=ys:o===So&&(a.mapping=Ms),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Mo||o===So)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new jf(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Bg extends nu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ds=4,hc=[.125,.215,.35,.446,.526,.582],bi=20,Za=new Bg,uc=new kt;let Ja=null,Qa=0,to=0,eo=!1;const Mi=(1+Math.sqrt(5))/2,Ji=1/Mi,dc=[new D(-Mi,Ji,0),new D(Mi,Ji,0),new D(-Ji,0,Mi),new D(Ji,0,Mi),new D(0,Mi,-Ji),new D(0,Mi,Ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:hr,format:an,colorSpace:Cs,depthBuffer:!1},s=pc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){const e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,i,s){const o=new nn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(uc),h.toneMapping=li,h.autoClear=!1;const f=new Sn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new Se(new dr,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(uc),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Ir(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ys||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Za)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=dc[(s-r-1)%dc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Se(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let b=0;for(let C=0;C<bi;++C){const P=C/_,E=Math.exp(-P*P/2);p.push(E),C===0?b+=E:C<m&&(b+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const x=this._sizeLods[s],U=3*x*(s>M-ds?s-M+ds:0),T=4*(this._cubeSize-x);Ir(e,U,T,3*x,2*x),l.setRenderTarget(e),l.render(d,Za)}}function zg(n){const t=[],e=[],i=[];let s=n;const r=n-ds+1+hc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ds?l=hc[a-n+ds-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,P=T>2?0:-1,E=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(E,_*g*T),M.set(u,m*g*T);const y=[T,T,T,T,T,T];x.set(y,p*g*T)}const U=new _e;U.setAttribute("position",new Kt(b,_)),U.setAttribute("uv",new Kt(M,m)),U.setAttribute("faceIndex",new Kt(x,p)),t.push(U),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pc(n,t,e){const i=new ui(n,t,e);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gg(n,t,e){const i=new Float32Array(bi),s=new D(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function mc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function gc(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Hg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Mo||l===So,h=l===ys||l===Ms;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new fc(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fc(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Vg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wg(n,t,e,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let M=0,x=b.length;M<x;M+=3){const U=b[M+0],T=b[M+1],C=b[M+2];u.push(U,T,T,C,C,U)}}else if(g!==void 0){const b=g.array;_=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){const U=M+0,T=M+1,C=M+2;u.push(U,T,T,C,C,U)}}else return;const m=new(jh(u)?tu:Qh)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Xg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*a,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $g(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,t,e){const i=new WeakMap,s=new be;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,U=1;x>t.maxTextureSize&&(U=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*U*4*d),C=new Zh(T,x,U,d);C.type=Mn,C.needsUpdate=!0;const P=M*4;for(let y=0;y<d;y++){const R=m[y],H=p[y],W=b[y],Z=x*U*4*y;for(let N=0;N<R.count;N++){const I=N*P;f===!0&&(s.fromBufferAttribute(R,N),T[Z+I+0]=s.x,T[Z+I+1]=s.y,T[Z+I+2]=s.z,T[Z+I+3]=0),g===!0&&(s.fromBufferAttribute(H,N),T[Z+I+4]=s.x,T[Z+I+5]=s.y,T[Z+I+6]=s.z,T[Z+I+7]=0),_===!0&&(s.fromBufferAttribute(W,N),T[Z+I+8]=s.x,T[Z+I+9]=s.y,T[Z+I+10]=s.z,T[Z+I+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new Dt(x,U)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Yg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class au extends Ne{constructor(t,e,i,s,r,a,o,l,c,h=ms){if(h!==ms&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ms&&(i=Li),i===void 0&&h===bs&&(i=Ss),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ou=new Ne,_c=new au(1,1),lu=new Zh,cu=new If,hu=new iu,vc=[],xc=[],yc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function Rs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=vc[s];if(r===void 0&&(r=new Float32Array(s),vc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Aa(n,t){let e=xc[t];e===void 0&&(e=new Int32Array(t),xc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function Zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function Qg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Sc.set(i),n.uniformMatrix2fv(this.addr,!1,Sc),Re(e,i)}}function t0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Mc.set(i),n.uniformMatrix3fv(this.addr,!1,Mc),Re(e,i)}}function e0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;yc.set(i),n.uniformMatrix4fv(this.addr,!1,yc),Re(e,i)}}function n0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function s0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function r0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function a0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function l0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function h0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_c.compareFunction=Yh,r=_c):r=ou,e.setTexture2D(t||r,s)}function u0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cu,s)}function d0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hu,s)}function f0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||lu,s)}function p0(n){switch(n){case 5126:return jg;case 35664:return Kg;case 35665:return Zg;case 35666:return Jg;case 35674:return Qg;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(n,t){n.uniform1fv(this.addr,t)}function g0(n,t){const e=Rs(t,this.size,2);n.uniform2fv(this.addr,e)}function _0(n,t){const e=Rs(t,this.size,3);n.uniform3fv(this.addr,e)}function v0(n,t){const e=Rs(t,this.size,4);n.uniform4fv(this.addr,e)}function x0(n,t){const e=Rs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y0(n,t){const e=Rs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M0(n,t){const e=Rs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S0(n,t){n.uniform1iv(this.addr,t)}function b0(n,t){n.uniform2iv(this.addr,t)}function E0(n,t){n.uniform3iv(this.addr,t)}function w0(n,t){n.uniform4iv(this.addr,t)}function T0(n,t){n.uniform1uiv(this.addr,t)}function A0(n,t){n.uniform2uiv(this.addr,t)}function C0(n,t){n.uniform3uiv(this.addr,t)}function R0(n,t){n.uniform4uiv(this.addr,t)}function L0(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ou,r[a])}function P0(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function D0(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hu,r[a])}function I0(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lu,r[a])}function U0(n){switch(n){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return v0;case 35674:return x0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return E0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}}class F0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U0(e.type)}}class O0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const no=/(\w+)(\])?(\[|\.)?/g;function bc(n,t){n.seq.push(t),n.map[t.id]=t}function k0(n,t,e){const i=n.name,s=i.length;for(no.lastIndex=0;;){const r=no.exec(i),a=no.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bc(e,c===void 0?new N0(o,n,t):new F0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new O0(o),bc(e,d)),e=d}}}class na{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);k0(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Ec(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const B0=37297;let z0=0;function G0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const wc=new Vt;function H0(n){Qt._getMatrix(wc,Qt.workingColorSpace,n);const t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+G0(n.getShaderSource(t),a)}else return s}function V0(n,t){const e=H0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W0(n,t){let e;switch(t){case Vd:e="Linear";break;case Wd:e="Reinhard";break;case Xd:e="Cineon";break;case $d:e="ACESFilmic";break;case Yd:e="AgX";break;case jd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new D;function X0(){Qt.getLuminanceCoefficients(Ur);const n=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function q0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xs(n){return n!==""}function Ac(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(n){return n.replace(j0,Z0)}const K0=new Map;function Z0(n,t){let e=$t[t];if(e===void 0){const i=K0.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Zo(e)}const J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(n){return n.replace(J0,Q0)}function Q0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function t_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function i_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function s_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function r_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=t_(e),c=e_(e),h=n_(e),d=i_(e),u=s_(e),f=$0(e),g=q0(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?$t.tonemapping_pars_fragment:"",e.toneMapping!==li?W0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),X0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Zo(a),a=Ac(a,e),a=Cc(a,e),o=Zo(o),o=Ac(o,e),o=Cc(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+a,x=b+p+o,U=Ec(s,s.VERTEX_SHADER,M),T=Ec(s,s.FRAGMENT_SHADER,x);s.attachShader(_,U),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(U).trim(),Z=s.getShaderInfoLog(T).trim();let N=!0,I=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,T);else{const z=Tc(s,U,"vertex"),L=Tc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+z+`
`+L)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||Z==="")&&(I=!1);I&&(R.diagnostics={runnable:N,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(U),s.deleteShader(T),P=new na(s,_),E=Y0(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,B0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=T,this}let a_=0;class o_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new l_(t),e.set(t,i)),i}}class l_{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}}function c_(n,t,e,i,s,r,a){const o=new yl,l=new o_,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,y,R,H,W){const Z=H.fog,N=W.geometry,I=E.isMeshStandardMaterial?H.environment:null,z=(E.isMeshStandardMaterial?e:t).get(E.envMap||I),L=z&&z.mapping===Ea?z.image.height:null,X=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=tt!==void 0?tt.length:0;let ft=0;N.morphAttributes.position!==void 0&&(ft=1),N.morphAttributes.normal!==void 0&&(ft=2),N.morphAttributes.color!==void 0&&(ft=3);let At,Y,et,mt;if(X){const Q=xn[X];At=Q.vertexShader,Y=Q.fragmentShader}else At=E.vertexShader,Y=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),mt=l.getFragmentShaderID(E);const ht=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Ut=W.isInstancedMesh===!0,Ft=W.isBatchedMesh===!0,ne=!!E.map,qt=!!E.matcap,le=!!z,O=!!E.aoMap,we=!!E.lightMap,Wt=!!E.bumpMap,Gt=!!E.normalMap,St=!!E.displacementMap,te=!!E.emissiveMap,Ct=!!E.metalnessMap,w=!!E.roughnessMap,v=E.anisotropy>0,G=E.clearcoat>0,J=E.dispersion>0,st=E.iridescence>0,j=E.sheen>0,ot=E.transmission>0,at=v&&!!E.anisotropyMap,yt=G&&!!E.clearcoatMap,Yt=G&&!!E.clearcoatNormalMap,rt=G&&!!E.clearcoatRoughnessMap,vt=st&&!!E.iridescenceMap,It=st&&!!E.iridescenceThicknessMap,Nt=j&&!!E.sheenColorMap,_t=j&&!!E.sheenRoughnessMap,Ht=!!E.specularMap,Ot=!!E.specularColorMap,he=!!E.specularIntensityMap,F=ot&&!!E.transmissionMap,ut=ot&&!!E.thicknessMap,K=!!E.gradientMap,nt=!!E.alphaMap,gt=E.alphaTest>0,pt=!!E.alphaHash,Bt=!!E.extensions;let A=li;E.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(A=n.toneMapping);const V={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:At,fragmentShader:Y,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&W._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&W.instanceColor!==null,instancingMorph:Ut&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Cs,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:qt,envMap:le,envMapMode:le&&z.mapping,envMapCubeUVHeight:L,aoMap:O,lightMap:we,bumpMap:Wt,normalMap:Gt,displacementMap:u&&St,emissiveMap:te,normalMapObjectSpace:Gt&&E.normalMapType===tf,normalMapTangentSpace:Gt&&E.normalMapType===Qd,metalnessMap:Ct,roughnessMap:w,anisotropy:v,anisotropyMap:at,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:rt,dispersion:J,iridescence:st,iridescenceMap:vt,iridescenceThicknessMap:It,sheen:j,sheenColorMap:Nt,sheenRoughnessMap:_t,specularMap:Ht,specularColorMap:Ot,specularIntensityMap:he,transmission:ot,transmissionMap:F,thicknessMap:ut,gradientMap:K,opaque:E.transparent===!1&&E.blending===Ai&&E.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:pt,combine:E.combine,mapUv:ne&&_(E.map.channel),aoMapUv:O&&_(E.aoMap.channel),lightMapUv:we&&_(E.lightMap.channel),bumpMapUv:Wt&&_(E.bumpMap.channel),normalMapUv:Gt&&_(E.normalMap.channel),displacementMapUv:St&&_(E.displacementMap.channel),emissiveMapUv:te&&_(E.emissiveMap.channel),metalnessMapUv:Ct&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:at&&_(E.anisotropyMap.channel),clearcoatMapUv:yt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(E.sheenRoughnessMap.channel),specularMapUv:Ht&&_(E.specularMap.channel),specularColorMapUv:Ot&&_(E.specularColorMap.channel),specularIntensityMapUv:he&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:ut&&_(E.thicknessMap.channel),alphaMapUv:nt&&_(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Gt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!N.attributes.uv&&(ne||nt),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:W.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:A,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&Qt.getTransfer(E.map.colorSpace)===ue,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(E.emissiveMap.colorSpace)===ue,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===un,flipSided:E.side===Ue,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Bt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&E.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)y.push(R),y.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(b(y,E),M(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function b(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function M(E,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const y=g[E.type];let R;if(y){const H=xn[y];R=Xf.clone(H.uniforms)}else R=E.uniforms;return R}function U(E,y){let R;for(let H=0,W=h.length;H<W;H++){const Z=h[H];if(Z.cacheKey===y){R=Z,++R.usedTimes;break}}return R===void 0&&(R=new r_(n,y,E,r),h.push(R)),R}function T(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:U,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function h_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function u_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,f,g,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||u_),i.length>1&&i.sort(u||Pc),s.length>1&&s.sort(u||Pc)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function d_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Dc,n.set(i,[a])):s>=r.length?(a=new Dc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function f_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function p_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let m_=0;function g_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function __(n){const t=new f_,e=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new fe,a=new fe;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,M=0,x=0,U=0,T=0,C=0;c.sort(g_);for(let E=0,y=c.length;E<y;E++){const R=c[E],H=R.color,W=R.intensity,Z=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*W,d+=H.g*W,u+=H.b*W;else if(R.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(R.sh.coefficients[I],W);C++}else if(R.isDirectionalLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const z=R.shadow,L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.directionalShadow[f]=L,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=R.shadow.matrix,b++}i.directional[f]=I,f++}else if(R.isSpotLight){const I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(H).multiplyScalar(W),I.distance=Z,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,i.spot[_]=I;const z=R.shadow;if(R.map&&(i.spotLightMap[U]=R.map,U++,z.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=z.matrix,R.castShadow){const L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.spotShadow[_]=L,i.spotShadowMap[_]=N,x++}_++}else if(R.isRectAreaLight){const I=t.get(R);I.color.copy(H).multiplyScalar(W),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=I,m++}else if(R.isPointLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){const z=R.shadow,L=e.get(R);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=I,g++}else if(R.isHemisphereLight){const I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(W),I.groundColor.copy(R.groundColor).multiplyScalar(W),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==U||P.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+U-T,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=U,P.numLightProbes=C,i.version=m_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Ic(n){const t=new __(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function v_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ic(n),t.set(s,[o])):r>=a.length?(o=new Ic(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class x_ extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class y_ extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`;function b_(n,t,e){let i=new su;const s=new Dt,r=new Dt,a=new be,o=new x_({depthPacking:Jd}),l=new y_,c={},h=e.maxTextureSize,d={[Hn]:Ue,[Ue]:Hn,[un]:un},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:M_,fragmentShader:S_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Se(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),H=n.state;H.setBlending(oi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=p!==Pn&&this.type===Pn,Z=p===Pn&&this.type!==Pn;for(let N=0,I=T.length;N<I;N++){const z=T[N],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const X=L.getFrameExtents();if(s.multiply(X),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,L.mapSize.y=r.y)),L.map===null||W===!0||Z===!0){const it=this.type!==Pn?{minFilter:Je,magFilter:Je}:{};L.map!==null&&L.map.dispose(),L.map=new ui(s.x,s.y,it),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();const tt=L.getViewportCount();for(let it=0;it<tt;it++){const ft=L.getViewport(it);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),H.viewport(a),L.updateMatrices(z,it),i=L.getFrustum(),x(C,P,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===Pn&&b(L,P),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,y,R)};function b(T,C){const P=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,P,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,P,f,_,null)}function M(T,C,P,E){let y=null;const R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=y.uuid,W=C.uuid;let Z=c[H];Z===void 0&&(Z={},c[H]=Z);let N=Z[W];N===void 0&&(N=y.clone(),Z[W]=N,C.addEventListener("dispose",U)),y=N}if(y.visible=C.visible,y.wireframe=C.wireframe,E===Pn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=n.properties.get(y);H.light=P}return y}function x(T,C,P,E,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Pn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const W=t.update(T),Z=T.material;if(Array.isArray(Z)){const N=W.groups;for(let I=0,z=N.length;I<z;I++){const L=N[I],X=Z[L.materialIndex];if(X&&X.visible){const tt=M(T,X,E,y);T.onBeforeShadow(n,T,C,P,W,tt,L),n.renderBufferDirect(P,null,W,tt,T,L),T.onAfterShadow(n,T,C,P,W,tt,L)}}}else if(Z.visible){const N=M(T,Z,E,y);T.onBeforeShadow(n,T,C,P,W,N,null),n.renderBufferDirect(P,null,W,N,T,null),T.onAfterShadow(n,T,C,P,W,N,null)}}const H=T.children;for(let W=0,Z=H.length;W<Z;W++)x(H[W],C,P,E,y)}function U(T){T.target.removeEventListener("dispose",U);for(const P in c){const E=c[P],y=T.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const E_={[po]:mo,[go]:xo,[_o]:yo,[xs]:vo,[mo]:po,[xo]:go,[yo]:_o,[vo]:xs};function w_(n,t){function e(){let F=!1;const ut=new be;let K=null;const nt=new be(0,0,0,0);return{setMask:function(gt){K!==gt&&!F&&(n.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){F=gt},setClear:function(gt,pt,Bt,A,V){V===!0&&(gt*=A,pt*=A,Bt*=A),ut.set(gt,pt,Bt,A),nt.equals(ut)===!1&&(n.clearColor(gt,pt,Bt,A),nt.copy(ut))},reset:function(){F=!1,K=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,ut=!1,K=null,nt=null,gt=null;return{setReversed:function(pt){if(ut!==pt){const Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const A=gt;gt=null,this.setClear(A)}ut=pt},getReversed:function(){return ut},setTest:function(pt){pt?ht(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(pt){K!==pt&&!F&&(n.depthMask(pt),K=pt)},setFunc:function(pt){if(ut&&(pt=E_[pt]),nt!==pt){switch(pt){case po:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case _o:n.depthFunc(n.EQUAL);break;case vo:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=pt}},setLocked:function(pt){F=pt},setClear:function(pt){gt!==pt&&(ut&&(pt=1-pt),n.clearDepth(pt),gt=pt)},reset:function(){F=!1,K=null,nt=null,gt=null,ut=!1}}}function s(){let F=!1,ut=null,K=null,nt=null,gt=null,pt=null,Bt=null,A=null,V=null;return{setTest:function(Q){F||(Q?ht(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Q){ut!==Q&&!F&&(n.stencilMask(Q),ut=Q)},setFunc:function(Q,Mt,Pt){(K!==Q||nt!==Mt||gt!==Pt)&&(n.stencilFunc(Q,Mt,Pt),K=Q,nt=Mt,gt=Pt)},setOp:function(Q,Mt,Pt){(pt!==Q||Bt!==Mt||A!==Pt)&&(n.stencilOp(Q,Mt,Pt),pt=Q,Bt=Mt,A=Pt)},setLocked:function(Q){F=Q},setClear:function(Q){V!==Q&&(n.clearStencil(Q),V=Q)},reset:function(){F=!1,ut=null,K=null,nt=null,gt=null,pt=null,Bt=null,A=null,V=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,x=null,U=null,T=null,C=new kt(0,0,0),P=0,E=!1,y=null,R=null,H=null,W=null,Z=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,z=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=z>=2);let X=null,tt={};const it=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),At=new be().fromArray(it),Y=new be().fromArray(ft);function et(F,ut,K,nt){const gt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(F,pt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<K;Bt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(ut+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return pt}const mt={};mt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(xs),Wt(!1),Gt(kl),ht(n.CULL_FACE),O(oi);function ht(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Tt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ut(F,ut){return d[F]!==ut?(n.bindFramebuffer(F,ut),d[F]=ut,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ut),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ft(F,ut){let K=f,nt=!1;if(F){K=u.get(ut),K===void 0&&(K=[],u.set(ut,K));const gt=F.textures;if(K.length!==gt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Bt=gt.length;pt<Bt;pt++)K[pt]=n.COLOR_ATTACHMENT0+pt;K.length=gt.length,nt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,nt=!0);nt&&n.drawBuffers(K)}function ne(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const qt={[Si]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};qt[Td]=n.MIN,qt[Ad]=n.MAX;const le={[Cd]:n.ZERO,[Rd]:n.ONE,[Ld]:n.SRC_COLOR,[uo]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[fo]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function O(F,ut,K,nt,gt,pt,Bt,A,V,Q){if(F===oi){_===!0&&(Tt(n.BLEND),_=!1);return}if(_===!1&&(ht(n.BLEND),_=!0),F!==bd){if(F!==m||Q!==E){if((p!==Si||x!==Si)&&(n.blendEquation(n.FUNC_ADD),p=Si,x=Si),Q)switch(F){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ke:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ke:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,M=null,U=null,T=null,C.set(0,0,0),P=0,m=F,E=Q}return}gt=gt||ut,pt=pt||K,Bt=Bt||nt,(ut!==p||gt!==x)&&(n.blendEquationSeparate(qt[ut],qt[gt]),p=ut,x=gt),(K!==b||nt!==M||pt!==U||Bt!==T)&&(n.blendFuncSeparate(le[K],le[nt],le[pt],le[Bt]),b=K,M=nt,U=pt,T=Bt),(A.equals(C)===!1||V!==P)&&(n.blendColor(A.r,A.g,A.b,V),C.copy(A),P=V),m=F,E=!1}function we(F,ut){F.side===un?Tt(n.CULL_FACE):ht(n.CULL_FACE);let K=F.side===Ue;ut&&(K=!K),Wt(K),F.blending===Ai&&F.transparent===!1?O(oi):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const nt=F.stencilWrite;o.setTest(nt),nt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function Gt(F){F!==yd?(ht(n.CULL_FACE),F!==R&&(F===kl?n.cullFace(n.BACK):F===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),R=F}function St(F){F!==H&&(I&&n.lineWidth(F),H=F)}function te(F,ut,K){F?(ht(n.POLYGON_OFFSET_FILL),(W!==ut||Z!==K)&&(n.polygonOffset(ut,K),W=ut,Z=K)):Tt(n.POLYGON_OFFSET_FILL)}function Ct(F){F?ht(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function w(F){F===void 0&&(F=n.TEXTURE0+N-1),X!==F&&(n.activeTexture(F),X=F)}function v(F,ut,K){K===void 0&&(X===null?K=n.TEXTURE0+N-1:K=X);let nt=tt[K];nt===void 0&&(nt={type:void 0,texture:void 0},tt[K]=nt),(nt.type!==F||nt.texture!==ut)&&(X!==K&&(n.activeTexture(K),X=K),n.bindTexture(F,ut||mt[F]),nt.type=F,nt.texture=ut)}function G(){const F=tt[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){At.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),At.copy(F))}function _t(F){Y.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Ht(F,ut){let K=c.get(ut);K===void 0&&(K=new WeakMap,c.set(ut,K));let nt=K.get(F);nt===void 0&&(nt=n.getUniformBlockIndex(ut,F.name),K.set(F,nt))}function Ot(F,ut){const nt=c.get(ut).get(F);l.get(ut)!==nt&&(n.uniformBlockBinding(ut,nt,F.__bindingPointIndex),l.set(ut,nt))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,tt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,M=null,x=null,U=null,T=null,C=new kt(0,0,0),P=0,E=!1,y=null,R=null,H=null,W=null,Z=null,At.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Tt,bindFramebuffer:Ut,drawBuffers:Ft,useProgram:ne,setBlending:O,setMaterial:we,setFlipSided:Wt,setCullFace:Gt,setLineWidth:St,setPolygonOffset:te,setScissorTest:Ct,activeTexture:w,bindTexture:v,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:st,texImage2D:vt,texImage3D:It,updateUBOMapping:Ht,uniformBlockBinding:Ot,texStorage2D:Yt,texStorage3D:rt,texSubImage2D:j,texSubImage3D:ot,compressedTexSubImage2D:at,compressedTexSubImage3D:yt,scissor:Nt,viewport:_t,reset:he}}function Uc(n,t,e,i){const s=T_(i);switch(e){case Hh:return n*t;case Wh:return n*t;case Xh:return n*t*2;case ml:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case _l:return n*t*2/s.components*s.byteLength;case Vh:return n*t*3/s.components*s.byteLength;case an:return n*t*4/s.components*s.byteLength;case vl:return n*t*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wo:case Ao:return Math.max(n,16)*Math.max(t,8)/4;case Eo:case To:return Math.max(n,8)*Math.max(t,8)/2;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ea:case Xo:case $o:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qh:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yo:case jo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(n){switch(n){case bn:case Bh:return{byteLength:1,components:1};case sr:case zh:case hr:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Li:case dl:case Mn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function A_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):ar("canvas")}function _(w,v,G){let J=1;const st=Ct(w);if((st.width>G||st.height>G)&&(J=G/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(J*st.width),ot=Math.floor(J*st.height);d===void 0&&(d=g(j,ot));const at=v?g(j,ot):d;return at.width=j,at.height=ot,at.getContext("2d").drawImage(w,0,0,j,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+ot+")."),at}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,v,G,J,st=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=v;if(v===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),v===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),v===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),v===n.RGBA){const ot=st?wa:Qt.getTransfer(J);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=ot===ue?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(w,v){let G;return w?v===null||v===Li||v===Ss?G=n.DEPTH24_STENCIL8:v===Mn?G=n.DEPTH32F_STENCIL8:v===sr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Li||v===Ss?G=n.DEPTH_COMPONENT24:v===Mn?G=n.DEPTH_COMPONENT32F:v===sr&&(G=n.DEPTH_COMPONENT16),G}function U(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Je&&w.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function T(w){const v=w.target;v.removeEventListener("dispose",T),P(v),v.isVideoTexture&&h.delete(v)}function C(w){const v=w.target;v.removeEventListener("dispose",C),y(v)}function P(w){const v=i.get(w);if(v.__webglInit===void 0)return;const G=w.source,J=u.get(G);if(J){const st=J[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(w),Object.keys(J).length===0&&u.delete(G)}i.remove(w)}function E(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const G=w.source,J=u.get(G);delete J[v.__cacheKey],a.memory.textures--}function y(w){const v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let st=0;st<v.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(v.__webglFramebuffer[J][st]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const G=w.textures;for(let J=0,st=G.length;J<st;J++){const j=i.get(G[J]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(w)}let R=0;function H(){R=0}function W(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function Z(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function N(w,v){const G=i.get(w);if(w.isVideoTexture&&St(w),w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,w,v);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function I(w,v){const G=i.get(w);if(w.version>0&&G.__version!==w.version){Y(G,w,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function z(w,v){const G=i.get(w);if(w.version>0&&G.__version!==w.version){Y(G,w,v);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function L(w,v){const G=i.get(w);if(w.version>0&&G.__version!==w.version){et(G,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}const X={[ir]:n.REPEAT,[Fn]:n.CLAMP_TO_EDGE,[bo]:n.MIRRORED_REPEAT},tt={[Je]:n.NEAREST,[Kd]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},it={[ef]:n.NEVER,[lf]:n.ALWAYS,[nf]:n.LESS,[Yh]:n.LEQUAL,[sf]:n.EQUAL,[of]:n.GEQUAL,[rf]:n.GREATER,[af]:n.NOTEQUAL};function ft(w,v){if(v.type===Mn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===rn||v.magFilter===La||v.magFilter===pr||v.magFilter===Ei||v.minFilter===rn||v.minFilter===La||v.minFilter===pr||v.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,X[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,X[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,X[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,tt[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,tt[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Je||v.minFilter!==pr&&v.minFilter!==Ei||v.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function At(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",T));const J=v.source;let st=u.get(J);st===void 0&&(st={},u.set(J,st));const j=Z(v);if(j!==w.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[j].usedTimes++;const ot=st[w.__cacheKey];ot!==void 0&&(st[w.__cacheKey].usedTimes--,ot.usedTimes===0&&E(v)),w.__cacheKey=j,w.__webglTexture=st[j].texture}return G}function Y(w,v,G){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);const st=At(w,v),j=v.source;e.bindTexture(J,w.__webglTexture,n.TEXTURE0+G);const ot=i.get(j);if(j.version!==ot.__version||st===!0){e.activeTexture(n.TEXTURE0+G);const at=Qt.getPrimaries(Qt.workingColorSpace),yt=v.colorSpace===ii?null:Qt.getPrimaries(v.colorSpace),Yt=v.colorSpace===ii||at===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let rt=_(v.image,!1,s.maxTextureSize);rt=te(v,rt);const vt=r.convert(v.format,v.colorSpace),It=r.convert(v.type);let Nt=M(v.internalFormat,vt,It,v.colorSpace,v.isVideoTexture);ft(J,v);let _t;const Ht=v.mipmaps,Ot=v.isVideoTexture!==!0,he=ot.__version===void 0||st===!0,F=j.dataReady,ut=U(v,rt);if(v.isDepthTexture)Nt=x(v.format===bs,v.type),he&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,Nt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,rt.width,rt.height,0,vt,It,null));else if(v.isDataTexture)if(Ht.length>0){Ot&&he&&e.texStorage2D(n.TEXTURE_2D,ut,Nt,Ht[0].width,Ht[0].height);for(let K=0,nt=Ht.length;K<nt;K++)_t=Ht[K],Ot?F&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,vt,It,_t.data):e.texImage2D(n.TEXTURE_2D,K,Nt,_t.width,_t.height,0,vt,It,_t.data);v.generateMipmaps=!1}else Ot?(he&&e.texStorage2D(n.TEXTURE_2D,ut,Nt,rt.width,rt.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,It,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,rt.width,rt.height,0,vt,It,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ot&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Nt,Ht[0].width,Ht[0].height,rt.depth);for(let K=0,nt=Ht.length;K<nt;K++)if(_t=Ht[K],v.format!==an)if(vt!==null)if(Ot){if(F)if(v.layerUpdates.size>0){const gt=Uc(_t.width,_t.height,v.format,v.type);for(const pt of v.layerUpdates){const Bt=_t.data.subarray(pt*gt/_t.data.BYTES_PER_ELEMENT,(pt+1)*gt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,pt,_t.width,_t.height,1,vt,Bt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,rt.depth,vt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Nt,_t.width,_t.height,rt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,rt.depth,vt,It,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,Nt,_t.width,_t.height,rt.depth,0,vt,It,_t.data)}else{Ot&&he&&e.texStorage2D(n.TEXTURE_2D,ut,Nt,Ht[0].width,Ht[0].height);for(let K=0,nt=Ht.length;K<nt;K++)_t=Ht[K],v.format!==an?vt!==null?Ot?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,K,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,vt,It,_t.data):e.texImage2D(n.TEXTURE_2D,K,Nt,_t.width,_t.height,0,vt,It,_t.data)}else if(v.isDataArrayTexture)if(Ot){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Nt,rt.width,rt.height,rt.depth),F)if(v.layerUpdates.size>0){const K=Uc(rt.width,rt.height,v.format,v.type);for(const nt of v.layerUpdates){const gt=rt.data.subarray(nt*K/rt.data.BYTES_PER_ELEMENT,(nt+1)*K/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,vt,It,gt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,It,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,rt.width,rt.height,rt.depth,0,vt,It,rt.data);else if(v.isData3DTexture)Ot?(he&&e.texStorage3D(n.TEXTURE_3D,ut,Nt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,It,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,rt.width,rt.height,rt.depth,0,vt,It,rt.data);else if(v.isFramebufferTexture){if(he)if(Ot)e.texStorage2D(n.TEXTURE_2D,ut,Nt,rt.width,rt.height);else{let K=rt.width,nt=rt.height;for(let gt=0;gt<ut;gt++)e.texImage2D(n.TEXTURE_2D,gt,Nt,K,nt,0,vt,It,null),K>>=1,nt>>=1}}else if(Ht.length>0){if(Ot&&he){const K=Ct(Ht[0]);e.texStorage2D(n.TEXTURE_2D,ut,Nt,K.width,K.height)}for(let K=0,nt=Ht.length;K<nt;K++)_t=Ht[K],Ot?F&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,vt,It,_t):e.texImage2D(n.TEXTURE_2D,K,Nt,vt,It,_t);v.generateMipmaps=!1}else if(Ot){if(he){const K=Ct(rt);e.texStorage2D(n.TEXTURE_2D,ut,Nt,K.width,K.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,It,rt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,vt,It,rt);m(v)&&p(J),ot.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function et(w,v,G){if(v.image.length!==6)return;const J=At(w,v),st=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);const j=i.get(st);if(st.version!==j.__version||J===!0){e.activeTexture(n.TEXTURE0+G);const ot=Qt.getPrimaries(Qt.workingColorSpace),at=v.colorSpace===ii?null:Qt.getPrimaries(v.colorSpace),yt=v.colorSpace===ii||ot===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Yt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Yt&&!rt?vt[nt]=_(v.image[nt],!0,s.maxCubemapSize):vt[nt]=rt?v.image[nt].image:v.image[nt],vt[nt]=te(v,vt[nt]);const It=vt[0],Nt=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),Ht=M(v.internalFormat,Nt,_t,v.colorSpace),Ot=v.isVideoTexture!==!0,he=j.__version===void 0||J===!0,F=st.dataReady;let ut=U(v,It);ft(n.TEXTURE_CUBE_MAP,v);let K;if(Yt){Ot&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ht,It.width,It.height);for(let nt=0;nt<6;nt++){K=vt[nt].mipmaps;for(let gt=0;gt<K.length;gt++){const pt=K[gt];v.format!==an?Nt!==null?Ot?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Nt,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Ht,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Nt,_t,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,Ht,pt.width,pt.height,0,Nt,_t,pt.data)}}}else{if(K=v.mipmaps,Ot&&he){K.length>0&&ut++;const nt=Ct(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ht,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Ot?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,Nt,_t,vt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ht,vt[nt].width,vt[nt].height,0,Nt,_t,vt[nt].data);for(let gt=0;gt<K.length;gt++){const Bt=K[gt].image[nt].image;Ot?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Bt.width,Bt.height,Nt,_t,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Ht,Bt.width,Bt.height,0,Nt,_t,Bt.data)}}else{Ot?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,_t,vt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ht,Nt,_t,vt[nt]);for(let gt=0;gt<K.length;gt++){const pt=K[gt];Ot?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Nt,_t,pt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,Ht,Nt,_t,pt.image[nt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),j.__version=st.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function mt(w,v,G,J,st,j){const ot=r.convert(G.format,G.colorSpace),at=r.convert(G.type),yt=M(G.internalFormat,ot,at,G.colorSpace),Yt=i.get(v),rt=i.get(G);if(rt.__renderTarget=v,!Yt.__hasExternalTextures){const vt=Math.max(1,v.width>>j),It=Math.max(1,v.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,yt,vt,It,v.depth,0,ot,at,null):e.texImage2D(st,j,yt,vt,It,0,ot,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),Gt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,rt.__webglTexture,0,Wt(v)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,rt.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(w,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const J=v.depthTexture,st=J&&J.isDepthTexture?J.type:null,j=x(v.stencilBuffer,st),ot=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Wt(v);Gt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,j,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,w)}else{const J=v.textures;for(let st=0;st<J.length;st++){const j=J[st],ot=r.convert(j.format,j.colorSpace),at=r.convert(j.type),yt=M(j.internalFormat,ot,at,j.colorSpace),Yt=Wt(v);G&&Gt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,yt,v.width,v.height):Gt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,yt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,yt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),N(v.depthTexture,0);const st=J.__webglTexture,j=Wt(v);if(v.depthTexture.format===ms)Gt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(v.depthTexture.format===bs)Gt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ut(w){const v=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Tt(v.__webglFramebuffer,w)}else if(G){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),ht(v.__webglDepthbuffer[J],w,!1);else{const st=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ht(v.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(w,v,G){const J=i.get(w);v!==void 0&&mt(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ut(w)}function ne(w){const v=w.texture,G=i.get(w),J=i.get(v);w.addEventListener("dispose",C);const st=w.textures,j=w.isWebGLCubeRenderTarget===!0,ot=st.length>1;if(ot||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let yt=0;yt<v.mipmaps.length;yt++)G.__webglFramebuffer[at][yt]=n.createFramebuffer()}else G.__webglFramebuffer[at]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)G.__webglFramebuffer[at]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ot)for(let at=0,yt=st.length;at<yt;at++){const Yt=i.get(st[at]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Gt(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<st.length;at++){const yt=st[at];G.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[at]);const Yt=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),vt=M(yt.internalFormat,Yt,rt,yt.colorSpace,w.isXRRenderTarget===!0),It=Wt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,vt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,G.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ft(n.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)mt(G.__webglFramebuffer[at][yt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt);else mt(G.__webglFramebuffer[at],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let at=0,yt=st.length;at<yt;at++){const Yt=st[at],rt=i.get(Yt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),ft(n.TEXTURE_2D,Yt),mt(G.__webglFramebuffer,w,Yt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(Yt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(at=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),ft(at,v),v.mipmaps&&v.mipmaps.length>0)for(let yt=0;yt<v.mipmaps.length;yt++)mt(G.__webglFramebuffer[yt],w,v,n.COLOR_ATTACHMENT0,at,yt);else mt(G.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,at,0);m(v)&&p(at),e.unbindTexture()}w.depthBuffer&&Ut(w)}function qt(w){const v=w.textures;for(let G=0,J=v.length;G<J;G++){const st=v[G];if(m(st)){const j=b(w),ot=i.get(st).__webglTexture;e.bindTexture(j,ot),p(j),e.unbindTexture()}}}const le=[],O=[];function we(w){if(w.samples>0){if(Gt(w)===!1){const v=w.textures,G=w.width,J=w.height;let st=n.COLOR_BUFFER_BIT;const j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(w),at=v.length>1;if(at)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);const Yt=i.get(v[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,st,n.NEAREST),l===!0&&(le.length=0,O.length=0,le.push(n.COLOR_ATTACHMENT0+yt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(le.push(j),O.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);const Yt=i.get(v[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Wt(w){return Math.min(s.maxSamples,w.samples)}function Gt(w){const v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(w){const v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function te(w,v){const G=w.colorSpace,J=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Cs&&G!==ii&&(Qt.getTransfer(G)===ue?(J!==an||st!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=Ft,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Gt}function C_(n,t){function e(i,s=ii){let r;const a=Qt.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bh)return n.BYTE;if(i===zh)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===dl)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===hr)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===an)return n.RGBA;if(i===Wh)return n.LUMINANCE;if(i===Xh)return n.LUMINANCE_ALPHA;if(i===ms)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Zr||i===Jr||i===Qr||i===ta)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===wo||i===To||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Ro||i===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Co||i===Ro)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Po||i===Do||i===Io||i===Uo||i===No||i===Fo||i===Oo||i===ko||i===Bo||i===zo||i===Go||i===Ho||i===Vo||i===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ea||i===Xo||i===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ea)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===qo||i===Yo||i===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class R_ extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class wi extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L_={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`;class I_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ae({vertexShader:P_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U_ extends Ui{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new I_,m=e.getContextAttributes();let p=null,b=null;const M=[],x=[],U=new Dt;let T=null;const C=new nn;C.viewport=new be;const P=new nn;P.viewport=new be;const E=[C,P],y=new R_;let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=M[Y];return et===void 0&&(et=new io,M[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=M[Y];return et===void 0&&(et=new io,M[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=M[Y];return et===void 0&&(et=new io,M[Y]=et),et.getHandSpace()};function W(Y){const et=x.indexOf(Y.inputSource);if(et===-1)return;const mt=M[et];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||a),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<M.length;Y++){const et=x[Y];et!==null&&(x[Y]=null,M[Y].disconnect(et))}R=null,H=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ui(f.framebufferWidth,f.framebufferHeight,{format:an,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,mt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?bs:ms,mt=m.stencil?Ss:Li);const Tt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ui(u.textureWidth,u.textureHeight,{format:an,type:bn,depthTexture:new au(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(Y){for(let et=0;et<Y.removed.length;et++){const mt=Y.removed[et],ht=x.indexOf(mt);ht>=0&&(x[ht]=null,M[ht].disconnect(mt))}for(let et=0;et<Y.added.length;et++){const mt=Y.added[et];let ht=x.indexOf(mt);if(ht===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=x.length){x.push(mt),ht=Ut;break}else if(x[Ut]===null){x[Ut]=mt,ht=Ut;break}if(ht===-1)break}const Tt=M[ht];Tt&&Tt.connect(mt)}}const I=new D,z=new D;function L(Y,et,mt){I.setFromMatrixPosition(et.matrixWorld),z.setFromMatrixPosition(mt.matrixWorld);const ht=I.distanceTo(z),Tt=et.projectionMatrix.elements,Ut=mt.projectionMatrix.elements,Ft=Tt[14]/(Tt[10]-1),ne=Tt[14]/(Tt[10]+1),qt=(Tt[9]+1)/Tt[5],le=(Tt[9]-1)/Tt[5],O=(Tt[8]-1)/Tt[0],we=(Ut[8]+1)/Ut[0],Wt=Ft*O,Gt=Ft*we,St=ht/(-O+we),te=St*-O;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(te),Y.translateZ(St),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ct=Ft+St,w=ne+St,v=Wt-te,G=Gt+(ht-te),J=qt*ne/w*Ct,st=le*ne/w*Ct;Y.projectionMatrix.makePerspective(v,G,J,st,Ct,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,mt=Y.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),y.near=P.near=C.near=et,y.far=P.far=C.far=mt,(R!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,H=y.far),C.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,y.layers.mask=C.layers.mask|P.layers.mask;const ht=Y.parent,Tt=y.cameras;X(y,ht);for(let Ut=0;Ut<Tt.length;Ut++)X(Tt[Ut],ht);Tt.length===2?L(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),tt(Y,y,ht)};function tt(Y,et,mt){mt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let it=null;function ft(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ht=!1;mt.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let Ut=0;Ut<mt.length;Ut++){const Ft=mt[Ut];let ne=null;if(f!==null)ne=f.getViewport(Ft);else{const le=d.getViewSubImage(u,Ft);ne=le.viewport,Ut===0&&(t.setRenderTargetTextures(b,le.colorTexture,u.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(b))}let qt=E[Ut];qt===void 0&&(qt=new nn,qt.layers.enable(Ut),qt.viewport=new be,E[Ut]=qt),qt.matrix.fromArray(Ft.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Ft.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ut===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(qt)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Ut=d.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let mt=0;mt<M.length;mt++){const ht=x[mt],Tt=M[mt];ht!==null&&Tt!==void 0&&Tt.update(ht,et,c||a)}it&&it(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const At=new ru;At.setAnimationLoop(ft),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}}const xi=new Vn,N_=new fe;function F_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,eu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,x=b.envMapRotation;M&&(m.envMap.value=M,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(xi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const x=M.program;i.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));const U=M.program;i.updateUBOMapping(b,U);const T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){const M=d();b.__bindingPointIndex=M;const x=n.createBuffer(),U=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,U,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const M=s[b.id],x=b.uniforms,U=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,C=x.length;T<C;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,y=P.length;E<y;E++){const R=P[E];if(f(R,T,E,U)===!0){const H=R.__offset,W=Array.isArray(R.value)?R.value:[R.value];let Z=0;for(let N=0;N<W.length;N++){const I=W[N],z=_(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,H+Z,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,Z),Z+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,x,U){const T=b.value,C=M+"_"+x;if(U[C]===void 0)return typeof T=="number"||typeof T=="boolean"?U[C]=T:U[C]=T.clone(),!0;{const P=U[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return U[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){const M=b.uniforms;let x=0;const U=16;for(let C=0,P=M.length;C<P;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,R=E.length;y<R;y++){const H=E[y],W=Array.isArray(H.value)?H.value:[H.value];for(let Z=0,N=W.length;Z<N;Z++){const I=W[Z],z=_(I),L=x%U,X=L%z.boundary,tt=L+X;x+=X,tt!==0&&U-tt<z.storage&&(x+=U-tt),H.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=z.storage}}}const T=x%U;return T>0&&(x+=U-T),b.__size=x,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class k_{constructor(t={}){const{canvas:e=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=li,this.toneMappingExposure=1;const x=this;let U=!1,T=0,C=0,P=null,E=-1,y=null;const R=new be,H=new be;let W=null;const Z=new kt(0);let N=0,I=e.width,z=e.height,L=1,X=null,tt=null;const it=new be(0,0,I,z),ft=new be(0,0,I,z);let At=!1;const Y=new su;let et=!1,mt=!1;const ht=new fe,Tt=new fe,Ut=new D,Ft=new be,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function le(){return P===null?L:1}let O=i;function we(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),O===null){const k="webgl2";if(O=we(k,S),O===null)throw we(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Wt,Gt,St,te,Ct,w,v,G,J,st,j,ot,at,yt,Yt,rt,vt,It,Nt,_t,Ht,Ot,he,F;function ut(){Wt=new Vg(O),Wt.init(),Ot=new C_(O,Wt),Gt=new Fg(O,Wt,t,Ot),St=new w_(O,Wt),Gt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),te=new $g(O),Ct=new h_,w=new A_(O,Wt,St,Ct,Gt,Ot,te),v=new kg(x),G=new Hg(x),J=new Jf(O),he=new Ug(O,J),st=new Wg(O,J,te,he),j=new Yg(O,st,J,te),Nt=new qg(O,Gt,w),rt=new Og(Ct),ot=new c_(x,v,G,Wt,Gt,he,rt),at=new F_(x,Ct),yt=new d_,Yt=new v_(Wt),It=new Ig(x,v,G,St,j,f,l),vt=new b_(x,j,Gt),F=new O_(O,te,Gt,St),_t=new Ng(O,Wt,te),Ht=new Xg(O,Wt,te),te.programs=ot.programs,x.capabilities=Gt,x.extensions=Wt,x.properties=Ct,x.renderLists=yt,x.shadowMap=vt,x.state=St,x.info=te}ut();const K=new U_(x,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(S){S!==void 0&&(L=S,this.setSize(I,z,!1))},this.getSize=function(S){return S.set(I,z)},this.setSize=function(S,k,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=S,z=k,e.width=Math.floor(S*L),e.height=Math.floor(k*L),$===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(I*L,z*L).floor()},this.setDrawingBufferSize=function(S,k,$){I=S,z=k,L=$,e.width=Math.floor(S*$),e.height=Math.floor(k*$),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(it)},this.setViewport=function(S,k,$,q){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,k,$,q),St.viewport(R.copy(it).multiplyScalar(L).round())},this.getScissor=function(S){return S.copy(ft)},this.setScissor=function(S,k,$,q){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,k,$,q),St.scissor(H.copy(ft).multiplyScalar(L).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){St.setScissorTest(At=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){tt=S},this.getClearColor=function(S){return S.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(S=!0,k=!0,$=!0){let q=0;if(S){let B=!1;if(P!==null){const ct=P.texture.format;B=ct===vl||ct===_l||ct===gl}if(B){const ct=P.texture.type,xt=ct===bn||ct===Li||ct===sr||ct===Ss||ct===fl||ct===pl,bt=It.getClearColor(),Et=It.getClearAlpha(),zt=bt.r,Xt=bt.g,wt=bt.b;xt?(g[0]=zt,g[1]=Xt,g[2]=wt,g[3]=Et,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=zt,_[1]=Xt,_[2]=wt,_[3]=Et,O.clearBufferiv(O.COLOR,0,_))}else q|=O.COLOR_BUFFER_BIT}k&&(q|=O.DEPTH_BUFFER_BIT),$&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),yt.dispose(),Yt.dispose(),Ct.dispose(),v.dispose(),G.dispose(),j.dispose(),he.dispose(),F.dispose(),ot.dispose(),K.dispose(),K.removeEventListener("sessionstart",Me),K.removeEventListener("sessionend",mn),$e.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const S=te.autoReset,k=vt.enabled,$=vt.autoUpdate,q=vt.needsUpdate,B=vt.type;ut(),te.autoReset=S,vt.enabled=k,vt.autoUpdate=$,vt.needsUpdate=q,vt.type=B}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Bt(S){const k=S.target;k.removeEventListener("dispose",Bt),A(k)}function A(S){V(S),Ct.remove(S)}function V(S){const k=Ct.get(S).programs;k!==void 0&&(k.forEach(function($){ot.releaseProgram($)}),S.isShaderMaterial&&ot.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,$,q,B,ct){k===null&&(k=ne);const xt=B.isMesh&&B.matrixWorld.determinant()<0,bt=Hu(S,k,$,q,B);St.setMaterial(q,xt);let Et=$.index,zt=1;if(q.wireframe===!0){if(Et=st.getWireframeAttribute($),Et===void 0)return;zt=2}const Xt=$.drawRange,wt=$.attributes.position;let ee=Xt.start*zt,pe=(Xt.start+Xt.count)*zt;ct!==null&&(ee=Math.max(ee,ct.start*zt),pe=Math.min(pe,(ct.start+ct.count)*zt)),Et!==null?(ee=Math.max(ee,0),pe=Math.min(pe,Et.count)):wt!=null&&(ee=Math.max(ee,0),pe=Math.min(pe,wt.count));const me=pe-ee;if(me<0||me===1/0)return;he.setup(B,q,bt,$,Et);let Ve,se=_t;if(Et!==null&&(Ve=J.get(Et),se=Ht,se.setIndex(Ve)),B.isMesh)q.wireframe===!0?(St.setLineWidth(q.wireframeLinewidth*le()),se.setMode(O.LINES)):se.setMode(O.TRIANGLES);else if(B.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),St.setLineWidth(Rt*le()),B.isLineSegments?se.setMode(O.LINES):B.isLineLoop?se.setMode(O.LINE_LOOP):se.setMode(O.LINE_STRIP)}else B.isPoints?se.setMode(O.POINTS):B.isSprite&&se.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Rt=B._multiDrawStarts,wn=B._multiDrawCounts,re=B._multiDrawCount,on=Et?J.get(Et).bytesPerElement:1,ki=Ct.get(q).currentProgram.getUniforms();for(let qe=0;qe<re;qe++)ki.setValue(O,"_gl_DrawID",qe),se.render(Rt[qe]/on,wn[qe])}else if(B.isInstancedMesh)se.renderInstances(ee,me,B.count);else if($.isInstancedBufferGeometry){const Rt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wn=Math.min($.instanceCount,Rt);se.renderInstances(ee,me,wn)}else se.render(ee,me)};function Q(S,k,$){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Ue,S.needsUpdate=!0,ye(S,k,$),S.side=Hn,S.needsUpdate=!0,ye(S,k,$),S.side=un):ye(S,k,$)}this.compile=function(S,k,$=null){$===null&&($=S),p=Yt.get($),p.init(k),M.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==$&&S.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ct=B.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const bt=ct[xt];Q(bt,$,B),q.add(bt)}else Q(ct,$,B),q.add(ct)}),M.pop(),p=null,q},this.compileAsync=function(S,k,$=null){const q=this.compile(S,k,$);return new Promise(B=>{function ct(){if(q.forEach(function(xt){Ct.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){B(S);return}setTimeout(ct,10)}Wt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Mt=null;function Pt(S){Mt&&Mt(S)}function Me(){$e.stop()}function mn(){$e.start()}const $e=new ru;$e.setAnimationLoop(Pt),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(S){Mt=S,K.setAnimationLoop(S),S===null?$e.stop():$e.start()},K.addEventListener("sessionstart",Me),K.addEventListener("sessionend",mn),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,k,P),p=Yt.get(S,M.length),p.init(k),M.push(p),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,et=rt.init(this.clippingPlanes,mt),m=yt.get(S,b.length),m.init(),b.push(m),K.enabled===!0&&K.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&xe(ct,k,-1/0,x.sortObjects)}xe(S,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,tt),qt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,qt&&It.addToRenderList(m,S),this.info.render.frame++,et===!0&&rt.beginShadows();const $=p.state.shadowsArray;vt.render($,S,k),et===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ct=k.cameras;if(B.length>0)for(let xt=0,bt=ct.length;xt<bt;xt++){const Et=ct[xt];Wn(q,B,S,Et)}qt&&It.render(S);for(let xt=0,bt=ct.length;xt<bt;xt++){const Et=ct[xt];gn(m,S,Et,Et.viewport)}}else B.length>0&&Wn(q,B,S,k),qt&&It.render(S),gn(m,S,k);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,k),he.resetDefaultState(),E=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function xe(S,k,$,q){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){q&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);const xt=j.update(S),bt=S.material;bt.visible&&m.push(S,xt,bt,$,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const xt=j.update(S),bt=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(bt)){const Et=xt.groups;for(let zt=0,Xt=Et.length;zt<Xt;zt++){const wt=Et[zt],ee=bt[wt.materialIndex];ee&&ee.visible&&m.push(S,xt,ee,$,Ft.z,wt)}}else bt.visible&&m.push(S,xt,bt,$,Ft.z,null)}}const ct=S.children;for(let xt=0,bt=ct.length;xt<bt;xt++)xe(ct[xt],k,$,q)}function gn(S,k,$,q){const B=S.opaque,ct=S.transmissive,xt=S.transparent;p.setupLightsView($),et===!0&&rt.setGlobalState(x.clippingPlanes,$),q&&St.viewport(R.copy(q)),B.length>0&&fi(B,k,$),ct.length>0&&fi(ct,k,$),xt.length>0&&fi(xt,k,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Wn(S,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ui(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?hr:bn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const ct=p.state.transmissionRenderTarget[q.id],xt=q.viewport||R;ct.setSize(xt.z,xt.w);const bt=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(Z),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),qt&&It.render($);const Et=x.toneMapping;x.toneMapping=li;const zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),et===!0&&rt.setGlobalState(x.clippingPlanes,q),fi(S,$,q),w.updateMultisampleRenderTarget(ct),w.updateRenderTargetMipmap(ct),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let wt=0,ee=k.length;wt<ee;wt++){const pe=k[wt],me=pe.object,Ve=pe.geometry,se=pe.material,Rt=pe.group;if(se.side===un&&me.layers.test(q.layers)){const wn=se.side;se.side=Ue,se.needsUpdate=!0,Ls(me,$,q,Ve,se,Rt),se.side=wn,se.needsUpdate=!0,Xt=!0}}Xt===!0&&(w.updateMultisampleRenderTarget(ct),w.updateRenderTargetMipmap(ct))}x.setRenderTarget(bt),x.setClearColor(Z,N),zt!==void 0&&(q.viewport=zt),x.toneMapping=Et}function fi(S,k,$){const q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ct=S.length;B<ct;B++){const xt=S[B],bt=xt.object,Et=xt.geometry,zt=q===null?xt.material:q,Xt=xt.group;bt.layers.test($.layers)&&Ls(bt,k,$,Et,zt,Xt)}}function Ls(S,k,$,q,B,ct){S.onBeforeRender(x,k,$,q,B,ct),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,k,$,q,S,ct),B.transparent===!0&&B.side===un&&B.forceSinglePass===!1?(B.side=Ue,B.needsUpdate=!0,x.renderBufferDirect($,k,q,B,S,ct),B.side=Hn,B.needsUpdate=!0,x.renderBufferDirect($,k,q,B,S,ct),B.side=un):x.renderBufferDirect($,k,q,B,S,ct),S.onAfterRender(x,k,$,q,B,ct)}function ye(S,k,$){k.isScene!==!0&&(k=ne);const q=Ct.get(S),B=p.state.lights,ct=p.state.shadowsArray,xt=B.state.version,bt=ot.getParameters(S,B.state,ct,k,$),Et=ot.getProgramCacheKey(bt);let zt=q.programs;q.environment=S.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(S.isMeshStandardMaterial?G:v).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Bt),zt=new Map,q.programs=zt);let Xt=zt.get(Et);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===xt)return Ps(S,bt),Xt}else bt.uniforms=ot.getUniforms(S),S.onBeforeCompile(bt,x),Xt=ot.acquireProgram(bt,Et),zt.set(Et,Xt),q.uniforms=bt.uniforms;const wt=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=rt.uniform),Ps(S,bt),q.needsLights=Wu(S),q.lightsStateVersion=xt,q.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Xt,q.uniformsList=null,Xt}function En(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=na.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ps(S,k){const $=Ct.get(S);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Hu(S,k,$,q,B){k.isScene!==!0&&(k=ne),w.resetTextureUnits();const ct=k.fog,xt=q.isMeshStandardMaterial?k.environment:null,bt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Cs,Et=(q.isMeshStandardMaterial?G:v).get(q.envMap||xt),zt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),wt=!!$.morphAttributes.position,ee=!!$.morphAttributes.normal,pe=!!$.morphAttributes.color;let me=li;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=x.toneMapping);const Ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,se=Ve!==void 0?Ve.length:0,Rt=Ct.get(q),wn=p.state.lights;if(et===!0&&(mt===!0||S!==y)){const Qe=S===y&&q.id===E;rt.setState(q,S,Qe)}let re=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==wn.state.version||Rt.outputColorSpace!==bt||B.isBatchedMesh&&Rt.batching===!1||!B.isBatchedMesh&&Rt.batching===!0||B.isBatchedMesh&&Rt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Rt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Rt.instancing===!1||!B.isInstancedMesh&&Rt.instancing===!0||B.isSkinnedMesh&&Rt.skinning===!1||!B.isSkinnedMesh&&Rt.skinning===!0||B.isInstancedMesh&&Rt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Rt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Rt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Rt.instancingMorph===!1&&B.morphTexture!==null||Rt.envMap!==Et||q.fog===!0&&Rt.fog!==ct||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==zt||Rt.vertexTangents!==Xt||Rt.morphTargets!==wt||Rt.morphNormals!==ee||Rt.morphColors!==pe||Rt.toneMapping!==me||Rt.morphTargetsCount!==se)&&(re=!0):(re=!0,Rt.__version=q.version);let on=Rt.currentProgram;re===!0&&(on=ye(q,k,B));let ki=!1,qe=!1,Ds=!1;const ge=on.getUniforms(),_n=Rt.uniforms;if(St.useProgram(on.program)&&(ki=!0,qe=!0,Ds=!0),q.id!==E&&(E=q.id,qe=!0),ki||y!==S){St.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),Af(ht),Cf(ht),ge.setValue(O,"projectionMatrix",ht)):ge.setValue(O,"projectionMatrix",S.projectionMatrix),ge.setValue(O,"viewMatrix",S.matrixWorldInverse);const Xn=ge.map.cameraPosition;Xn!==void 0&&Xn.setValue(O,Ut.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,qe=!0,Ds=!0)}if(B.isSkinnedMesh){ge.setOptional(O,B,"bindMatrix"),ge.setOptional(O,B,"bindMatrixInverse");const Qe=B.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ge.setValue(O,"boneTexture",Qe.boneTexture,w))}B.isBatchedMesh&&(ge.setOptional(O,B,"batchingTexture"),ge.setValue(O,"batchingTexture",B._matricesTexture,w),ge.setOptional(O,B,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",B._indirectTexture,w),ge.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",B._colorsTexture,w));const Is=$.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&Nt.update(B,$,on),(qe||Rt.receiveShadow!==B.receiveShadow)&&(Rt.receiveShadow=B.receiveShadow,ge.setValue(O,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(_n.envMap.value=Et,_n.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(_n.envMapIntensity.value=k.environmentIntensity),qe&&(ge.setValue(O,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&Vu(_n,Ds),ct&&q.fog===!0&&at.refreshFogUniforms(_n,ct),at.refreshMaterialUniforms(_n,q,L,z,p.state.transmissionRenderTarget[S.id]),na.upload(O,En(Rt),_n,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(na.upload(O,En(Rt),_n,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(O,"center",B.center),ge.setValue(O,"modelViewMatrix",B.modelViewMatrix),ge.setValue(O,"normalMatrix",B.normalMatrix),ge.setValue(O,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Qe=q.uniformsGroups;for(let Xn=0,$n=Qe.length;Xn<$n;Xn++){const Ul=Qe[Xn];F.update(Ul,on),F.bind(Ul,on)}}return on}function Vu(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Wu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,$){Ct.get(S.texture).__webglTexture=k,Ct.get(S.depthTexture).__webglTexture=$;const q=Ct.get(S);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const $=Ct.get(S);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,$=0){P=S,T=k,C=$;let q=!0,B=null,ct=!1,xt=!1;if(S){const Et=Ct.get(S);if(Et.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(O.FRAMEBUFFER,null),q=!1;else if(Et.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Et.__hasExternalTextures)w.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const wt=S.depthTexture;if(Et.__boundDepthTexture!==wt){if(wt!==null&&Ct.has(wt)&&(S.width!==wt.image.width||S.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}const zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);const Xt=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?B=Xt[k][$]:B=Xt[k],ct=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?B=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?B=Xt[$]:B=Xt,R.copy(S.viewport),H.copy(S.scissor),W=S.scissorTest}else R.copy(it).multiplyScalar(L).floor(),H.copy(ft).multiplyScalar(L).floor(),W=At;if(St.bindFramebuffer(O.FRAMEBUFFER,B)&&q&&St.drawBuffers(S,B),St.viewport(R),St.scissor(H),St.setScissorTest(W),ct){const Et=Ct.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,$)}else if(xt){const Et=Ct.get(S.texture),zt=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,$||0,zt)}E=-1},this.readRenderTargetPixels=function(S,k,$,q,B,ct,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){St.bindFramebuffer(O.FRAMEBUFFER,bt);try{const Et=S.texture,zt=Et.format,Xt=Et.type;if(!Gt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-q&&$>=0&&$<=S.height-B&&O.readPixels(k,$,q,B,Ot.convert(zt),Ot.convert(Xt),ct)}finally{const Et=P!==null?Ct.get(P).__webglFramebuffer:null;St.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,k,$,q,B,ct,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){const Et=S.texture,zt=Et.format,Xt=Et.type;if(!Gt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-q&&$>=0&&$<=S.height-B){St.bindFramebuffer(O.FRAMEBUFFER,bt);const wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(k,$,q,B,Ot.convert(zt),Ot.convert(Xt),0);const ee=P!==null?Ct.get(P).__webglFramebuffer:null;St.bindFramebuffer(O.FRAMEBUFFER,ee);const pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tf(O,pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.deleteBuffer(wt),O.deleteSync(pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,$=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const q=Math.pow(2,-$),B=Math.floor(S.image.width*q),ct=Math.floor(S.image.height*q),xt=k!==null?k.x:0,bt=k!==null?k.y:0;w.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,xt,bt,B,ct),St.unbindTexture()},this.copyTextureToTexture=function(S,k,$=null,q=null,B=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1],k=arguments[2],B=arguments[3]||0,$=null);let ct,xt,bt,Et,zt,Xt,wt,ee,pe;const me=S.isCompressedTexture?S.mipmaps[B]:S.image;$!==null?(ct=$.max.x-$.min.x,xt=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Et=$.min.x,zt=$.min.y,Xt=$.isBox3?$.min.z:0):(ct=me.width,xt=me.height,bt=me.depth||1,Et=0,zt=0,Xt=0),q!==null?(wt=q.x,ee=q.y,pe=q.z):(wt=0,ee=0,pe=0);const Ve=Ot.convert(k.format),se=Ot.convert(k.type);let Rt;k.isData3DTexture?(w.setTexture3D(k,0),Rt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(w.setTexture2DArray(k,0),Rt=O.TEXTURE_2D_ARRAY):(w.setTexture2D(k,0),Rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const wn=O.getParameter(O.UNPACK_ROW_LENGTH),re=O.getParameter(O.UNPACK_IMAGE_HEIGHT),on=O.getParameter(O.UNPACK_SKIP_PIXELS),ki=O.getParameter(O.UNPACK_SKIP_ROWS),qe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),O.pixelStorei(O.UNPACK_SKIP_ROWS,zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Ds=S.isDataArrayTexture||S.isData3DTexture,ge=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const _n=Ct.get(S),Is=Ct.get(k),Qe=Ct.get(_n.__renderTarget),Xn=Ct.get(Is.__renderTarget);St.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglFramebuffer),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let $n=0;$n<bt;$n++)Ds&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,B,Xt+$n),S.isDepthTexture?(ge&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(k).__webglTexture,B,pe+$n),O.blitFramebuffer(Et,zt,ct,xt,wt,ee,ct,xt,O.DEPTH_BUFFER_BIT,O.NEAREST)):ge?O.copyTexSubImage3D(Rt,B,wt,ee,pe+$n,Et,zt,ct,xt):O.copyTexSubImage2D(Rt,B,wt,ee,pe+$n,Et,zt,ct,xt);St.bindFramebuffer(O.READ_FRAMEBUFFER,null),St.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ge?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Rt,B,wt,ee,pe,ct,xt,bt,Ve,se,me.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,B,wt,ee,pe,ct,xt,bt,Ve,me.data):O.texSubImage3D(Rt,B,wt,ee,pe,ct,xt,bt,Ve,se,me):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,wt,ee,ct,xt,Ve,se,me.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,wt,ee,me.width,me.height,Ve,me.data):O.texSubImage2D(O.TEXTURE_2D,B,wt,ee,ct,xt,Ve,se,me);O.pixelStorei(O.UNPACK_ROW_LENGTH,wn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re),O.pixelStorei(O.UNPACK_SKIP_PIXELS,on),O.pixelStorei(O.UNPACK_SKIP_ROWS,ki),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qe),B===0&&k.generateMipmaps&&O.generateMipmap(Rt),St.unbindTexture()},this.copyTextureToTexture3D=function(S,k,$=null,q=null,B=0){return S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,S=arguments[2],k=arguments[3],B=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,$,q,B)},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,St.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class B_ extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new D;class ca{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=dn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class uu extends Oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qi;const ks=new D,ts=new D,es=new D,ns=new Dt,Bs=new Dt,du=new fe,Nr=new D,zs=new D,Fr=new D,Nc=new Dt,so=new Dt,Fc=new Dt;class G_ extends Fe{constructor(t=new uu){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new z_(e,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new ca(i,3,0,!1)),Qi.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=Qi,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Or(Nr.set(-.5,-.5,0),es,a,ts,s,r),Or(zs.set(.5,-.5,0),es,a,ts,s,r),Or(Fr.set(.5,.5,0),es,a,ts,s,r),Nc.set(0,0),so.set(1,0),Fc.set(1,1);let o=t.ray.intersectTriangle(Nr,zs,Fr,!1,ks);if(o===null&&(Or(zs.set(-.5,.5,0),es,a,ts,s,r),so.set(0,1),o=t.ray.intersectTriangle(Nr,Fr,zs,!1,ks),o===null))return;const l=t.ray.origin.distanceTo(ks);l<t.near||l>t.far||e.push({distance:l,point:ks.clone(),uv:sn.getInterpolation(ks,Nr,zs,Fr,Nc,so,Fc,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Or(n,t,e,i,s,r){ns.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Bs.x=r*ns.x-s*ns.y,Bs.y=s*ns.x+r*ns.y):Bs.copy(ns),n.copy(t),n.x+=Bs.x,n.y+=Bs.y,n.applyMatrix4(du)}class fu extends Ne{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,h=Je,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oc extends Kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new fe,kc=new fe,kr=[],Bc=new Ni,H_=new fe,Gs=new Se,Hs=new Fi;class zc extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Bc.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Hs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),kc.multiplyMatrices(i,is),Gs.matrixWorld=kc,Gs.raycast(t,kr);for(let a=0,o=kr.length;a<o;a++){const l=kr[a];l.instanceId=r,l.object=this,e.push(l)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fu(new Float32Array(s*this.count),s,this.count,ml,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class V_ extends Oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ha=new D,ua=new D,Gc=new fe,Vs=new ur,Br=new Fi,ro=new D,Hc=new D;class pu extends Fe{constructor(t=new _e,e=new V_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Gc.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(Gc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),b=h.getX(_+1),M=zr(this,t,Vs,l,p,b);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=zr(this,t,Vs,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=zr(this,t,Vs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=zr(this,t,Vs,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zr(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ha,ua,ro,Hc)>i)return;ro.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ro);if(!(l<t.near||l>t.far))return{distance:l,point:Hc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Vc=new D,Wc=new D;class ss extends pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vc.fromBufferAttribute(e,s),Wc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vc.distanceTo(Wc);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class W_ extends Oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xc=new fe,Jo=new ur,Gr=new Fi,Hr=new D;class ao extends Fe{constructor(t=new _e,e=new W_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Xc.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);Hr.fromBufferAttribute(d,m),$c(Hr,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Hr.fromBufferAttribute(d,g),$c(Hr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $c(n,t,e,i,s,r,a){const o=Jo.distanceSqToPoint(n);if(o<e){const l=new D;Jo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class X_ extends Ne{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class tr extends _e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function b(){const x=new D,U=new D;let T=0;const C=(e-t)/i;for(let P=0;P<=r;P++){const E=[],y=P/r,R=y*(e-t)+t;for(let H=0;H<=s;H++){const W=H/s,Z=W*l+o,N=Math.sin(Z),I=Math.cos(Z);U.x=R*N,U.y=-y*i+m,U.z=R*I,d.push(U.x,U.y,U.z),x.set(N,C,I).normalize(),u.push(x.x,x.y,x.z),f.push(W,1-y),E.push(g++)}_.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const y=_[E][P],R=_[E+1][P],H=_[E+1][P+1],W=_[E][P+1];(t>0||E!==0)&&(h.push(y,R,W),T+=3),(e>0||E!==r-1)&&(h.push(R,H,W),T+=3)}c.addGroup(p,T,0),p+=T}function M(x){const U=g,T=new Dt,C=new D;let P=0;const E=x===!0?t:e,y=x===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let H=0;H<=s;H++){const Z=H/s*l+o,N=Math.cos(Z),I=Math.sin(Z);C.x=E*I,C.y=m*y,C.z=E*N,d.push(C.x,C.y,C.z),u.push(0,y,0),T.x=N*.5+.5,T.y=I*.5*y+.5,f.push(T.x,T.y),g++}for(let H=0;H<s;H++){const W=U+H,Z=R+H;x===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bl extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new D,x=new D,U=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],x),f(e[T+2],U),l(M,x,U,b)}function l(b,M,x,U){const T=U+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const E=b.clone().lerp(x,P/T),y=M.clone().lerp(x,P/T),R=T-P;for(let H=0;H<=R;H++)H===0&&P===T?C[P][H]=E:C[P][H]=E.clone().lerp(y,H/R)}for(let P=0;P<T;P++)for(let E=0;E<2*(T-P)-1;E++){const y=Math.floor(E/2);E%2===0?(u(C[P][y+1]),u(C[P+1][y]),u(C[P][y])):(u(C[P][y+1]),u(C[P+1][y+1]),u(C[P+1][y]))}}function c(b){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const b=new D;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const x=m(b)/2/Math.PI+.5,U=p(b)/Math.PI+.5;a.push(x,1-U)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){const M=a[b+0],x=a[b+2],U=a[b+4],T=Math.max(M,x,U),C=Math.min(M,x,U);T>.9&&C<.1&&(M<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),U<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){const x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const b=new D,M=new D,x=new D,U=new D,T=new Dt,C=new Dt,P=new Dt;for(let E=0,y=0;E<r.length;E+=9,y+=6){b.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),U.copy(b).add(M).add(x).divideScalar(3);const R=m(U);_(T,y+0,b,R),_(C,y+2,M,R),_(P,y+4,x,R)}}function _(b,M,x,U){U<0&&b.x===1&&(a[M]=b.x-1),x.x===0&&x.z===0&&(a[M]=U/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.vertices,t.indices,t.radius,t.details)}}class or extends bl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new or(t.radius,t.detail)}}class El extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new D,g=new Dt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,M=b,x=b+i+1,U=b+i+2,T=b+1;o.push(M,x,T),o.push(x,U,T)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ci extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],M=p/i;let x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){const T=U/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+x,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const M=h[p][b+1],x=h[p][b],U=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(M,x,T),(p!==i-1||l<Math.PI)&&f.push(x,U,T)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const qc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class $_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const q_=new $_;class wl{constructor(t){this.manager=t!==void 0?t:q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}wl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Y_ extends wl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=qc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ar("img");function l(){h(),qc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Qo extends wl{constructor(t){super(t)}load(t,e,i,s){const r=new Ne,a=new Y_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}const Yc=new fe;class jc{constructor(t,e,i=0,s=1/0){this.ray=new ur(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,i=[]){return tl(t,this,i,e),i.sort(Kc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)tl(t[s],this,i,e);return i.sort(Kc),i}}function Kc(n,t){return n.distance-t.distance}function tl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)tl(r[a],t,e,!0)}}class Zc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class j_ extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);const Jc={type:"change"},Tl={type:"start"},mu={type:"end"},Vr=new ur,Qc=new ni,K_=Math.cos(70*ls.DEG2RAD),Te=new D,We=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oo=1e-6;class Z_ extends j_{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new di,this._lastTargetPosition=new D,this._quat=new di().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zc,this._sphericalDelta=new Zc,this._scale=1,this._panOffset=new D,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new D,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q_.bind(this),this._onPointerDown=J_.bind(this),this._onPointerUp=tv.bind(this),this._onContextMenu=ov.bind(this),this._onMouseWheel=iv.bind(this),this._onKeyDown=sv.bind(this),this._onTouchStart=rv.bind(this),this._onTouchMove=av.bind(this),this._onMouseDown=ev.bind(this),this._onMouseMove=nv.bind(this),this._interceptControlDown=lv.bind(this),this._interceptControlUp=cv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jc),this.update(),this.state=de.NONE}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=We:i>Math.PI&&(i-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Te.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vr.origin.copy(this.object.position),Vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vr.direction))<K_?this.object.lookAt(this.target):(Qc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vr.intersectPlane(Qc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oo||this._lastTargetPosition.distanceToSquared(this.target)>oo?(this.dispatchEvent(Jc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Te.copy(s).sub(this.target);let r=Te.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function J_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Q_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mu),this.state=de.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ev(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case ps.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case ps.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Tl)}function nv(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function iv(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(mu))}function sv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function rv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Tl)}function av(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function ov(n){this.enabled!==!1&&n.preventDefault()}function lv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function da(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(s=>s+s).join(""):t,i=parseInt(e,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function gu(n,t,e){const i=Math.max(n,t,e),s=Math.min(n,t,e),r=(i+s)/2;if(i===s)return{h:0,s:0,l:r};const a=i-s,o=r>.5?a/(2-i-s):a/(i+s);let l=0;return i===n?l=((t-e)/a+(t<e?6:0))/6:i===t?l=((e-n)/a+2)/6:l=((n-t)/a+4)/6,{h:l*360,s:o,l:r}}function hv(n,t,e){const i=(n%360+360)%360/360;if(t<=1e-6)return[e,e,e];const s=(o,l,c)=>{let h=c;return h<0&&(h+=1),h>1&&(h-=1),h<1/6?o+(l-o)*6*h:h<1/2?l:h<2/3?o+(l-o)*(2/3-h)*6:o},r=e<.5?e*(1+t):e+t-e*t,a=2*e-r;return[s(a,r,i+1/3),s(a,r,i),s(a,r,i-1/3)]}function el(n){return gu(n[0],n[1],n[2]).h}function cs(n){return el(da(n))}function Ge(n,t,e){const{h:i,s,l:r}=gu(n[0],n[1],n[2]),a=Math.abs((t-i+540)%360-180),o=Math.max(0,Math.min(1,a/16)),l=s+(Math.max(s,.78)-s)*o,c=r+(Math.min(r,.54)-r)*o,[h,d,u]=hv(t,l,c),f=Math.max(0,e);return[h*f,d*f,u*f]}function lo(n,t,e){const[i,s,r]=Ge(da(n),t,Math.max(.35,Math.min(1.35,e))),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));return`rgb(${a(i)}, ${a(s)}, ${a(r)})`}const uv={unknown:0,"v1.0":1,"v1.5":2,"V2 Mini":3};function _u(n){const t=n.launchDate??(/^\d{4}-\d{3}/.test(n.launch)?`${n.launch.slice(0,4)}-07-01`:"");return t?t<"2021-09-01"?"v1.0":t<"2023-02-27"?"v1.5":"V2 Mini":"unknown"}const si={v2MiniDownGbps:96,v3DownGbps:1024,laserSustainedGbps:100,laserPeakGbps:200},th=1361,dv=.18,fv=.22;function vu(n){return[n*th*dv/1e3,n*th*fv/1e3]}const xu=[{id:"v1",name:"v1.0 / v1.5",arrays:"one wing, 8.1 × 2.8 m",areaM2:22.68,areaNote:"SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",comms:"Ku/Ka; v1.5 added lasers, v1.0 mostly flew without"},{id:"v2mini",name:"V2 Mini",arrays:"two wings, 12.8 × 4.1 m each (≈52.5 m²)",areaM2:104.96,areaNote:"SpaceX FCC filing (F9-2); Mallama 2023",comms:`~${si.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${si.laserSustainedGbps} Gbps sustained, ${si.laserPeakGbps} Gbps peak`},{id:"v2opt",name:"V2 Mini optimized",arrays:"array size not published; assumed same as V2 Mini",areaM2:104.96,areaNote:"assumption, not a filed figure",comms:`V2 Mini class (~${si.v2MiniDownGbps} Gbps per SpaceX)`},{id:"dtc",name:"Direct to Cell (V2 Mini bus)",arrays:"two wings, 12.8 × 4.1 m each",areaM2:105,areaNote:"SpaceX FCC filing (F9-3 SCS)",comms:"phone-band payload plus V2 Mini backhaul and lasers"},{id:"v3",name:"V3 (Starship)",arrays:"two wings, 20.2 × 6.36 m each (Starship form factor as filed)",areaM2:256.94,areaNote:"SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",comms:`>1 Tbps downlink (${si.v3DownGbps} Gbps design target, SpaceX); not yet in service`}];function Wr(n){return xu.find(t=>t.id===n)}function Xr(n){if(n.areaM2==null)return"solar power not published";const[t,e]=vu(n.areaM2);return`solar est. ${t.toFixed(0)}–${e.toFixed(0)} kW (BOL, ${n.areaM2} m²)`}function pv(n){const t=_u(n);if(n.dtc){const e=Wr("dtc");return`Direct to Cell on a V2 Mini bus · ${Xr(e)} · lasers ${si.laserSustainedGbps} Gbps sustained`}return t==="V2 Mini"?`V2 Mini or V2 Mini optimized (inferred from launch date) · ~${si.v2MiniDownGbps} Gbps downlink · lasers ${si.laserSustainedGbps} Gbps sustained · ${Xr(Wr("v2mini"))}`:t==="v1.5"?`v1.5 (inferred from launch date) · laser links · ${Xr(Wr("v1"))}`:t==="v1.0"?`v1.0 (inferred from launch date) · most flew without lasers · ${Xr(Wr("v1"))}`:"Class unknown (no launch date)"}const yu=[{altKm:340,incDeg:53},{altKm:345,incDeg:48},{altKm:350,incDeg:38},{altKm:355,incDeg:43},{altKm:360,incDeg:96.9},{altKm:365,incDeg:32,note:"or 28°"},{altKm:475,incDeg:32,note:"or 28°"},{altKm:480,incDeg:53},{altKm:485,incDeg:43}],Al=["newest","polar","leo53","leo43","vleo","dtc","raising","deorbit","gateway","planned","isl","feeder","orbit"],Cl=["earth","coast","shells","galaxy"],ia=["leo53","leo43","vleo"],ci=[...Al,...Cl],$s={polar:"Polar / SSO",leo53:"53° shell",leo43:"43° shell",vleo:"VLEO shell",newest:"Newest launches",dtc:"Direct to Cell",raising:"Raising",deorbit:"Deorbit",gateway:"Gateway",planned:"Planned GW",isl:"Laser mesh",feeder:"Feeder",orbit:"Orbital path",earth:"Earth",coast:"Continents",galaxy:"Galactic center",shells:"FCC shells"},eh={leo53:"Operational Starlink in the ~53° shells",leo43:"Operational Starlink in the ~43° shells",vleo:"Operational Starlink in the ~330–370 km VLEO shells",newest:"Strobes the spacecraft from the three most recent Starlink launches in the catalog",dtc:'Direct to Cell satellites ("[DTC]" in the CelesTrak name) with a cell-tower ripple',polar:"70° and sun-synchronous planes",raising:"Below shell altitude, still climbing",deorbit:"Low altitude, likely leaving orbit",gateway:"Live Ka/E-band gateway earth stations",planned:"Filed or reported, not confirmed live",isl:"Up to three nearest lasers per bird, ~1 in 100 hopping shells, lit by chance; a style, not real traffic",feeder:"One gateway to one satellite above a 25° mask",orbit:"96-minute SGP4 trail of the selected spacecraft",earth:"Night globe: hue and luminosity of city lights",coast:"Glowing continent outlines on the night globe",galaxy:"Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",shells:"Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)"},mv={newest:{name:"Newest launches",type:"Fresh Starlink batches",capabilities:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",detail:"Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too."},dtc:{name:"Direct to Cell",type:"Cell towers in space",capabilities:'Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them "[DTC]".',detail:"They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure)."},polar:{name:"Polar / SSO",type:"High-latitude satellites",capabilities:"These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",detail:"Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map."},leo53:{name:"53° shell",type:"Working mid-latitude satellites",capabilities:"Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",detail:"Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Laser mesh can tint this shell with the 43° and VLEO shells until you save your own look for this tile. Positions are public SGP4 — not SpaceX’s internal ephemeris."},leo43:{name:"43° shell",type:"Working lower-inclination satellites",capabilities:"Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",detail:"Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Laser mesh can paint this shell with the 53° shell; saving this tile keeps its own look."},vleo:{name:"VLEO shell",type:"Very-low working satellites",capabilities:"Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",detail:"Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Laser mesh can tint this shell with the others until you save its own color. Below ~315 km is Deorbit, not VLEO."},raising:{name:"Raising",type:"Satellites still climbing",capabilities:"Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",detail:"Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them."},deorbit:{name:"Deorbit",type:"Satellites coming down",capabilities:"Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",detail:"Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders."},gateway:{name:"Gateway",type:"Live ground station",capabilities:"Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",detail:"Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map."},planned:{name:"Planned GW",type:"Filed or reported ground station",capabilities:"Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",detail:"Shown for siting context only. The modeled dish path will not end here."},isl:{name:"Laser mesh",type:"Modeled laser links (not live traffic)",capabilities:"Lines between neighboring satellites in the same shell — a necklace look. Brightness only; SpaceX does not publish live laser traffic.",detail:"Each working bird links to up to three nearest birds in its own shell; about one in a hundred also reaches the shell above or below. Each link is lit by a slow, stable random roll (shorter, main-shell, higher-capacity links win), so the mesh stays unsaturated. Links Earth blocks are dropped. Raising and deorbit birds stay unlinked. Dragging luminosity paints the 53°, 43°, and VLEO shells plus their links; a shell you then save keeps its own color. This is a connectivity cartoon, not real routing. The dish hologram’s beams are the user link, not these lasers."},feeder:{name:"Feeder",type:"Modeled gateway uplink",capabilities:"Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",detail:"One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover."},orbit:{name:"Orbital path",type:"One-orbit trail",capabilities:"Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",detail:"Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it."},earth:{name:"Earth",type:"Night globe",capabilities:"The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",detail:"Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky."},coast:{name:"Continents",type:"Land outlines",capabilities:"Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",detail:"Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow."},galaxy:{name:"Galactic center",type:"Milky Way sky overlay",capabilities:"Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",detail:"Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render."},shells:{name:"FCC-authorized shells",type:"Reference rings, not satellites",capabilities:"One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",detail:"The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own."}},rs={leo53:[.749,.89,1],leo43:[.55,.82,.95],vleo:[.96,.64,.36],polar:[.58,.42,.98],raising:[.37,.92,.82],deorbit:[.98,.45,.52]},De={leo53:"#bfe3ff",leo43:"#8cd1f2",vleo:"#f4a35c",newest:"#fff4c2",dtc:"#ff5edb",polar:"#9470fa",raising:"#5eebcf",deorbit:"#fb7385",gateway:"#3ee07a",planned:"#1ee8d6",isl:"#e0b43a",feeder:"#2ee0c8",orbit:"#8af0ff",earth:"#d4b07a",coast:"#e7e4dc",galaxy:"#ffd36a",shells:"#9fb4ff"},Mu={leo53:6.8,leo43:6.8,vleo:7,polar:7.2,raising:5.8,deorbit:5.4},nl=Mu.leo53*3,gv=nl*.75,_v=[.243,.878,.478],vv=[.118,.91,.839],as=[.9,.66,.16],co=[.12,.82,.74];function nh(n){const t=n.toLowerCase();return/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(t)?3:t==="operational"||t==="online"||t==="active"?1:t==="planned"||t==="filed"||t==="proposed"?2:3}const xv=`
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
`,yv=`
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`,Mv=`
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
`,Sv=`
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
`,bv=`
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
`,Ev=`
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
`,wv=`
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
`,Tv=`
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
`,Av=.61,Cv=.7,Rv=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Lv=`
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
`,Pv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Dv=`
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
`;function $r(n,t){const e=new Ae({uniforms:{uCam:{value:new D},uColor:{value:n},uOpacity:{value:t}},vertexShader:xv,fragmentShader:yv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke});return e.defaultAttributeValues.aColor=[1,1,1],e}function Iv(n,t){return new Ae({uniforms:{uColor:{value:n},uOpacity:{value:t}},vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke})}class Uv{constructor(t){lt(this,"renderer");lt(this,"scene",new B_);lt(this,"camera");lt(this,"controls");lt(this,"earthMat");lt(this,"earthMesh");lt(this,"atmoMesh");lt(this,"earthOn",!0);lt(this,"satGeo");lt(this,"satMat");lt(this,"strobeGeo");lt(this,"strobeMat");lt(this,"strobeIdx",new Int32Array(0));lt(this,"strobeKey","");lt(this,"islGeo");lt(this,"feederGeo");lt(this,"trailGeo");lt(this,"trailLine");lt(this,"gwGeo");lt(this,"gwPoints");lt(this,"gwN",0);lt(this,"gwKind",new Uint8Array(400));lt(this,"gwPhase",new Float32Array(400));lt(this,"bright",Object.fromEntries(ci.map(t=>[t,1])));lt(this,"opacity",Object.fromEntries(ci.map(t=>[t,1])));lt(this,"hue",Object.fromEntries(ci.map(t=>[t,cs(De[t])])));lt(this,"islShown",!1);lt(this,"islKind",new Uint8Array(0));lt(this,"feederShown",!1);lt(this,"pathShown",!1);lt(this,"orbitOn",!0);lt(this,"trailHeld",!1);lt(this,"islMat");lt(this,"feederMat");lt(this,"pathMat");lt(this,"pathGeo");lt(this,"islSegs");lt(this,"feederSegs");lt(this,"pathSegs");lt(this,"userMesh");lt(this,"coastMat");lt(this,"coastLine");lt(this,"coastOn",!0);lt(this,"shellsOn",!0);lt(this,"shellMat",$r(new kt(10466559),.5));lt(this,"shellHaloMat",$r(new kt(10466559),.16));lt(this,"shellGroup",new wi);lt(this,"shellLabelMats",[]);lt(this,"atmoMat");lt(this,"dishGroup",new wi);lt(this,"dishPanel");lt(this,"dishStem");lt(this,"holoBeams",[]);lt(this,"packets");lt(this,"size2",new Dt);lt(this,"satCount",0);lt(this,"satScene",new Float32Array(0));lt(this,"dummy",new Fe);lt(this,"dishLook",null);lt(this,"tracking",!1);lt(this,"fly",null);lt(this,"nadirHold",!1);lt(this,"sgrHold",!1);lt(this,"sgrDist",0);lt(this,"sgrScale",1);lt(this,"starShell");lt(this,"galaxyGroup");lt(this,"galaxyEquatorMat");lt(this,"galaxyDonut");lt(this,"galaxyDonutMat");lt(this,"sgrLocal");lt(this,"shellInv",new fe);lt(this,"sgrWorld",new D);lt(this,"galaxyOn",!1);lt(this,"gaia8k",null);lt(this,"gaia8kTried",!1);lt(this,"worldUp",new D(0,1,0));lt(this,"nadir",new D);lt(this,"ahead",new D);lt(this,"lookDir",new D);lt(this,"visualUp",new D);lt(this,"frameMs",0);lt(this,"satStyleKey","");lt(this,"satRgb",{});lt(this,"gwStyleKey","");lt(this,"dampBase",.08);lt(this,"scint",0);lt(this,"reducedMotion",!1);lt(this,"scintWanted",0);this.renderer=new k_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.frameMs=performance.now(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Pe,this.camera=new nn(42,window.innerWidth/window.innerHeight,.008,80),this.camera.up.set(0,1,0),this.camera.position.set(.2,.45,1),this.controls=new Z_(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=this.dampBase,this.controls.enablePan=!1,this.controls.enableRotate=!0,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.2,this.controls.screenSpacePanning=!1,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.rotateSpeed=.6,this.controls.touches.ONE=ai.ROTATE,this.controls.touches.TWO=ai.DOLLY_ROTATE,this.controls.addEventListener("start",()=>{this.nadirHold=!1,this.clearSgrHold()}),this.applyZoomLimits(!0);const e=new Qo().load(Ze("textures/earth-night.jpg"));e.colorSpace=Pe,e.anisotropy=8,this.earthMat=new Ae({uniforms:{uNight:{value:e},uTint:{value:new kt(13938810)},uLum:{value:1},uMix:{value:0}},vertexShader:`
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
      `}),this.earthMesh=new Se(new Ci(1,96,96),this.earthMat),this.scene.add(this.earthMesh),this.coastMat=new Ae({uniforms:{uCam:{value:new D},uColor:{value:new kt(15197404)},uOpacity:{value:1}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke}),this.coastLine=new ss(new _e,this.coastMat),this.coastLine.frustumCulled=!1,this.coastLine.renderOrder=2,this.coastLine.scale.setScalar(1.004),this.scene.add(this.coastLine),this.loadCoastlines(this.coastLine),this.buildFccShells(),this.atmoMat=new Ae({uniforms:{uTint:{value:new kt(.16,.28,.62)},uLum:{value:1}},vertexShader:`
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
      `,side:Ue,transparent:!0,depthWrite:!1}),this.atmoMesh=new Se(new Ci(1.028,64,64),this.atmoMat),this.scene.add(this.atmoMesh),this.applyEarthLook(),this.sgrLocal=Xv(Vv,Wv,1);const i=$v(this.sgrLocal);this.galaxyGroup=i.group,this.galaxyEquatorMat=i.equatorMat,this.galaxyDonut=i.donut,this.galaxyDonutMat=i.donutMat,this.starShell=qv(l=>{this.galaxyDonutMat.uniforms.uGaia.value=l,this.renderer.capabilities.maxTextureSize>=8192&&window.setTimeout(()=>void this.upgradeSkyTo8k(),4e3)}),this.scene.add(this.starShell),this.starShell.add(this.galaxyGroup),this.galaxyOn=!0,this.galaxyGroup.visible=!0,this.syncLensScale(),this.satGeo=new _e,this.satGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aColor",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aSize",new Kt(new Float32Array(1),1)),this.satMat=new Ae({uniforms:{uScale:{value:1},uScint:{value:0},uTime:{value:0}},vertexShader:bv,fragmentShader:Ev,transparent:!0,depthWrite:!1,blending:Ke});const s=new ao(this.satGeo,this.satMat);s.frustumCulled=!1,this.scene.add(s),this.strobeGeo=new _e,this.strobeGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.strobeGeo.setAttribute("aKind",new Kt(new Float32Array(1),1)),this.strobeGeo.setAttribute("aPhase",new Kt(new Float32Array(1),1)),this.strobeGeo.setDrawRange(0,0),this.strobeMat=new Ae({uniforms:{uScale:{value:1},uTime:{value:0},uNew:{value:new D(1,.96,.76)},uDtc:{value:new D(1,.37,.86)}},vertexShader:wv,fragmentShader:Tv,transparent:!0,depthWrite:!1,blending:Ke});const r=new ao(this.strobeGeo,this.strobeMat);r.frustumCulled=!1,r.renderOrder=2,this.scene.add(r),this.islMat=new Ae({uniforms:{uCam:{value:new D},uColor:{value:new kt(14726202)},uOpacity:{value:.26},uTime:{value:0},uFlow:{value:1},uScint:{value:0}},vertexShader:Mv,fragmentShader:Sv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke}),this.islMat.defaultAttributeValues.aColor=[1,1,1],this.islMat.defaultAttributeValues.aT=0,this.islMat.defaultAttributeValues.aSeed=0,this.islMat.defaultAttributeValues.aCross=0,this.islMat.defaultAttributeValues.aOther=[0,0,0],this.feederMat=$r(new kt(3072200),.82),this.pathMat=$r(new kt(16773544),.95),this.islGeo=new _e,this.feederGeo=new _e,this.pathGeo=new _e,this.islSegs=new ss(this.islGeo,this.islMat),this.feederSegs=new ss(this.feederGeo,this.feederMat),this.pathSegs=new ss(this.pathGeo,this.pathMat),this.islSegs.frustumCulled=!1,this.feederSegs.frustumCulled=!1,this.pathSegs.frustumCulled=!1,this.pathSegs.renderOrder=3,this.scene.add(this.islSegs,this.feederSegs,this.pathSegs),this.userMesh=new zc(new Ci(.016,12,10),new Sn({color:10414079}),8),this.userMesh.count=0,this.userMesh.instanceMatrix.setUsage(qn),this.scene.add(this.userMesh),this.dishPanel=new Se(new tr(.011,.011,.0024,6),new Sn({color:15258762})),this.dishStem=new Se(new tr(.0012,.0018,.012,6),new Sn({color:12886602}));const a=new tr(Eh,wh,1,28,1,!0);for(let l=0;l<3;l++){const c=Fv(a,l===0?1:.7);this.holoBeams.push(c),this.dishGroup.add(c.cone,c.mark,c.markWire,...c.rings)}this.packets=new zc(new or(.0024,0),new Sn({vertexColors:!0,transparent:!0,opacity:.95,blending:Ke,depthWrite:!1}),16),this.packets.instanceMatrix.setUsage(qn),this.packets.count=0,this.packets.frustumCulled=!1;const o=new kt;for(let l=0;l<16;l++)o.set(12186879),this.packets.setColorAt(l,o);this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0),this.dishGroup.add(this.dishPanel,this.dishStem,this.packets),this.dishGroup.visible=!1,this.dishGroup.renderOrder=4,this.scene.add(this.dishGroup),this.trailGeo=new _e,this.trailLine=new pu(this.trailGeo,Iv(new kt(9105663),.92)),this.trailLine.renderOrder=5,this.trailLine.visible=!1,this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this.gwGeo=new _e,this.gwGeo.setAttribute("position",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aColor",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aSize",new Kt(new Float32Array(400),1)),this.gwGeo.setDrawRange(0,0),this.gwPoints=new ao(this.gwGeo,this.satMat),this.gwPoints.frustumCulled=!1,this.scene.add(this.gwPoints);for(let l=0;l<400;l++)this.gwPhase[l]=Math.random()*Math.PI*2;window.addEventListener("resize",()=>this.resize()),this.syncSatScale()}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e||1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.syncSatScale(),this.applyZoomLimits(!1)}syncSatScale(){this.satMat.uniforms.uScale.value=this.renderer.getSize(this.size2).y*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value}coverDistance(){const t=this.camera.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*Math.max(this.camera.aspect,.05));return 1.02/Math.tan(Math.min(t,e)/2)}zoomLimits(){const t=this.coverDistance();return{min:1.048,max:Math.max(t*4.2,12),cover:t}}applyZoomLimits(t){const{min:e,max:i,cover:s}=this.zoomLimits();this.controls.target.set(0,0,0),this.controls.minDistance=e,this.controls.maxDistance=i;const r=this.camera.position.clone();r.lengthSq()<1e-8&&r.set(.2,.45,1);const a=t?s:ls.clamp(r.length(),e,i);r.setLength(a),this.camera.position.copy(r),this.controls.update(),this.syncLensScale()}syncLensScale(){if(!this.galaxyDonut)return;const t=this.zoomLimits().max;this.galaxyDonut.scale.setScalar(ed(this.sgrScale,t))}setTracking(t){if(this.tracking===t)return;this.tracking=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.25:2));const e=window.innerWidth,i=window.innerHeight;this.renderer.setSize(e,i,!1),this.syncSatScale()}allocateSats(t){this.satCount=t,this.satScene=new Float32Array(t*3);const e=new Kt(new Float32Array(t*3),3),i=new Kt(new Float32Array(t*3),3),s=new Kt(new Float32Array(t),1);e.setUsage(qn),i.setUsage(qn),s.setUsage(qn),this.satGeo.setAttribute("position",e),this.satGeo.setAttribute("aColor",i),this.satGeo.setAttribute("aSize",s),this.satGeo.setDrawRange(0,t),this.satStyleKey=""}setSatellites(t,e,i){const s=this.satGeo.getAttribute("position"),r=this.satGeo.getAttribute("aColor"),a=this.satGeo.getAttribute("aSize"),o=s.array,l=a.array,c=r.array,h=Math.min(e.length,this.satCount),d=1/Ri,u=this.refreshSatStyle(i);for(let f=0;f<h;f++){const g=f*3,_=t[g]*d,m=t[g+2]*d,p=-t[g+1]*d;this.satScene[g]=_,this.satScene[g+1]=m,this.satScene[g+2]=p,o[g]=_,o[g+1]=m,o[g+2]=p;const b=e[f].kind,M=this.bright[b]??1,x=this.opacity[b]??1,U=i[b]&&M>.02&&x>.02&&(_!==0||m!==0||p!==0)&&Math.hypot(_,m,p)>1.02;if(l[f]=U?Mu[b]*Math.max(.22,Math.min(2.2,M)):0,u){const T=this.satRgb[b];c[g]=T[0],c[g+1]=T[1],c[g+2]=T[2]}}s.needsUpdate=!0,a.needsUpdate=!0,u&&(r.needsUpdate=!0),this.updateStrobes(e,i,h)}updateStrobes(t,e,i){var o,l;const s=`${i}:${e.newest?1:0}:${e.dtc?1:0}:${((o=t[0])==null?void 0:o.norad)??0}:${((l=t[i-1])==null?void 0:l.norad)??0}`;if(s!==this.strobeKey){this.strobeKey=s;const c=[],h=[];for(let g=0;g<i;g++){const _=t[g];e[_.kind]&&(e.newest&&_.newest?(c.push(g),h.push(1)):e.dtc&&_.dtc&&(c.push(g),h.push(2)))}this.strobeIdx=Int32Array.from(c);const d=c.length,u=new Float32Array(Math.max(1,d));for(let g=0;g<d;g++){const _=t[c[g]];u[g]=h[g]===1?_.ma0/360*.6%1:(_.plane*.618%1+_.norad%7*.05)%1}const f=new Kt(Float32Array.from(h.length?h:[0]),1);this.strobeGeo.setAttribute("position",new Kt(new Float32Array(Math.max(1,d)*3),3)),this.strobeGeo.setAttribute("aKind",f),this.strobeGeo.setAttribute("aPhase",new Kt(u,1)),this.strobeGeo.setDrawRange(0,d)}const r=this.strobeGeo.getAttribute("position").array,a=this.strobeIdx;for(let c=0;c<a.length;c++){const h=a[c]*3,d=this.satScene[h],u=this.satScene[h+1],f=this.satScene[h+2],g=Math.hypot(d,u,f)>1.02;r[c*3]=g?d:0,r[c*3+1]=g?u:0,r[c*3+2]=g?f:0}this.strobeGeo.getAttribute("position").needsUpdate=!0}applyStrobeLook(){const t=(e,i)=>{const s=da(De[e]),r=this.bright[e]??1,a=this.opacity[e]??1,o=Ge(s,this.hue[e]??cs(De[e]),r);i.set(o[0]*a,o[1]*a,o[2]*a)};t("newest",this.strobeMat.uniforms.uNew.value),t("dtc",this.strobeMat.uniforms.uDtc.value)}refreshSatStyle(t){let e="";for(const i of Object.keys(rs))e+=`${i}:${t[i]?1:0}:${this.hue[i]}:${this.bright[i]}:${this.opacity[i]}|`;if(e===this.satStyleKey)return!1;this.satStyleKey=e;for(const i of Object.keys(rs)){const s=this.bright[i]??1,r=this.opacity[i]??1,a=Ge(rs[i],this.hue[i]??el(rs[i]),s);this.satRgb[i]=[a[0]*r,a[1]*r,a[2]*r]}return!0}setGateways(t,e){var a,o;const i=Math.min(t.length,400),s=`${i}:${e.gateway?1:0}:${e.planned?1:0}:${((a=t[0])==null?void 0:a.name)??""}:${((o=t[i-1])==null?void 0:o.name)??""}`;if(s===this.gwStyleKey&&this.gwN===i){for(let l=0;l<i;l++){const c=nh(t[l].status),h=c===1?e.gateway:c===2?e.planned:e.gateway||e.planned;this.gwKind[l]=h?c:0}return}this.gwStyleKey=s,this.gwN=i;const r=this.gwGeo.getAttribute("position");for(let l=0;l<i;l++){const c=t[l],h=nh(c.status),d=h===1?e.gateway:h===2?e.planned:e.gateway||e.planned,[u,f,g]=Nn(c.lat,c.lon,18);r.setXYZ(l,u,f,g),this.gwKind[l]=d?h:0}r.needsUpdate=!0,this.gwGeo.setDrawRange(0,i)}pulseGateways(t){if(this.gwN===0)return;const e=this.gwGeo.getAttribute("aColor"),i=this.gwGeo.getAttribute("aSize");for(let s=0;s<this.gwN;s++){const r=this.gwKind[s];if(r===0){i.setX(s,0);continue}const a=this.gwPhase[s],o=.5+.5*Math.sin(t*7.4+a)*Math.sin(t*3.05+a*1.8),l=r===2?"planned":"gateway",c=this.bright[l]??1,h=this.hue[l]??140,d=this.opacity[l]??1;if(c<=.02||d<=.02){i.setX(s,0);continue}const u=c;if(r===3){const f=.5+.5*Math.sin(t*5.8+a),g=[as[0]+(co[0]-as[0])*f,as[1]+(co[1]-as[1])*f,as[2]+(co[2]-as[2])*f],_=Ge(g,h,c);e.setXYZ(s,_[0]*d,_[1]*d,_[2]*d),i.setX(s,nl*(.72+.5*o)*u)}else if(r===1){const f=.72+.4*o,g=Ge(_v,h,c*f);e.setXYZ(s,g[0]*d,g[1]*d,g[2]*d),i.setX(s,nl*(.78+.34*o)*u)}else{const f=.7+.35*o,g=Ge(vv,h,c*f);e.setXYZ(s,g[0]*d,g[1]*d,g[2]*d),i.setX(s,gv*(.8+.3*o)*u)}}e.needsUpdate=!0,i.needsUpdate=!0}setLines(t,e,i,s,r=new Uint8Array(0),a=new Uint8Array(0),o){this.setIsl(t,i,r,a,o),sh(this.feederGeo,e),this.feederGeo.computeBoundingSphere(),this.feederShown=s,this.applyLinkBright()}setIsl(t,e,i=new Uint8Array(0),s=new Uint8Array(0),r){const a=new Kt(new Float32Array(t),3);a.setUsage(qn),this.islGeo.setAttribute("position",a),this.islGeo.setDrawRange(0,t.length/3);const o=t.length/3,l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o);for(let u=0;u+1<o;u+=2){l[u+1]=1;const f=u>>1,g=r?r[f]:Math.abs(Math.sin(t[u*3]*91.7+t[u*3+1]*47.3+t[u*3+2]*13.1)*43758.5453)%1;c[u]=g,c[u+1]=g;const _=s[f]??0?.55:0;h[u]=_,h[u+1]=_}this.islGeo.setAttribute("aT",new Kt(l,1)),this.islGeo.setAttribute("aSeed",new Kt(c,1)),this.islGeo.setAttribute("aCross",new Kt(h,1));const d=new Kt(new Float32Array(t.length),3);d.setUsage(qn),this.islGeo.setAttribute("aOther",d),this.syncIslOther(),this.islKind=i,this.islShown=e,this.applyLinkBright()}moveIsl(t){const e=this.islGeo.getAttribute("position");if(!e)return!1;const i=e.array,s=i.length/6;return t(i)!==s?!1:(e.needsUpdate=!0,this.syncIslOther(),!0)}islLineCount(){const t=this.islGeo.getAttribute("position");return t?t.count/2:0}syncIslOther(){const t=this.islGeo.getAttribute("position"),e=this.islGeo.getAttribute("aOther");if(!t||!e)return;const i=t.array,s=e.array;for(let r=0;r+5<i.length;r+=6)s[r]=i[r+3],s[r+1]=i[r+4],s[r+2]=i[r+5],s[r+3]=i[r],s[r+4]=i[r+1],s[r+5]=i[r+2];e.needsUpdate=!0}setLayerBright(t,e){this.bright[t]=e,this.applyLayerLook(t)}setLayerOpacity(t,e){this.opacity[t]=Math.max(0,Math.min(1,e)),this.applyLayerLook(t)}applyLayerLook(t){(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setLayerHue(t,e){this.hue[t]=(e%360+360)%360,(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setGalaxyLayer(t){this.galaxyOn!==t&&(this.galaxyOn=t,t?this.applyGalaxyLook():(this.galaxyGroup.visible=!1,this.galaxyEquatorMat.uniforms.uOpacity.value=0,this.galaxyDonutMat.uniforms.uGain.value=0,this.clearSgrHold()))}setEarthLayer(t){this.earthOn!==t&&(this.earthOn=t,this.applyEarthLook())}setCoastLayer(t){this.coastOn!==t&&(this.coastOn=t,t?this.applyCoastLook():(this.coastLine.visible=!1,this.coastMat.uniforms.uOpacity.value=0))}setShellsLayer(t){this.shellsOn!==t&&(this.shellsOn=t,this.applyShellsLook())}buildFccShells(){const e=[];yu.forEach((r,a)=>{const o=r.incDeg*Math.PI/180,l=a*40,c=f=>{const g=Math.asin(Math.sin(o)*Math.sin(f))*180/Math.PI,_=l+Math.atan2(Math.cos(o)*Math.sin(f),Math.cos(f))*180/Math.PI;return Nn(g,_,r.altKm)};for(let f=0;f<192;f++)e.push(...c(f/192*Math.PI*2),...c((f+1)/192*Math.PI*2));const h=`FCC-authorized · ${r.altKm} km · ${r.incDeg}°${r.note?` (${r.note})`:""}`,d=Hv(h);this.shellLabelMats.push(d.material);const u=c(Math.PI/2+a*.35);d.position.set(u[0]*1.012,u[1]*1.012,u[2]*1.012),this.shellGroup.add(d)});const i=new _e;i.setAttribute("position",new ve(e,3));const s=new ss(i,this.shellMat);s.frustumCulled=!1,this.shellGroup.add(s);for(const r of[.9975,1.0025]){const a=new ss(i,this.shellHaloMat);a.scale.setScalar(r),a.frustumCulled=!1,this.shellGroup.add(a)}this.shellGroup.renderOrder=1,this.scene.add(this.shellGroup),this.applyShellsLook()}applyShellsLook(){const t=this.bright.shells??1,e=this.opacity.shells??1,i=Ge([.62,.71,1],this.hue.shells??cs(De.shells),Math.max(0,t)),s=this.shellsOn&&t>.02&&e>.02;this.shellMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellHaloMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellMat.uniforms.uOpacity.value=s?Math.min(.9,.5*Math.pow(t,.8)*e):0,this.shellHaloMat.uniforms.uOpacity.value=s?Math.min(.35,.16*Math.pow(t,.8)*e):0;for(const r of this.shellLabelMats)r.opacity=s?Math.min(.95,.62*Math.pow(t,.6)*e):0,r.color.setRGB(i[0],i[1],i[2]);this.shellGroup.visible=s}async captureJpeg(){await this.ensureGaia8k();const t=this.renderer.domElement,e=Math.max(.25,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight)),i=this.renderer.getContext(),s=Math.min(8192,Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE))||8192,Number(i.getParameter(i.MAX_TEXTURE_SIZE))||8192),r=s>=8192?[8192,4096]:[Math.min(s,4096)];for(const a of r){const o=this.captureAt(a,e);if(o)return o}return this.render(),this.renderer.domElement.toDataURL("image/jpeg",.92)}async upgradeSkyTo8k(){await this.ensureGaia8k();const t=this.gaia8k;if(!t)return;const e=this.starShell.material,i=e.map;i!==t&&(e.map=t,e.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=t,i==null||i.dispose())}setReducedMotion(t){this.reducedMotion=t,this.setMeshFlow(t?0:1),this.setScintillate(t?0:this.scintWanted)}setScintillate(t){this.reducedMotion||(this.scintWanted=Math.max(0,Math.min(1,t))),this.scint=this.reducedMotion?0:Math.max(0,Math.min(1,t)),this.satMat.uniforms.uScint.value=this.scint,this.islMat.uniforms.uScint.value=this.scint,fa.uScint.value=this.scint*.9}setMeshFlow(t){this.islMat.uniforms.uFlow.value=Math.max(0,Math.min(1,t))}zoomBy(t){if(!Number.isFinite(t)||t<=0)return;const{min:e,max:i}=this.zoomLimits();if(this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold){this.sgrDist=ls.clamp(this.sgrDist*t,e,i),this.updateSgrWorld(),this.poseSgrLock();return}const s=ls.clamp(this.camera.position.length()*t,e,i);this.camera.position.setLength(s),this.controls.update()}async ensureGaia8k(){if(this.gaia8k||this.gaia8kTried)return;this.gaia8kTried=!0;const e=this.starShell.material.map;await new Promise(i=>{new Qo().load(Ze("textures/gaia-starmap-8k.jpg"),s=>{s.colorSpace=Pe,s.anisotropy=8,s.flipY=!0,s.wrapS=ir,s.wrapT=Fn,this.gaia8k=s,i()},void 0,()=>i())}),e&&this.gaia8k}captureAt(t,e){const i=e>=1?t:Math.max(1,Math.round(t*e)),s=e>=1?Math.max(1,Math.round(t/e)):t,r=this.starShell.material,a=r.map,o=this.galaxyDonutMat.uniforms.uGaia.value,l=new ui(i,s,{minFilter:rn,magFilter:rn,format:an,type:bn,colorSpace:Pe}),c=this.renderer.getPixelRatio(),h=this.camera.aspect,d=this.satMat.uniforms.uScale.value;try{this.gaia8k&&(r.map=this.gaia8k,r.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=this.gaia8k),this.renderer.setPixelRatio(1),this.renderer.setRenderTarget(l),this.camera.aspect=i/s,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=s*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,this.renderer.render(this.scene,this.camera);const u=new Uint8Array(i*s*4);this.renderer.readRenderTargetPixels(l,0,0,i,s,u);const f=document.createElement("canvas");f.width=i,f.height=s;const g=f.getContext("2d");if(!g)return null;const _=g.createImageData(i,s),m=i*4;for(let p=0;p<s;p++){const b=(s-1-p)*m;_.data.set(u.subarray(b,b+m),p*m)}return g.putImageData(_,0,0),f.toDataURL("image/jpeg",.9)}catch{return null}finally{this.renderer.setRenderTarget(null),this.renderer.setPixelRatio(c),this.camera.aspect=h,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=d,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,a&&(r.map=a,r.needsUpdate=!0),this.galaxyDonutMat.uniforms.uGaia.value=o,l.dispose()}}setOrbitLayer(t){this.orbitOn!==t&&(this.orbitOn=t,t?this.applyTrailBright():this.trailLine.visible=!1)}applyTrailBright(){const t=this.bright.orbit??1,e=this.opacity.orbit??1,i=Ge([.12,.72,.92],this.hue.orbit??188,t),s=this.trailLine.material;s.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),s.uniforms.uOpacity.value=Math.min(1,.92*Math.pow(t,1.2)*e),this.trailLine.visible=this.orbitOn&&this.trailHeld&&t>.02&&e>.02}applyGalaxyLook(){const t=this.bright.galaxy??1,e=this.opacity.galaxy??1,i=Ge([1,.694,.29],this.hue.galaxy??32,t);this.galaxyEquatorMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.galaxyEquatorMat.uniforms.uOpacity.value=Math.min(1,.92*e),this.galaxyDonutMat.uniforms.uTint.value.set(i[0],i[1],i[2]),this.galaxyDonutMat.uniforms.uGain.value=Math.min(1.35,Math.pow(t,.7))*e,this.galaxyGroup.visible=this.galaxyOn&&(t>.02||e>.02)&&e>.02}applyEarthLook(){const t=this.bright.earth??1,e=this.opacity.earth??1,i=cs(De.earth),s=this.hue.earth??i,r=Ge(da(De.earth),s,1),a=Math.abs((s-i+540)%360-180),o=Math.max(0,Math.min(1,a/18));this.earthMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.earthMat.uniforms.uLum.value=Math.max(0,t)*e,this.earthMat.uniforms.uMix.value=o,this.atmoMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.atmoMat.uniforms.uLum.value=Math.max(0,t)*e;const l=this.earthOn&&t>.02&&e>.02;this.earthMesh.visible=l,this.atmoMesh.visible=l}applyCoastLook(){const t=this.bright.coast??1,e=this.opacity.coast??1,i=Ge([.91,.89,.86],this.hue.coast??cs(De.coast),Math.max(0,t)),s=.55+.9*Math.pow(Math.max(0,t),.65);this.coastMat.uniforms.uColor.value.setRGB(i[0]*s,i[1]*s,i[2]*s),this.coastMat.uniforms.uOpacity.value=this.coastOn&&t>.02&&e>.02?Math.min(1,(.42+.58*Math.pow(t,.5))*e):0,this.coastLine.visible=this.coastOn&&t>.02&&e>.02}applyLinkBright(){const t=this.bright.isl??1,e=this.bright.feeder??1,i=this.opacity.isl??1,s=this.opacity.feeder??1,r=Ge([.18,.878,.784],this.hue.feeder??174,e);if(this.islMat.uniforms.uOpacity.value=this.islShown&&t>.02&&i>.02?Math.min(1,.24*Math.pow(t,1.45)*i):0,this.feederMat.uniforms.uOpacity.value=this.feederShown&&e>.02&&s>.02?Math.min(1,.78*Math.pow(e,1.25)*s):0,this.islMat.uniforms.uColor.value.setRGB(1,1,1),this.feederMat.uniforms.uColor.value.setRGB(r[0],r[1],r[2]),this.islSegs.visible=this.islShown&&t>.02&&i>.02,this.feederSegs.visible=this.feederShown&&e>.02&&s>.02,this.paintIslColors(),this.pathShown){const a=Ge([1,.945,.659],this.hue.isl??44,t);this.pathMat.uniforms.uOpacity.value=Math.min(1,.95*Math.pow(t,1.25)*i),this.pathMat.uniforms.uColor.value.setRGB(a[0],a[1],a[2]),this.pathSegs.visible=!0}}paintIslColors(){const t=this.islGeo.getAttribute("position"),e=t?t.count:0;if(e<=0)return;let i=this.islGeo.getAttribute("aColor");(!i||i.count!==e)&&(i=new Kt(new Float32Array(e*3),3),i.setUsage(qn),this.islGeo.setAttribute("aColor",i));const s=i.array,r=["leo53","leo43","polar","raising","deorbit","vleo"],a=Ge([.878,.706,.227],this.hue.isl??44,this.bright.isl??1),o=this.opacity.isl??1;for(let l=0;l<e;l++){const c=this.islKind[l],h=r[c],d=h?Ge(rs[h],this.hue[h]??el(rs[h]),this.bright[h]??1):a,u=h?this.opacity[h]??1:o,f=l*3;s[f]=d[0]*u,s[f+1]=d[1]*u,s[f+2]=d[2]*u}i.needsUpdate=!0}setUsers(t){this.userMesh.count=t.length;for(let e=0;e<t.length;e++){const[i,s,r]=Nn(t[e].lat,t[e].lon,24);this.dummy.position.set(i,s,r),this.dummy.quaternion.identity(),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.userMesh.setMatrixAt(e,this.dummy.matrix)}this.userMesh.instanceMatrix.needsUpdate=!0}setUserPath(t){sh(this.pathGeo,t),this.pathGeo.computeBoundingSphere(),this.pathShown=t.length>=6,this.pathShown?this.applyLinkBright():(this.pathMat.uniforms.uOpacity.value=0,this.pathSegs.visible=!1)}setDishLook(t){if(!t){this.dishGroup.visible=!1,this.dishLook=null,this.packets.count=0;for(const a of this.holoBeams)qr(a);this.fly=null,this.nadirHold=!1,this.clearSgrHold(),this.controls.enabled=!0;return}const e=new D(...Nn(t.lat,t.lon,t.altKm??.012)),i=new D(t.dir[0],t.dir[1],t.dir[2]).normalize();this.dishLook={origin:e,boresight:i,locks:Nv(t)},this.dishGroup.visible=!0;const s=new D(0,1,0);this.dishGroup.position.copy(e),this.dishPanel.quaternion.setFromUnitVectors(s,i),this.dishPanel.position.copy(i.clone().multiplyScalar(.004));const r=e.clone().normalize();this.dishStem.position.copy(r.clone().multiplyScalar(-.006)),this.dishStem.quaternion.setFromUnitVectors(s,r),t.frame&&this.frameToDish(e,i)}frameToDish(t,e){this.clearSgrHold();const{min:i,max:s}=this.zoomLimits(),[r,a,o]=Zu({location:[t.x,t.y,t.z],camera:[this.camera.position.x,this.camera.position.y,this.camera.position.z],minDist:i,maxDist:s});this.startFly(new D(r,a,o))}frameSgrA(){if(!this.galaxyOn){this.clearSgrHold();return}this.updateSgrWorld();const{min:t,max:e}=this.zoomLimits();this.sgrDist=ls.clamp(e,t,e),this.sgrHold=!0,this.controls.enableZoom=!0,this.syncLensScale(),this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist))}setSgrZoom(t){if(!this.galaxyOn){this.clearSgrHold();return}const{min:e,max:i}=this.zoomLimits(),s=Math.max(0,Math.min(1,t));this.sgrDist=i+s*(e-i),this.sgrHold=!0,this.nadirHold=!0,this.controls.enableZoom=!0,this.fly=null,this.controls.enabled=!0,this.updateSgrWorld(),this.poseSgrLock()}sgrZoomT(){const{min:t,max:e}=this.zoomLimits();return e<=t?0:Math.max(0,Math.min(1,(e-this.sgrDist)/(e-t)))}setSgrScale(t){this.sgrScale=Math.max(0,Math.min(1,t)),this.syncLensScale()}sgrScaleT(){return this.sgrScale}skyProbe(t){this.setSun(t),this.updateSgrWorld(),this.galaxyDonut.updateMatrixWorld(!0);const e=new D().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();return{sgr:this.sgrWorld.toArray(),marker:e.toArray(),shell:this.starShell.matrixWorld.toArray()}}updateSgrWorld(){this.starShell.updateMatrixWorld(!0),this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize()}poseSgrLock(){this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist),this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)}clearSgrHold(){this.sgrHold&&this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold&&(this.nadirHold=!1),this.sgrHold=!1,this.controls.enableZoom=!0}startFly(t){this.nadirHold=!0,!(t.distanceToSquared(this.camera.position)<1e-8)&&(this.fly={from:this.camera.position.clone(),to:t,t:0},this.controls.enabled=!1)}updateDishLocks(t){this.dishLook&&(this.dishLook.locks=t.map(e=>({pos:new D(...e.pos),role:e.role,strength:e.strength})))}pickEarth(t,e){const i=this.renderer.domElement.getBoundingClientRect(),s=new Dt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),r=new jc;r.setFromCamera(s,this.camera);const a=r.ray.origin,o=r.ray.direction,l=o.dot(o),c=2*a.dot(o),h=a.dot(a)-1,d=c*c-4*l*h;if(d<0)return null;const u=Math.sqrt(d);let f=(-c-u)/(2*l);if(f<0&&(f=(-c+u)/(2*l)),f<0)return null;const g=a.x+o.x*f,_=a.y+o.y*f,m=a.z+o.z*f,p=g,b=-m,x=Math.atan2(_,Math.hypot(p,b))*180/Math.PI,U=Math.atan2(b,p)*180/Math.PI;return{lat:x,lon:U}}setTrail(t){if(!t||t.length<6){this.trailHeld=!1,this.trailLine.visible=!1;return}const e=t.length/3,i=new Float32Array(e*3);let s=0;for(let r=0;r<e;r++){const a=t[r*3],o=t[r*3+1],l=t[r*3+2];if(a===0&&o===0&&l===0)continue;const[c,h,d]=Ii(a,o,l);i[s*3]=c,i[s*3+1]=h,i[s*3+2]=d,s++}if(s<2){this.trailHeld=!1,this.trailLine.visible=!1;return}this.trailGeo.setAttribute("position",new Kt(i,3)),this.trailGeo.setDrawRange(0,s),this.trailGeo.computeBoundingSphere(),this.trailHeld=!0,this.applyTrailBright()}pick(t,e,i,s){const r=this.renderer.domElement.getBoundingClientRect(),a=new Dt((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),o=new jc;o.setFromCamera(a,this.camera);const l=o.ray.origin,c=o.ray.direction;let h=-1,d=.03;const u=this.camera.position.length();d*=u*.45;for(let f=0;f<this.satCount;f++){if(!s[i[f].kind])continue;const g=this.satScene[f*3],_=this.satScene[f*3+1],m=this.satScene[f*3+2];if(Math.hypot(g,_,m)<1.02)continue;const b=g-l.x,M=_-l.y,x=m-l.z,U=b*c.x+M*c.y+x*c.z;if(U<0)continue;const T=l.x+c.x*U-g,C=l.y+c.y*U-_,P=l.z+c.z*U-m,E=Math.hypot(T,C,P);E<d&&(d=E,h=f)}return h}satScenePos(t){return[this.satScene[t*3],this.satScene[t*3+1],this.satScene[t*3+2]]}async loadCoastlines(t){try{const e=await fetch(Ze("data/coastline.bin"));if(!e.ok)return;const i=new Float32Array(await e.arrayBuffer()),s=new _e;s.setAttribute("position",new Kt(i,3)),t.geometry.dispose(),t.geometry=s,this.applyCoastLook()}catch{}}setSun(t){this.starShell.rotation.y=-sd(t)}applyHorizonGrab(){const t=this.camera.position.length();if(t<1e-6)return;const{min:e,cover:i}=this.zoomLimits(),s=i*.92,r=e+.012;let a=0;if(t<=r)a=1;else if(t<s){const c=(s-t)/(s-r);a=c*c*(3-2*c)}if(this.controls.rotateSpeed=.6*(1-.42*a),this.camera.up.copy(this.worldUp),a<=.001){this.camera.lookAt(0,0,0);return}this.nadir.copy(this.camera.position).multiplyScalar(1/t),this.ahead.copy(this.worldUp).addScaledVector(this.nadir,-this.worldUp.dot(this.nadir)),this.ahead.lengthSq()<1e-8&&(this.ahead.set(1,0,0).addScaledVector(this.nadir,-this.nadir.x),this.ahead.lengthSq()<1e-8&&this.ahead.set(0,0,1).addScaledVector(this.nadir,-this.nadir.z)),this.ahead.normalize();const o=Math.asin(Math.min(.999,1/t)),l=a*o;this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(l)).addScaledVector(this.ahead,Math.sin(l)),this.visualUp.copy(this.worldUp).lerp(this.nadir,a).normalize(),this.camera.up.copy(this.visualUp),this.camera.lookAt(this.camera.position.x+this.lookDir.x,this.camera.position.y+this.lookDir.y,this.camera.position.z+this.lookDir.z)}render(){const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.frameMs)/1e3));if(this.frameMs=t,this.controls.dampingFactor=1-Math.pow(1-this.dampBase,e*60),this.camera.up.copy(this.worldUp),this.controls.target.set(0,0,0),this.fly){this.fly.t=Math.min(1,this.fly.t+e/.45);const a=1-(1-this.fly.t)**3;this.camera.position.lerpVectors(this.fly.from,this.fly.to,a);const o=this.fly.from.length(),l=this.fly.to.length();this.camera.position.setLength(o+(l-o)*a),this.camera.lookAt(0,0,0),this.fly.t>=1&&(this.fly=null,this.controls.enabled=!0,this.controls.update())}else this.sgrHold||this.controls.update();if(this.sgrHold&&!this.fly){this.controls.update();const{min:a,max:o}=this.zoomLimits();this.sgrDist=ls.clamp(this.camera.position.length(),a,o),this.updateSgrWorld(),this.poseSgrLock()}else this.fly||this.nadirHold?(this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)):this.applyHorizonGrab();const i=this.camera.position,s=t*.001;this.islMat.uniforms.uCam.value.copy(i),this.feederMat.uniforms.uCam.value.copy(i),this.pathMat.uniforms.uCam.value.copy(i),this.coastMat.uniforms.uCam.value.copy(i),this.shellMat.uniforms.uCam.value.copy(i),this.shellHaloMat.uniforms.uCam.value.copy(i),this.pulseGateways(s);const r=this.reducedMotion?12.5:s;this.strobeMat.uniforms.uTime.value=r,this.islMat.uniforms.uTime.value=r,this.satMat.uniforms.uTime.value=r,fa.uTime.value=r,this.dishLook&&this.poseHoloBeams(s),this.galaxyOn&&(this.galaxyDonut.lookAt(i),this.starShell.updateMatrixWorld(!0),this.shellInv.copy(this.starShell.matrixWorld).invert(),this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv),this.galaxyDonutMat.uniforms.uTime.value=s,this.galaxyEquatorMat.uniforms.uTime.value=this.reducedMotion?0:s),this.renderer.render(this.scene,this.camera)}poseHoloBeams(t){const e=this.dishLook;if(!e)return;const{origin:i,boresight:s,locks:r}=e,a=[8,6,2];let o=0;if(r.length===0){const l=kv(i,s,Ov);o+=ih(this.holoBeams[0],this.dummy,this.packets,s,l,t,.7,o,6,!1);for(let c=1;c<this.holoBeams.length;c++)qr(this.holoBeams[c]);this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0);return}for(let l=0;l<this.holoBeams.length;l++){const c=r[l],h=this.holoBeams[l];if(!c||c.strength<.02){qr(h);continue}const d=c.pos.clone().sub(i),u=Math.max(.035,d.length());if(d.lengthSq()<1e-10){qr(h);continue}d.normalize(),o+=ih(h,this.dummy,this.packets,d,u,t,c.strength,o,a[l]??0,!0)}this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0)}}function Nv(n){var t;return(t=n.locks)!=null&&t.length?n.locks.map(e=>({pos:new D(...e.pos),role:e.role,strength:e.strength})):n.lock?[{pos:new D(...n.lock),role:"active",strength:1}]:[]}function Fv(n,t){const e=Bv(8317183,16769162,t),i=new Se(n,e);i.frustumCulled=!1,i.visible=!1;const s=[];for(let o=0;o<5;o++)s.push(zv(10285055));const r=new Se(new or(.01,0),new Sn({color:8317183,transparent:!0,opacity:.95,blending:Ke,depthWrite:!1})),a=new Se(new or(.016,0),new Sn({color:16726858,transparent:!0,opacity:.55,blending:Ke,depthWrite:!1,wireframe:!0}));return r.visible=!1,a.visible=!1,{cone:i,coneMat:e,rings:s,mark:r,markWire:a}}function qr(n){n.cone.visible=!1,n.mark.visible=!1,n.markWire.visible=!1;for(const t of n.rings)t.visible=!1}function ih(n,t,e,i,s,r,a,o,l,c){const h=new D(0,1,0),d=new di().setFromUnitVectors(h,i);n.cone.visible=!0,n.coneMat.uniforms.uOpacity.value=.9*a,n.coneMat.uniforms.uTime.value=r,n.cone.position.copy(i).multiplyScalar(s*.5),n.cone.quaternion.copy(d);const u=Th(s);n.cone.scale.set(u.radial,u.length,u.radial);const f=n.rings.length;for(let _=0;_<f;_++){const m=(r*.22+_/f)%1,p=.012+m*Math.max(.02,s-.02),b=Math.min(1,p/Math.max(s,1e-4));n.rings[_].visible=!0,Gv(n.rings[_],i,d,p,Ku(s,b),(1-m)*.8*a)}if(c){const _=i.clone().multiplyScalar(s);n.mark.visible=!0,n.markWire.visible=!0,n.mark.position.copy(_),n.markWire.position.copy(_);const m=1+.18*Math.sin(r*5);n.mark.scale.setScalar(m*(.72+.28*a)),n.markWire.scale.setScalar((1.15+.2*Math.sin(r*3.4+1.2))*(.72+.28*a)),n.mark.material.opacity=.95*a,n.markWire.material.opacity=.55*a,n.mark.material.color.set(a>.8?8317183:16769162)}else n.mark.visible=!1,n.markWire.visible=!1;const g=new kt(a>.8?12186879:16769162);for(let _=0;_<l;_++){const p=.01+(r*.42+_/Math.max(1,l))%1*Math.max(.02,s-.02);t.position.copy(i).multiplyScalar(p),t.quaternion.copy(d),t.scale.setScalar(.75+.25*a),t.updateMatrix(),e.setMatrixAt(o+_,t.matrix),e.setColorAt(o+_,g)}return l}const Ov=1.094;function kv(n,t,e){const i=2*n.dot(t),s=n.lengthSq()-e*e,r=i*i-4*s;if(r<=0)return .086;const a=Math.sqrt(r),o=(-i+a)/2;return!Number.isFinite(o)||o<.03?.086:Math.min(o,.16)}function Bv(n,t,e){return new Ae({uniforms:{uTime:{value:0},uColor:{value:new kt(n)},uTip:{value:new kt(t)},uOpacity:{value:.9},uFlow:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:un,blending:Ke})}function zv(n){const t=new Se(new El(.9,1,48),new Sn({color:n,transparent:!0,opacity:.7,side:un,blending:Ke,depthWrite:!1}));return t.frustumCulled=!1,t}function Gv(n,t,e,i,s,r){n.position.copy(t).multiplyScalar(i),n.quaternion.copy(e),n.scale.set(s,s,s),n.material.opacity=r}function Hv(n){const i=document.createElement("canvas"),s=i.getContext("2d");s.font="500 44px -apple-system, system-ui, sans-serif";const r=Math.ceil(s.measureText(n).width)+32;i.width=r,i.height=72,s.font="500 44px -apple-system, system-ui, sans-serif",s.fillStyle="#ffffff",s.textBaseline="middle",s.fillText(n,16,i.height/2);const a=new X_(i);a.colorSpace=Pe;const o=new uu({map:a,transparent:!0,depthWrite:!1,depthTest:!0,opacity:.4}),l=new G_(o),c=.031;return l.scale.set(c*i.width/i.height,c,1),l}function sh(n,t){n.setAttribute("position",new Kt(t,3)),n.setDrawRange(0,t.length/3)}const Vv=(17+45/60+40.04/3600)/24*Math.PI*2,Wv=-29.00781111111111*Math.PI/180;function Xv(n,t,e){const i=Math.cos(t)*Math.cos(n),s=Math.sin(t),r=Math.cos(t)*Math.sin(n);return new D(i,s,r).multiplyScalar(e)}function $v(n){const t=new wi,e=new fu(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;const i=new Ae({uniforms:{uColor:{value:new kt(16757066)},uOpacity:{value:.92},uTime:{value:0}},vertexShader:Pv,fragmentShader:Dv,transparent:!0,depthWrite:!1,depthTest:!0,side:Ue,toneMapped:!1}),s=new Se(new Ci(27.92,96,72),i);s.frustumCulled=!1,s.renderOrder=-5,t.add(s);const r=new Ae({uniforms:{uGaia:{value:e},uSgr:{value:n.clone().normalize()},uWorldToShell:{value:new Vt},uTint:{value:new kt(1,.694,.29)},uGain:{value:1},uTime:{value:0},uBsh:{value:Ch},uBph:{value:Cv},uBph2:{value:Av}},vertexShader:Rv,fragmentShader:Lv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ai,side:Hn,toneMapped:!1}),a=new Se(new Sl(1,128),r);return a.position.copy(n).multiplyScalar(Ah),a.lookAt(0,0,0),a.renderOrder=-4,a.frustumCulled=!1,t.add(a),t.frustumCulled=!1,{group:t,equator:s,equatorMat:i,donut:a,donutMat:r}}const fa={uScint:{value:0},uTime:{value:0}};function qv(n){const t=new Sn({side:Ue,depthWrite:!1,depthTest:!1,fog:!1,color:0});t.onBeforeCompile=i=>{i.uniforms.uScint=fa.uScint,i.uniforms.uTime=fa.uTime,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float uScint;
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
        #endif`)},new Qo().load(Ze("textures/gaia-starmap.jpg"),i=>{i.colorSpace=Pe,i.anisotropy=8,i.flipY=!0,i.wrapS=ir,i.wrapT=Fn,t.map=i,t.color.setRGB(1.38,1.34,1.42),t.needsUpdate=!0,n==null||n(i)});const e=new Se(new Ci(28,96,72),t);return e.frustumCulled=!1,e.renderOrder=-10,e}const Su=`<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;function ti(n){return`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${Su}${n}</svg>`}function Yr(n){return`<text x="13" y="24.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.2" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${n}</text>`}const pa={leo53:ti(Yr("53")),leo43:ti(Yr("43")),vleo:ti(Yr("V")),newest:ti(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${Yr("NEW")}`),dtc:ti('<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>'),polar:ti('<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>'),raising:ti('<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>'),deorbit:ti('<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>'),gateway:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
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
  </svg>`},bu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${Su}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${De.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${De.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${De.leo43}" stroke="none"/>
</svg>`,Eu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`,wu=`<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`,Tu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3.2 14.4 10.4 22.4 22.8 4.2"/>
</svg>`,Au=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`,Cu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" aria-hidden="true">
  <path d="M13 4.6v16.8"/>
</svg>`,Ru=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true">
  <circle cx="13" cy="13" r="7.35"/>
</svg>`,Lu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`,Pu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8.1 7.2a7.35 7.35 0 1 1-1.55 5.55"/>
  <path d="M8.1 3.4v4.5H3.6"/>
</svg>`;function os(n,t){return`<span class="ui-mark ${n}" aria-hidden="true">${t}</span>`}function Yv(n){return`<span class="ui-tile" style="color:${De[n]}" aria-hidden="true">${pa[n]}</span>`}function yi(n,t,e){return`<div class="ui-item">${n}<p><b>${t}.</b> ${e}</p></div>`}function jv(){const n=[yi(os("ui-btn",'<span class="tool-letters">Ui</span>'),"Ui","This page. Covers the globe down to the home bar. Tap it again to close."),yi(os("about-btn",'<span class="tool-letters">i</span>'),"Information","Full-screen data sheet. Catalog, model, and credits. Tap it again to close."),yi(os("dish-btn",Eu),"Location","This dish. On the iPhone app, join Starlink Wi-Fi so the phone can reach 192.168.100.1; the terminal’s GPS and look angle lock the hologram. The vibealive.us web globe cannot reach that LAN address from the browser, so Location uses device GPS and a modeled look only. First tap starts tracking. Second tap hides coordinates. Third tap stops."),yi(os("net-btn",bu),"Equipment","Opens the layer stack on the left. Tap again to put it away."),yi(os("scint-btn",wu),"Scintillate","Makes the stars, satellites, and laser links twinkle and flicker. Tap again to calm the sky. It stays still while Reduce Motion is on."),yi(os("capture-btn",Au),"Capture","Saves an 8K render of the globe to Photos, sampling the NASA SVS 4851 Gaia map. That is the only export.")].join(""),t={polar:"Near-polar paths. Cover far north and south the mid-latitude shells miss.",leo53:"Most of the working fleet — what a mid-latitude dish usually sees.",leo43:"Flatter paths. More time over the tropics and warmer latitudes.",vleo:"Much lower birds (~330–370 km), including Direct-to-Cell. Still usable as serving sat and laser hop.",newest:"Strobes the three most recent Starlink launches so a fresh train stands out. Tap one for its launch date.",dtc:"Direct to Cell birds — cell towers in space for ordinary phones. Pink ripples mark them.",raising:"New launches still climbing. Visible, but skipped for serving and laser hops.",deorbit:"Coming down (below ~315 km). Shown for completeness; skipped by routing.",gateway:"Live ground stations. The modeled dish path exits here into fiber.",planned:"Filed or reported sites, not confirmed live. Dimmer; never a path exit.",isl:"Up to three nearest-neighbour lasers per bird inside its shell, about one bird in a hundred hopping to the shell above or below, each link lit by chance. Light pulses run along them. Not live SpaceX traffic.",feeder:"One live gateway to one satellite overhead. A modeled landing point, not live traffic.",orbit:"~96 minutes of path for the selected or dish-locked bird — about one trip around Earth.",earth:"Night Earth and city lights. Off hides the globe and atmosphere.",coast:"Glowing continent outlines. A map, not country borders.",shells:"Soft glowing rings for the FCC-authorized Gen2 shells (DA 26-36, Jan 2026). Reference only, not satellites.",galaxy:"Milky Way band plus a lensed Sagittarius A*. Tap to fly onto the Earth–black-hole line; leave the tile or turn the layer off to unlock."},e=[...Al,...Cl].map(i=>yi(Yv(i),$s[i],t[i])).join("");return`
    <p class="brand">Ui</p>
    <p class="credit">Each mark, then what it does.</p>
    <h2>Top row</h2>
    <p>Seven soft glass marks along the top edge, left to right: Stargazer, Ui, Information, Location, Equipment, Scintillate, Capture. No bar.</p>
    ${n}
    <h2>Under the top row</h2>
    <p>
      Along the bottom edge of the screen a slim line sits under the globe.
      Left is the catalog source. It starts as CelesTrak, then cached OMM and a count,
      then CelesTrak SupGP if live elements arrive.
      Middle is UTC.
      Right starts as Loading catalog… and becomes the spacecraft count once the constellation is up.
    </p>
    <div class="ui-floor" aria-hidden="true">
      <span>CelesTrak</span>
      <span>00:00:00 UTC</span>
      <span>Loading catalog…</span>
    </div>
    <p>
      While that line is waiting, a gold bar and Fetching catalog sit on the globe,
      then Loading catalog, Initializing SGP4, and Propagating constellation.
      The overlay drops when the first positions land.
    </p>
    <p>
      Tap a spacecraft later and a card appears under the top row: name, NORAD id, altitude, and a trail.
      Tap the card to dismiss it.
    </p>
    <h2>Equipment stack</h2>
    <p>
      Tap Equipment to hang a 12 mm icon column on the left, no panel.
      Newest launches sits on top, then Polar through Orbital path, with Direct to Cell under VLEO.
      Earth, Continents, and Galactic center sit in their own three-tile stack at the bottom.
      Active tiles glow in their color. Inactive tiles dim.
    </p>
    ${e}
    <h2>Notes window</h2>
    <p>
      Tap any stack icon and a window opens on the right. Hue and luminosity sliders float beside the stack,
      hue above luminosity, split at φ. Laser mesh hides the hue slider.
      Each thumb is a live swatch in the layer's current colour; the luminosity rail previews the glow
      from dark to white-hot, and its thumb's halo grows as you brighten. A faint tick on each rail marks
      the factory value. While you drag, a small readout shows the degrees or percent.
      Arrow keys nudge a focused slider (Shift for bigger steps).
      Galactic center is the exception: four sliders lock to the icon column —
      hue on the top five tiles, then opacity and luminosity on two groups of three,
      scale on Earth / Continents / Galactic center. Pinch zooms along the Earth–Sgr A* line.
      Scale top is the default Earth-sized hole; bottom is about 1/500 of that.
      The window has six icons up top, then a name, a type line, and a descriptor.
    </p>
    <div class="sheet-head ui-six" aria-hidden="true">
      <span class="sheet-btn sheet-mark" style="color:${De.polar}">${pa.polar}</span>
      <span class="sheet-btn sheet-check">${Tu}</span>
      <span class="sheet-btn vis-on on">${Cu}</span>
      <span class="sheet-btn vis-off">${Ru}</span>
      <span class="sheet-btn sheet-save">${Lu}</span>
      <span class="sheet-btn sheet-reset">${Pu}</span>
    </div>
    <p>
      Top left is the layer mark, the same icon you tapped.
      Top right is the checkmark. It closes the notes.
      Green I turns the layer on. Red O turns it off.
      The disc saves this layer’s look on this phone, not to Photos.
      The curved arrow resets factory hue and luminosity.
    </p>
    <p>
      Under those six icons: the layer name, what kind of object it is, then the longer descriptor
      (capabilities and how this globe draws it).
    </p>
    <p>
      The checkmark dismisses the notes. Sliding the Equipment stack up also dismisses them,
      notes, sliders, and the whole tray. Tapping Equipment again does the same.
      Tap the same stack icon while notes are open to close notes and sliders without putting the tray away.
    </p>
    <h2>Globe</h2>
    <p>
      One-finger drag spins and tilts. Earth stays centered and will not flip over.
      Pinch zooms. Pinch out of a close limb view to leave horizon roll-in.
      Two-finger drag rolls the horizon for a side slice through the atmosphere.
      Globe taps pick spacecraft only.
    </p>
  `}const Kv=1,Zv=1,Dn=0,qs=2.25,Du="meshweave.layerLook.v1",Jv=["globalweave.layerLook.v1","orbitweave.layerLook.v1"];function In(n){return ia.includes(n)}function hs(n){return Math.max(Dn,Math.min(qs,n))}function us(n){return(n%360+360)%360}function Ys(n){return Math.max(0,Math.min(1,n))}function ma(n){return{lum:Kv,hue:cs(De[n]),opacity:Zv}}function Qv(){const n=Object.fromEntries(ci.map(t=>[t,ma(t)]));try{const t=[Du,...Jv].map(i=>localStorage.getItem(i)).find(i=>i),e=JSON.parse(t||"");if(e&&typeof e=="object")for(const i of ci){const s=e[i];if(!s||typeof s!="object")continue;const r=Number(s.lum),a=Number(s.hue),o=Number(s.opacity);if(Number.isFinite(r)&&(n[i].lum=hs(r)),Number.isFinite(a)&&(n[i].hue=us(a)),Number.isFinite(o)&&(n[i].opacity=Ys(o)),In(i))if(s.own===!0)n[i].own=!0;else if(s.own===!1)n[i].own=!1;else{const l=ma(i);(n[i].hue!==l.hue||Math.abs(n[i].lum-l.lum)>.001)&&(n[i].own=!0)}}}catch{}return n}function rh(n){try{localStorage.setItem(Du,JSON.stringify(n))}catch{}}function tx(n,t,e,i,s,r,a,o,l,c,h,d=()=>{}){var nt,gt,pt,Bt;n.innerHTML=`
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
          ${Eu}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${bu}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${wu}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — save to Photos">
          ${Au}<span class="sr">Capture</span>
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
            ${xu.map(A=>{const V=A.areaM2==null?"not published":`est. ${vu(A.areaM2).map(Q=>Q.toFixed(0)).join("–")} kW`;return`<tr><td>${A.name}</td><td>${A.arrays}${A.areaM2!=null?` · ${A.areaM2} m²`:""}<br><small>${A.areaNote}</small></td><td>${V}</td><td>${A.comms}</td></tr>`}).join("")}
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
        <article class="info-body ui-guide">
          ${jv()}
        </article>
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
        <aside class="copy-pane" id="copy-pane">
          <aside class="layer-info" id="layer-info"></aside>
        </aside>
      </div>
      <div class="floor" id="floor">
        <span class="floor-source" id="source-line">CelesTrak</span>
        <span class="floor-clock" id="clock"></span>
        <span class="floor-status" id="status-line">Loading catalog…</span>
      </div>
    </div>
    <div class="load" id="load"><div class="bar"><i></i></div><div id="load-text">Fetching catalog</div></div>
  `;const u=n.querySelector("#dock-tiles"),f=n.querySelector("#dock-globe"),g=n.querySelector("#dock"),_=n.querySelector("#bright-panel"),m=n.querySelector("#hue-slide"),p=n.querySelector("#hue-thumb"),b=n.querySelector("#opacity-slide"),M=n.querySelector("#opacity-fill"),x=n.querySelector("#opacity-thumb"),U=n.querySelector("#lum-slide"),T=n.querySelector("#lum-fill"),C=n.querySelector("#lum-thumb"),P=n.querySelector("#hue-readout"),E=n.querySelector("#lum-readout"),y=n.querySelector("#opacity-readout"),R=n.querySelector("#sgr-scale"),H=n.querySelector("#sgr-scale-slide"),W=n.querySelector("#sgr-scale-fill"),Z=n.querySelector("#sgr-scale-thumb"),N=n.querySelector("#clock");let I="";const z=Qv();let L=null;const X=n.querySelector("#tray"),tt=n.querySelector("#copy-pane"),it=n.querySelector("#layer-info"),ft=n.querySelector("#data-sheet"),At=n.querySelector("#ui-sheet"),Y=n.querySelector("#info-toggle"),et=n.querySelector("#ui-toggle"),mt=n.querySelector("#net-toggle"),ht=()=>{tt.classList.toggle("open",it.classList.contains("open"))},Tt=()=>{n.classList.toggle("sheet-open",ft.classList.contains("open")||At.classList.contains("open"))},Ut=()=>{ft.classList.remove("open"),Y.classList.remove("on"),Y.setAttribute("aria-expanded","false"),Tt()},Ft=()=>{At.classList.remove("open"),et.classList.remove("on"),et.setAttribute("aria-expanded","false"),Tt()},ne=A=>lo(De[A],z[A].hue,z[A].lum),qt=A=>{const V=n.querySelector(`.layer[data-layer="${A}"]`);V&&(V.style.color=ne(A))},le=A=>{const V=ne(A);if(qt(A),L===A){_.style.setProperty("--bright",V),_.style.setProperty("--look-base",lo(De[A],z[A].hue,1)),it.style.setProperty("--look",V);const Q=it.querySelector(".sheet-mark");Q&&(Q.style.color=V)}for(const Q of n.querySelectorAll(`.inspect-card[data-layer="${A}"]`))Q.style.color=V},O=A=>{const V=us(A)/360;p.style.bottom=`${V*100}%`;const Q=Math.round(us(A));m.setAttribute("aria-valuenow",String(Q)),m.setAttribute("aria-valuetext",`${Q} degrees`),P.textContent=`${Q}°`},we=A=>{const V=(hs(A)-Dn)/(qs-Dn);T.style.height=`${V*100}%`,C.style.bottom=`${V*100}%`,U.setAttribute("aria-valuenow",String(Math.round(V*100)));const Q=Math.round(hs(A)*100);U.setAttribute("aria-valuetext",`${Q} percent luminosity`),U.style.setProperty("--glow",V.toFixed(3)),E.textContent=`${Q}%`},Wt=A=>{const V=Ys(A);M.style.height=`${V*100}%`,x.style.bottom=`${V*100}%`,b.setAttribute("aria-valuenow",String(Math.round(V*100))),b.setAttribute("aria-valuetext",`${Math.round(V*100)} percent opacity`),y.textContent=`${Math.round(V*100)}%`},Gt=A=>{const V=Math.max(0,Math.min(1,A));W.style.height=`${V*100}%`,Z.style.bottom=`${V*100}%`,H.setAttribute("aria-valuenow",String(Math.round(V*100)))},St=A=>{R.classList.toggle("open",A),g.classList.toggle("sgr-locked",A)},te=A=>{const V=it.querySelector("#vis-on"),Q=it.querySelector("#vis-off");!V||!Q||(V.classList.toggle("on",A),Q.classList.toggle("on",!A),V.setAttribute("aria-pressed",String(A)),Q.setAttribute("aria-pressed",String(!A)))},Ct=(A,V,Q,Mt=!1)=>{if(z[A].opacity=Ys(V),In(A)&&!Mt&&(z[A].own=!0),c(A,z[A].opacity),le(A),L===A&&Wt(z[A].opacity),A==="isl"&&!Mt)for(const Pt of ia)z[Pt].own||Ct(Pt,z[A].opacity,!1,!0)},w=(A,V,Q,Mt=!1)=>{if(z[A].lum=hs(V),In(A)&&!Mt&&(z[A].own=!0),s(A,z[A].lum),le(A),L===A&&we(z[A].lum),A==="isl"&&!Mt)for(const Pt of ia)z[Pt].own||w(Pt,z[A].lum,!1,!0);Q&&rh(z)},v=(A,V,Q,Mt=!1)=>{if(z[A].hue=us(V),In(A)&&!Mt&&(z[A].own=!0),r(A,z[A].hue),le(A),L===A&&O(z[A].hue),A==="isl"&&!Mt)for(const Pt of ia)z[Pt].own||v(Pt,z[A].hue,!1,!0)},G=()=>{it.classList.remove("open"),ht()},J=()=>{(L==="galaxy"||it.dataset.layer==="galaxy")&&l(),it.classList.remove("open"),it.innerHTML="",it.dataset.layer="",_.classList.remove("open"),_.classList.remove("hue-off"),g.classList.remove("expanded"),St(!1),L=null;for(const A of n.querySelectorAll(".layer[data-layer]"))A.classList.remove("picked");ht()},st=()=>{X.classList.remove("dismissing"),X.style.transition="",X.style.transform="",X.style.opacity=""},j=()=>{st(),X.classList.add("open"),n.classList.add("tray-open"),mt.setAttribute("aria-expanded","true")},ot=()=>{st(),X.classList.remove("open"),n.classList.remove("tray-open"),mt.setAttribute("aria-expanded","false"),J()},at=()=>{if(!X.classList.contains("open")||X.classList.contains("dismissing"))return;X.classList.add("dismissing");const A=Math.max(X.getBoundingClientRect().height,280);X.style.transition="transform 0.34s ease-in, opacity 0.34s ease-in",X.style.transform=`translateY(${-A}px)`,X.style.opacity="0";let V=!1;const Q=()=>{V||(V=!0,X.removeEventListener("transitionend",Q),ot())};X.addEventListener("transitionend",Q),window.setTimeout(Q,420)},yt=A=>{var Me,mn,$e,xe,gn,Wn,fi,Ls;const V=mv[A];Ut(),Ft(),j();for(const ye of n.querySelectorAll(".layer[data-layer]"))ye.classList.toggle("picked",ye.dataset.layer===A);it.dataset.layer=A,it.classList.add("open"),L=A,_.classList.add("open"),_.classList.toggle("hue-off",A==="isl"),g.classList.add("expanded"),St(A==="galaxy"),A==="galaxy"?(Gt(1),h(1),(mn=(Me=n.querySelector('.layer[data-layer="galaxy"]'))==null?void 0:Me.closest(".chip"))==null||mn.scrollIntoView({block:"nearest"})):l();const Q=z[A],Mt=ne(A);_.style.setProperty("--bright",Mt),_.style.setProperty("--look-base",lo(De[A],Q.hue,1));{const ye=ma(A);_.style.setProperty("--factory-hue",(us(ye.hue)/360).toFixed(4)),_.style.setProperty("--factory-lum",((hs(ye.lum)-Dn)/(qs-Dn)).toFixed(4)),_.style.setProperty("--factory-opacity",Ys(ye.opacity).toFixed(4))}it.style.setProperty("--look",Mt),O(Q.hue),Wt(Q.opacity),we(Q.lum);const Pt=(($e=n.querySelector(`.layer[data-layer="${A}"]`))==null?void 0:$e.getAttribute("aria-pressed"))==="true";it.innerHTML=`<section class="sheet">
      <div class="sheet-head">
        <button type="button" class="sheet-btn sheet-mark" style="color:${Mt}" title="${$s[A]}">${pa[A]}<span class="sr">${$s[A]}</span></button>
        <button type="button" class="sheet-btn sheet-check" title="Close notes">${Tu}<span class="sr">Close notes</span></button>
        <button type="button" class="sheet-btn vis-on" id="vis-on" title="On">${Cu}<span class="sr">On</span></button>
        <button type="button" class="sheet-btn vis-off" id="vis-off" title="Off">${Ru}<span class="sr">Off</span></button>
        <button type="button" class="sheet-btn sheet-save" id="bright-save" title="Save">${Lu}<span class="sr">Save</span></button>
        <button type="button" class="sheet-btn sheet-reset" id="bright-reset" title="Reset">${Pu}<span class="sr">Reset</span></button>
      </div>
      <h2>${V.name}</h2>
      <p class="sheet-type">${V.type}</p>
      <p class="sheet-detail">${V.capabilities}</p>
      <p class="sheet-detail">${V.detail}</p>
    </section>`,te(Pt),(xe=it.querySelector(".sheet-check"))==null||xe.addEventListener("click",ye=>{ye.stopPropagation(),G()}),(gn=it.querySelector("#vis-on"))==null||gn.addEventListener("click",ye=>{ye.stopPropagation(),t(A,!0),A==="galaxy"&&(St(!0),o())}),(Wn=it.querySelector("#vis-off"))==null||Wn.addEventListener("click",ye=>{ye.stopPropagation(),t(A,!1),A==="galaxy"&&(St(!1),l())}),(fi=it.querySelector("#bright-save"))==null||fi.addEventListener("click",ye=>{ye.stopPropagation(),In(A)&&(z[A].own=!0),rh(z),le(A);const En=ye.currentTarget;En.classList.add("flash"),_.classList.add("saved"),window.setTimeout(()=>{En.classList.remove("flash"),_.classList.remove("saved")},720)}),(Ls=it.querySelector("#bright-reset"))==null||Ls.addEventListener("click",ye=>{ye.stopPropagation(),In(A)&&(z[A].own=!1);const En=ma(A);v(A,En.hue,!1,In(A)),Ct(A,En.opacity,!1,In(A)),w(A,En.lum,!0,In(A)),A==="galaxy"&&(Gt(1),h(1));const Ps=ye.currentTarget;Ps.classList.add("flash"),window.setTimeout(()=>Ps.classList.remove("flash"),520)}),ht()},Yt=(A,V)=>{var Mt;const Q=document.createElement("div");Q.className="chip",Q.innerHTML=`
      <button type="button" class="layer tile" data-layer="${V}" aria-pressed="true" aria-label="${$s[V]}" title="${eh[V]}" style="color:${De[V]}">
        ${pa[V]}<span class="sr" data-count>0</span>
      </button>
    `,A.appendChild(Q),(Mt=Q.querySelector(".layer"))==null||Mt.addEventListener("click",()=>{if(it.classList.contains("open")&&it.dataset.layer===V){J();return}V==="galaxy"&&(t(V,!0),o()),yt(V)})};for(const A of Al)Yt(u,A);for(const A of Cl)Yt(f,A);const rt=(A,V)=>{const Q=A.querySelector(".bright-track").getBoundingClientRect();return Q.height<=0?0:Math.max(0,Math.min(1,(Q.bottom-V)/Q.height))},vt=(A,V,Q,Mt=()=>{})=>{let Pt=!1;A.addEventListener("keydown",xe=>{if(!L)return;const gn=xe.shiftKey?.1:.02,Wn={ArrowUp:gn,ArrowRight:gn,ArrowDown:-gn,ArrowLeft:-gn};xe.key in Wn&&(xe.preventDefault(),V(L,Math.max(0,Math.min(1,Q(L)+Wn[xe.key]))),Mt(L))});const Me=xe=>{L&&(Pt=!0,A.classList.add("dragging"),A.setPointerCapture(xe.pointerId),V(L,rt(A,xe.clientY)),xe.preventDefault(),xe.stopPropagation())},mn=xe=>{!Pt||!L||(V(L,rt(A,xe.clientY)),xe.preventDefault(),xe.stopPropagation())},$e=xe=>{if(Pt){Pt=!1,A.classList.remove("dragging");try{A.releasePointerCapture(xe.pointerId)}catch{}xe.stopPropagation()}};A.addEventListener("pointerdown",Me),A.addEventListener("pointermove",mn),A.addEventListener("pointerup",$e),A.addEventListener("pointercancel",$e)};vt(m,(A,V)=>v(A,V*360),A=>us(z[A].hue)/360),vt(b,(A,V)=>Ct(A,V),A=>Ys(z[A].opacity)),vt(U,(A,V)=>w(A,Dn+V*(qs-Dn),!1),A=>(hs(z[A].lum)-Dn)/(qs-Dn));{let A=!1;const V=Pt=>{A=!0,H.classList.add("dragging"),H.setPointerCapture(Pt.pointerId);const Me=rt(H,Pt.clientY);Gt(Me),h(Me),Pt.preventDefault(),Pt.stopPropagation()},Q=Pt=>{if(!A)return;const Me=rt(H,Pt.clientY);Gt(Me),h(Me),Pt.preventDefault(),Pt.stopPropagation()},Mt=Pt=>{if(A){A=!1,H.classList.remove("dragging");try{H.releasePointerCapture(Pt.pointerId)}catch{}Pt.stopPropagation()}};H.addEventListener("pointerdown",V),H.addEventListener("pointermove",Q),H.addEventListener("pointerup",Mt),H.addEventListener("pointercancel",Mt)}for(const A of ci)s(A,z[A].lum),r(A,z[A].hue),c(A,z[A].opacity),qt(A);const It=()=>{const A=[...n.querySelectorAll(".layer[data-layer]")].some(V=>V.getAttribute("aria-pressed")==="true");mt.classList.toggle("on",A),mt.setAttribute("aria-pressed",String(A))};mt.addEventListener("click",()=>{[...n.querySelectorAll(".layer[data-layer]")].some(V=>V.getAttribute("aria-pressed")==="true")||i(),X.classList.contains("open")?at():(Ut(),Ft(),J(),j()),It()}),(nt=n.querySelector("#dish-toggle"))==null||nt.addEventListener("click",()=>{Ut(),Ft(),e()}),Y.addEventListener("click",()=>{if(!ft.classList.contains("open")){Ft(),J(),X.classList.contains("open")&&ot(),ft.classList.add("open"),n.classList.add("sheet-open"),Y.classList.add("on"),Y.setAttribute("aria-expanded","true");return}Ut()});{const A="meshweave.scintillate.v1",V=n.querySelector("#scint-toggle"),Q=(gt=window.matchMedia)==null?void 0:gt.call(window,"(prefers-reduced-motion: reduce)");let Mt=!1;try{Mt=localStorage.getItem(A)==="1"}catch{}const Pt=()=>{V==null||V.classList.toggle("on",Mt),V==null||V.setAttribute("aria-pressed",String(Mt));const Me=(Q==null?void 0:Q.matches)??!1;V==null||V.setAttribute("title",Me?"Scintillate — paused while Reduce Motion is on":Mt?"Scintillate on — tap to calm the sky":"Scintillate — stars and satellites twinkle"),V==null||V.classList.toggle("still",Me)};V==null||V.addEventListener("click",()=>{Mt=!Mt;try{localStorage.setItem(A,Mt?"1":"0")}catch{}Pt(),d(Mt)}),(pt=Q==null?void 0:Q.addEventListener)==null||pt.call(Q,"change",Pt),Pt(),d(Mt)}(Bt=n.querySelector("#capture-toggle"))==null||Bt.addEventListener("click",()=>{Ut(),Ft(),X.classList.contains("open")&&ot();const A=n.querySelector("#capture-toggle");A==null||A.classList.add("on"),window.setTimeout(()=>A==null?void 0:A.classList.remove("on"),420),a()}),et.addEventListener("click",()=>{if(!At.classList.contains("open")){Ut(),J(),X.classList.contains("open")&&ot(),At.classList.add("open"),n.classList.add("sheet-open"),et.classList.add("on"),et.setAttribute("aria-expanded","true");return}Ft()});let Nt=0,_t=0,Ht=!1,Ot=!1;const he=A=>{A.touches.length!==1||X.classList.contains("dismissing")||(Ht=!0,Ot=!1,_t=A.touches[0].clientX,Nt=A.touches[0].clientY,X.style.transition="none")},F=A=>{if(!Ht||A.touches.length!==1||u.scrollTop>1)return;const V=A.touches[0].clientX-_t,Q=A.touches[0].clientY-Nt;if(!Ot){if(Q>-10||Math.abs(Q)<=Math.abs(V)*1.15)return;Ot=!0}const Mt=Math.min(0,Q);X.style.transform=`translateY(${Mt}px)`,X.style.opacity=String(Math.max(.2,1+Mt/260))},ut=A=>{if(!Ht)return;Ht=!1;const V=A.changedTouches[0],Q=V.clientX-_t,Mt=V.clientY-Nt,Pt=Mt<-56&&Math.abs(Mt)>Math.abs(Q)*1.15;(Ot||Pt)&&(Pt||Mt<-48?at():(X.style.transition="transform 0.22s ease-out, opacity 0.22s ease-out",X.style.transform="",X.style.opacity="")),Ot=!1},K=n.querySelector(".dock-icons");return K.addEventListener("touchstart",he,{passive:!0}),K.addEventListener("touchmove",F,{passive:!0}),K.addEventListener("touchend",ut,{passive:!0}),K.addEventListener("touchcancel",ut,{passive:!0}),{setStatus(A){const V=n.querySelector("#status-line");V&&(V.textContent=A)},setSource(A,V,Q){const Mt=n.querySelector("#source-line");if(!Mt)return;const Me=[A==="supgp"?"SpaceX SupGP":A==="gp"?"GP fallback":"Bundled snapshot"];if(V!=null&&Me.push(V.toLocaleString()),Q!=null&&Number.isFinite(Q)){const mn=Math.max(0,(Date.now()-Q)/36e5);Me.push(mn<1?"<1 h old":`${mn.toFixed(0)} h old`)}Mt.textContent=Me.join(" · "),Mt.title="Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort."},setLoading(A){const V=n.querySelector("#load"),Q=n.querySelector("#load-text");V&&(A==null?V.classList.add("hide"):(V.classList.remove("hide"),Q&&(Q.textContent=A)))},setCounts(A){for(const V of n.querySelectorAll(".layer[data-layer]")){const Q=V.dataset.layer,Mt=A[Q]??0,Pt=V.querySelector("[data-count]");Pt&&(Pt.textContent=Mt.toLocaleString()),V.title=`${$s[Q]} · ${Mt.toLocaleString()} — ${eh[Q]}`}},setCount(A,V){const Q=n.querySelector(`.layer[data-layer="${A}"]`),Mt=Q==null?void 0:Q.querySelector("[data-count]");Mt&&(Mt.textContent=V.toLocaleString())},setPressed(A,V){const Q=n.querySelector(`.layer[data-layer="${A}"]`);Q==null||Q.setAttribute("aria-pressed",String(V)),L===A&&te(V);const Mt=[...n.querySelectorAll(".layer[data-layer]")].some(Me=>Me.getAttribute("aria-pressed")==="true"),Pt=n.querySelector("#net-toggle");Pt==null||Pt.classList.toggle("on",Mt),Pt==null||Pt.setAttribute("aria-pressed",String(Mt))},setClock(A){const V=`${A.toISOString().slice(0,19).replace("T"," ")}Z`;V!==I&&(I=V,N&&(N.textContent=V))},setInspect(A){const V=n.querySelector("#inspect");if(V){if(!A){V.classList.remove("show"),V.innerHTML="";return}V.classList.add("show"),V.innerHTML=A;for(const Q of V.querySelectorAll("[data-layer]")){const Mt=Q.dataset.layer;Mt in z&&(Q.style.color=ne(Mt))}}},setDishMode(A){const V=n.querySelector("#dish-toggle");V&&(n.classList.toggle("dish-on",A!=="off"),V.classList.toggle("on",A!=="off"),V.classList.toggle("obscure",A==="obscure"),V.setAttribute("aria-pressed",String(A!=="off")),V.setAttribute("title",A==="off"?"Location — this dish":A==="on"?"Location — hide GPS":"Location — stop tracking"))}}}const ah=.48,ex=ah*ah,nx=Math.sin(25*Math.PI/180);function lr(n,t){return Ii(n[t*3],n[t*3+1],n[t*3+2])}function oh(n,t){const e=(t-n.epochMs)/864e5;return nd(n.ma0+n.meanMotion*360*e)}function ix(n,t,e,i){const s=t.length,r=new Map;for(let l=0;l<s;l++){const c=t[l];if(c.kind==="deorbit"||c.kind==="raising"||!i[c.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0)continue;const d=`${c.kind}:${c.plane}`,u=r.get(d);u?u.push(l):r.set(d,[l])}const a=[],o=(l,c)=>{const[h,d,u]=lr(n,l),[f,g,_]=lr(n,c),m=h-f,p=d-g,b=u-_,M=m*m+p*p+b*b;M>ex||M<1e-6||Lh(h,d,u,f,g,_,1.03)&&a.push([l,c])};for(const l of r.values()){l.sort((h,d)=>oh(t[h],e)-oh(t[d],e));const c=l.length;if(!(c<2)){for(let h=0;h<c-1;h++)o(l[h],l[h+1]);c>=3&&o(l[0],l[c-1])}}return a}function Iu(n,t,e,i){const s=t.length,r=[],a=[];for(const h of e)h.status==="operational"&&a.push(h);for(let h=0;h<a.length;h++){const d=a[h],u=Nn(d.lat,d.lon,18),f=Math.hypot(u[0],u[1],u[2])||1,g=u[0]/f,_=u[1]/f,m=u[2]/f;for(let p=0;p<s;p++){const b=t[p];if(b.kind==="deorbit"||b.kind==="raising"||!i[b.kind])continue;const M=lr(n,p);if(M[0]===0&&M[1]===0&&M[2]===0)continue;const x=M[0]-u[0],U=M[1]-u[1],T=M[2]-u[2],C=Math.hypot(x,U,T)||1,P=(x*g+U*_+T*m)/C;P<nx||Lh(u[0],u[1],u[2],M[0],M[1],M[2],.99)&&r.push({gi:h,sat:p,sinEl:P,gwPos:u,satPos:M})}}r.sort((h,d)=>d.sinEl-h.sinEl);const o=new Set,l=new Set,c=[];for(const h of r)o.has(h.gi)||l.has(h.sat)||(o.add(h.gi),l.add(h.sat),c.push({gateway:a[h.gi],sat:h.sat,gwPos:h.gwPos,satPos:h.satPos}));return c}const lh={leo53:0,leo43:1,polar:2,raising:3,deorbit:4,vleo:5};function sx(n,t){const e=Math.min(n,t),i=Math.max(n,t);return Math.abs(Math.sin(e*12.9898+i*78.233)*43758.5453)%1}function rx(n,t,e,i,s){const r=e.length>>1,a=new Float32Array(r*6),o=new Uint8Array(r*2),l=new Uint8Array(r),c=new Float32Array(r);let h=0;for(let d=0;d<r;d++){const u=e[d*2],f=e[d*2+1],g=t[u],_=t[f];if(!g||!_||!s[g.kind]||!s[_.kind]||n[u*3]===0&&n[u*3+1]===0&&n[u*3+2]===0||n[f*3]===0&&n[f*3+1]===0&&n[f*3+2]===0)continue;const[m,p,b]=lr(n,u),[M,x,U]=lr(n,f),T=h*6;a[T]=m,a[T+1]=p,a[T+2]=b,a[T+3]=M,a[T+4]=x,a[T+5]=U,o[h*2]=lh[g.kind],o[h*2+1]=lh[_.kind],l[h]=d>=i?1:0,c[h]=sx(u,f),h++}return{xyz:a.subarray(0,h*6),kind:o.subarray(0,h*2),cross:l.subarray(0,h),seed:c.subarray(0,h)}}function ax(n,t,e,i,s){const r=e.length>>1;let a=0;for(let o=0;o<r&&a*6<s.length;o++){const l=e[o*2],c=e[o*2+1],h=t[l],d=t[c];if(!h||!d||!i[h.kind]||!i[d.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0||n[c*3]===0&&n[c*3+1]===0&&n[c*3+2]===0)continue;const u=1/Ri,f=a*6;s[f]=n[l*3]*u,s[f+1]=n[l*3+2]*u,s[f+2]=-n[l*3+1]*u,s[f+3]=n[c*3]*u,s[f+4]=n[c*3+2]*u,s[f+5]=-n[c*3+1]*u,a++}return a}function ox(n,t,e,i,s){if(!s)return new Float32Array(0);const r=Iu(n,t,e,i),a=new Float32Array(r.length*6);let o=0;for(const l of r)a[o++]=l.gwPos[0],a[o++]=l.gwPos[1],a[o++]=l.gwPos[2],a[o++]=l.satPos[0],a[o++]=l.satPos[1],a[o++]=l.satPos[2];return a}const en={d2c:"#6fd3ff",launch:"#ff9a5c",intl:"#b59cff",transfer:"#ffd36a",ghzmid:"#5fe0a8",debris:"#c9c3a8",unknown:"#6e6e74"},ch={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International coordination",transfer:"Third-party transfers",ghzmid:"12 GHz & mid-band spectrum",debris:"Orbital debris",unknown:"Unknown"},hh="#cfc9bb",lx="#050506",cx=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],uh=22,dh=6,vn=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),fh=n=>{const[t,e,i]=n.split("-");return`${cx[Number(e)-1]} ${Number(i)}, ${t}`},hx=n=>`https://www.fcc.gov/ecfs/document/${encodeURIComponent(n)}/1`;function ux(n,t,e){const s=Math.max(12,Math.floor((n-12)/18)),r=(n-12)/s,a=Math.max(8,Math.min(13,r-5)),o=a+15,l=34,c=Math.ceil(t/s),h=l+a/2,d=h+(c-1)*o+a/2+15;return{w:n,h:Math.ceil(d+30),dpr:e,cols:s,px:r,py:o,cell:a,x0:6+r/2,y0:h,top:l,bottom:d}}function dx(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function fx(n){n.innerHTML=`
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;const t=n.querySelector(".fcc-conc-wrap"),e=n.querySelector(".fcc-conc-canvas"),i=n.querySelector(".fcc-conc-mark"),s=n.querySelector(".fcc-conc-counts"),r=n.querySelector(".fcc-conc-readout"),a=e.getContext("2d");let o=null,l=null,c=null,h=[],d=new Map,u=-1,f=1,g=0;const _=new Set;function m(N,I,z){const L=h[N],X=h[I],tt=l,it=dx(N*7919+I*104729),ft=new Path2D,At=X.x-L.x,Y=X.y-L.y,et=Math.hypot(At,Y)||1,mt=-Y/et,ht=At/et,Tt=5,Ut=tt.h-5,Ft=3,ne=tt.w-3,qt=j=>Math.max(Tt,Math.min(Ut,j)),le=j=>Math.max(Ft,Math.min(ne,j));if(et<tt.px*1.2){const j=(L.x+X.x)/2,ot=Math.max(Tt+10,(L.y+X.y)/2-tt.cell*.55);return ft.moveTo(L.x,L.y),ft.bezierCurveTo(L.x,ot-6,j+6,ot-9,j+3,ot),ft.bezierCurveTo(j,ot+6,j-7,ot-4,j-2,ot-7),ft.bezierCurveTo(j+4,ot-11,X.x,ot-6,X.x,X.y),{path:ft,len:et+40}}const O=Math.min(90,10+et*.32)*(it()<.5?1:-1)*(.75+it()*.5),we=le(L.x+At*.25+mt*O),Wt=qt(L.y+Y*.25+ht*O),Gt=le(L.x+At*.75+mt*O),St=qt(L.y+Y*.75+ht*O),te=Math.max(10,Math.min(48,Math.round(et/9))),Ct=1.5+it()*2.5,w=1+Math.min(3.2,et/90),v=it()*6.283;let G=L.x,J=L.y,st=0;ft.moveTo(L.x,L.y);for(let j=1;j<=te;j++){const ot=j/te,at=1-ot,yt=at*at*at*L.x+3*at*at*ot*we+3*at*ot*ot*Gt+ot*ot*ot*X.x,Yt=at*at*at*L.y+3*at*at*ot*Wt+3*at*ot*ot*St+ot*ot*ot*X.y,rt=3*at*at*(we-L.x)+6*at*ot*(Gt-we)+3*ot*ot*(X.x-Gt),vt=3*at*at*(Wt-L.y)+6*at*ot*(St-Wt)+3*ot*ot*(X.y-St),It=Math.hypot(rt,vt)||1,Nt=Math.sin(ot*Math.PI)*w*Math.sin(v+ot*Ct*6.283),_t=Math.max(Ft,Math.min(ne,yt-vt/It*Nt)),Ht=Math.max(Tt,Math.min(Ut,Yt+rt/It*Nt));j===te?ft.quadraticCurveTo(G,J,X.x,X.y):ft.quadraticCurveTo(G,J,(G+_t)/2,(J+Ht)/2),st+=Math.hypot(_t-G,Ht-J),G=_t,J=Ht}return{path:ft,len:st}}function p(N,I){const z=N<I?`${N}-${I}`:`${I}-${N}`;let L=d.get(z);return L||d.set(z,L=m(Math.min(N,I),Math.max(N,I))),L}function b(N,I,z=0){const{x:L,y:X}=h[I],tt=l.cell-z*2;N.beginPath(),N.roundRect?N.roundRect(L-tt/2,X-tt/2,tt,tt,Math.min(3,tt/4)):N.rect(L-tt/2,X-tt/2,tt,tt)}function M(N){const I=o,z=l;N.font="600 8.5px ui-monospace, Menlo, monospace",N.textBaseline="alphabetic";let L=-1,X=-1e9,tt="";I.nodes.forEach((it,ft)=>{const At=it.date.slice(0,4);if(At===tt)return;tt=At;const Y=Math.floor(ft/z.cols),et="’"+At.slice(2),mt=N.measureText(et).width;let ht=h[ft].x-z.cell/2;Y===L&&ht<X+3&&(ht=X+3);const Tt=h[ft].y+z.cell/2+10.5;N.fillStyle="rgba(5,5,6,0.82)",N.fillRect(ht-1.5,Tt-8,mt+3,10),N.fillStyle="#a8a397",N.fillText(et,ht,Tt),N.fillRect(h[ft].x-z.cell/2,h[ft].y+z.cell/2+1.5,1,2.5),L=Y,X=ht+mt})}function x(){const N=o,I=l,z=document.createElement("canvas");z.width=Math.round(I.w*I.dpr),z.height=Math.round(I.h*I.dpr);const L=z.getContext("2d");L.scale(I.dpr,I.dpr),L.lineCap="round";const X=[{w:1.6,a:.55},{w:1,a:.4},{w:.6,a:.22}];for(const tt of[2,1,0]){L.lineWidth=X[tt].w,L.globalAlpha=X[tt].a;for(const[it,ft,At]of N.loops){if(At!==tt)continue;const Y=N.nodes[it].bucket,et=N.nodes[ft].bucket;L.strokeStyle=tt===2?hh:tt===1||Y===et?en[et]:"#9a978f",L.stroke(p(it,ft).path)}}L.globalAlpha=1,N.nodes.forEach((tt,it)=>{L.fillStyle=en[tt.bucket]??en.unknown,b(L,it),L.fill()}),M(L),c=z}function U(N){const[I,z,L]=o.links[N];return[...L.map(([X])=>({kind:2,j:X})),...z.map(X=>({kind:1,j:X})),...I.map(X=>({kind:0,j:X}))]}function T(){const N=performance.now();C(),e.dataset.drawMs=(performance.now()-N).toFixed(2)}function C(){if(!o||!l||!c)return;const N=l;if(a.setTransform(N.dpr,0,0,N.dpr,0,0),a.globalAlpha=1,a.fillStyle=lx,a.fillRect(0,0,N.w,N.h),a.drawImage(c,0,0,N.w,N.h),u<0)return;a.fillStyle="rgba(5,5,6,0.8)",a.fillRect(0,0,N.w,N.h);const I=U(u),z=en[o.nodes[u].bucket]??en.unknown;a.lineCap="round";for(const{kind:it,j:ft}of I){const At=p(u,ft);a.globalAlpha=it===2?.45:.92,a.strokeStyle=it===2?hh:it===0?"#ffffff":z,a.lineWidth=it===0?2:it===1?1.4:.9,f<1&&a.setLineDash([At.len*f,At.len+50]),a.stroke(At.path)}a.setLineDash([]),a.globalAlpha=1;for(const{j:it}of I)a.fillStyle=en[o.nodes[it].bucket]??en.unknown,b(a,it),a.fill();a.fillStyle=z,b(a,u),a.fill(),a.strokeStyle="#ffffff",a.lineWidth=2;const{x:L,y:X}=h[u],tt=N.cell+6;a.beginPath(),a.roundRect?a.roundRect(L-tt/2,X-tt/2,tt,tt,5):a.rect(L-tt/2,X-tt/2,tt,tt),a.stroke()}function P(){if(!o)return;const N=Math.floor(t.clientWidth),I=Math.min(3,window.devicePixelRatio||1);if(N<120||l&&l.w===N&&l.dpr===I)return;l=ux(N,o.nodes.length,I),h=o.nodes.map((L,X)=>({x:l.x0+X%l.cols*l.px,y:l.y0+Math.floor(X/l.cols)*l.py})),d=new Map,e.width=Math.round(l.w*I),e.height=Math.round(l.h*I),e.style.width=`${l.w}px`,e.style.height=`${l.h}px`;const z=performance.now();x(),e.dataset.layerMs=(performance.now()-z).toFixed(1),T(),u>=0&&y(u)}function E(N,I){const z=l,L=o.nodes.length,X=Math.round((N-z.x0)/z.px),tt=Math.round((I-z.y0)/z.py);let it=-1,ft=uh*uh;for(let At=tt-1;At<=tt+1;At++)for(let Y=X-1;Y<=X+1;Y++){if(At<0||Y<0||Y>=z.cols)continue;const et=At*z.cols+Y;if(et>=L)continue;const mt=(h[et].x-N)**2+(h[et].y-I)**2;mt<ft&&(ft=mt,it=et)}return it}function y(N){i.style.left=`${h[N].x-44/2}px`,i.style.top=`${h[N].y-44/2}px`}function R(N,I){const z=o.nodes[N];return`<li><button type="button" class="fcc-conc-item" data-i="${N}"><span class="fcc-conc-dot" style="background:${en[z.bucket]??en.unknown}"></span><span class="fcc-date">${vn(fh(z.date))}</span> <span class="fcc-conc-t">${vn(z.title)}</span>${I?`<span class="fcc-conc-why">${vn(I)}</span>`:""}</button></li>`}function H(N,I,z,L){const X=_.has(N),tt=X?z:z.slice(0,dh);return`<section class="fcc-conc-sec k${N}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${N}"></span><b>${vn(I)}</b><span class="fcc-count">${z.length}</span></div>
      ${z.length?`<ol class="fcc-conc-list">${tt.map(it=>R(it.j,it.note)).join("")}</ol>`:`<p class="fcc-note">${vn(L)}</p>`}
      ${z.length>dh?`<button type="button" class="fcc-conc-more" data-k="${N}">${X?"Show fewer":`Show all ${z.length}`}</button>`:""}
    </section>`}function W(){if(u<0){r.hidden=!0,r.innerHTML="";return}const N=o,I=N.nodes[u],[z,L,X]=N.links[u],tt=(ft,At)=>N.nodes[At].date.localeCompare(N.nodes[ft].date),it=I.dockets[0]??"no docket";r.hidden=!1,r.innerHTML=`
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${en[I.bucket]??en.unknown}"></span>
        <span class="fcc-date">${vn(fh(I.date))}</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${vn(I.title)}</div>
      <div class="fcc-note">Docket${I.dockets.length===1?"":"s"}: ${I.dockets.length?vn(I.dockets.join(", ")):"none"} · Group: ${vn(ch[I.bucket]??I.bucket)}</div>
      <a class="fcc-conc-link" href="${vn(hx(I.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${H(0,`Same docket · ${it}`,[...z].sort(tt).map(ft=>({j:ft})),"No other filing has this primary docket.")}
      ${H(1,`Same group · ${ch[I.bucket]??I.bucket}`,[...L].sort(tt).map(ft=>({j:ft})),I.bucket==="unknown"?"Unknown is not a group, so it has no group links.":"No other filing in this group outside its docket.")}
      ${H(2,"Loose association · strongest first",X.map(([ft,At])=>({j:ft,note:N.reasons[At]})),"No loose associations.")}`}function Z(N,I){if(u=N,W(),N>=0){y(N),I&&i.scrollIntoView({block:"center",behavior:"smooth"}),cancelAnimationFrame(g);const z=performance.now(),L=X=>{f=Math.min(1,(X-z)/320),T(),f<1&&(g=requestAnimationFrame(L))};f=0,g=requestAnimationFrame(L)}else f=1,T()}e.addEventListener("click",N=>{if(!o||!l)return;const I=e.getBoundingClientRect(),z=E((N.clientX-I.left)*l.w/I.width,(N.clientY-I.top)*l.h/I.height);_.clear(),Z(z===u?-1:z,!1)}),r.addEventListener("click",N=>{const I=N.target.closest("button");if(I){if(I.classList.contains("fcc-conc-close")){_.clear(),Z(-1,!1);return}if(I.classList.contains("fcc-conc-more")){const z=Number(I.dataset.k);_.has(z)?_.delete(z):_.add(z),W();return}I.dataset.i&&(_.clear(),Z(Number(I.dataset.i),!0))}}),fetch(Ze("data/fcc-concordance.json")).then(N=>N.ok?N.json():Promise.reject(new Error(String(N.status)))).then(N=>{var z,L;o=N;const I=N.counts;s.textContent=`${I.nodes} filings · ${I.pruned.total} loops drawn (${I.pruned.sameDocket} same docket, ${I.pruned.sameGroup} same group, ${I.pruned.loose} loose) out of ${I.unpruned.total.toLocaleString()} links.`,new ResizeObserver(()=>P()).observe(t),(L=(z=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener)==null||L.call(z,"change",()=>P()),P()}).catch(()=>{var N;(N=n.querySelector(".fcc-conc-wrap"))==null||N.remove(),s.textContent="Concordance data unavailable in this build."})}const px={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International",transfer:"Transfers",ghzmid:"12 GHz & mid-band",debris:"Orbital debris",unknown:"Unknown"},Rl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ie(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function _s(n){const[t,e,i]=n.split("-");return`${Rl[Number(e)-1]} ${Number(i)}, ${t}`}function mx(n){const i=n.years,s=Math.max(1,...i.map(f=>f.count)),r=300/Math.max(1,i.length),a=i.map((f,g)=>{const _=f.count/s*56;return`<rect x="${(g*r+1.5).toFixed(1)}" y="${(70-_).toFixed(1)}" width="${(r-3).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.year}: ${f.count} (running ${f.cumulative})</title></rect><text x="${(g*r+r/2).toFixed(1)}" y="${(68-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text>`}).join(""),o=i.map((f,g)=>`${(g*r+r/2).toFixed(1)},${(70-f.cumulative/Math.max(1,n.total)*56).toFixed(1)}`).join(" "),l=i.filter((f,g)=>g===0||g===i.length-1||g%3===0).map(f=>`<text x="${(i.indexOf(f)*r+r/2).toFixed(1)}" y="80" text-anchor="middle">${f.year}</text>`).join(""),c=n.months,h=Math.max(1,...c.map(f=>f.count)),d=300/Math.max(1,c.length),u=c.map((f,g)=>{const _=f.count/h*34;return`<rect x="${(g*d+2).toFixed(1)}" y="${(46-_).toFixed(1)}" width="${(d-4).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.month}: ${f.count}</title></rect><text x="${(g*d+d/2).toFixed(1)}" y="${(44-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text><text x="${(g*d+d/2).toFixed(1)}" y="58" text-anchor="middle">${Rl[Number(f.month.slice(5))-1][0]}</text>`}).join("");return`
    <svg class="fcc-chart" viewBox="0 0 300 82" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${a}</g>
      <polyline class="cum" points="${o}"/>
      <g class="lbl">${l}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 300 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${u}</g>
    </svg>`}function js(n){const[t,e]=n.split("-");return`${Rl[Number(e)-1]} ${t}`}function gx(n,t){const e=n.monthly??[];if(!e.length||!(t!=null&&t.first)||!t.last)return"";const i=e.length,s=22,r=Math.max(1,...e),a=g=>(s-1-g/r*(s-6)).toFixed(2),o=e.map((g,_)=>`${_+.5},${a(g)}`).join(" "),l=t.first,c=g=>{const[_,m]=l.split("-").map(Number),[p,b]=g.split("-").map(Number);return(p-_)*12+(b-m)},h=n.fronts??[],d=h.map(g=>{const _=c(g.month)+.5;return`<line class="fcc-front" x1="${_}" x2="${_}" y1="0" y2="3.5"><title>${ie(js(g.month))}: ${g.count} filings (12-month mean ${g.mean})</title></line>`}).join(""),u=`${n.label}: filings per month, ${js(l)} to ${js(t.last)}, peak ${r}`,f=h.length?`New front${h.length>1?"s":""}: ${h.map(g=>`${js(g.month)} (${g.count})`).join(", ")}`:"No new-front months";return`<div class="fcc-spark">
    <svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="${ie(u)}">
      <polyline points="${o}" />${d}
    </svg>
    <div class="fcc-spark-axis"><span>${ie(l.slice(0,4))}</span><span>${ie(f)}</span><span>${ie(t.last.slice(0,4))}</span></div>
  </div>`}function _x(n,t){var a;const e=o=>px[o]??o,i=n.buckets.filter(o=>o.count>0).map(o=>`<span class="fcc-seg b-${ie(o.id)}" style="flex:${o.count}" title="${ie(o.label)}: ${o.count}"></span>`).join(""),s=n.buckets.map(o=>{const l=t?Math.round(o.count/t*100):0,c=o.topDockets.map(u=>`${ie(u.docket)} (${u.count})`).join(", "),h=o.newest.map(u=>`<li><span class="fcc-date">${ie(_s(u.date))}</span> <a href="${ie(u.url)}" target="_blank" rel="noreferrer">${ie(u.summary)}</a></li>`).join(""),d=o.id==="unknown"?`<p class="fcc-note">${n.unknown.none} matched no rule · ${n.unknown.conflict} matched rules from more than one bucket${Object.keys(n.unknown.pairs).length?` (${Object.entries(n.unknown.pairs).map(([u,f])=>`${ie(u.split("+").map(e).join(" + "))}: ${f}`).join("; ")})`:""}.</p>`:"";return`<li class="fcc-bucket b-${ie(o.id)}">
        ${o.description?`<div class="fcc-up"><p class="fcc-desc">${ie(o.description)}</p></div>`:""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${ie(o.label)}</b><span class="fcc-count">${o.count} · ${l}%</span></div>
          ${gx(o,n.monthRange)}
          ${c?`<div class="fcc-note">Busiest dockets: ${c}</div>`:""}
          ${d}
          ${h?`<details><summary>Newest ${o.newest.length}</summary><ol class="fcc-list">${h}</ol></details>`:""}
        </div>
      </li>`}).join(""),r=n.rules.map(o=>`<li><b>${ie(e(o.bucket))}</b>: ${ie(o.why)}</li>`).join("");return`
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${i}</div>
    <ul class="fcc-buckets">${s}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${ie(n.unknownRule)}</p>
      ${n.frontRule?`<p class="fcc-note">Each row's faint line is that group's filings per month since ${ie(js(((a=n.monthRange)==null?void 0:a.first)??""))}, scaled to its own busiest month; small marks above it are new-front months. ${ie(n.frontRule)}</p>`:""}
      <ul class="fcc-note">${r}</ul>
    </details>`}function vx(n,t){const e=((n==null?void 0:n.dataAsOf)??t.generatedAt).slice(0,10),i=n!=null&&n.lastRun?n.lastRun.slice(0,10):null,s=n&&n.status!=="ok"?` · last check ${ie(_s(i??e))} failed, showing earlier data`:"";return`<p class="fcc-updated">FCC data updated ${ie(_s(e))}${s}</p>`}async function xx(n){var e,i;const t=n.querySelector("#fcc-box");if(t)try{const s=await fetch(Ze("data/fcc.json"));if(!s.ok)throw new Error(String(s.status));const r=await s.json(),a=await fetch(Ze("data/fcc-status.json")).then(h=>h.ok?h.json():null).catch(()=>null),o=r.months.reduce((h,d)=>h+d.count,0),l=r.recent.map(h=>`<li><span class="fcc-date">${ie(_s(h.date))}</span>${h.docket?` <span class="fcc-docket">${ie(h.docket)}</span>`:""}${h.kind==="Order"?' <span class="fcc-order">FCC order</span>':""}<br><a href="${ie(h.url)}" target="_blank" rel="noreferrer">${ie(h.summary)}</a></li>`).join("");t.innerHTML=`
      <p class="fcc-total"><b>${r.total.toLocaleString()}</b> ECFS filings by SpaceX since ${ie(_s(r.firstDate??""))} ·
        <b>${((e=r.years.at(-1))==null?void 0:e.count)??0}</b> in ${ie(((i=r.years.at(-1))==null?void 0:i.year)??"")} · <b>${o}</b> in the last 12 months</p>
      ${mx(r)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${r.clusters?_x(r.clusters,r.total):""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${l}</ol>
      <p class="fcc-note">${ie(r.method)} ${ie(r.excludes)} Built ${ie(_s(r.generatedAt.slice(0,10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${vx(a,r)}`;const c=t.querySelector("#fcc-conc");c&&fx(c)}catch{t.textContent="FCC filing list unavailable in this build."}}function yx(n,t){const e=Ii(n[t*3],n[t*3+1],n[t*3+2]);return e[0]===0&&e[1]===0&&e[2]===0?null:e}function Mx(n,t,e){const i=e[0]-n[0],s=e[1]-n[1],r=e[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*t[0]+s*t[1]+r*t[2])/a}function Sx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*n[0]+s*n[1]+r*n[2])/(e*a)}function bx(n,t,e,i,s,r=2){const a=[];for(let o=0;o<i.length;o++){const l=i[o];if(l.kind==="deorbit"||l.kind==="raising"||!s[l.kind])continue;const c=yx(e,o);if(!c||Sx(n,c)<.02)continue;const h=Mx(n,t,c);a.push({index:o,angleDeg:Math.acos(Math.min(1,Math.max(-1,h)))*180/Math.PI})}return a.sort((o,l)=>o.angleDeg-l.angleDeg),a.slice(0,Math.max(0,r))}function Ex(n,t){const e=n*Math.PI/180,i=t*Math.PI/180,s=Math.cos(i);return[Math.sin(e)*s,Math.cos(e)*s,Math.sin(i)]}function wx(n,t,e,i){const[s,r,a]=Ex(e,i),o=n*Math.PI/180,l=t*Math.PI/180,c=Math.sin(o),h=Math.cos(o),d=Math.sin(l),u=Math.cos(l),f=[-d,u,0],g=[-c*u,-c*d,h],_=[h*u,h*d,c],m=s*f[0]+r*g[0]+a*_[0],p=s*f[1]+r*g[1]+a*_[1],b=s*f[2]+r*g[2]+a*_[2],M=m,x=b,U=-p,T=Math.hypot(M,x,U)||1;return[M/T,x/T,U/T]}function Tx(n,t,e=.008){return Nn(n,t,e)}function Ax(n,t,e){const i=Nn(n,t,.01),s=e[0]-i[0],r=e[1]-i[1],a=e[2]-i[2],o=s,l=-a,c=r,h=n*Math.PI/180,d=t*Math.PI/180,u=Math.sin(h),f=Math.cos(h),g=Math.sin(d),_=Math.cos(d),m=[-g,_,0],p=[-u*_,-u*g,f],b=[f*_,f*g,u],M=o*m[0]+l*m[1]+c*m[2],x=o*p[0]+l*p[1]+c*p[2],U=o*b[0]+l*b[1]+c*b[2],T=Math.atan2(U,Math.hypot(M,x))*180/Math.PI;let C=Math.atan2(M,x)*180/Math.PI;return C<0&&(C+=360),{az:C,el:T}}const Cx=Math.sin(25*Math.PI/180);function il(n,t){return Ii(n[t*3],n[t*3+1],n[t*3+2])}function Rx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=n[0]/e,s=n[1]/e,r=n[2]/e,a=t[0]-n[0],o=t[1]-n[1],l=t[2]-n[2],c=Math.hypot(a,o,l)||1;return(a*i+o*s+l*r)/c}function Lx(n,t){return n.kind==="deorbit"||n.kind==="raising"?!1:t[n.kind]}function Uu(n,t,e,i){let s=-1,r=Cx;for(let a=0;a<e.length;a++){if(!Lx(e[a],i))continue;const o=il(t,a);if(o[0]===0&&o[1]===0&&o[2]===0)continue;const l=Rx(n,o);l>r&&(r=l,s=a)}return s}function Px(n,t,e){if(e.has(t))return[t];const i=new Map,s=new Map,r=[{i:t,d:0}];for(i.set(t,0);r.length;){let a=0;for(let c=1;c<r.length;c++)r[c].d<r[a].d&&(a=c);const o=r.splice(a,1)[0];if(o.d!==i.get(o.i))continue;if(e.has(o.i)){const c=[o.i];let h=s.get(o.i);for(;h!==void 0;)c.push(h),h=s.get(h);return c.reverse(),c}const l=n.get(o.i);if(l)for(const c of l){const h=o.d+1;h<(i.get(c)??1e9)&&(i.set(c,h),s.set(c,o.i),r.push({i:c,d:h}))}}return null}function Dx(n,t,e,i,s,r){const a=ix(t,e,s,r),o=new Map,l=(u,f)=>{const g=o.get(u);g?g.includes(f)||g.push(f):o.set(u,[f])};for(const[u,f]of a)l(u,f),l(f,u);const c=new Map;for(const u of Iu(t,e,i,r))c.set(u.sat,u.gateway);const h=new Set(c.keys()),d=[];for(const u of n){const f=Nn(u.lat,u.lon,8);let g=-1;if(u.lockedServe!=null&&u.lockedServe>=0&&u.lockedServe<e.length){const T=il(t,u.lockedServe);T[0]===0&&T[1]===0&&T[2]===0||(g=u.lockedServe)}if(g<0&&(g=Uu(f,t,e,r)),g<0)continue;const _=Px(o,g,h)??[g],m=_[_.length-1],p=c.get(m),b=[{kind:"user",name:u.label??`User ${u.lat.toFixed(2)}°, ${u.lon.toFixed(2)}°`}],M=[f];for(const T of _)b.push({kind:"sat",name:e[T].name}),M.push(il(t,T));p&&(b.push({kind:"gateway",name:p.name}),M.push(Nn(p.lat,p.lon,18)));const x=[],U=u.dish?1:0;for(let T=U;T<M.length-1;T++)x.push(M[T][0],M[T][1],M[T][2],M[T+1][0],M[T+1][1],M[T+1][2]);d.push({pin:u,hops:b,line:x})}return d}function fr(){var t,e,i;const n=window.webkit;return((t=n==null?void 0:n.messageHandlers)==null?void 0:t.meshweave)??((e=n==null?void 0:n.messageHandlers)==null?void 0:e.globalweave)??((i=n==null?void 0:n.messageHandlers)==null?void 0:i.orbitweave)}const kn=document.querySelector("#globe"),Ca=document.querySelector("#hud"),Lt=new Uv(kn);fr()||document.documentElement.classList.add("web");const Jt=Object.fromEntries(ci.map(n=>[n,!0])),jt=tx(Ca,(n,t)=>{Jt[n]=t,jt.setPressed(n,t),ws=!0,n==="orbit"&&t&&(Ie&&Xe>=0?Ma(Xe,!0):pn>=0&&Ma(pn,!0)),Lt.setGalaxyLayer(Jt.galaxy),Lt.setCoastLayer(Jt.coast),Lt.setShellsLayer(Jt.shells),Lt.setEarthLayer(Jt.earth)},zx,Nx,(n,t)=>{Lt.setLayerBright(n,t)},(n,t)=>{Lt.setLayerHue(n,t)},Ux,()=>Lt.frameSgrA(),()=>Lt.clearSgrHold(),(n,t)=>{Lt.setLayerOpacity(n,t)},n=>Lt.setSgrScale(n),n=>Lt.setScintillate(n?1:0));var Mh,Sh;{const n=(Mh=window.matchMedia)==null?void 0:Mh.call(window,"(prefers-reduced-motion: reduce)");Lt.setReducedMotion((n==null?void 0:n.matches)??!1),(Sh=n==null?void 0:n.addEventListener)==null||Sh.call(n,"change",()=>Lt.setReducedMotion(n.matches))}if(fr()){const n=Ca.querySelector("a.home-star");n&&(n.href="https://vibealive.us/")}if(location.search.includes("mwprobe")){const n=window;n.__mwProbe=t=>Lt.skyProbe(new Date(t)),window.__mwMesh=()=>({lines:Lt.islLineCount(),hop:Ts.length/2-Pl,workerMs:Fu}),n.__mwCam=()=>Lt.camera.position.length()}window.__meshweaveZoom=(n,t,e)=>{t!=null&&e!=null&&document.elementFromPoint(t,e)!==kn||Lt.zoomBy(n)};const Ll=new Set;kn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Ll.add(n.pointerId)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>Ll.delete(t.pointerId));if(fr())kn.addEventListener("wheel",n=>{n.preventDefault(),n.stopImmediatePropagation()},{capture:!0,passive:!1});else{let n=1;const t=i=>{i.preventDefault(),n=i.scale||1},e=i=>{if(i.preventDefault(),Ll.size>=2)return;const s=i.scale||1;Lt.zoomBy(n/s),n=s};kn.addEventListener("gesturestart",t,{passive:!1}),kn.addEventListener("gesturechange",e,{passive:!1}),kn.addEventListener("gestureend",(i=>i.preventDefault()),{passive:!1})}function Ix(n){var t;(t=fr())==null||t.postMessage(n)}function Ux(){jt.setStatus("Rendering 8K…"),Lt.captureJpeg().then(n=>{if(fr()){Ix({type:"capture",dataUrl:n});return}const t=document.createElement("a");t.href=n,t.download=`meshweave-${Date.now()}.jpg`,t.click()}).catch(()=>{jt.setStatus("Could not render 8K capture")})}function Nu(n){const t=n.detail;t==="saved"?jt.setStatus("Saved to Photos"):t==="denied"?jt.setStatus("Photos access needed to save"):jt.setStatus("Could not save to Photos")}window.addEventListener("meshweave-photos",Nu);window.addEventListener("globalweave-photos",Nu);function Nx(){for(const n of ci)Jt[n]=!0,jt.setPressed(n,!0);Lt.setGalaxyLayer(!0),Lt.setCoastLayer(!0),Lt.setShellsLayer(!0),Lt.setEarthLayer(!0),ws=!0}let Zt=[],Ti=[],ri=new Float32Array(0),vs=new Float32Array(0),yn=new Float32Array(0),sl=0,rl=0,pn=-1,ws=!0,ph=0,er=!1,hi=[],mh=0,Ie=!1,nr=!1,sa=null,Xe=-1,fn=cl,ga=0,_a=!1,Pi=-1,va=0,Un=null,ae=null,gh=0,_h=0,cr=0;const Fx=0,Di=new Worker(new URL(""+new URL("worker-B-QfLc3x.js",import.meta.url).href,import.meta.url),{type:"module"}),al=new Worker(new URL(""+new URL("mesh-worker-EtrBX7Fn.js",import.meta.url).href,import.meta.url),{type:"module"});let ra=0,ol=null,Ts=new Int32Array(0),Pl=0,Ks=0,Zs=!1,Fu=0,jr=0;const Ox={xyz:new Float32Array(0),kind:new Uint8Array(0),cross:new Uint8Array(0),seed:new Float32Array(0)};al.onmessage=n=>{const t=n.data;Ks=0,t.gen===ra&&(Ts=t.idx,Pl=t.hop,Fu=t.ms,Zs=!0)};function kx(n,t){ol!==Zt&&(ra++,ol=Zt,Ts=new Int32Array(0),Ks=0,al.postMessage({type:"sats",gen:ra,kinds:Zt.map(e=>e.kind),cls:new Uint8Array(Zt.map(e=>uv[_u(e)]))})),!(Ks&&t-Ks<5e3)&&(Ks=t,al.postMessage({type:"build",gen:ra,ecef:n.slice(),on:As(),now:t}))}function vh(n){return!Jt.isl||ol!==Zt||!Ts.length?Ox:rx(n,Zt,Ts,Pl,As())}function Ou(n){let t=Number.NaN;for(const e of n)e.epochMs<=t||(t=e.epochMs);return t}function As(){return{leo53:Jt.leo53,leo43:Jt.leo43,vleo:Jt.vleo,polar:Jt.polar,raising:Jt.raising,deorbit:Jt.deorbit}}function xa(n){if(yn.length===0)return ri;if(vs.length!==yn.length)return ri.set(yn),ri;const t=rl-sl,e=t<=0?1:Math.max(0,Math.min(1,(n-sl)/t)),i=yn.length;for(let s=0;s<i;s++)ri[s]=vs[s]+(yn[s]-vs[s])*e;return ri}function Bx(){if(!er||ri.length===0)return;const n=Date.now(),t=xa(n);Lt.setSatellites(t,Zt,Jt);const e=n-ph>2500||ws;if(e){Lt.setGateways(Ti,Jt),Lt.setOrbitLayer(Jt.orbit),Lt.setGalaxyLayer(Jt.galaxy),Lt.setCoastLayer(Jt.coast),Lt.setShellsLayer(Jt.shells),Lt.setEarthLayer(Jt.earth),Jt.isl&&kx(t,n);const i=vh(t);Zs=!1,jr=n;const s=Jt.feeder?ox(t,Zt,Ti,As(),Jt.gateway):new Float32Array(0);Lt.setLines(i.xyz,s,Jt.isl,Jt.feeder,i.kind,i.cross,i.seed),jt.setCounts({leo53:Zt.filter(r=>r.kind==="leo53").length,leo43:Zt.filter(r=>r.kind==="leo43").length,vleo:Zt.filter(r=>r.kind==="vleo").length,newest:Zt.filter(r=>r.newest).length,dtc:Zt.filter(r=>r.dtc).length,polar:Zt.filter(r=>r.kind==="polar").length,raising:Zt.filter(r=>r.kind==="raising").length,deorbit:Zt.filter(r=>r.kind==="deorbit").length,gateway:Ti.filter(r=>r.status==="operational").length,planned:Ti.filter(r=>r.status!=="operational").length,isl:i.xyz.length/6,feeder:s.length/6,orbit:Jt.orbit&&(pn>=0||Ie&&Xe>=0)?1:0,earth:Jt.earth?1:0,coast:Jt.coast?1:0,shells:Jt.shells?yu.length:0,galaxy:Jt.galaxy?1:0}),ph=n,ws=!1}else if(Jt.isl&&Zs){const i=vh(t);Lt.setIsl(i.xyz,!0,i.kind,i.cross,i.seed),jt.setCount("isl",i.xyz.length/6),Zs=!1,jr=n}else Jt.isl&&n-jr>100&&(Lt.moveIsl(i=>ax(t,Zt,Ts,As(),i))||(Zs=!0),jr=n);Ie?n-ga>200?(ya(t),ga=n):Lt.updateDishLocks(zu(t,n)):hi.length&&(n-mh>1e3||e)&&(ku(t,n),mh=n),!Ie&&pn>=0&&n-gh>500&&(Dl(pn,!1),gh=n)}function ku(n,t){if(Lt.setUsers([]),!hi.length){Lt.setUserPath(new Float32Array(0));return}const e=Dx(hi,n,Zt,Ti,t,As()),i=[];for(const l of e)i.push(...l.line);Lt.setUserPath(new Float32Array(i));const r=e.find(l=>l.pin.dish)??e[e.length-1];if(!r||Ie)return;const a=r.hops.map(l=>l.name).join(" → "),o=Math.max(0,r.hops.filter(l=>l.kind==="sat").length-1);jt.setInspect(`<b>Modeled user path</b><br>${a}<br>${o} laser hop${o===1?"":"s"}. Not live Starlink traffic.`)}function zx(){if(Ie&&!nr){nr=!0,jt.setDishMode("obscure");const n=xa(Date.now());ri.length?ya(n):jt.setStatus("GPS hidden");return}if(Ie){Gx();return}Ie=!0,nr=!1,Xe=-1,fn=cl,ga=0,_a=!1,Pi=-1,va=0,pn=-1,Lt.setTrail(null),Lt.setTracking(!0),Lt.setUserPath(new Float32Array(0)),jt.setDishMode("on"),jt.setStatus("Polling this dish for GPS and look angle…"),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{Un={lat:n.coords.latitude,lon:n.coords.longitude},Ie&&ya(xa(Date.now()))},()=>{},{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}),xh(),sa=window.setInterval(()=>void xh(),2500)}function Gx(){Ie=!1,nr=!1,jt.setDishMode("off"),sa!=null&&(clearInterval(sa),sa=null),ae=null,Xe=-1,fn=cl,ga=0,_a=!1,Pi=-1,va=0,hi=hi.filter(n=>!n.dish),pn=-1,Lt.setTrail(null),Lt.setTracking(!1),Lt.setDishLook(null),Lt.setUsers(hi),ws=!0,Lt.setUserPath(new Float32Array(0)),jt.setInspect(null),jt.setStatus(Zt.length?`${Zt.length.toLocaleString()} spacecraft`:"Dish tracking off")}function Bu(){return(ae==null?void 0:ae.lat)!=null&&(ae==null?void 0:ae.lon)!=null?{lat:ae.lat,lon:ae.lon}:(Un==null?void 0:Un.lat)!=null&&(Un==null?void 0:Un.lon)!=null?{lat:Un.lat,lon:Un.lon}:{}}async function xh(){if(!Ie)return;ae=await _d();const t=xa(Date.now());if(!ya(t))return;const{lat:e,lon:i}=Bu();e==null||i==null||(hi=[{id:Fx,lat:e,lon:i,dish:!0,label:"This dish",lockedServe:Xe>=0?Xe:void 0},...hi.filter(s=>!s.dish)],ku(t,Date.now()))}function ya(n){var b;const{lat:t,lon:e}=Bu();if(t==null||e==null)return jt.setStatus(ae!=null&&ae.reachable?"Dish reachable — waiting on GPS":"Dish not on LAN — enable location, or join Starlink Wi‑Fi"),!1;const i=Tx(t,e,((ae==null?void 0:ae.altKm)??0)+.012);let s=ae==null?void 0:ae.az,r=ae==null?void 0:ae.el;const a=As();let o=!1;if(s==null||r==null){const M=n.length?Uu(i,n,Zt,a):-1;if(M>=0){const x=Ii(n[M*3],n[M*3+1],n[M*3+2]),U=Ax(t,e,x);s=U.az,r=U.el}else s=0,r=90;o=!0}const l=wx(t,e,s,r),c=n.length?bx(i,l,n,Zt,a,2):[],h=Date.now();fn=vd(fn,c.map(M=>M.index),h),Xe=fn.active;const d=zu(n,h),u=((b=d.find(M=>M.role==="active"))==null?void 0:b.pos)??null;Lt.setDishLook({lat:t,lon:e,altKm:((ae==null?void 0:ae.altKm)??0)+.012,az:s,el:r,dir:l,lock:u,locks:d,frame:!_a}),_a=!0;const f=c.find(M=>M.index===Xe);Vx(Xe,n,f==null?void 0:f.angleDeg);const g=ae!=null&&ae.reachable?ae.lat!=null&&ae.lon!=null?"dish GPS":"phone GPS + dish look":"phone GPS",_=o?"modeled look (no boresight)":"dish boresight",m=Hx(f==null?void 0:f.angleDeg),p=nr?"GPS hidden":`${t.toFixed(3)}°, ${e.toFixed(3)}°`;return jt.setStatus(`${p} · ${s.toFixed(1)}° az ${r.toFixed(1)}° el · ${m} · ${g}, ${_}`),!0}function zu(n,t){const e=[];for(const i of hl(fn,t)){if(n.length<i.index*3+3)continue;const s=Ii(n[i.index*3],n[i.index*3+1],n[i.index*3+2]);s[0]===0&&s[1]===0&&s[2]===0||e.push({pos:s,role:i.role,strength:i.strength})}return e}function Hx(n){if(Xe<0||!Zt[Xe])return"no TLE lock";const t=[`${Zt[Xe].name}`];return n!=null&&Number.isFinite(n)&&t.push(`${n.toFixed(1)}° off axis`),fn.previous>=0&&Zt[fn.previous]&&t.push(`prev ${Zt[fn.previous].name}`),hl(fn,Date.now()).some(i=>i.role==="fading")&&t.push("handover"),t.join(" · ")}function Gu(n,t,e=""){const i=Zt[n],[s,r,a]=t&&t.length>=n*3+3?Ii(t[n*3],t[n*3+1],t[n*3+2]):Lt.satScenePos(n),o=Math.hypot(s,r,a),l=o>1e-6?`${Math.max(0,Ju(o)-6378.137).toFixed(0)} km alt`:"alt —",c=[];i.dtc&&c.push('<span class="tag tag-dtc">Direct to Cell</span>'),i.newest?c.push(`<span class="tag tag-new">New · ${i.launchDate?`launched ${i.launchDate}`:"just launched"}</span>`):i.launchDate&&c.push(`<span class="tag">Launched ${i.launchDate}</span>`);const h=c.length?`<br>${c.join(" ")}`:"",d=`<br><span class="cap-line">${pv(i)}</span>`;return`<div class="inspect-card" data-layer="${i.newest?"newest":i.dtc?"dtc":i.kind}"><b>${i.name}</b><br>NORAD ${i.norad} · ${i.objectId}<br>${i.inc.toFixed(2)}° inc · ${l} · ${i.kind}${h}${d}${e}</div>`}function Ma(n,t=!1){if(!Jt.orbit){Lt.setTrail(null);return}const e=Date.now();!t&&n===Pi&&e-va<18e3||(Pi=n,va=e,Di.postMessage({type:"trail",index:n,t:e,minutes:96,samples:128}))}function Vx(n,t,e){const i=hl(fn,Date.now()).filter(r=>r.role!=="fading"&&Zt[r.index]);if(!i.length||n<0||!Zt[n]){Ie&&jt.setInspect('<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>'),Pi!==-1&&(Lt.setTrail(null),Pi=-1);return}pn=n;const s=i.map(r=>{const a=[r.role];return r.role==="active"&&e!=null&&Number.isFinite(e)&&a.push(`${e.toFixed(1)}° off boresight`),Gu(r.index,t,`<br>${a.join(" · ")}`)});jt.setInspect(s.join("")),Ma(n)}function Dl(n,t=!0){if(pn=n,n<0){Ie||(jt.setInspect(null),Lt.setTrail(null),Pi=-1);return}jt.setInspect(Gu(n,null)),t&&Ma(n,!0)}Di.onerror=n=>{jt.setLoading(null),jt.setStatus(n.message||"Worker failed")};Di.onmessage=n=>{const t=n.data;if(t.type==="ready"){er||jt.setLoading("Propagating constellation"),pn=-1,Lt.setTrail(null),Ie||jt.setInspect(null),Lt.allocateSats(t.count),ri=new Float32Array(t.count*3),vs=new Float32Array(0),yn=new Float32Array(0),Di.postMessage({type:"tick",t:Date.now()});return}if(t.type==="state"){yn.length===0?(vs=new Float32Array(t.xyz),yn=new Float32Array(t.xyz)):(vs=yn,yn=new Float32Array(t.xyz)),sl=rl||t.t,rl=t.t,er||(er=!0,jt.setLoading(null),ws=!0);return}t.type==="trail"&&(t.index===pn||Ie&&t.index===Xe)&&Lt.setTrail(Jt.orbit?t.xyz:null)};const Sa={x:0,y:0};kn.addEventListener("pointerdown",n=>{Sa.x=n.clientX,Sa.y=n.clientY});kn.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-Sa.x,n.clientY-Sa.y)>8||Ie)return;const t=Lt.pick(n.clientX,n.clientY,Zt,Jt);t>=0&&Dl(t)});var bh;(bh=Ca.querySelector("#inspect"))==null||bh.addEventListener("click",n=>{if(Ie)return;const t=n.target;t!=null&&t.closest(".inspect-card")&&(n.preventDefault(),Dl(-1))});function yh(n){Zt=n.sats,jt.setSource(n.source,Zt.length,Ou(Zt)),jt.setStatus(""),jt.setLoading("Initializing SGP4"),Di.postMessage({type:"init",omm:n.omm})}async function Wx(){jt.setLoading("Loading catalog");try{const[n,t]=await Promise.all([cd(),Ol()]);Ti=t,yh(n);const e=()=>void Fl().then(i=>{i.omm.length<Zt.length*.9||(Zt=i.sats,jt.setSource(i.source,i.sats.length,Ou(i.sats)),jt.setStatus(""),Di.postMessage({type:"init",omm:i.omm}))}).catch(()=>{});window.setTimeout(e,3e3),window.setInterval(e,2*3600*1e3)}catch{try{const[n,t]=await Promise.all([Fl(),Ol()]);Ti=t,yh(n)}catch(n){jt.setLoading(null),jt.setStatus(n instanceof Error?n.message:"Failed to load catalog")}}}function Il(){if(document.hidden){cr=0;return}cr=requestAnimationFrame(Il);try{const n=Date.now();Lt.setSun(new Date(n)),n-_h>=250&&(jt.setClock(new Date(n)),_h=n),er&&Bx()}catch(n){console.error(n),jt.setStatus(n instanceof Error?n.message:"update failed")}Lt.render()}document.addEventListener("visibilitychange",()=>{!document.hidden&&!cr&&(cr=requestAnimationFrame(Il))});cr=requestAnimationFrame(Il);Wx();xx(Ca);setInterval(()=>{Zt.length&&Di.postMessage({type:"tick",t:Date.now()})},1e3);
