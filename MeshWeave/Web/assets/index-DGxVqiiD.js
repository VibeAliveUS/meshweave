var Zu=Object.defineProperty;var Ju=(n,t,e)=>t in n?Zu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var ot=(n,t,e)=>Ju(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Pi=6378.137,Qu=398600.4418;function td(n){const t=86400/n;return Math.cbrt(Qu*(t/(2*Math.PI))**2)-Pi}function Ni(n,t,e){const i=1/Pi;return[n*i,e*i,-t*i]}const ed=8*Math.PI/180,Rh=.0042,Lh=.001;function Ph(n){const t=Math.max(.0025,n*Math.tan(ed)),e=t/Rh;return{radial:e,length:n,satR:t,dishR:Lh*e}}function nd(n,t){const{satR:e,dishR:i}=Ph(n),s=Math.max(0,Math.min(1,t));return i+(e-i)*s}function kn(n,t,e=0){const i=n*Math.PI/180,s=t*Math.PI/180,r=(Pi+e)/Pi,a=Math.cos(i),o=r*a*Math.cos(s),l=r*a*Math.sin(s),c=r*Math.sin(i);return[o,c,-l]}function id(n){const[t,e,i]=n.location,s=Math.hypot(t,e,i);if(s<1e-8)return[n.camera[0],n.camera[1],n.camera[2]];const a=ul(Math.hypot(n.camera[0],n.camera[1],n.camera[2]),n.minDist,n.maxDist)/s;return[t*a,e*a,i*a]}function sd(n){return n*Pi}function ul(n,t,e){return Math.max(t,Math.min(e,n))}const Dh=26.2,Ih=.54,rd=1/500;function Uh(n){const t=Math.max(n,1.01);return(t+Dh)/Math.sqrt(Math.max(t*t-1,.01))/Ih}function ad(n){return Uh(n)*rd}function od(n,t){const e=ad(t),i=Uh(t),s=ul(n,0,1);return e+s*(i-e)}function ld(n){const t=n%360;return t<0?t+360:t}function cd(n){return n.getTime()/864e5+24405875e-1}function hd(n){const e=(cd(n)-2451545)/36525;let i=67310.54841+(876600*3600+8640184812866e-6)*e+.093104*e*e-62e-7*e*e*e;return i=(i%86400+86400)%86400,i/240*(Math.PI/180)}function Nh(n,t,e,i,s,r,a=1.02){const o=i-n,l=s-t,c=r-e,h=o*o+l*l+c*c;if(h<1e-12)return!1;let u=-(n*o+t*l+e*c)/h;u=ul(u,0,1);const d=n+o*u,f=t+l*u,g=e+c*u;return d*d+f*f+g*g>a*a}function ud(n){const t=td(n.MEAN_MOTION),e=n.INCLINATION;let i;t<315?i="deorbit":t<400&&e<68?i="vleo":t<430?i="raising":e>=68?i="polar":e<48?i="leo43":i="leo53";const s=Date.parse(n.EPOCH),r=Math.round(e),a=Math.round((n.RA_OF_ASC_NODE%360+360)%360/5)%72;return{name:n.OBJECT_NAME.trim(),norad:n.NORAD_CAT_ID,objectId:n.OBJECT_ID,kind:i,inc:e,raan:n.RA_OF_ASC_NODE,ma0:n.MEAN_ANOMALY,meanMotion:n.MEAN_MOTION,epochMs:Number.isFinite(s)?s:Date.now(),plane:r*100+a,altEpochKm:t,launch:dd(n.OBJECT_ID),dtc:/\[DTC\]/i.test(n.OBJECT_NAME),newest:!1}}function dd(n){const t=/^(\d{4})-(\d{3})/.exec((n??"").trim());return t?`${t[1]}-${t[2]}`:""}function fd(n,t=3,e={}){const i=[...new Set(n.map(r=>r.launch).filter(Boolean))].sort().reverse().slice(0,t),s=new Set(i);for(const r of n){r.newest=s.has(r.launch);const a=e[r.launch];a&&(r.launchDate=a)}return i}function Qe(n){const t=n.replace(/^\//,"");return typeof document<"u"&&document.baseURI?new URL(t,document.baseURI).href:`/${t}`}async function wa(n,t){const e=new AbortController,i=setTimeout(()=>e.abort(),t);try{const s=await fetch(n,{signal:e.signal});if(!s.ok)throw new Error(`${n} → ${s.status}`);return await s.json()}finally{clearTimeout(i)}}function Fh(n){if(!Array.isArray(n))throw new Error("catalog is not an array");return n.filter(t=>t&&typeof t=="object"&&"MEAN_MOTION"in t)}let kl=null;function pd(){return kl??(kl=wa(Qe("data/launch-dates.json"),8e3).then(n=>n&&typeof n=="object"?n:{}).catch(()=>({}))),kl}async function Oh(n,t){const e=n.map(ud),i=fd(e,3,await pd());return{omm:n,sats:e,source:t,fetchedAt:Date.now(),newest:i}}async function md(){const n=Fh(await wa(Qe("data/starlink-omm.json"),2e4));if(n.length<100)throw new Error(`cached catalog only ${n.length} records`);return await Oh(n,"cache")}async function Bl(){const n=[{url:Qe("api/supgp"),source:"supgp"},{url:Qe("api/gp"),source:"gp"}];let t=null;for(const e of n)try{const i=Fh(await wa(e.url,2e4));if(i.length<100)throw new Error(`only ${i.length} records`);return await Oh(i,e.source)}catch(i){t=i}throw t instanceof Error?t:new Error("live catalog failed")}async function zl(){const n=await wa(Qe("data/gateways.json"),1e4);return Array.isArray(n)?n.filter(t=>t&&typeof t.lat=="number"&&typeof t.lon=="number"):[]}function gd(n){if(n.length<5)return n;const t=n[0],e=(n[1]<<24|n[2]<<16|n[3]<<8|n[4])>>>0;return e===0&&n.length>5,(t&127)===0&&e>0&&5+e<=n.length?n.subarray(5,5+e):n}function La(n,t){let e=0,i=0;for(;t<n.length;){const s=n[t++];if(e+=(s&127)*2**i,(s&128)===0)return[e,t];if(i+=7,i>56)break}return[e,t]}function kh(n,t=0,e=n.length){const i=new Map,s=new DataView(n.buffer,n.byteOffset,n.byteLength);let r=t;for(;r<e;){const[a,o]=La(n,r);r=o;const l=a>>>3,c=a&7;let h=null;if(c===0){const[d,f]=La(n,r);r=f,h={k:"varint",n:d}}else if(c===1){if(r+8>e)break;h={k:"f64",n:s.getFloat64(r,!0)},r+=8}else if(c===2){const[d,f]=La(n,r);if(r=f,r+d>e)break;h={k:"bytes",b:n.subarray(r,r+d)},r+=d}else if(c===5){if(r+4>e)break;h={k:"f32",n:s.getFloat32(r,!0)},r+=4}else break;if(!h)continue;const u=i.get(l);u?u.push(h):i.set(l,[h])}return i}function de(n,t){var e;return(e=n.get(t))==null?void 0:e[0]}function Hn(n){return n&&n.k==="bytes"?kh(n.b):null}function si(n){if(n&&(n.k==="f32"&&Number.isFinite(n.n)||n.k==="f64"&&Number.isFinite(n.n)))return n.n}function ms(n){if(n&&(n.k==="f64"&&Number.isFinite(n.n)||n.k==="f32"&&Number.isFinite(n.n)))return n.n}function po(n){return n&&n.k==="varint"?n.n:void 0}function la(n){if(!(!n||n.k!=="bytes"))try{return new TextDecoder().decode(n.b)}catch{return}}function ca(n,t,e){if(!(n==null||!Number.isFinite(n))&&!(n<t||n>e))return n}function Jr(n,t,e={}){const i=ca(n,-360,360),s=ca(t,-5,95);i!=null&&(e.az=(i%360+360)%360),s!=null&&(e.el=s)}function Bh(n,t,e,i={}){const s=ca(n,-90,90),r=ca(t,-180,180);s!=null&&(i.lat=s),r!=null&&(i.lon=r),e!=null&&Number.isFinite(e)&&Math.abs(e)<2e4&&(i.altKm=e/1e3)}function _d(n,t){Jr(si(de(n,1011)),si(de(n,1012)),t);const e=Hn(de(n,1027));e&&(Jr(si(de(e,4)),si(de(e,5)),t),(t.az==null||t.el==null)&&Jr(si(de(e,8)),si(de(e,9)),t));const i=Hn(de(n,1015));if(i){const r=po(de(i,1));r!=null&&(t.gpsValid=r!==0);const a=po(de(i,2));a!=null&&(t.gpsSats=a)}const s=Hn(de(n,1));s&&(t.hardware=la(de(s,2))??t.hardware,t.software=la(de(s,3))??t.software)}function vd(n,t){const e=Hn(de(n,1));e&&Bh(ms(de(e,1)),ms(de(e,2)),ms(de(e,3)),t)}function xd(n,t){t.hardware=la(de(n,2))??t.hardware,t.software=la(de(n,3))??t.software;const e=Hn(de(n,8));if(e){const s=po(de(e,1));s!=null&&(t.locationEnabled=s!==0),s!==0&&Bh(ms(de(e,2)),ms(de(e,3)),ms(de(e,4)),t)}const i=Hn(de(n,9));i&&Jr(si(de(i,1)),si(de(i,2)),t)}function yd(n){const t=gd(n),e=kh(t),i={},s=Hn(de(e,2004));s&&_d(s,i);const r=Hn(de(e,1017));r&&vd(r,i);const a=Hn(de(e,6001));return a&&xd(a,i),i}function Md(n){const t={};for(const e of n)e.lat!=null&&(t.lat=e.lat),e.lon!=null&&(t.lon=e.lon),e.altKm!=null&&(t.altKm=e.altKm),e.az!=null&&(t.az=e.az),e.el!=null&&(t.el=e.el),e.gpsValid!=null&&(t.gpsValid=e.gpsValid),e.gpsSats!=null&&(t.gpsSats=e.gpsSats),e.hardware&&(t.hardware=e.hardware),e.software&&(t.software=e.software),e.locationEnabled!=null&&(t.locationEnabled=e.locationEnabled);return t}function Sd(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}async function bd(n=3500){const t=new AbortController,e=setTimeout(()=>t.abort(),n);try{const i=await fetch(Qe("api/dish"),{signal:t.signal,cache:"no-store"}),s=await i.json();if(!s.ok&&!s.status&&!s.diagnostics&&!s.location)return{reachable:!1,error:s.error||`dish ${i.status}`};const r=[];for(const l of["diagnostics","status","location"]){const c=s[l];if(c)try{r.push(yd(Sd(c)))}catch{}}const a=Md(r),o=s.ok!==!1&&(a.az!=null||a.el!=null||a.lat!=null);return{...a,reachable:o,error:o?void 0:s.error}}catch(i){return{reachable:!1,error:i instanceof Error?i.message:"dish unreachable"}}finally{clearTimeout(e)}}const zh=500,dl={active:-1,previous:-1,fading:-1,fadeUntil:0};function Ed(n,t,e){const i=t[0]??-1;let s=wd(n,i,e);if(s.previous>=0&&t.length>0&&!t.includes(s.previous)&&s.previous!==s.active){const r=t.find(a=>a!==s.active)??-1;s={...s,previous:r}}if(s.previous<0){const r=t.find(a=>a!==s.active)??-1;r>=0&&(s={...s,previous:r})}return s}function wd(n,t,e){let{active:i,previous:s,fading:r,fadeUntil:a}=n;return r>=0&&e>=a&&(r=-1),t!==i&&(i>=0&&(s>=0&&s!==t&&s!==i&&(r=s,a=e+zh),s=i),i=t),s===i&&(s=-1),(r===i||r===s)&&(r=-1),{active:i,previous:s,fading:r,fadeUntil:a}}function fl(n,t){const e=n.fading>=0&&t<n.fadeUntil?n.fading:-1,i=e>=0?(n.fadeUntil-t)/zh:0,s=[];return n.active>=0&&s.push({index:n.active,role:"active",strength:1}),n.previous>=0&&s.push({index:n.previous,role:"previous",strength:.55}),e>=0&&s.push({index:e,role:"fading",strength:.35*i}),s}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pl="170",gs={ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Td=0,Gl=1,Ad=2,Gh=1,Cd=2,Un=3,Xn=0,Fe=1,pn=2,hi=0,Ri=1,Je=2,Hl=3,Vl=4,Rd=5,Ei=100,Ld=101,Pd=102,Dd=103,Id=104,Ud=200,Nd=201,Fd=202,Od=203,mo=204,go=205,kd=206,Bd=207,zd=208,Gd=209,Hd=210,Vd=211,Wd=212,Xd=213,$d=214,_o=0,vo=1,xo=2,Ms=3,yo=4,Mo=5,So=6,bo=7,Hh=0,qd=1,Yd=2,ui=0,jd=1,Kd=2,Zd=3,Jd=4,Qd=5,tf=6,ef=7,Vh=300,Ss=301,bs=302,Eo=303,wo=304,Ta=306,sr=1e3,Bn=1001,To=1002,tn=1003,nf=1004,mr=1005,on=1006,Pa=1007,Ti=1008,Tn=1009,Wh=1010,Xh=1011,rr=1012,ml=1013,Di=1014,En=1015,ur=1016,gl=1017,_l=1018,Es=1020,$h=35902,qh=1021,Yh=1022,ln=1023,jh=1024,Kh=1025,_s=1026,ws=1027,vl=1028,xl=1029,Zh=1030,yl=1031,Ml=1033,Qr=33776,ta=33777,ea=33778,na=33779,Ao=35840,Co=35841,Ro=35842,Lo=35843,Po=36196,Do=37492,Io=37496,Uo=37808,No=37809,Fo=37810,Oo=37811,ko=37812,Bo=37813,zo=37814,Go=37815,Ho=37816,Vo=37817,Wo=37818,Xo=37819,$o=37820,qo=37821,ia=36492,Yo=36494,jo=36495,Jh=36283,Ko=36284,Zo=36285,Jo=36286,sf=3200,rf=3201,af=0,of=1,ai="",Ie="srgb",Ls="srgb-linear",Aa="linear",pe="srgb",Gi=7680,Wl=519,lf=512,cf=513,hf=514,Qh=515,uf=516,df=517,ff=518,pf=519,Qo=35044,Kn=35048,Xl="300 es",zn=2e3,ha=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const Qs=Math.PI/180,ar=180/Math.PI;function Vn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function Sl(n,t){return(n%t+t)%t}function mf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gf(n,t,e){return n!==t?(e-n)/(t-n):0}function tr(n,t,e){return(1-e)*n+e*t}function _f(n,t,e,i){return tr(n,t,1-Math.exp(-e*i))}function vf(n,t=1){return t-Math.abs(Sl(n,t*2)-t)}function xf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sf(n,t){return n+Math.random()*(t-n)}function bf(n){return n*(.5-Math.random())}function Ef(n){n!==void 0&&($l=n);let t=$l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(n){return n*Qs}function Tf(n){return n*ar}function Af(n){return(n&n-1)===0&&n!==0}function Cf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const hs={DEG2RAD:Qs,RAD2DEG:ar,generateUUID:Vn,clamp:Ge,euclideanModulo:Sl,mapLinear:mf,inverseLerp:gf,lerp:tr,damp:_f,pingpong:vf,smoothstep:xf,smootherstep:yf,randInt:Mf,randFloat:Sf,randFloatSpread:bf,seededRandom:Ef,degToRad:wf,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Lf,normalize:fe,denormalize:mn};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,s,r,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],w=s[1],S=s[4],M=s[7],L=s[2],T=s[5],R=s[8];return r[0]=a*_+o*w+l*L,r[3]=a*m+o*S+l*T,r[6]=a*p+o*M+l*R,r[1]=c*_+h*w+u*L,r[4]=c*m+h*S+u*T,r[7]=c*p+h*M+u*R,r[2]=d*_+f*w+g*L,r[5]=d*m+f*S+g*T,r[8]=d*p+f*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Wt;function tu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){const n=or("canvas");return n.style.display="block",n}const ql={};function Xs(n){n in ql||(ql[n]=!0,console.warn(n))}function Df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function If(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Uf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Wn(n.r),n.g=Wn(n.g),n.b=Wn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=vs(n.r),n.g=vs(n.g),n.b=vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Yl=[.64,.33,.3,.6,.15,.06],jl=[.2126,.7152,.0722],Kl=[.3127,.329],Zl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Ls]:{primaries:Yl,whitePoint:Kl,transfer:Aa,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:jl,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Yl,whitePoint:Kl,transfer:pe,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:jl,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Hi;class Nf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=or("canvas")),Hi.width=t.width,Hi.height=t.height;const i=Hi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ff=0;class eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Of=0;class Oe extends Fi{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=Bn,s=Bn,r=on,a=Ti,o=ln,l=Tn,c=Oe.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Vn(),this.name="",this.source=new eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Vh;Oe.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(f+1)/2,L=(p+1)/2,T=(h+d)/4,R=(u+_)/4,P=(g+m)/4;return S>M&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=R/i):M>L?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=P/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=R/r,s=P/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends Fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Oe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new eu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class nu extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bf extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),T=Math.atan2(L,p*w);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const M=o*w;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new I,Ql=new mi;class Oi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),_r.subVectors(this.max,Ns),Vi.subVectors(t.a,Ns),Wi.subVectors(t.b,Ns),Xi.subVectors(t.c,Ns),Zn.subVectors(Wi,Vi),Jn.subVectors(Xi,Wi),gi.subVectors(Vi,Xi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-gi.y,gi.x,0];return!Na(e,Vi,Wi,Xi,_r)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,Vi,Wi,Xi,_r))?!1:(vr.crossVectors(Zn,Jn),e=[vr.x,vr.y,vr.z],Na(e,Vi,Wi,Xi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,gr=new Oi,Vi=new I,Wi=new I,Xi=new I,Zn=new I,Jn=new I,gi=new I,Ns=new I,_r=new I,vr=new I,_i=new I;function Na(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=i.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zf=new Oi,Fs=new I,Fa=new I;class ki{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Fa)),this.expandByPoint(Fs.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new I,Oa=new I,xr=new I,Qn=new I,ka=new I,yr=new I,Ba=new I;class dr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oa.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Oa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=Qn.dot(this.direction),l=-Qn.dot(xr),c=Qn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oa).addScaledVector(xr,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,i,s,r){ka.subVectors(e,t),yr.subVectors(i,t),Ba.crossVectors(ka,yr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const l=o*this.direction.dot(yr.crossVectors(Qn,yr));if(l<0)return null;const c=o*this.direction.dot(ka.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Hf)}lookAt(t,e,i){const s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ti.crossVectors(i,Ke),ti.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ti.crossVectors(i,Ke)),ti.normalize(),Mr.crossVectors(Ke,ti),s[0]=ti.x,s[4]=Mr.x,s[8]=Ke.x,s[1]=ti.y,s[5]=Mr.y,s[9]=Ke.y,s[2]=ti.z,s[6]=Mr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],S=i[7],M=i[11],L=i[15],T=s[0],R=s[4],P=s[8],b=s[12],y=s[1],D=s[5],z=s[9],G=s[13],q=s[2],nt=s[6],K=s[10],Z=s[14],W=s[3],st=s[7],Mt=s[11],ut=s[15];return r[0]=a*T+o*y+l*q+c*W,r[4]=a*R+o*D+l*nt+c*st,r[8]=a*P+o*z+l*K+c*Mt,r[12]=a*b+o*G+l*Z+c*ut,r[1]=h*T+u*y+d*q+f*W,r[5]=h*R+u*D+d*nt+f*st,r[9]=h*P+u*z+d*K+f*Mt,r[13]=h*b+u*G+d*Z+f*ut,r[2]=g*T+_*y+m*q+p*W,r[6]=g*R+_*D+m*nt+p*st,r[10]=g*P+_*z+m*K+p*Mt,r[14]=g*b+_*G+m*Z+p*ut,r[3]=w*T+S*y+M*q+L*W,r[7]=w*R+S*D+M*nt+L*st,r[11]=w*P+S*z+M*K+L*Mt,r[15]=w*b+S*G+M*Z+L*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,S=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,L=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=e*w+i*S+s*M+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=w*R,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,t[4]=S*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*R,t[8]=M*R,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*R,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*R,t[12]=L*R,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,w=l*c,S=l*h,M=l*u,L=i.x,T=i.y,R=i.z;return s[0]=(1-(_+p))*L,s[1]=(f+M)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+S)*R,s[9]=(m-w)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=zn){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(o===zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ha)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zn){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h;let g,_;if(o===zn)g=(a+r)*u,_=-2*u;else if(o===ha)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $i=new I,dn=new ge,Gf=new I(0,0,0),Hf=new I(1,1,1),ti=new I,Mr=new I,Ke=new I,tc=new ge,ec=new mi;class $n{constructor(t=0,e=0,i=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vf=0;const nc=new I,qi=new mi,Pn=new ge,Sr=new I,Os=new I,Wf=new I,Xf=new mi,ic=new I(1,0,0),sc=new I(0,1,0),rc=new I(0,0,1),ac={type:"added"},$f={type:"removed"},Yi={type:"childadded",child:null},za={type:"childremoved",child:null};class ke extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new I,e=new $n,i=new mi,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Wt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Os,Sr,this.up):Pn.lookAt(Sr,Os,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Pn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ke.DEFAULT_UP=new I(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new I,Dn=new I,Ga=new I,In=new I,ji=new I,Ki=new I,oc=new I,Ha=new I,Va=new I,Wa=new I,Xa=new we,$a=new we,qa=new we;class an{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fn.subVectors(s,e),Dn.subVectors(i,e),Ga.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Dn),l=fn.dot(Ga),c=Dn.dot(Dn),h=Dn.dot(Ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xa.setScalar(0),$a.setScalar(0),qa.setScalar(0),Xa.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,i),qa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector($a,r.y),a.addScaledVector(qa,r.z),a}static isFrontFacing(t,e,i,s){return fn.subVectors(i,e),Dn.subVectors(t,e),fn.cross(Dn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ji.subVectors(s,i),Ki.subVectors(r,i),Ha.subVectors(t,i);const l=ji.dot(Ha),c=Ki.dot(Ha);if(l<=0&&c<=0)return e.copy(i);Va.subVectors(t,s);const h=ji.dot(Va),u=Ki.dot(Va);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ji,a);Wa.subVectors(t,r);const f=ji.dot(Wa),g=Ki.dot(Wa);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ki,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return oc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(oc,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},br={h:0,s:0,l:0};function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Sl(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ee.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ge(ze.r*255,0,255))*65536+Math.round(Ge(ze.g*255,0,255))*256+Math.round(Ge(ze.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(ze.copy(this),e);const i=ze.r,s=ze.g,r=ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ie){ee.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,i=ze.g,s=ze.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(br);const i=tr(ei.h,br.h,e),s=tr(ei.s,br.s,e),r=tr(ei.l,br.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Bt;Bt.NAMES=iu;let qf=0;class Bi extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Vn(),this.name="",this.blending=Ri,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mo&&(i.blendSrc=this.blendSrc),this.blendDst!==go&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wn extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new I,Er=new Dt;class Zt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qo&&(t.usage=this.usage),t}}class su extends Zt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ru extends Zt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends Zt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Yf=0;const sn=new ge,ja=new ke,Zi=new I,Ze=new Oi,ks=new Oi,De=new I;class Se extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tu(t)?ru:su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,i){return sn.makeTranslation(t,e,i),this.applyMatrix4(sn),this}scale(t,e,i){return sn.makeScale(t,e,i),this.applyMatrix4(sn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Ze.min,ks.min),Ze.expandByPoint(De),De.addVectors(Ze.max,ks.max),Ze.expandByPoint(De)):(Ze.expandByPoint(ks.min),Ze.expandByPoint(ks.max))}Ze.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),De.add(Zi)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;const c=new I,h=new I,u=new I,d=new Dt,f=new Dt,g=new Dt,_=new I,m=new I;function p(P,b,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(_),o[b].add(_),o[y].add(_),l[P].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,b=w.length;P<b;++P){const y=w[P],D=y.start,z=y.count;for(let G=D,q=D+z;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const S=new I,M=new I,L=new I,T=new I;function R(P){L.fromBufferAttribute(s,P),T.copy(L);const b=o[P];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),M.crossVectors(T,b);const D=M.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,D)}for(let P=0,b=w.length;P<b;++P){const y=w[P],D=y.start,z=y.count;for(let G=D,q=D+z;G<q;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lc=new ge,vi=new dr,wr=new ki,cc=new I,Tr=new I,Ar=new I,Cr=new I,Ka=new I,Rr=new I,hc=new I,Lr=new I;class Ee extends ke{constructor(t=new Se,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,t),a?Rr.addScaledVector(Ka,h):Rr.addScaledVector(Ka.sub(e),h))}e.add(Rr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(wr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(wr,cc)===null||vi.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(lc),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,L=S;M<L;M+=3){const T=o.getX(M),R=o.getX(M+1),P=o.getX(M+2);s=Pr(this,p,t,i,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Pr(this,a,t,i,c,h,u,w,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,L=S;M<L;M+=3){const T=M,R=M+1,P=M+2;s=Pr(this,p,t,i,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const w=m,S=m+1,M=m+2;s=Pr(this,a,t,i,c,h,u,w,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function jf(n,t,e,i,s,r,a,o){let l;if(t.side===Fe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:n}}function Pr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Tr),n.getVertexPosition(l,Ar),n.getVertexPosition(c,Cr);const h=jf(n,t,e,i,Tr,Ar,Cr,hc);if(h){const u=new I;an.getBarycoord(hc,Tr,Ar,Cr,u),s&&(h.uv=an.getInterpolatedAttribute(s,o,l,c,u,new Dt)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,l,c,u,new Dt)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};an.getNormal(Tr,Ar,Cr,d.normal),h.face=d,h.barycoord=u}return h}class fr extends Se{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function g(_,m,p,w,S,M,L,T,R,P,b){const y=M/R,D=L/P,z=M/2,G=L/2,q=T/2,nt=R+1,K=P+1;let Z=0,W=0;const st=new I;for(let Mt=0;Mt<K;Mt++){const ut=Mt*D-G;for(let zt=0;zt<nt;zt++){const te=zt*y-z;st[_]=te*w,st[m]=ut*S,st[p]=q,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(zt/R),u.push(1-Mt/P),Z+=1}}for(let Mt=0;Mt<P;Mt++)for(let ut=0;ut<R;ut++){const zt=d+ut+nt*Mt,te=d+ut+nt*(Mt+1),J=d+(ut+1)+nt*(Mt+1),at=d+(ut+1)+nt*Mt;l.push(zt,te,at),l.push(te,J,at),W+=6}o.addGroup(f,W,b),f+=W,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function We(n){const t={};for(let e=0;e<n.length;e++){const i=Ts(n[e]);for(const s in i)t[s]=i[s]}return t}function Kf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Zf={clone:Ts,merge:We};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ou extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new I,uc=new Dt,dc=new Dt;class rn extends ou{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,uc,dc),e.subVectors(dc,uc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class tp extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ji,Qi,t,e);s.layers=this.layers,this.add(s);const r=new rn(Ji,Qi,t,e);r.layers=this.layers,this.add(r);const a=new rn(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const o=new rn(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const l=new rn(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new rn(Ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class lu extends Oe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ep extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:hi});r.uniforms.tEquirect.value=e;const a=new Ee(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=on),new tp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Za=new I,np=new I,ip=new Wt;class ri{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Za.subVectors(i,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new ki,Dr=new I;class cu{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],w=s[13],S=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,m-f,M-p).normalize(),i[1].setComponents(l+r,d+c,m+f,M+p).normalize(),i[2].setComponents(l+a,d+h,m+g,M+w).normalize(),i[3].setComponents(l-a,d-h,m-g,M-w).normalize(),i[4].setComponents(l-o,d-u,m-_,M-S).normalize(),e===zn)i[5].setComponents(l+o,d+u,m+_,M+S).normalize();else if(e===ha)i[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sp(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ca extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*d-a;for(let S=0;S<c;S++){const M=S*u-r;g.push(M,-w,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const S=w+c*p,M=w+c*(p+1),L=w+1+c*(p+1),T=w+1+c*p;f.push(S,M,T),f.push(M,L,T)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.width,t.height,t.widthSegments,t.heightSegments)}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:_p,iridescence_fragment:vp,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:Ep,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Dp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:kp,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Zp,envmap_vertex:Gp,fog_vertex:Hp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:jp,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:vm,morphnormal_vertex:xm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:Em,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Im,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:km,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:$m,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:jm,tonemapping_fragment:Km,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:_g,meshbasic_vert:vg,meshbasic_frag:xg,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:bg,meshnormal_vert:Eg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Cg,meshphysical_frag:Rg,meshtoon_vert:Lg,meshtoon_frag:Pg,points_vert:Dg,points_frag:Ig,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:Og},gt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Sn={basic:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:We([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:We([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:We([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:We([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:We([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:We([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:We([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:We([gt.lights,gt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Sn.physical={uniforms:We([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ir={r:0,b:0,g:0},yi=new $n,kg=new ge;function Bg(n,t,e,i,s,r,a){const o=new Bt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const M=g(w);M===null?p(o,l):M&&M.isColor&&(p(M,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Ta)?(h===void 0&&(h=new Ee(new fr(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ts(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(S.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(yi)),h.material.toneMapped=ee.getTransfer(M.colorSpace)!==pe,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ee(new Ca(2,2),new Re({name:"BackgroundMaterial",uniforms:Ts(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ee.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,S){w.getRGB(Ir,au(n)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:_,addToRenderList:m}}function zg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(y,D,z,G,q){let nt=!1;const K=u(G,z,D);r!==K&&(r=K,c(r.object)),nt=f(y,G,z,q),nt&&g(y,G,z,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,M(y,D,z,G),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,D,z){const G=z.wireframe===!0;let q=i[y.id];q===void 0&&(q={},i[y.id]=q);let nt=q[D.id];nt===void 0&&(nt={},q[D.id]=nt);let K=nt[G];return K===void 0&&(K=d(l()),nt[G]=K),K}function d(y){const D=[],z=[],G=[];for(let q=0;q<e;q++)D[q]=0,z[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,D,z,G){const q=r.attributes,nt=D.attributes;let K=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){const Mt=q[W];let ut=nt[W];if(ut===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),Mt===void 0||Mt.attribute!==ut||ut&&Mt.data!==ut.data)return!0;K++}return r.attributesNum!==K||r.index!==G}function g(y,D,z,G){const q={},nt=D.attributes;let K=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){let Mt=nt[W];Mt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor));const ut={};ut.attribute=Mt,Mt&&Mt.data&&(ut.data=Mt.data),q[W]=ut,K++}r.attributes=q,r.attributesNum=K,r.index=G}function _(){const y=r.newAttributes;for(let D=0,z=y.length;D<z;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const z=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;z[y]=1,G[y]===0&&(n.enableVertexAttribArray(y),G[y]=1),q[y]!==D&&(n.vertexAttribDivisor(y,D),q[y]=D)}function w(){const y=r.newAttributes,D=r.enabledAttributes;for(let z=0,G=D.length;z<G;z++)D[z]!==y[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function S(y,D,z,G,q,nt,K){K===!0?n.vertexAttribIPointer(y,D,z,q,nt):n.vertexAttribPointer(y,D,z,G,q,nt)}function M(y,D,z,G){_();const q=G.attributes,nt=z.getAttributes(),K=D.defaultAttributeValues;for(const Z in nt){const W=nt[Z];if(W.location>=0){let st=q[Z];if(st===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const Mt=st.normalized,ut=st.itemSize,zt=t.get(st);if(zt===void 0)continue;const te=zt.buffer,J=zt.type,at=zt.bytesPerElement,yt=J===n.INT||J===n.UNSIGNED_INT||st.gpuType===ml;if(st.isInterleavedBufferAttribute){const dt=st.data,Lt=dt.stride,Ut=st.offset;if(dt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft,dt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ft=0;Ft<W.locationSize;Ft++)S(W.location+Ft,ut/W.locationSize,J,Mt,Lt*at,(Ut+ut/W.locationSize*Ft)*at,yt)}else{if(st.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt,st.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let dt=0;dt<W.locationSize;dt++)S(W.location+dt,ut/W.locationSize,J,Mt,ut*at,ut/W.locationSize*dt*at,yt)}}else if(K!==void 0){const Mt=K[Z];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(W.location,Mt);break;case 3:n.vertexAttrib3fv(W.location,Mt);break;case 4:n.vertexAttrib4fv(W.location,Mt);break;default:n.vertexAttrib1fv(W.location,Mt)}}}}w()}function L(){P();for(const y in i){const D=i[y];for(const z in D){const G=D[z];for(const q in G)h(G[q].object),delete G[q];delete D[z]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const D=i[y.id];for(const z in D){const G=D[z];for(const q in G)h(G[q].object),delete G[q];delete D[z]}delete i[y.id]}function R(y){for(const D in i){const z=i[D];if(z[y.id]===void 0)continue;const G=z[y.id];for(const q in G)h(G[q].object),delete G[q];delete z[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Gg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ln&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Tn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:L,maxSamples:T}}function Vg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ri,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:i,S=w*4;let M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let L=0;L!==S;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Wg(n){let t=new WeakMap;function e(a,o){return o===Eo?a.mapping=Ss:o===wo&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Eo||o===wo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ep(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Xg extends ou{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ps=4,fc=[.125,.215,.35,.446,.526,.582],wi=20,Ja=new Xg,pc=new Bt;let Qa=null,to=0,eo=0,no=!1;const bi=(1+Math.sqrt(5))/2,ts=1/bi,mc=[new I(-bi,ts,0),new I(bi,ts,0),new I(-ts,0,bi),new I(ts,0,bi),new I(0,bi,-ts),new I(0,bi,ts),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qa=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,to,eo),this._renderer.xr.enabled=no,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:ur,format:ln,colorSpace:Ls,depthBuffer:!1},s=_c(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=qg(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,i,s){const o=new rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pc),h.toneMapping=ui,h.autoClear=!1;const f=new wn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Ee(new fr,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(pc),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;Ur(s,w*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ja)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mc[(s-r-1)%mc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ee(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let w=0;for(let R=0;R<wi;++R){const P=R/_,b=Math.exp(-P*P/2);p.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const M=this._sizeLods[s],L=3*M*(s>S-ps?s-S+ps:0),T=4*(this._cubeSize-M);Ur(e,L,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Ja)}}function $g(n){const t=[],e=[],i=[];let s=n;const r=n-ps+1+fc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ps?l=fc[a-n+ps-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,P=T>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];w.set(b,_*g*T),S.set(d,m*g*T);const y=[T,T,T,T,T,T];M.set(y,p*g*T)}const L=new Se;L.setAttribute("position",new Zt(w,_)),L.setAttribute("uv",new Zt(S,m)),L.setAttribute("faceIndex",new Zt(M,p)),t.push(L),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _c(n,t,e){const i=new pi(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qg(n,t,e){const i=new Float32Array(wi),s=new I(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vc(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function xc(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function Yg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Eo||l===wo,h=l===Ss||l===bs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new gc(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new gc(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function jg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kg(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let S=0,M=w.length;S<M;S+=3){const L=w[S+0],T=w[S+1],R=w[S+2];d.push(L,T,T,R,R,L)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,M=w.length/3-1;S<M;S+=3){const L=S+0,T=S+1,R=S+2;d.push(L,T,T,R,R,L)}}else return;const m=new(tu(d)?ru:su)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qg(n,t,e){const i=new WeakMap,s=new we;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const T=new Float32Array(M*L*4*u),R=new nu(T,M,L,u);R.type=En,R.needsUpdate=!0;const P=S*4;for(let y=0;y<u;y++){const D=m[y],z=p[y],G=w[y],q=M*L*4*y;for(let nt=0;nt<D.count;nt++){const K=nt*P;f===!0&&(s.fromBufferAttribute(D,nt),T[q+K+0]=s.x,T[q+K+1]=s.y,T[q+K+2]=s.z,T[q+K+3]=0),g===!0&&(s.fromBufferAttribute(z,nt),T[q+K+4]=s.x,T[q+K+5]=s.y,T[q+K+6]=s.z,T[q+K+7]=0),_===!0&&(s.fromBufferAttribute(G,nt),T[q+K+8]=s.x,T[q+K+9]=s.y,T[q+K+10]=s.z,T[q+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Dt(M,L)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function t0(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class uu extends Oe{constructor(t,e,i,s,r,a,o,l,c,h=_s){if(h!==_s&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===_s&&(i=Di),i===void 0&&h===ws&&(i=Es),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const du=new Oe,yc=new uu(1,1),fu=new nu,pu=new Bf,mu=new lu,Mc=[],Sc=[],bc=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function Ps(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Mc[s];if(r===void 0&&(r=new Float32Array(s),Mc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ra(n,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function e0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function s0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function r0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,i))return;wc.set(i),n.uniformMatrix2fv(this.addr,!1,wc),Pe(e,i)}}function a0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,i))return;Ec.set(i),n.uniformMatrix3fv(this.addr,!1,Ec),Pe(e,i)}}function o0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,i))return;bc.set(i),n.uniformMatrix4fv(this.addr,!1,bc),Pe(e,i)}}function l0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function c0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function u0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function d0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function p0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function m0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function g0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yc.compareFunction=Qh,r=yc):r=du,e.setTexture2D(t||r,s)}function _0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pu,s)}function v0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mu,s)}function x0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fu,s)}function y0(n){switch(n){case 5126:return e0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}function M0(n,t){n.uniform1fv(this.addr,t)}function S0(n,t){const e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function b0(n,t){const e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function E0(n,t){const e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function w0(n,t){const e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function T0(n,t){const e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A0(n,t){const e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function C0(n,t){n.uniform1iv(this.addr,t)}function R0(n,t){n.uniform2iv(this.addr,t)}function L0(n,t){n.uniform3iv(this.addr,t)}function P0(n,t){n.uniform4iv(this.addr,t)}function D0(n,t){n.uniform1uiv(this.addr,t)}function I0(n,t){n.uniform2uiv(this.addr,t)}function U0(n,t){n.uniform3uiv(this.addr,t)}function N0(n,t){n.uniform4uiv(this.addr,t)}function F0(n,t,e){const i=this.cache,s=t.length,r=Ra(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||du,r[a])}function O0(n,t,e){const i=this.cache,s=t.length,r=Ra(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pu,r[a])}function k0(n,t,e){const i=this.cache,s=t.length,r=Ra(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mu,r[a])}function B0(n,t,e){const i=this.cache,s=t.length,r=Ra(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fu,r[a])}function z0(n){switch(n){case 5126:return M0;case 35664:return S0;case 35665:return b0;case 35666:return E0;case 35674:return w0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return L0;case 35669:case 35673:return P0;case 5125:return D0;case 36294:return I0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return B0}}class G0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}}class H0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}}class V0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const io=/(\w+)(\])?(\[|\.)?/g;function Tc(n,t){n.seq.push(t),n.map[t.id]=t}function W0(n,t,e){const i=n.name,s=i.length;for(io.lastIndex=0;;){const r=io.exec(i),a=io.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tc(e,c===void 0?new G0(o,n,t):new H0(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new V0(o),Tc(e,u)),e=u}}}class sa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);W0(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Ac(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const X0=37297;let $0=0;function q0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Cc=new Wt;function Y0(n){ee._getMatrix(Cc,ee.workingColorSpace,n);const t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+q0(n.getShaderSource(t),a)}else return s}function j0(n,t){const e=Y0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K0(n,t){let e;switch(t){case jd:e="Linear";break;case Kd:e="Reinhard";break;case Zd:e="Cineon";break;case Jd:e="ACESFilmic";break;case tf:e="AgX";break;case ef:e="Neutral";break;case Qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new I;function Z0(){ee.getLuminanceCoefficients(Nr);const n=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Q0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $s(n){return n!==""}function Lc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(n){return n.replace(e_,i_)}const n_=new Map;function i_(n,t){let e=qt[t];if(e===void 0){const i=n_.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(n){return n.replace(s_,r_)}function r_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function a_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function o_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function c_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case qd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function h_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=a_(e),c=o_(e),h=l_(e),u=c_(e),d=h_(e),f=J0(e),g=Q0(r),_=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?qt.tonemapping_pars_fragment:"",e.toneMapping!==ui?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),Z0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=tl(a),a=Lc(a,e),a=Pc(a,e),o=tl(o),o=Lc(o,e),o=Pc(o,e),a=Dc(a),o=Dc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+a,M=w+p+o,L=Ac(s,s.VERTEX_SHADER,S),T=Ac(s,s.FRAGMENT_SHADER,M);s.attachShader(_,L),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(L).trim(),q=s.getShaderInfoLog(T).trim();let nt=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(nt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,T);else{const Z=Rc(s,L,"vertex"),W=Rc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+Z+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||q==="")&&(K=!1);K&&(D.diagnostics={runnable:nt,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(L),s.deleteShader(T),P=new sa(s,_),b=t_(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,X0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let d_=0;class f_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new p_(t),e.set(t,i)),i}}class p_{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}}function m_(n,t,e,i,s,r,a){const o=new bl,l=new f_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,D,z,G){const q=z.fog,nt=G.geometry,K=b.isMeshStandardMaterial?z.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||K),W=Z&&Z.mapping===Ta?Z.image.height:null,st=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Mt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ut=Mt!==void 0?Mt.length:0;let zt=0;nt.morphAttributes.position!==void 0&&(zt=1),nt.morphAttributes.normal!==void 0&&(zt=2),nt.morphAttributes.color!==void 0&&(zt=3);let te,J,at,yt;if(st){const Q=Sn[st];te=Q.vertexShader,J=Q.fragmentShader}else te=b.vertexShader,J=b.fragmentShader,l.update(b),at=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const dt=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Ut=G.isInstancedMesh===!0,Ft=G.isBatchedMesh===!0,ae=!!b.map,Yt=!!b.matcap,oe=!!Z,N=!!b.aoMap,Ae=!!b.lightMap,Gt=!!b.bumpMap,Ot=!!b.normalMap,St=!!b.displacementMap,le=!!b.emissiveMap,O=!!b.metalnessMap,x=!!b.roughnessMap,v=b.anisotropy>0,C=b.clearcoat>0,F=b.dispersion>0,j=b.iridescence>0,H=b.sheen>0,rt=b.transmission>0,et=v&&!!b.anisotropyMap,ct=C&&!!b.clearcoatMap,Rt=C&&!!b.clearcoatNormalMap,it=C&&!!b.clearcoatRoughnessMap,ft=j&&!!b.iridescenceMap,Pt=j&&!!b.iridescenceThicknessMap,It=H&&!!b.sheenColorMap,vt=H&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Nt=!!b.specularColorMap,se=!!b.specularIntensityMap,U=rt&&!!b.transmissionMap,ht=rt&&!!b.thicknessMap,Y=!!b.gradientMap,tt=!!b.alphaMap,mt=b.alphaTest>0,pt=!!b.alphaHash,kt=!!b.extensions;let A=ui;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(A=n.toneMapping);const V={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:J,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&G._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&G.instanceColor!==null,instancingMorph:Ut&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ls,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:Yt,envMap:oe,envMapMode:oe&&Z.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Ae,bumpMap:Gt,normalMap:Ot,displacementMap:d&&St,emissiveMap:le,normalMapObjectSpace:Ot&&b.normalMapType===of,normalMapTangentSpace:Ot&&b.normalMapType===af,metalnessMap:O,roughnessMap:x,anisotropy:v,anisotropyMap:et,clearcoat:C,clearcoatMap:ct,clearcoatNormalMap:Rt,clearcoatRoughnessMap:it,dispersion:F,iridescence:j,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:H,sheenColorMap:It,sheenRoughnessMap:vt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:se,transmission:rt,transmissionMap:U,thicknessMap:ht,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Ri&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:pt,combine:b.combine,mapUv:ae&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:Ae&&_(b.lightMap.channel),bumpMapUv:Gt&&_(b.bumpMap.channel),normalMapUv:Ot&&_(b.normalMap.channel),displacementMapUv:St&&_(b.displacementMap.channel),emissiveMapUv:le&&_(b.emissiveMap.channel),metalnessMapUv:O&&_(b.metalnessMap.channel),roughnessMapUv:x&&_(b.roughnessMap.channel),anisotropyMapUv:et&&_(b.anisotropyMap.channel),clearcoatMapUv:ct&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Vt&&_(b.specularMap.channel),specularColorMapUv:Nt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ht&&_(b.thicknessMap.channel),alphaMapUv:tt&&_(b.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Ot||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!nt.attributes.uv&&(ae||tt),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:G.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:A,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:le&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===Fe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(w(y,b),S(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){const y=g[b.type];let D;if(y){const z=Sn[y];D=Zf.clone(z.uniforms)}else D=b.uniforms;return D}function L(b,y){let D;for(let z=0,G=h.length;z<G;z++){const q=h[z];if(q.cacheKey===y){D=q,++D.usedTimes;break}}return D===void 0&&(D=new u_(n,y,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function g_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||__),i.length>1&&i.sort(d||Uc),s.length>1&&s.sort(d||Uc)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function v_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Nc,n.set(i,[a])):s>=r.length?(a=new Nc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function x_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function y_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let M_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function b_(n){const t=new x_,e=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,S=0,M=0,L=0,T=0,R=0;c.sort(S_);for(let b=0,y=c.length;b<y;b++){const D=c[b],z=D.color,G=D.intensity,q=D.distance,nt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*G,u+=z.g*G,d+=z.b*G;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],G);R++}else if(D.isDirectionalLight){const K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=nt,i.directionalShadowMatrix[f]=D.shadow.matrix,w++}i.directional[f]=K,f++}else if(D.isSpotLight){const K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(z).multiplyScalar(G),K.distance=q,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[_]=K;const Z=D.shadow;if(D.map&&(i.spotLightMap[L]=D.map,L++,Z.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[_]=Z.matrix,D.castShadow){const W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=nt,M++}_++}else if(D.isRectAreaLight){const K=t.get(D);K.color.copy(z).multiplyScalar(G),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=K,m++}else if(D.isPointLight){const K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=K,g++}else if(D.isHemisphereLight){const K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(G),K.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[p]=K,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==L||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=L,P.numLightProbes=R,i.version=M_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Fc(n){const t=new b_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function E_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Fc(n),t.set(s,[o])):r>=a.length?(o=new Fc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class w_ extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class T_ extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function R_(n,t,e){let i=new cu;const s=new Dt,r=new Dt,a=new we,o=new w_({depthPacking:rf}),l=new T_,c={},h=e.maxTextureSize,u={[Xn]:Fe,[Fe]:Xn,[pn]:pn},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:A_,fragmentShader:C_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const G=p!==Un&&this.type===Un,q=p===Un&&this.type!==Un;for(let nt=0,K=T.length;nt<K;nt++){const Z=T[nt],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||G===!0||q===!0){const ut=this.type!==Un?{minFilter:tn,magFilter:tn}:{};W.map!==null&&W.map.dispose(),W.map=new pi(s.x,s.y,ut),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const Mt=W.getViewportCount();for(let ut=0;ut<Mt;ut++){const zt=W.getViewport(ut);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),z.viewport(a),W.updateMatrices(Z,ut),i=W.getFrustum(),M(R,P,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Un&&w(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,D)};function w(T,R){const P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,P,f,_,null)}function S(T,R,P,b){let y=null;const D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=y.uuid,G=R.uuid;let q=c[z];q===void 0&&(q={},c[z]=q);let nt=q[G];nt===void 0&&(nt=y.clone(),q[G]=nt,R.addEventListener("dispose",L)),y=nt}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Un?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=n.properties.get(y);z.light=P}return y}function M(T,R,P,b,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Un)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const G=t.update(T),q=T.material;if(Array.isArray(q)){const nt=G.groups;for(let K=0,Z=nt.length;K<Z;K++){const W=nt[K],st=q[W.materialIndex];if(st&&st.visible){const Mt=S(T,st,b,y);T.onBeforeShadow(n,T,R,P,G,Mt,W),n.renderBufferDirect(P,null,G,Mt,T,W),T.onAfterShadow(n,T,R,P,G,Mt,W)}}}else if(q.visible){const nt=S(T,q,b,y);T.onBeforeShadow(n,T,R,P,G,nt,null),n.renderBufferDirect(P,null,G,nt,T,null),T.onAfterShadow(n,T,R,P,G,nt,null)}}const z=T.children;for(let G=0,q=z.length;G<q;G++)M(z[G],R,P,b,y)}function L(T){T.target.removeEventListener("dispose",L);for(const P in c){const b=c[P],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const L_={[_o]:vo,[xo]:So,[yo]:bo,[Ms]:Mo,[vo]:_o,[So]:xo,[bo]:yo,[Mo]:Ms};function P_(n,t){function e(){let U=!1;const ht=new we;let Y=null;const tt=new we(0,0,0,0);return{setMask:function(mt){Y!==mt&&!U&&(n.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){U=mt},setClear:function(mt,pt,kt,A,V){V===!0&&(mt*=A,pt*=A,kt*=A),ht.set(mt,pt,kt,A),tt.equals(ht)===!1&&(n.clearColor(mt,pt,kt,A),tt.copy(ht))},reset:function(){U=!1,Y=null,tt.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,Y=null,tt=null,mt=null;return{setReversed:function(pt){if(ht!==pt){const kt=t.get("EXT_clip_control");ht?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const A=mt;mt=null,this.setClear(A)}ht=pt},getReversed:function(){return ht},setTest:function(pt){pt?dt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(pt){Y!==pt&&!U&&(n.depthMask(pt),Y=pt)},setFunc:function(pt){if(ht&&(pt=L_[pt]),tt!==pt){switch(pt){case _o:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case xo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){mt!==pt&&(ht&&(pt=1-pt),n.clearDepth(pt),mt=pt)},reset:function(){U=!1,Y=null,tt=null,mt=null,ht=!1}}}function s(){let U=!1,ht=null,Y=null,tt=null,mt=null,pt=null,kt=null,A=null,V=null;return{setTest:function(Q){U||(Q?dt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(Q){ht!==Q&&!U&&(n.stencilMask(Q),ht=Q)},setFunc:function(Q,_t,bt){(Y!==Q||tt!==_t||mt!==bt)&&(n.stencilFunc(Q,_t,bt),Y=Q,tt=_t,mt=bt)},setOp:function(Q,_t,bt){(pt!==Q||kt!==_t||A!==bt)&&(n.stencilOp(Q,_t,bt),pt=Q,kt=_t,A=bt)},setLocked:function(Q){U=Q},setClear:function(Q){V!==Q&&(n.clearStencil(Q),V=Q)},reset:function(){U=!1,ht=null,Y=null,tt=null,mt=null,pt=null,kt=null,A=null,V=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,M=null,L=null,T=null,R=new Bt(0,0,0),P=0,b=!1,y=null,D=null,z=null,G=null,q=null;const nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),K=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),K=Z>=2);let st=null,Mt={};const ut=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),te=new we().fromArray(ut),J=new we().fromArray(zt);function at(U,ht,Y,tt){const mt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(U,pt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Y;kt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(ht+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return pt}const yt={};yt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(n.DEPTH_TEST),a.setFunc(Ms),Gt(!1),Ot(Gl),dt(n.CULL_FACE),N(hi);function dt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ut(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ft(U,ht){let Y=f,tt=!1;if(U){Y=d.get(ht),Y===void 0&&(Y=[],d.set(ht,Y));const mt=U.textures;if(Y.length!==mt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,kt=mt.length;pt<kt;pt++)Y[pt]=n.COLOR_ATTACHMENT0+pt;Y.length=mt.length,tt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Y)}function ae(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Yt={[Ei]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};Yt[Dd]=n.MIN,Yt[Id]=n.MAX;const oe={[Ud]:n.ZERO,[Nd]:n.ONE,[Fd]:n.SRC_COLOR,[mo]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[zd]:n.DST_COLOR,[kd]:n.DST_ALPHA,[Od]:n.ONE_MINUS_SRC_COLOR,[go]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[Bd]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Wd]:n.ONE_MINUS_CONSTANT_COLOR,[Xd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function N(U,ht,Y,tt,mt,pt,kt,A,V,Q){if(U===hi){_===!0&&(Lt(n.BLEND),_=!1);return}if(_===!1&&(dt(n.BLEND),_=!0),U!==Rd){if(U!==m||Q!==b){if((p!==Ei||M!==Ei)&&(n.blendEquation(n.FUNC_ADD),p=Ei,M=Ei),Q)switch(U){case Ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Je:n.blendFunc(n.ONE,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Je:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,L=null,T=null,R.set(0,0,0),P=0,m=U,b=Q}return}mt=mt||ht,pt=pt||Y,kt=kt||tt,(ht!==p||mt!==M)&&(n.blendEquationSeparate(Yt[ht],Yt[mt]),p=ht,M=mt),(Y!==w||tt!==S||pt!==L||kt!==T)&&(n.blendFuncSeparate(oe[Y],oe[tt],oe[pt],oe[kt]),w=Y,S=tt,L=pt,T=kt),(A.equals(R)===!1||V!==P)&&(n.blendColor(A.r,A.g,A.b,V),R.copy(A),P=V),m=U,b=!1}function Ae(U,ht){U.side===pn?Lt(n.CULL_FACE):dt(n.CULL_FACE);let Y=U.side===Fe;ht&&(Y=!Y),Gt(Y),U.blending===Ri&&U.transparent===!1?N(hi):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Ot(U){U!==Td?(dt(n.CULL_FACE),U!==D&&(U===Gl?n.cullFace(n.BACK):U===Ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),D=U}function St(U){U!==z&&(K&&n.lineWidth(U),z=U)}function le(U,ht,Y){U?(dt(n.POLYGON_OFFSET_FILL),(G!==ht||q!==Y)&&(n.polygonOffset(ht,Y),G=ht,q=Y)):Lt(n.POLYGON_OFFSET_FILL)}function O(U){U?dt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function x(U){U===void 0&&(U=n.TEXTURE0+nt-1),st!==U&&(n.activeTexture(U),st=U)}function v(U,ht,Y){Y===void 0&&(st===null?Y=n.TEXTURE0+nt-1:Y=st);let tt=Mt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},Mt[Y]=tt),(tt.type!==U||tt.texture!==ht)&&(st!==Y&&(n.activeTexture(Y),st=Y),n.bindTexture(U,ht||yt[U]),tt.type=U,tt.texture=ht)}function C(){const U=Mt[st];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function F(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){te.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function vt(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Vt(U,ht){let Y=c.get(ht);Y===void 0&&(Y=new WeakMap,c.set(ht,Y));let tt=Y.get(U);tt===void 0&&(tt=n.getUniformBlockIndex(ht,U.name),Y.set(U,tt))}function Nt(U,ht){const tt=c.get(ht).get(U);l.get(ht)!==tt&&(n.uniformBlockBinding(ht,tt,U.__bindingPointIndex),l.set(ht,tt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,Mt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,S=null,M=null,L=null,T=null,R=new Bt(0,0,0),P=0,b=!1,y=null,D=null,z=null,G=null,q=null,te.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Lt,bindFramebuffer:Ut,drawBuffers:Ft,useProgram:ae,setBlending:N,setMaterial:Ae,setFlipSided:Gt,setCullFace:Ot,setLineWidth:St,setPolygonOffset:le,setScissorTest:O,activeTexture:x,bindTexture:v,unbindTexture:C,compressedTexImage2D:F,compressedTexImage3D:j,texImage2D:ft,texImage3D:Pt,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:Rt,texStorage3D:it,texSubImage2D:H,texSubImage3D:rt,compressedTexSubImage2D:et,compressedTexSubImage3D:ct,scissor:It,viewport:vt,reset:se}}function Oc(n,t,e,i){const s=D_(i);switch(e){case qh:return n*t;case jh:return n*t;case Kh:return n*t*2;case vl:return n*t/s.components*s.byteLength;case xl:return n*t/s.components*s.byteLength;case Zh:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case Yh:return n*t*3/s.components*s.byteLength;case ln:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case Qr:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Co:case Lo:return Math.max(n,16)*Math.max(t,8)/4;case Ao:case Ro:return Math.max(n,8)*Math.max(t,8)/2;case Po:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ia:case Yo:case jo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jh:case Ko:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zo:case Jo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D_(n){switch(n){case Tn:case Wh:return{byteLength:1,components:1};case rr:case Xh:case ur:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case Di:case ml:case En:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function I_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return f?new OffscreenCanvas(x,v):or("canvas")}function _(x,v,C){let F=1;const j=O(x);if((j.width>C||j.height>C)&&(F=C/Math.max(j.width,j.height)),F<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const H=Math.floor(F*j.width),rt=Math.floor(F*j.height);u===void 0&&(u=g(H,rt));const et=v?g(H,rt):u;return et.width=H,et.height=rt,et.getContext("2d").drawImage(x,0,0,H,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+H+"x"+rt+")."),et}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),x;return x}function m(x){return x.generateMipmaps}function p(x){n.generateMipmap(x)}function w(x){return x.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?n.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(x,v,C,F,j=!1){if(x!==null){if(n[x]!==void 0)return n[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let H=v;if(v===n.RED&&(C===n.FLOAT&&(H=n.R32F),C===n.HALF_FLOAT&&(H=n.R16F),C===n.UNSIGNED_BYTE&&(H=n.R8)),v===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(H=n.R8UI),C===n.UNSIGNED_SHORT&&(H=n.R16UI),C===n.UNSIGNED_INT&&(H=n.R32UI),C===n.BYTE&&(H=n.R8I),C===n.SHORT&&(H=n.R16I),C===n.INT&&(H=n.R32I)),v===n.RG&&(C===n.FLOAT&&(H=n.RG32F),C===n.HALF_FLOAT&&(H=n.RG16F),C===n.UNSIGNED_BYTE&&(H=n.RG8)),v===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(H=n.RG8UI),C===n.UNSIGNED_SHORT&&(H=n.RG16UI),C===n.UNSIGNED_INT&&(H=n.RG32UI),C===n.BYTE&&(H=n.RG8I),C===n.SHORT&&(H=n.RG16I),C===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(H=n.RGB8UI),C===n.UNSIGNED_SHORT&&(H=n.RGB16UI),C===n.UNSIGNED_INT&&(H=n.RGB32UI),C===n.BYTE&&(H=n.RGB8I),C===n.SHORT&&(H=n.RGB16I),C===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),C===n.UNSIGNED_INT&&(H=n.RGBA32UI),C===n.BYTE&&(H=n.RGBA8I),C===n.SHORT&&(H=n.RGBA16I),C===n.INT&&(H=n.RGBA32I)),v===n.RGB&&C===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),v===n.RGBA){const rt=j?Aa:ee.getTransfer(F);C===n.FLOAT&&(H=n.RGBA32F),C===n.HALF_FLOAT&&(H=n.RGBA16F),C===n.UNSIGNED_BYTE&&(H=rt===pe?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function M(x,v){let C;return x?v===null||v===Di||v===Es?C=n.DEPTH24_STENCIL8:v===En?C=n.DEPTH32F_STENCIL8:v===rr&&(C=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Di||v===Es?C=n.DEPTH_COMPONENT24:v===En?C=n.DEPTH_COMPONENT32F:v===rr&&(C=n.DEPTH_COMPONENT16),C}function L(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==tn&&x.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function T(x){const v=x.target;v.removeEventListener("dispose",T),P(v),v.isVideoTexture&&h.delete(v)}function R(x){const v=x.target;v.removeEventListener("dispose",R),y(v)}function P(x){const v=i.get(x);if(v.__webglInit===void 0)return;const C=x.source,F=d.get(C);if(F){const j=F[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(x),Object.keys(F).length===0&&d.delete(C)}i.remove(x)}function b(x){const v=i.get(x);n.deleteTexture(v.__webglTexture);const C=x.source,F=d.get(C);delete F[v.__cacheKey],a.memory.textures--}function y(x){const v=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let j=0;j<v.__webglFramebuffer[F].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[F][j]);else n.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)n.deleteFramebuffer(v.__webglFramebuffer[F]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const C=x.textures;for(let F=0,j=C.length;F<j;F++){const H=i.get(C[F]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(C[F])}i.remove(x)}let D=0;function z(){D=0}function G(){const x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function q(x){const v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function nt(x,v){const C=i.get(x);if(x.isVideoTexture&&St(x),x.isRenderTargetTexture===!1&&x.version>0&&C.__version!==x.version){const F=x.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(C,x,v);return}}e.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+v)}function K(x,v){const C=i.get(x);if(x.version>0&&C.__version!==x.version){J(C,x,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+v)}function Z(x,v){const C=i.get(x);if(x.version>0&&C.__version!==x.version){J(C,x,v);return}e.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+v)}function W(x,v){const C=i.get(x);if(x.version>0&&C.__version!==x.version){at(C,x,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+v)}const st={[sr]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},Mt={[tn]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[mr]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Pa]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ut={[lf]:n.NEVER,[pf]:n.ALWAYS,[cf]:n.LESS,[Qh]:n.LEQUAL,[hf]:n.EQUAL,[ff]:n.GEQUAL,[uf]:n.GREATER,[df]:n.NOTEQUAL};function zt(x,v){if(v.type===En&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===on||v.magFilter===Pa||v.magFilter===mr||v.magFilter===Ti||v.minFilter===on||v.minFilter===Pa||v.minFilter===mr||v.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(x,n.TEXTURE_WRAP_S,st[v.wrapS]),n.texParameteri(x,n.TEXTURE_WRAP_T,st[v.wrapT]),(x===n.TEXTURE_3D||x===n.TEXTURE_2D_ARRAY)&&n.texParameteri(x,n.TEXTURE_WRAP_R,st[v.wrapR]),n.texParameteri(x,n.TEXTURE_MAG_FILTER,Mt[v.magFilter]),n.texParameteri(x,n.TEXTURE_MIN_FILTER,Mt[v.minFilter]),v.compareFunction&&(n.texParameteri(x,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(x,n.TEXTURE_COMPARE_FUNC,ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==mr&&v.minFilter!==Ti||v.type===En&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const C=t.get("EXT_texture_filter_anisotropic");n.texParameterf(x,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function te(x,v){let C=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",T));const F=v.source;let j=d.get(F);j===void 0&&(j={},d.set(F,j));const H=q(v);if(H!==x.__cacheKey){j[H]===void 0&&(j[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,C=!0),j[H].usedTimes++;const rt=j[x.__cacheKey];rt!==void 0&&(j[x.__cacheKey].usedTimes--,rt.usedTimes===0&&b(v)),x.__cacheKey=H,x.__webglTexture=j[H].texture}return C}function J(x,v,C){let F=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=n.TEXTURE_3D);const j=te(x,v),H=v.source;e.bindTexture(F,x.__webglTexture,n.TEXTURE0+C);const rt=i.get(H);if(H.version!==rt.__version||j===!0){e.activeTexture(n.TEXTURE0+C);const et=ee.getPrimaries(ee.workingColorSpace),ct=v.colorSpace===ai?null:ee.getPrimaries(v.colorSpace),Rt=v.colorSpace===ai||et===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let it=_(v.image,!1,s.maxTextureSize);it=le(v,it);const ft=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type);let It=S(v.internalFormat,ft,Pt,v.colorSpace,v.isVideoTexture);zt(F,v);let vt;const Vt=v.mipmaps,Nt=v.isVideoTexture!==!0,se=rt.__version===void 0||j===!0,U=H.dataReady,ht=L(v,it);if(v.isDepthTexture)It=M(v.format===ws,v.type),se&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,It,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,It,it.width,it.height,0,ft,Pt,null));else if(v.isDataTexture)if(Vt.length>0){Nt&&se&&e.texStorage2D(n.TEXTURE_2D,ht,It,Vt[0].width,Vt[0].height);for(let Y=0,tt=Vt.length;Y<tt;Y++)vt=Vt[Y],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,ft,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,Y,It,vt.width,vt.height,0,ft,Pt,vt.data);v.generateMipmaps=!1}else Nt?(se&&e.texStorage2D(n.TEXTURE_2D,ht,It,it.width,it.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,ft,Pt,it.data)):e.texImage2D(n.TEXTURE_2D,0,It,it.width,it.height,0,ft,Pt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Nt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,It,Vt[0].width,Vt[0].height,it.depth);for(let Y=0,tt=Vt.length;Y<tt;Y++)if(vt=Vt[Y],v.format!==ln)if(ft!==null)if(Nt){if(U)if(v.layerUpdates.size>0){const mt=Oc(vt.width,vt.height,v.format,v.type);for(const pt of v.layerUpdates){const kt=vt.data.subarray(pt*mt/vt.data.BYTES_PER_ELEMENT,(pt+1)*mt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,pt,vt.width,vt.height,1,ft,kt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,it.depth,ft,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,It,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,it.depth,ft,Pt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,It,vt.width,vt.height,it.depth,0,ft,Pt,vt.data)}else{Nt&&se&&e.texStorage2D(n.TEXTURE_2D,ht,It,Vt[0].width,Vt[0].height);for(let Y=0,tt=Vt.length;Y<tt;Y++)vt=Vt[Y],v.format!==ln?ft!==null?Nt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,ft,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,It,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,ft,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,Y,It,vt.width,vt.height,0,ft,Pt,vt.data)}else if(v.isDataArrayTexture)if(Nt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,It,it.width,it.height,it.depth),U)if(v.layerUpdates.size>0){const Y=Oc(it.width,it.height,v.format,v.type);for(const tt of v.layerUpdates){const mt=it.data.subarray(tt*Y/it.data.BYTES_PER_ELEMENT,(tt+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,ft,Pt,mt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(v.isData3DTexture)Nt?(se&&e.texStorage3D(n.TEXTURE_3D,ht,It,it.width,it.height,it.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,It,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(v.isFramebufferTexture){if(se)if(Nt)e.texStorage2D(n.TEXTURE_2D,ht,It,it.width,it.height);else{let Y=it.width,tt=it.height;for(let mt=0;mt<ht;mt++)e.texImage2D(n.TEXTURE_2D,mt,It,Y,tt,0,ft,Pt,null),Y>>=1,tt>>=1}}else if(Vt.length>0){if(Nt&&se){const Y=O(Vt[0]);e.texStorage2D(n.TEXTURE_2D,ht,It,Y.width,Y.height)}for(let Y=0,tt=Vt.length;Y<tt;Y++)vt=Vt[Y],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ft,Pt,vt):e.texImage2D(n.TEXTURE_2D,Y,It,ft,Pt,vt);v.generateMipmaps=!1}else if(Nt){if(se){const Y=O(it);e.texStorage2D(n.TEXTURE_2D,ht,It,Y.width,Y.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,It,ft,Pt,it);m(v)&&p(F),rt.__version=H.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function at(x,v,C){if(v.image.length!==6)return;const F=te(x,v),j=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,x.__webglTexture,n.TEXTURE0+C);const H=i.get(j);if(j.version!==H.__version||F===!0){e.activeTexture(n.TEXTURE0+C);const rt=ee.getPrimaries(ee.workingColorSpace),et=v.colorSpace===ai?null:ee.getPrimaries(v.colorSpace),ct=v.colorSpace===ai||rt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Rt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let tt=0;tt<6;tt++)!Rt&&!it?ft[tt]=_(v.image[tt],!0,s.maxCubemapSize):ft[tt]=it?v.image[tt].image:v.image[tt],ft[tt]=le(v,ft[tt]);const Pt=ft[0],It=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),Vt=S(v.internalFormat,It,vt,v.colorSpace),Nt=v.isVideoTexture!==!0,se=H.__version===void 0||F===!0,U=j.dataReady;let ht=L(v,Pt);zt(n.TEXTURE_CUBE_MAP,v);let Y;if(Rt){Nt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Vt,Pt.width,Pt.height);for(let tt=0;tt<6;tt++){Y=ft[tt].mipmaps;for(let mt=0;mt<Y.length;mt++){const pt=Y[mt];v.format!==ln?It!==null?Nt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,pt.width,pt.height,It,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Vt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,pt.width,pt.height,It,vt,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Vt,pt.width,pt.height,0,It,vt,pt.data)}}}else{if(Y=v.mipmaps,Nt&&se){Y.length>0&&ht++;const tt=O(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Vt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Nt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ft[tt].width,ft[tt].height,It,vt,ft[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,ft[tt].width,ft[tt].height,0,It,vt,ft[tt].data);for(let mt=0;mt<Y.length;mt++){const kt=Y[mt].image[tt].image;Nt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,kt.width,kt.height,It,vt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Vt,kt.width,kt.height,0,It,vt,kt.data)}}else{Nt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It,vt,ft[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,It,vt,ft[tt]);for(let mt=0;mt<Y.length;mt++){const pt=Y[mt];Nt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,It,vt,pt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Vt,It,vt,pt.image[tt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),H.__version=j.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function yt(x,v,C,F,j,H){const rt=r.convert(C.format,C.colorSpace),et=r.convert(C.type),ct=S(C.internalFormat,rt,et,C.colorSpace),Rt=i.get(v),it=i.get(C);if(it.__renderTarget=v,!Rt.__hasExternalTextures){const ft=Math.max(1,v.width>>H),Pt=Math.max(1,v.height>>H);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,H,ct,ft,Pt,v.depth,0,rt,et,null):e.texImage2D(j,H,ct,ft,Pt,0,rt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,x),Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,j,it.__webglTexture,0,Gt(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,j,it.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(x,v,C){if(n.bindRenderbuffer(n.RENDERBUFFER,x),v.depthBuffer){const F=v.depthTexture,j=F&&F.isDepthTexture?F.type:null,H=M(v.stencilBuffer,j),rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=Gt(v);Ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,H,v.width,v.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,x)}else{const F=v.textures;for(let j=0;j<F.length;j++){const H=F[j],rt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),ct=S(H.internalFormat,rt,et,H.colorSpace),Rt=Gt(v);C&&Ot(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ct,v.width,v.height):Ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,ct,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ct,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=i.get(v.depthTexture);F.__renderTarget=v,(!F.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),nt(v.depthTexture,0);const j=F.__webglTexture,H=Gt(v);if(v.depthTexture.format===_s)Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(v.depthTexture.format===ws)Ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ut(x){const v=i.get(x),C=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){const F=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",j)};F.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=F}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");Lt(v.__webglFramebuffer,x)}else if(C){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=n.createRenderbuffer(),dt(v.__webglDepthbuffer[F],x,!1);else{const j=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,H)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),dt(v.__webglDepthbuffer,x,!1);else{const F=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(x,v,C){const F=i.get(x);v!==void 0&&yt(F.__webglFramebuffer,x,x.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Ut(x)}function ae(x){const v=x.texture,C=i.get(x),F=i.get(v);x.addEventListener("dispose",R);const j=x.textures,H=x.isWebGLCubeRenderTarget===!0,rt=j.length>1;if(rt||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=v.version,a.memory.textures++),H){C.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0){C.__webglFramebuffer[et]=[];for(let ct=0;ct<v.mipmaps.length;ct++)C.__webglFramebuffer[et][ct]=n.createFramebuffer()}else C.__webglFramebuffer[et]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){C.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)C.__webglFramebuffer[et]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(rt)for(let et=0,ct=j.length;et<ct;et++){const Rt=i.get(j[et]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(x.samples>0&&Ot(x)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let et=0;et<j.length;et++){const ct=j[et];C.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[et]);const Rt=r.convert(ct.format,ct.colorSpace),it=r.convert(ct.type),ft=S(ct.internalFormat,Rt,it,ct.colorSpace,x.isXRRenderTarget===!0),Pt=Gt(x);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,ft,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,C.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),x.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(C.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),zt(n.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)yt(C.__webglFramebuffer[et][ct],x,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,ct);else yt(C.__webglFramebuffer[et],x,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let et=0,ct=j.length;et<ct;et++){const Rt=j[et],it=i.get(Rt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),zt(n.TEXTURE_2D,Rt),yt(C.__webglFramebuffer,x,Rt,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,0),m(Rt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(et=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,F.__webglTexture),zt(et,v),v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)yt(C.__webglFramebuffer[ct],x,v,n.COLOR_ATTACHMENT0,et,ct);else yt(C.__webglFramebuffer,x,v,n.COLOR_ATTACHMENT0,et,0);m(v)&&p(et),e.unbindTexture()}x.depthBuffer&&Ut(x)}function Yt(x){const v=x.textures;for(let C=0,F=v.length;C<F;C++){const j=v[C];if(m(j)){const H=w(x),rt=i.get(j).__webglTexture;e.bindTexture(H,rt),p(H),e.unbindTexture()}}}const oe=[],N=[];function Ae(x){if(x.samples>0){if(Ot(x)===!1){const v=x.textures,C=x.width,F=x.height;let j=n.COLOR_BUFFER_BIT;const H=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(x),et=v.length>1;if(et)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);const Rt=i.get(v[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,C,F,0,0,C,F,j,n.NEAREST),l===!0&&(oe.length=0,N.length=0,oe.push(n.COLOR_ATTACHMENT0+ct),x.depthBuffer&&x.resolveDepthBuffer===!1&&(oe.push(H),N.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ct]);const Rt=i.get(v[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){const v=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Gt(x){return Math.min(s.maxSamples,x.samples)}function Ot(x){const v=i.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(x){const v=a.render.frame;h.get(x)!==v&&(h.set(x,v),x.update())}function le(x,v){const C=x.colorSpace,F=x.format,j=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||C!==Ls&&C!==ai&&(ee.getTransfer(C)===pe?(F!==ln||j!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),v}function O(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=nt,this.setTexture2DArray=K,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Ft,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ot}function U_(n,t){function e(i,s=ai){let r;const a=ee.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===qh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===ln)return n.RGBA;if(i===jh)return n.LUMINANCE;if(i===Kh)return n.LUMINANCE_ALPHA;if(i===_s)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===vl)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===Zh)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Qr||i===ta||i===ea||i===na)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ao||i===Co||i===Ro||i===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Do||i===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Po||i===Do)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uo||i===No||i===Fo||i===Oo||i===ko||i===Bo||i===zo||i===Go||i===Ho||i===Vo||i===Wo||i===Xo||i===$o||i===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===Yo||i===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jh||i===Ko||i===Zo||i===Jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class N_ extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ai extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const F_={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class B_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Oe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Re({vertexShader:O_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z_ extends Fi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new B_,m=e.getContextAttributes();let p=null,w=null;const S=[],M=[],L=new Dt;let T=null;const R=new rn;R.viewport=new we;const P=new rn;P.viewport=new we;const b=[R,P],y=new N_;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=S[J];return at===void 0&&(at=new so,S[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=S[J];return at===void 0&&(at=new so,S[J]=at),at.getGripSpace()},this.getHand=function(J){let at=S[J];return at===void 0&&(at=new so,S[J]=at),at.getHandSpace()};function G(J){const at=M.indexOf(J.inputSource);if(at===-1)return;const yt=S[at];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",nt);for(let J=0;J<S.length;J++){const at=M[J];at!==null&&(M[J]=null,S[J].disconnect(at))}D=null,z=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",nt),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new pi(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,yt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ws:_s,yt=m.stencil?Es:Di);const Lt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new pi(d.textureWidth,d.textureHeight,{format:ln,type:Tn,depthTexture:new uu(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function nt(J){for(let at=0;at<J.removed.length;at++){const yt=J.removed[at],dt=M.indexOf(yt);dt>=0&&(M[dt]=null,S[dt].disconnect(yt))}for(let at=0;at<J.added.length;at++){const yt=J.added[at];let dt=M.indexOf(yt);if(dt===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=M.length){M.push(yt),dt=Ut;break}else if(M[Ut]===null){M[Ut]=yt,dt=Ut;break}if(dt===-1)break}const Lt=S[dt];Lt&&Lt.connect(yt)}}const K=new I,Z=new I;function W(J,at,yt){K.setFromMatrixPosition(at.matrixWorld),Z.setFromMatrixPosition(yt.matrixWorld);const dt=K.distanceTo(Z),Lt=at.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,Ft=Lt[14]/(Lt[10]-1),ae=Lt[14]/(Lt[10]+1),Yt=(Lt[9]+1)/Lt[5],oe=(Lt[9]-1)/Lt[5],N=(Lt[8]-1)/Lt[0],Ae=(Ut[8]+1)/Ut[0],Gt=Ft*N,Ot=Ft*Ae,St=dt/(-N+Ae),le=St*-N;if(at.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(le),J.translateZ(St),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Lt[10]===-1)J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const O=Ft+St,x=ae+St,v=Gt-le,C=Ot+(dt-le),F=Yt*ae/x*O,j=oe*ae/x*O;J.projectionMatrix.makePerspective(v,C,F,j,O,x),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function st(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,yt=J.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=P.near=R.near=at,y.far=P.far=R.far=yt,(D!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,z=y.far),R.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;const dt=J.parent,Lt=y.cameras;st(y,dt);for(let Ut=0;Ut<Lt.length;Ut++)st(Lt[Ut],dt);Lt.length===2?W(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),Mt(J,y,dt)};function Mt(J,at,yt){yt===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ut=null;function zt(J,at){if(h=at.getViewerPose(c||a),g=at,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let dt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Ut=0;Ut<yt.length;Ut++){const Ft=yt[Ut];let ae=null;if(f!==null)ae=f.getViewport(Ft);else{const oe=u.getViewSubImage(d,Ft);ae=oe.viewport,Ut===0&&(t.setRenderTargetTextures(w,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(w))}let Yt=b[Ut];Yt===void 0&&(Yt=new rn,Yt.layers.enable(Ut),Yt.viewport=new we,b[Ut]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ae.x,ae.y,ae.width,ae.height),Ut===0&&(y.matrix.copy(Yt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(Yt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let yt=0;yt<S.length;yt++){const dt=M[yt],Lt=S[yt];dt!==null&&Lt!==void 0&&Lt.update(dt,at,c||a)}ut&&ut(J,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}const te=new hu;te.setAnimationLoop(zt),this.setAnimationLoop=function(J){ut=J},this.dispose=function(){}}}const Mi=new $n,G_=new ge;function H_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,au(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,M=w.envMapRotation;S&&(m.envMap.value=S,Mi.copy(M),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Mi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const M=S.program;i.uniformBlockBinding(w,M)}function c(w,S){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const L=S.program;i.updateUBOMapping(w,L);const T=t.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function h(w){const S=u();w.__bindingPointIndex=S;const M=n.createBuffer(),L=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=s[w.id],M=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,R=M.length;T<R;T++){const P=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,y=P.length;b<y;b++){const D=P[b];if(f(D,T,b,L)===!0){const z=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let nt=0;nt<G.length;nt++){const K=G[nt],Z=_(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,z+q,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,q),q+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,S,M,L){const T=w.value,R=S+"_"+M;if(L[R]===void 0)return typeof T=="number"||typeof T=="boolean"?L[R]=T:L[R]=T.clone(),!0;{const P=L[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(w){const S=w.uniforms;let M=0;const L=16;for(let R=0,P=S.length;R<P;R++){const b=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,D=b.length;y<D;y++){const z=b[y],G=Array.isArray(z.value)?z.value:[z.value];for(let q=0,nt=G.length;q<nt;q++){const K=G[q],Z=_(K),W=M%L,st=W%Z.boundary,Mt=W+st;M+=st,Mt!==0&&L-Mt<Z.storage&&(M+=L-Mt),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=Z.storage}}}const T=M%L;return T>0&&(M+=L-T),w.__size=M,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class W_{constructor(t={}){const{canvas:e=Pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=ui,this.toneMappingExposure=1;const M=this;let L=!1,T=0,R=0,P=null,b=-1,y=null;const D=new we,z=new we;let G=null;const q=new Bt(0);let nt=0,K=e.width,Z=e.height,W=1,st=null,Mt=null;const ut=new we(0,0,K,Z),zt=new we(0,0,K,Z);let te=!1;const J=new cu;let at=!1,yt=!1;const dt=new ge,Lt=new ge,Ut=new I,Ft=new we,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function oe(){return P===null?W:1}let N=i;function Ae(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pl}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){const k="webgl2";if(N=Ae(k,E),N===null)throw Ae(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Gt,Ot,St,le,O,x,v,C,F,j,H,rt,et,ct,Rt,it,ft,Pt,It,vt,Vt,Nt,se,U;function ht(){Gt=new jg(N),Gt.init(),Nt=new U_(N,Gt),Ot=new Hg(N,Gt,t,Nt),St=new P_(N,Gt),Ot.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),le=new Jg(N),O=new g_,x=new I_(N,Gt,St,O,Ot,Nt,le),v=new Wg(M),C=new Yg(M),F=new sp(N),se=new zg(N,F),j=new Kg(N,F,le,se),H=new t0(N,j,F,le),It=new Qg(N,Ot,x),it=new Vg(O),rt=new m_(M,v,C,Gt,Ot,se,it),et=new H_(M,O),ct=new v_,Rt=new E_(Gt),Pt=new Bg(M,v,C,St,H,f,l),ft=new R_(M,H,Ot),U=new V_(N,le,Ot,St),vt=new Gg(N,Gt,le),Vt=new Zg(N,Gt,le),le.programs=rt.programs,M.capabilities=Ot,M.extensions=Gt,M.properties=O,M.renderLists=ct,M.shadowMap=ft,M.state=St,M.info=le}ht();const Y=new z_(M,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(K,Z,!1))},this.getSize=function(E){return E.set(K,Z)},this.setSize=function(E,k,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,Z=k,e.width=Math.floor(E*W),e.height=Math.floor(k*W),X===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(K*W,Z*W).floor()},this.setDrawingBufferSize=function(E,k,X){K=E,Z=k,W=X,e.width=Math.floor(E*X),e.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,k,X,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,k,X,$),St.viewport(D.copy(ut).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,k,X,$){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,k,X,$),St.scissor(z.copy(zt).multiplyScalar(W).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){St.setScissorTest(te=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(E=!0,k=!0,X=!0){let $=0;if(E){let B=!1;if(P!==null){const lt=P.texture.format;B=lt===Ml||lt===yl||lt===xl}if(B){const lt=P.texture.type,xt=lt===Tn||lt===Di||lt===rr||lt===Es||lt===gl||lt===_l,Et=Pt.getClearColor(),wt=Pt.getClearAlpha(),Ht=Et.r,$t=Et.g,Tt=Et.b;xt?(g[0]=Ht,g[1]=$t,g[2]=Tt,g[3]=wt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ht,_[1]=$t,_[2]=Tt,_[3]=wt,N.clearBufferiv(N.COLOR,0,_))}else $|=N.COLOR_BUFFER_BIT}k&&($|=N.DEPTH_BUFFER_BIT),X&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),ct.dispose(),Rt.dispose(),O.dispose(),v.dispose(),C.dispose(),H.dispose(),se.dispose(),U.dispose(),rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",jt),Y.removeEventListener("sessionend",Xt),ne.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=le.autoReset,k=ft.enabled,X=ft.autoUpdate,$=ft.needsUpdate,B=ft.type;ht(),le.autoReset=E,ft.enabled=k,ft.autoUpdate=X,ft.needsUpdate=$,ft.type=B}function pt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const k=E.target;k.removeEventListener("dispose",kt),A(k)}function A(E){V(E),O.remove(E)}function V(E){const k=O.get(E).programs;k!==void 0&&(k.forEach(function(X){rt.releaseProgram(X)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,$,B,lt){k===null&&(k=ae);const xt=B.isMesh&&B.matrixWorld.determinant()<0,Et=Yu(E,k,X,$,B);St.setMaterial($,xt);let wt=X.index,Ht=1;if($.wireframe===!0){if(wt=j.getWireframeAttribute(X),wt===void 0)return;Ht=2}const $t=X.drawRange,Tt=X.attributes.position;let ie=$t.start*Ht,ve=($t.start+$t.count)*Ht;lt!==null&&(ie=Math.max(ie,lt.start*Ht),ve=Math.min(ve,(lt.start+lt.count)*Ht)),wt!==null?(ie=Math.max(ie,0),ve=Math.min(ve,wt.count)):Tt!=null&&(ie=Math.max(ie,0),ve=Math.min(ve,Tt.count));const ye=ve-ie;if(ye<0||ye===1/0)return;se.setup(B,$,Et,X,wt);let Xe,ce=vt;if(wt!==null&&(Xe=F.get(wt),ce=Vt,ce.setIndex(Xe)),B.isMesh)$.wireframe===!0?(St.setLineWidth($.wireframeLinewidth*oe()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(B.isLine){let At=$.linewidth;At===void 0&&(At=1),St.setLineWidth(At*oe()),B.isLineSegments?ce.setMode(N.LINES):B.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else B.isPoints?ce.setMode(N.POINTS):B.isSprite&&ce.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,Cn=B._multiDrawCounts,he=B._multiDrawCount,hn=wt?F.get(wt).bytesPerElement:1,zi=O.get($).currentProgram.getUniforms();for(let je=0;je<he;je++)zi.setValue(N,"_gl_DrawID",je),ce.render(At[je]/hn,Cn[je])}else if(B.isInstancedMesh)ce.renderInstances(ie,ye,B.count);else if(X.isInstancedBufferGeometry){const At=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Cn=Math.min(X.instanceCount,At);ce.renderInstances(ie,ye,Cn)}else ce.render(ie,ye)};function Q(E,k,X){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,_e(E,k,X),E.side=Xn,E.needsUpdate=!0,_e(E,k,X),E.side=pn):_e(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),p=Rt.get(X),p.init(k),S.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==X&&E.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const $=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const lt=B.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const Et=lt[xt];Q(Et,X,B),$.add(Et)}else Q(lt,X,B),$.add(lt)}),S.pop(),p=null,$},this.compileAsync=function(E,k,X=null){const $=this.compile(E,k,X);return new Promise(B=>{function lt(){if($.forEach(function(xt){O.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){B(E);return}setTimeout(lt,10)}Gt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let _t=null;function bt(E){_t&&_t(E)}function jt(){ne.stop()}function Xt(){ne.start()}const ne=new hu;ne.setAnimationLoop(bt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(E){_t=E,Y.setAnimationLoop(E),E===null?ne.stop():ne.start()},Y.addEventListener("sessionstart",jt),Y.addEventListener("sessionend",Xt),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,k,P),p=Rt.get(E,S.length),p.init(k),S.push(p),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,at=it.init(this.clippingPlanes,yt),m=ct.get(E,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){const lt=M.xr.getDepthSensingMesh();lt!==null&&xe(lt,k,-1/0,M.sortObjects)}xe(E,k,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(st,Mt),Yt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(m,E),this.info.render.frame++,at===!0&&it.beginShadows();const X=p.state.shadowsArray;ft.render(X,E,k),at===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const lt=k.cameras;if(B.length>0)for(let xt=0,Et=lt.length;xt<Et;xt++){const wt=lt[xt];cn($,B,E,wt)}Yt&&Pt.render(E);for(let xt=0,Et=lt.length;xt<Et;xt++){const wt=lt[xt];en(m,E,wt,wt.viewport)}}else B.length>0&&cn($,B,E,k),Yt&&Pt.render(E),en(m,E,k);P!==null&&(x.updateMultisampleRenderTarget(P),x.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(M,E,k),se.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],at===!0&&it.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function xe(E,k,X,$){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){$&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const xt=H.update(E),Et=E.material;Et.visible&&m.push(E,xt,Et,X,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){const xt=H.update(E),Et=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(Et)){const wt=xt.groups;for(let Ht=0,$t=wt.length;Ht<$t;Ht++){const Tt=wt[Ht],ie=Et[Tt.materialIndex];ie&&ie.visible&&m.push(E,xt,ie,X,Ft.z,Tt)}}else Et.visible&&m.push(E,xt,Et,X,Ft.z,null)}}const lt=E.children;for(let xt=0,Et=lt.length;xt<Et;xt++)xe(lt[xt],k,X,$)}function en(E,k,X,$){const B=E.opaque,lt=E.transmissive,xt=E.transparent;p.setupLightsView(X),at===!0&&it.setGlobalState(M.clippingPlanes,X),$&&St.viewport(D.copy($)),B.length>0&&vn(B,k,X),lt.length>0&&vn(lt,k,X),xt.length>0&&vn(xt,k,X),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function cn(E,k,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new pi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?ur:Tn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const lt=p.state.transmissionRenderTarget[$.id],xt=$.viewport||D;lt.setSize(xt.z,xt.w);const Et=M.getRenderTarget();M.setRenderTarget(lt),M.getClearColor(q),nt=M.getClearAlpha(),nt<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&Pt.render(X);const wt=M.toneMapping;M.toneMapping=ui;const Ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),at===!0&&it.setGlobalState(M.clippingPlanes,$),vn(E,X,$),x.updateMultisampleRenderTarget(lt),x.updateRenderTargetMipmap(lt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Tt=0,ie=k.length;Tt<ie;Tt++){const ve=k[Tt],ye=ve.object,Xe=ve.geometry,ce=ve.material,At=ve.group;if(ce.side===pn&&ye.layers.test($.layers)){const Cn=ce.side;ce.side=Fe,ce.needsUpdate=!0,qn(ye,X,$,Xe,ce,At),ce.side=Cn,ce.needsUpdate=!0,$t=!0}}$t===!0&&(x.updateMultisampleRenderTarget(lt),x.updateRenderTargetMipmap(lt))}M.setRenderTarget(Et),M.setClearColor(q,nt),Ht!==void 0&&($.viewport=Ht),M.toneMapping=wt}function vn(E,k,X){const $=k.isScene===!0?k.overrideMaterial:null;for(let B=0,lt=E.length;B<lt;B++){const xt=E[B],Et=xt.object,wt=xt.geometry,Ht=$===null?xt.material:$,$t=xt.group;Et.layers.test(X.layers)&&qn(Et,k,X,wt,Ht,$t)}}function qn(E,k,X,$,B,lt){E.onBeforeRender(M,k,X,$,B,lt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(M,k,X,$,E,lt),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Fe,B.needsUpdate=!0,M.renderBufferDirect(X,k,$,B,E,lt),B.side=Xn,B.needsUpdate=!0,M.renderBufferDirect(X,k,$,B,E,lt),B.side=pn):M.renderBufferDirect(X,k,$,B,E,lt),E.onAfterRender(M,k,X,$,B,lt)}function _e(E,k,X){k.isScene!==!0&&(k=ae);const $=O.get(E),B=p.state.lights,lt=p.state.shadowsArray,xt=B.state.version,Et=rt.getParameters(E,B.state,lt,k,X),wt=rt.getProgramCacheKey(Et);let Ht=$.programs;$.environment=E.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(E.isMeshStandardMaterial?C:v).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",kt),Ht=new Map,$.programs=Ht);let $t=Ht.get(wt);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===xt)return An(E,Et),$t}else Et.uniforms=rt.getUniforms(E),E.onBeforeCompile(Et,M),$t=rt.acquireProgram(Et,wt),Ht.set(wt,$t),$.uniforms=Et.uniforms;const Tt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=it.uniform),An(E,Et),$.needsLights=Ku(E),$.lightsStateVersion=xt,$.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=$t,$.uniformsList=null,$t}function Ye(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function An(E,k){const X=O.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Yu(E,k,X,$,B){k.isScene!==!0&&(k=ae),x.resetTextureUnits();const lt=k.fog,xt=$.isMeshStandardMaterial?k.environment:null,Et=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ls,wt=($.isMeshStandardMaterial?C:v).get($.envMap||xt),Ht=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Tt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color;let ye=ui;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ye=M.toneMapping);const Xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=Xe!==void 0?Xe.length:0,At=O.get($),Cn=p.state.lights;if(at===!0&&(yt===!0||E!==y)){const nn=E===y&&$.id===b;it.setState($,E,nn)}let he=!1;$.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Cn.state.version||At.outputColorSpace!==Et||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==wt||$.fog===!0&&At.fog!==lt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==it.numPlanes||At.numIntersection!==it.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==$t||At.morphTargets!==Tt||At.morphNormals!==ie||At.morphColors!==ve||At.toneMapping!==ye||At.morphTargetsCount!==ce)&&(he=!0):(he=!0,At.__version=$.version);let hn=At.currentProgram;he===!0&&(hn=_e($,k,B));let zi=!1,je=!1,Is=!1;const Me=hn.getUniforms(),xn=At.uniforms;if(St.useProgram(hn.program)&&(zi=!0,je=!0,Is=!0),$.id!==b&&(b=$.id,je=!0),zi||y!==E){St.buffers.depth.getReversed()?(dt.copy(E.projectionMatrix),If(dt),Uf(dt),Me.setValue(N,"projectionMatrix",dt)):Me.setValue(N,"projectionMatrix",E.projectionMatrix),Me.setValue(N,"viewMatrix",E.matrixWorldInverse);const Yn=Me.map.cameraPosition;Yn!==void 0&&Yn.setValue(N,Ut.setFromMatrixPosition(E.matrixWorld)),Ot.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,je=!0,Is=!0)}if(B.isSkinnedMesh){Me.setOptional(N,B,"bindMatrix"),Me.setOptional(N,B,"bindMatrixInverse");const nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Me.setValue(N,"boneTexture",nn.boneTexture,x))}B.isBatchedMesh&&(Me.setOptional(N,B,"batchingTexture"),Me.setValue(N,"batchingTexture",B._matricesTexture,x),Me.setOptional(N,B,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",B._indirectTexture,x),Me.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",B._colorsTexture,x));const Us=X.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&It.update(B,X,hn),(je||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,Me.setValue(N,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xn.envMap.value=wt,xn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),je&&(Me.setValue(N,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&ju(xn,Is),lt&&$.fog===!0&&et.refreshFogUniforms(xn,lt),et.refreshMaterialUniforms(xn,$,W,Z,p.state.transmissionRenderTarget[E.id]),sa.upload(N,Ye(At),xn,x)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(sa.upload(N,Ye(At),xn,x),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(N,"center",B.center),Me.setValue(N,"modelViewMatrix",B.modelViewMatrix),Me.setValue(N,"normalMatrix",B.normalMatrix),Me.setValue(N,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const nn=$.uniformsGroups;for(let Yn=0,jn=nn.length;Yn<jn;Yn++){const Ol=nn[Yn];U.update(Ol,hn),U.bind(Ol,hn)}}return hn}function ju(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ku(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,X){O.get(E.texture).__webglTexture=k,O.get(E.depthTexture).__webglTexture=X;const $=O.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const X=O.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,X=0){P=E,T=k,R=X;let $=!0,B=null,lt=!1,xt=!1;if(E){const wt=O.get(E);if(wt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(wt.__hasExternalTextures)x.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Tt=E.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&O.has(Tt)&&(E.width!==Tt.image.width||E.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);const $t=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[k])?B=$t[k][X]:B=$t[k],lt=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?B=O.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[X]:B=$t,D.copy(E.viewport),z.copy(E.scissor),G=E.scissorTest}else D.copy(ut).multiplyScalar(W).floor(),z.copy(zt).multiplyScalar(W).floor(),G=te;if(St.bindFramebuffer(N.FRAMEBUFFER,B)&&$&&St.drawBuffers(E,B),St.viewport(D),St.scissor(z),St.setScissorTest(G),lt){const wt=O.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,X)}else if(xt){const wt=O.get(E.texture),Ht=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,Ht)}b=-1},this.readRenderTargetPixels=function(E,k,X,$,B,lt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){St.bindFramebuffer(N.FRAMEBUFFER,Et);try{const wt=E.texture,Ht=wt.format,$t=wt.type;if(!Ot.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-$&&X>=0&&X<=E.height-B&&N.readPixels(k,X,$,B,Nt.convert(Ht),Nt.convert($t),lt)}finally{const wt=P!==null?O.get(P).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,$,B,lt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){const wt=E.texture,Ht=wt.format,$t=wt.type;if(!Ot.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-$&&X>=0&&X<=E.height-B){St.bindFramebuffer(N.FRAMEBUFFER,Et);const Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(k,X,$,B,Nt.convert(Ht),Nt.convert($t),0);const ie=P!==null?O.get(P).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,ie);const ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Df(N,ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(Tt),N.deleteSync(ve),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,X=0){E.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-X),B=Math.floor(E.image.width*$),lt=Math.floor(E.image.height*$),xt=k!==null?k.x:0,Et=k!==null?k.y:0;x.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,xt,Et,B,lt),St.unbindTexture()},this.copyTextureToTexture=function(E,k,X=null,$=null,B=0){E.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],k=arguments[2],B=arguments[3]||0,X=null);let lt,xt,Et,wt,Ht,$t,Tt,ie,ve;const ye=E.isCompressedTexture?E.mipmaps[B]:E.image;X!==null?(lt=X.max.x-X.min.x,xt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Ht=X.min.y,$t=X.isBox3?X.min.z:0):(lt=ye.width,xt=ye.height,Et=ye.depth||1,wt=0,Ht=0,$t=0),$!==null?(Tt=$.x,ie=$.y,ve=$.z):(Tt=0,ie=0,ve=0);const Xe=Nt.convert(k.format),ce=Nt.convert(k.type);let At;k.isData3DTexture?(x.setTexture3D(k,0),At=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(x.setTexture2DArray(k,0),At=N.TEXTURE_2D_ARRAY):(x.setTexture2D(k,0),At=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const Cn=N.getParameter(N.UNPACK_ROW_LENGTH),he=N.getParameter(N.UNPACK_IMAGE_HEIGHT),hn=N.getParameter(N.UNPACK_SKIP_PIXELS),zi=N.getParameter(N.UNPACK_SKIP_ROWS),je=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);const Is=E.isDataArrayTexture||E.isData3DTexture,Me=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const xn=O.get(E),Us=O.get(k),nn=O.get(xn.__renderTarget),Yn=O.get(Us.__renderTarget);St.bindFramebuffer(N.READ_FRAMEBUFFER,nn.__webglFramebuffer),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let jn=0;jn<Et;jn++)Is&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(E).__webglTexture,B,$t+jn),E.isDepthTexture?(Me&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(k).__webglTexture,B,ve+jn),N.blitFramebuffer(wt,Ht,lt,xt,Tt,ie,lt,xt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Me?N.copyTexSubImage3D(At,B,Tt,ie,ve+jn,wt,Ht,lt,xt):N.copyTexSubImage2D(At,B,Tt,ie,ve+jn,wt,Ht,lt,xt);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(At,B,Tt,ie,ve,lt,xt,Et,Xe,ce,ye.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(At,B,Tt,ie,ve,lt,xt,Et,Xe,ye.data):N.texSubImage3D(At,B,Tt,ie,ve,lt,xt,Et,Xe,ce,ye):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,Tt,ie,lt,xt,Xe,ce,ye.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,Tt,ie,ye.width,ye.height,Xe,ye.data):N.texSubImage2D(N.TEXTURE_2D,B,Tt,ie,lt,xt,Xe,ce,ye);N.pixelStorei(N.UNPACK_ROW_LENGTH,Cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he),N.pixelStorei(N.UNPACK_SKIP_PIXELS,hn),N.pixelStorei(N.UNPACK_SKIP_ROWS,zi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je),B===0&&k.generateMipmaps&&N.generateMipmap(At),St.unbindTexture()},this.copyTextureToTexture3D=function(E,k,X=null,$=null,B=0){return E.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,E=arguments[2],k=arguments[3],B=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,X,$,B)},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,St.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class X_ extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qo,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class ua{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=mn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gu extends Bi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Bs=new I,ns=new I,is=new I,ss=new Dt,zs=new Dt,_u=new ge,Fr=new I,Gs=new I,Or=new I,kc=new Dt,ro=new Dt,Bc=new Dt;class q_ extends ke{constructor(t=new gu){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $_(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new ua(i,3,0,!1)),es.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=es,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),_u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;kr(Fr.set(-.5,-.5,0),is,a,ns,s,r),kr(Gs.set(.5,-.5,0),is,a,ns,s,r),kr(Or.set(.5,.5,0),is,a,ns,s,r),kc.set(0,0),ro.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(Fr,Gs,Or,!1,Bs);if(o===null&&(kr(Gs.set(-.5,.5,0),is,a,ns,s,r),ro.set(0,1),o=t.ray.intersectTriangle(Fr,Or,Gs,!1,Bs),o===null))return;const l=t.ray.origin.distanceTo(Bs);l<t.near||l>t.far||e.push({distance:l,point:Bs.clone(),uv:an.getInterpolation(Bs,Fr,Gs,Or,kc,ro,Bc,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function kr(n,t,e,i,s,r){ss.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(zs.x=r*ss.x-s*ss.y,zs.y=s*ss.x+r*ss.y):zs.copy(ss),n.copy(t),n.x+=zs.x,n.y+=zs.y,n.applyMatrix4(_u)}class vu extends Oe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=tn,h=tn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zc extends Zt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rs=new ge,Gc=new ge,Br=[],Hc=new Oi,Y_=new ge,Hs=new Ee,Vs=new ki;class Vc extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Y_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),Hc.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Hc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,rs),Vs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Gc.multiplyMatrices(i,rs),Hs.matrixWorld=Gc,Hs.raycast(t,Br);for(let a=0,o=Br.length;a<o;a++){const l=Br[a];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vu(new Float32Array(s*this.count),s,this.count,vl,En));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class j_ extends Bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const da=new I,fa=new I,Wc=new ge,Ws=new dr,zr=new ki,ao=new I,Xc=new I;class xu extends ke{constructor(t=new Se,e=new j_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)da.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=da.distanceTo(fa);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;Wc.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Wc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),w=h.getX(_+1),S=Gr(this,t,Ws,l,p,w);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Gr(this,t,Ws,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=Gr(this,t,Ws,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Gr(this,t,Ws,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gr(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(da.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(da,fa,ao,Xc)>i)return;ao.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ao);if(!(l<t.near||l>t.far))return{distance:l,point:Xc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const $c=new I,qc=new I;class as extends xu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)$c.fromBufferAttribute(e,s),qc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$c.distanceTo(qc);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class K_ extends Bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new ge,el=new dr,Hr=new ki,Vr=new I;class oo extends ke{constructor(t=new Se,e=new K_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;Yc.copy(s).invert(),el.copy(t.ray).applyMatrix4(Yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Vr.fromBufferAttribute(u,m),jc(Vr,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Vr.fromBufferAttribute(u,g),jc(Vr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jc(n,t,e,i,s,r,a){const o=el.distanceSqToPoint(n);if(o<e){const l=new I;el.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Z_ extends Oe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wl extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class er extends Se{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;w(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function w(){const M=new I,L=new I;let T=0;const R=(e-t)/i;for(let P=0;P<=r;P++){const b=[],y=P/r,D=y*(e-t)+t;for(let z=0;z<=s;z++){const G=z/s,q=G*l+o,nt=Math.sin(q),K=Math.cos(q);L.x=D*nt,L.y=-y*i+m,L.z=D*K,u.push(L.x,L.y,L.z),M.set(nt,R,K).normalize(),d.push(M.x,M.y,M.z),f.push(G,1-y),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const y=_[b][P],D=_[b+1][P],z=_[b+1][P+1],G=_[b][P+1];(t>0||b!==0)&&(h.push(y,D,G),T+=3),(e>0||b!==r-1)&&(h.push(D,z,G),T+=3)}c.addGroup(p,T,0),p+=T}function S(M){const L=g,T=new Dt,R=new I;let P=0;const b=M===!0?t:e,y=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const D=g;for(let z=0;z<=s;z++){const q=z/s*l+o,nt=Math.cos(q),K=Math.sin(q);R.x=b*K,R.y=m*y,R.z=b*nt,u.push(R.x,R.y,R.z),d.push(0,y,0),T.x=nt*.5+.5,T.y=K*.5*y+.5,f.push(T.x,T.y),g++}for(let z=0;z<s;z++){const G=L+z,q=D+z;M===!0?h.push(q,q+1,G):h.push(q+1,q,G),P+=3}c.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tl extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const S=new I,M=new I,L=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],S),f(e[T+1],M),f(e[T+2],L),l(S,M,L,w)}function l(w,S,M,L){const T=L+1,R=[];for(let P=0;P<=T;P++){R[P]=[];const b=w.clone().lerp(M,P/T),y=S.clone().lerp(M,P/T),D=T-P;for(let z=0;z<=D;z++)z===0&&P===T?R[P][z]=b:R[P][z]=b.clone().lerp(y,z/D)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){const y=Math.floor(b/2);b%2===0?(d(R[P][y+1]),d(R[P+1][y]),d(R[P][y])):(d(R[P][y+1]),d(R[P+1][y+1]),d(R[P+1][y]))}}function c(w){const S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(w),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const w=new I;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];const M=m(w)/2/Math.PI+.5,L=p(w)/Math.PI+.5;a.push(M,1-L)}g(),u()}function u(){for(let w=0;w<a.length;w+=6){const S=a[w+0],M=a[w+2],L=a[w+4],T=Math.max(S,M,L),R=Math.min(S,M,L);T>.9&&R<.1&&(S<.2&&(a[w+0]+=1),M<.2&&(a[w+2]+=1),L<.2&&(a[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,S){const M=w*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){const w=new I,S=new I,M=new I,L=new I,T=new Dt,R=new Dt,P=new Dt;for(let b=0,y=0;b<r.length;b+=9,y+=6){w.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),T.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),L.copy(w).add(S).add(M).divideScalar(3);const D=m(L);_(T,y+0,w,D),_(R,y+2,S,D),_(P,y+4,M,D)}}function _(w,S,M,L){L<0&&w.x===1&&(a[S]=w.x-1),M.x===0&&M.z===0&&(a[S]=L/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.vertices,t.indices,t.radius,t.details)}}class lr extends Tl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lr(t.radius,t.detail)}}class Al extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new I,g=new Dt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const w=p+m,S=w,M=w+i+1,L=w+i+2,T=w+1;o.push(S,M,T),o.push(M,L,T)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Li extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const w=[],S=p/i;let M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+M,1-S),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const S=h[p][w+1],M=h[p][w],L=h[p+1][w],T=h[p+1][w+1];(p!==0||a>0)&&f.push(S,M,T),(p!==i-1||l<Math.PI)&&f.push(M,L,T)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const Kc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class J_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Q_=new J_;class Cl{constructor(t){this.manager=t!==void 0?t:Q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";class tv extends Cl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Kc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=or("img");function l(){h(),Kc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class nl extends Cl{constructor(t){super(t)}load(t,e,i,s){const r=new Oe,a=new tv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}const Zc=new ge;class Jc{constructor(t,e,i=0,s=1/0){this.ray=new dr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new bl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zc),this}intersectObject(t,e=!0,i=[]){return il(t,this,i,e),i.sort(Qc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)il(t[s],this,i,e);return i.sort(Qc),i}}function Qc(n,t){return n.distance-t.distance}function il(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)il(r[a],t,e,!0)}}class th{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ev extends Fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);const eh={type:"change"},Rl={type:"start"},yu={type:"end"},Wr=new dr,nh=new ri,nv=Math.cos(70*hs.DEG2RAD),Ce=new I,$e=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lo=1e-6;class iv extends ev{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new mi,this._lastTargetPosition=new I,this._quat=new mi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new th,this._sphericalDelta=new th,this._scale=1,this._panOffset=new I,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new I,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rv.bind(this),this._onPointerDown=sv.bind(this),this._onPointerUp=av.bind(this),this._onContextMenu=fv.bind(this),this._onMouseWheel=cv.bind(this),this._onKeyDown=hv.bind(this),this._onTouchStart=uv.bind(this),this._onTouchMove=dv.bind(this),this._onMouseDown=ov.bind(this),this._onMouseMove=lv.bind(this),this._interceptControlDown=pv.bind(this),this._interceptControlUp=mv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eh),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$e:i>Math.PI&&(i-=$e),s<-Math.PI?s+=$e:s>Math.PI&&(s-=$e),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ce.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<nv?this.object.lookAt(this.target):(nh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(nh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>lo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lo||this._lastTargetPosition.distanceToSquared(this.target)>lo?(this.dispatchEvent(eh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ce.copy(s).sub(this.target);let r=Ce.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function sv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function rv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function av(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yu),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ov(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case gs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case gs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Rl)}function lv(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function cv(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(Rl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yu))}function hv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function uv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Rl)}function dv(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function fv(n){this.enabled!==!1&&n.preventDefault()}function pv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pa(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(s=>s+s).join(""):t,i=parseInt(e,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function Mu(n,t,e){const i=Math.max(n,t,e),s=Math.min(n,t,e),r=(i+s)/2;if(i===s)return{h:0,s:0,l:r};const a=i-s,o=r>.5?a/(2-i-s):a/(i+s);let l=0;return i===n?l=((t-e)/a+(t<e?6:0))/6:i===t?l=((e-n)/a+2)/6:l=((n-t)/a+4)/6,{h:l*360,s:o,l:r}}function gv(n,t,e){const i=(n%360+360)%360/360;if(t<=1e-6)return[e,e,e];const s=(o,l,c)=>{let h=c;return h<0&&(h+=1),h>1&&(h-=1),h<1/6?o+(l-o)*6*h:h<1/2?l:h<2/3?o+(l-o)*(2/3-h)*6:o},r=e<.5?e*(1+t):e+t-e*t,a=2*e-r;return[s(a,r,i+1/3),s(a,r,i),s(a,r,i-1/3)]}function sl(n){return Mu(n[0],n[1],n[2]).h}function us(n){return sl(pa(n))}function Ve(n,t,e){const{h:i,s,l:r}=Mu(n[0],n[1],n[2]),a=Math.abs((t-i+540)%360-180),o=Math.max(0,Math.min(1,a/16)),l=s+(Math.max(s,.78)-s)*o,c=r+(Math.min(r,.54)-r)*o,[h,u,d]=gv(t,l,c),f=Math.max(0,e);return[h*f,u*f,d*f]}function co(n,t,e){const[i,s,r]=Ve(pa(n),t,Math.max(.35,Math.min(1.35,e))),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));return`rgb(${a(i)}, ${a(s)}, ${a(r)})`}const _v={unknown:0,"v1.0":1,"v1.5":2,"V2 Mini":3};function Su(n){const t=n.launchDate??(/^\d{4}-\d{3}/.test(n.launch)?`${n.launch.slice(0,4)}-07-01`:"");return t?t<"2021-09-01"?"v1.0":t<"2023-02-27"?"v1.5":"V2 Mini":"unknown"}const oi={v2MiniDownGbps:96,v3DownGbps:1024,laserSustainedGbps:100,laserPeakGbps:200},ih=1361,vv=.18,xv=.22;function bu(n){return[n*ih*vv/1e3,n*ih*xv/1e3]}const Eu=[{id:"v1",name:"v1.0 / v1.5",arrays:"one wing, 8.1 × 2.8 m",areaM2:22.68,areaNote:"SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",comms:"Ku/Ka; v1.5 added lasers, v1.0 mostly flew without"},{id:"v2mini",name:"V2 Mini",arrays:"two wings, 12.8 × 4.1 m each (≈52.5 m²)",areaM2:104.96,areaNote:"SpaceX FCC filing (F9-2); Mallama 2023",comms:`~${oi.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${oi.laserSustainedGbps} Gbps sustained, ${oi.laserPeakGbps} Gbps peak`},{id:"v2opt",name:"V2 Mini optimized",arrays:"array size not published; assumed same as V2 Mini",areaM2:104.96,areaNote:"assumption, not a filed figure",comms:`V2 Mini class (~${oi.v2MiniDownGbps} Gbps per SpaceX)`},{id:"dtc",name:"Direct to Cell (V2 Mini bus)",arrays:"two wings, 12.8 × 4.1 m each",areaM2:105,areaNote:"SpaceX FCC filing (F9-3 SCS)",comms:"phone-band payload plus V2 Mini backhaul and lasers"},{id:"v3",name:"V3 (Starship)",arrays:"two wings, 20.2 × 6.36 m each (Starship form factor as filed)",areaM2:256.94,areaNote:"SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",comms:`>1 Tbps downlink (${oi.v3DownGbps} Gbps design target, SpaceX); not yet in service`}];function Xr(n){return Eu.find(t=>t.id===n)}function $r(n){if(n.areaM2==null)return"solar power not published";const[t,e]=bu(n.areaM2);return`solar est. ${t.toFixed(0)}–${e.toFixed(0)} kW (BOL, ${n.areaM2} m²)`}function yv(n){const t=Su(n);if(n.dtc){const e=Xr("dtc");return`Direct to Cell on a V2 Mini bus · ${$r(e)} · lasers ${oi.laserSustainedGbps} Gbps sustained`}return t==="V2 Mini"?`V2 Mini or V2 Mini optimized (inferred from launch date) · ~${oi.v2MiniDownGbps} Gbps downlink · lasers ${oi.laserSustainedGbps} Gbps sustained · ${$r(Xr("v2mini"))}`:t==="v1.5"?`v1.5 (inferred from launch date) · laser links · ${$r(Xr("v1"))}`:t==="v1.0"?`v1.0 (inferred from launch date) · most flew without lasers · ${$r(Xr("v1"))}`:"Class unknown (no launch date)"}const wu=[{altKm:340,incDeg:53},{altKm:345,incDeg:48},{altKm:350,incDeg:38},{altKm:355,incDeg:43},{altKm:360,incDeg:96.9},{altKm:365,incDeg:32,note:"or 28°"},{altKm:475,incDeg:32,note:"or 28°"},{altKm:480,incDeg:53},{altKm:485,incDeg:43}],Ll=["newest","polar","leo53","leo43","vleo","dtc","raising","deorbit","gateway","planned","isl","feeder","orbit"],Pl=["earth","coast","shells","galaxy"],ra=["leo53","leo43","vleo"],di=[...Ll,...Pl],qs={polar:"Polar / SSO",leo53:"53° shell",leo43:"43° shell",vleo:"VLEO shell",newest:"Newest launches",dtc:"Direct to Cell",raising:"Raising",deorbit:"Deorbit",gateway:"Gateway",planned:"Planned GW",isl:"Laser mesh",feeder:"Feeder",orbit:"Orbital path",earth:"Earth",coast:"Continents",galaxy:"Galactic center",shells:"FCC shells"},sh={leo53:"Operational Starlink in the ~53° shells",leo43:"Operational Starlink in the ~43° shells",vleo:"Operational Starlink in the ~330–370 km VLEO shells",newest:"Strobes the spacecraft from the three most recent Starlink launches in the catalog",dtc:'Direct to Cell satellites ("[DTC]" in the CelesTrak name) with a cell-tower ripple',polar:"70° and sun-synchronous planes",raising:"Below shell altitude, still climbing",deorbit:"Low altitude, likely leaving orbit",gateway:"Live Ka/E-band gateway earth stations",planned:"Filed or reported, not confirmed live",isl:"Up to three nearest lasers per bird, ~1 in 100 hopping shells, lit by chance; a style, not real traffic",feeder:"One gateway to one satellite above a 25° mask",orbit:"96-minute SGP4 trail of the selected spacecraft",earth:"Night globe: hue and luminosity of city lights",coast:"Glowing continent outlines on the night globe",galaxy:"Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",shells:"Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)"},Mv={newest:{name:"Newest launches",type:"Fresh Starlink batches",capabilities:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",detail:"Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too."},dtc:{name:"Direct to Cell",type:"Cell towers in space",capabilities:'Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them "[DTC]".',detail:"They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure)."},polar:{name:"Polar / SSO",type:"High-latitude satellites",capabilities:"These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",detail:"Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map."},leo53:{name:"53° shell",type:"Working mid-latitude satellites",capabilities:"Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",detail:"Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Laser mesh can tint this shell with the 43° and VLEO shells until you save your own look for this tile. Positions are public SGP4 — not SpaceX’s internal ephemeris."},leo43:{name:"43° shell",type:"Working lower-inclination satellites",capabilities:"Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",detail:"Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Laser mesh can paint this shell with the 53° shell; saving this tile keeps its own look."},vleo:{name:"VLEO shell",type:"Very-low working satellites",capabilities:"Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",detail:"Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Laser mesh can tint this shell with the others until you save its own color. Below ~315 km is Deorbit, not VLEO."},raising:{name:"Raising",type:"Satellites still climbing",capabilities:"Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",detail:"Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them."},deorbit:{name:"Deorbit",type:"Satellites coming down",capabilities:"Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",detail:"Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders."},gateway:{name:"Gateway",type:"Live ground station",capabilities:"Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",detail:"Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map."},planned:{name:"Planned GW",type:"Filed or reported ground station",capabilities:"Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",detail:"Shown for siting context only. The modeled dish path will not end here."},isl:{name:"Laser mesh",type:"Modeled laser links (not live traffic)",capabilities:"Lines between neighboring satellites in the same shell — a necklace look. Brightness only; SpaceX does not publish live laser traffic.",detail:"Each working bird links to up to three nearest birds in its own shell; about one in a hundred also reaches the shell above or below. Each link is lit by a slow, stable random roll (shorter, main-shell, higher-capacity links win), so the mesh stays unsaturated. Links Earth blocks are dropped. Raising and deorbit birds stay unlinked. Dragging luminosity paints the 53°, 43°, and VLEO shells plus their links; a shell you then save keeps its own color. This is a connectivity cartoon, not real routing. The dish hologram’s beams are the user link, not these lasers."},feeder:{name:"Feeder",type:"Modeled gateway uplink",capabilities:"Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",detail:"One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover."},orbit:{name:"Orbital path",type:"One-orbit trail",capabilities:"Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",detail:"Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it."},earth:{name:"Earth",type:"Night globe",capabilities:"The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",detail:"Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky."},coast:{name:"Continents",type:"Land outlines",capabilities:"Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",detail:"Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow."},galaxy:{name:"Galactic center",type:"Milky Way sky overlay",capabilities:"Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",detail:"Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render."},shells:{name:"FCC-authorized shells",type:"Reference rings, not satellites",capabilities:"One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",detail:"The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own."}},os={leo53:[.749,.89,1],leo43:[.55,.82,.95],vleo:[.96,.64,.36],polar:[.58,.42,.98],raising:[.37,.92,.82],deorbit:[.98,.45,.52]},Ue={leo53:"#bfe3ff",leo43:"#8cd1f2",vleo:"#f4a35c",newest:"#fff4c2",dtc:"#ff5edb",polar:"#9470fa",raising:"#5eebcf",deorbit:"#fb7385",gateway:"#3ee07a",planned:"#1ee8d6",isl:"#e0b43a",feeder:"#2ee0c8",orbit:"#8af0ff",earth:"#d4b07a",coast:"#e7e4dc",galaxy:"#ffd36a",shells:"#9fb4ff"},Tu={leo53:6.8,leo43:6.8,vleo:7,polar:7.2,raising:5.8,deorbit:5.4},rl=Tu.leo53*3,Sv=rl*.75,bv=[.243,.878,.478],Ev=[.118,.91,.839],ls=[.9,.66,.16],ho=[.12,.82,.74];function rh(n){const t=n.toLowerCase();return/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(t)?3:t==="operational"||t==="online"||t==="active"?1:t==="planned"||t==="filed"||t==="proposed"?2:3}const wv=`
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
`,Tv=`
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`,Av=`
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
`,Cv=`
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
`,Rv=`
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
`,Lv=`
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
`,Pv=`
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
`,Dv=`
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
`,Iv=.61,Uv=.7,Nv=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Fv=`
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
`,Ov=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kv=`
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
`;function qr(n,t){const e=new Re({uniforms:{uCam:{value:new I},uColor:{value:n},uOpacity:{value:t}},vertexShader:wv,fragmentShader:Tv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Je});return e.defaultAttributeValues.aColor=[1,1,1],e}function Bv(n,t){return new Re({uniforms:{uColor:{value:n},uOpacity:{value:t}},vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Je})}class zv{constructor(t){ot(this,"renderer");ot(this,"scene",new X_);ot(this,"camera");ot(this,"controls");ot(this,"earthMat");ot(this,"earthMesh");ot(this,"atmoMesh");ot(this,"earthOn",!0);ot(this,"satGeo");ot(this,"satMat");ot(this,"strobeGeo");ot(this,"strobeMat");ot(this,"strobeIdx",new Int32Array(0));ot(this,"strobeKey","");ot(this,"islGeo");ot(this,"feederGeo");ot(this,"trailGeo");ot(this,"trailLine");ot(this,"gwGeo");ot(this,"gwPoints");ot(this,"gwN",0);ot(this,"gwKind",new Uint8Array(400));ot(this,"gwPhase",new Float32Array(400));ot(this,"bright",Object.fromEntries(di.map(t=>[t,1])));ot(this,"opacity",Object.fromEntries(di.map(t=>[t,1])));ot(this,"hue",Object.fromEntries(di.map(t=>[t,us(Ue[t])])));ot(this,"islShown",!1);ot(this,"islKind",new Uint8Array(0));ot(this,"feederShown",!1);ot(this,"pathShown",!1);ot(this,"orbitOn",!0);ot(this,"trailHeld",!1);ot(this,"islMat");ot(this,"feederMat");ot(this,"pathMat");ot(this,"pathGeo");ot(this,"islSegs");ot(this,"feederSegs");ot(this,"pathSegs");ot(this,"userMesh");ot(this,"coastMat");ot(this,"coastLine");ot(this,"coastOn",!0);ot(this,"shellsOn",!0);ot(this,"shellMat",qr(new Bt(10466559),.5));ot(this,"shellHaloMat",qr(new Bt(10466559),.16));ot(this,"shellGroup",new Ai);ot(this,"shellLabelMats",[]);ot(this,"atmoMat");ot(this,"dishGroup",new Ai);ot(this,"dishPanel");ot(this,"dishStem");ot(this,"holoBeams",[]);ot(this,"packets");ot(this,"size2",new Dt);ot(this,"satCount",0);ot(this,"satScene",new Float32Array(0));ot(this,"dummy",new ke);ot(this,"dishLook",null);ot(this,"tracking",!1);ot(this,"fly",null);ot(this,"nadirHold",!1);ot(this,"sgrHold",!1);ot(this,"sgrDist",0);ot(this,"sgrScale",1);ot(this,"starShell");ot(this,"galaxyGroup");ot(this,"galaxyEquatorMat");ot(this,"galaxyDonut");ot(this,"galaxyDonutMat");ot(this,"sgrLocal");ot(this,"shellInv",new ge);ot(this,"sgrWorld",new I);ot(this,"galaxyOn",!1);ot(this,"gaia8k",null);ot(this,"gaia8kTried",!1);ot(this,"worldUp",new I(0,1,0));ot(this,"nadir",new I);ot(this,"ahead",new I);ot(this,"lookDir",new I);ot(this,"visualUp",new I);ot(this,"frameMs",0);ot(this,"satStyleKey","");ot(this,"satRgb",{});ot(this,"gwStyleKey","");ot(this,"dampBase",.08);ot(this,"scint",0);ot(this,"reducedMotion",!1);ot(this,"scintWanted",0);this.renderer=new W_({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.frameMs=performance.now(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Ie,this.camera=new rn(42,window.innerWidth/window.innerHeight,.008,80),this.camera.up.set(0,1,0),this.camera.position.set(.2,.45,1),this.controls=new iv(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=this.dampBase,this.controls.enablePan=!1,this.controls.enableRotate=!0,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.2,this.controls.screenSpacePanning=!1,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.rotateSpeed=.6,this.controls.touches.ONE=ci.ROTATE,this.controls.touches.TWO=ci.DOLLY_ROTATE,this.controls.addEventListener("start",()=>{this.nadirHold=!1,this.clearSgrHold()}),this.applyZoomLimits(!0);const e=new nl().load(Qe("textures/earth-night.jpg"));e.colorSpace=Ie,e.anisotropy=8,this.earthMat=new Re({uniforms:{uNight:{value:e},uTint:{value:new Bt(13938810)},uLum:{value:1},uMix:{value:0}},vertexShader:`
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
      `}),this.earthMesh=new Ee(new Li(1,96,96),this.earthMat),this.scene.add(this.earthMesh),this.coastMat=new Re({uniforms:{uCam:{value:new I},uColor:{value:new Bt(15197404)},uOpacity:{value:1}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Je}),this.coastLine=new as(new Se,this.coastMat),this.coastLine.frustumCulled=!1,this.coastLine.renderOrder=2,this.coastLine.scale.setScalar(1.004),this.scene.add(this.coastLine),this.loadCoastlines(this.coastLine),this.buildFccShells(),this.atmoMat=new Re({uniforms:{uTint:{value:new Bt(.16,.28,.62)},uLum:{value:1}},vertexShader:`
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
      `,side:Fe,transparent:!0,depthWrite:!1}),this.atmoMesh=new Ee(new Li(1.028,64,64),this.atmoMat),this.scene.add(this.atmoMesh),this.applyEarthLook(),this.sgrLocal=Zv(jv,Kv,1);const i=Jv(this.sgrLocal);this.galaxyGroup=i.group,this.galaxyEquatorMat=i.equatorMat,this.galaxyDonut=i.donut,this.galaxyDonutMat=i.donutMat,this.starShell=Qv(l=>{this.galaxyDonutMat.uniforms.uGaia.value=l,this.renderer.capabilities.maxTextureSize>=8192&&window.setTimeout(()=>void this.upgradeSkyTo8k(),4e3)}),this.scene.add(this.starShell),this.starShell.add(this.galaxyGroup),this.galaxyOn=!0,this.galaxyGroup.visible=!0,this.syncLensScale(),this.satGeo=new Se,this.satGeo.setAttribute("position",new Zt(new Float32Array(3),3)),this.satGeo.setAttribute("aColor",new Zt(new Float32Array(3),3)),this.satGeo.setAttribute("aSize",new Zt(new Float32Array(1),1)),this.satMat=new Re({uniforms:{uScale:{value:1},uScint:{value:0},uTime:{value:0}},vertexShader:Rv,fragmentShader:Lv,transparent:!0,depthWrite:!1,blending:Je});const s=new oo(this.satGeo,this.satMat);s.frustumCulled=!1,this.scene.add(s),this.strobeGeo=new Se,this.strobeGeo.setAttribute("position",new Zt(new Float32Array(3),3)),this.strobeGeo.setAttribute("aKind",new Zt(new Float32Array(1),1)),this.strobeGeo.setAttribute("aPhase",new Zt(new Float32Array(1),1)),this.strobeGeo.setDrawRange(0,0),this.strobeMat=new Re({uniforms:{uScale:{value:1},uTime:{value:0},uNew:{value:new I(1,.96,.76)},uDtc:{value:new I(1,.37,.86)}},vertexShader:Pv,fragmentShader:Dv,transparent:!0,depthWrite:!1,blending:Je});const r=new oo(this.strobeGeo,this.strobeMat);r.frustumCulled=!1,r.renderOrder=2,this.scene.add(r),this.islMat=new Re({uniforms:{uCam:{value:new I},uColor:{value:new Bt(14726202)},uOpacity:{value:.26},uTime:{value:0},uFlow:{value:1},uScint:{value:0}},vertexShader:Av,fragmentShader:Cv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Je}),this.islMat.defaultAttributeValues.aColor=[1,1,1],this.islMat.defaultAttributeValues.aT=0,this.islMat.defaultAttributeValues.aSeed=0,this.islMat.defaultAttributeValues.aCross=0,this.islMat.defaultAttributeValues.aOther=[0,0,0],this.feederMat=qr(new Bt(3072200),.82),this.pathMat=qr(new Bt(16773544),.95),this.islGeo=new Se,this.feederGeo=new Se,this.pathGeo=new Se,this.islSegs=new as(this.islGeo,this.islMat),this.feederSegs=new as(this.feederGeo,this.feederMat),this.pathSegs=new as(this.pathGeo,this.pathMat),this.islSegs.frustumCulled=!1,this.feederSegs.frustumCulled=!1,this.pathSegs.frustumCulled=!1,this.pathSegs.renderOrder=3,this.scene.add(this.islSegs,this.feederSegs,this.pathSegs),this.userMesh=new Vc(new Li(.016,12,10),new wn({color:10414079}),8),this.userMesh.count=0,this.userMesh.instanceMatrix.setUsage(Kn),this.scene.add(this.userMesh),this.dishPanel=new Ee(new er(.011,.011,.0024,6),new wn({color:15258762})),this.dishStem=new Ee(new er(.0012,.0018,.012,6),new wn({color:12886602}));const a=new er(Rh,Lh,1,28,1,!0);for(let l=0;l<3;l++){const c=Hv(a,l===0?1:.7);this.holoBeams.push(c),this.dishGroup.add(c.cone,c.mark,c.markWire,...c.rings)}this.packets=new Vc(new lr(.0024,0),new wn({vertexColors:!0,transparent:!0,opacity:.95,blending:Je,depthWrite:!1}),16),this.packets.instanceMatrix.setUsage(Kn),this.packets.count=0,this.packets.frustumCulled=!1;const o=new Bt;for(let l=0;l<16;l++)o.set(12186879),this.packets.setColorAt(l,o);this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0),this.dishGroup.add(this.dishPanel,this.dishStem,this.packets),this.dishGroup.visible=!1,this.dishGroup.renderOrder=4,this.scene.add(this.dishGroup),this.trailGeo=new Se,this.trailLine=new xu(this.trailGeo,Bv(new Bt(9105663),.92)),this.trailLine.renderOrder=5,this.trailLine.visible=!1,this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this.gwGeo=new Se,this.gwGeo.setAttribute("position",new Zt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aColor",new Zt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aSize",new Zt(new Float32Array(400),1)),this.gwGeo.setDrawRange(0,0),this.gwPoints=new oo(this.gwGeo,this.satMat),this.gwPoints.frustumCulled=!1,this.scene.add(this.gwPoints);for(let l=0;l<400;l++)this.gwPhase[l]=Math.random()*Math.PI*2;window.addEventListener("resize",()=>this.resize()),this.syncSatScale()}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e||1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.syncSatScale(),this.applyZoomLimits(!1)}syncSatScale(){this.satMat.uniforms.uScale.value=this.renderer.getSize(this.size2).y*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value}coverDistance(){const t=this.camera.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*Math.max(this.camera.aspect,.05));return 1.02/Math.tan(Math.min(t,e)/2)}zoomLimits(){const t=this.coverDistance();return{min:1.048,max:Math.max(t*4.2,12),cover:t}}applyZoomLimits(t){const{min:e,max:i,cover:s}=this.zoomLimits();this.controls.target.set(0,0,0),this.controls.minDistance=e,this.controls.maxDistance=i;const r=this.camera.position.clone();r.lengthSq()<1e-8&&r.set(.2,.45,1);const a=t?s:hs.clamp(r.length(),e,i);r.setLength(a),this.camera.position.copy(r),this.controls.update(),this.syncLensScale()}syncLensScale(){if(!this.galaxyDonut)return;const t=this.zoomLimits().max;this.galaxyDonut.scale.setScalar(od(this.sgrScale,t))}setTracking(t){if(this.tracking===t)return;this.tracking=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.25:2));const e=window.innerWidth,i=window.innerHeight;this.renderer.setSize(e,i,!1),this.syncSatScale()}allocateSats(t){this.satCount=t,this.satScene=new Float32Array(t*3);const e=new Zt(new Float32Array(t*3),3),i=new Zt(new Float32Array(t*3),3),s=new Zt(new Float32Array(t),1);e.setUsage(Kn),i.setUsage(Kn),s.setUsage(Kn),this.satGeo.setAttribute("position",e),this.satGeo.setAttribute("aColor",i),this.satGeo.setAttribute("aSize",s),this.satGeo.setDrawRange(0,t),this.satStyleKey=""}setSatellites(t,e,i){const s=this.satGeo.getAttribute("position"),r=this.satGeo.getAttribute("aColor"),a=this.satGeo.getAttribute("aSize"),o=s.array,l=a.array,c=r.array,h=Math.min(e.length,this.satCount),u=1/Pi,d=this.refreshSatStyle(i);for(let f=0;f<h;f++){const g=f*3,_=t[g]*u,m=t[g+2]*u,p=-t[g+1]*u;this.satScene[g]=_,this.satScene[g+1]=m,this.satScene[g+2]=p,o[g]=_,o[g+1]=m,o[g+2]=p;const w=e[f].kind,S=this.bright[w]??1,M=this.opacity[w]??1,L=i[w]&&S>.02&&M>.02&&(_!==0||m!==0||p!==0)&&Math.hypot(_,m,p)>1.02;if(l[f]=L?Tu[w]*Math.max(.22,Math.min(2.2,S)):0,d){const T=this.satRgb[w];c[g]=T[0],c[g+1]=T[1],c[g+2]=T[2]}}s.needsUpdate=!0,a.needsUpdate=!0,d&&(r.needsUpdate=!0),this.updateStrobes(e,i,h)}updateStrobes(t,e,i){var o,l;const s=`${i}:${e.newest?1:0}:${e.dtc?1:0}:${((o=t[0])==null?void 0:o.norad)??0}:${((l=t[i-1])==null?void 0:l.norad)??0}`;if(s!==this.strobeKey){this.strobeKey=s;const c=[],h=[];for(let g=0;g<i;g++){const _=t[g];e[_.kind]&&(e.newest&&_.newest?(c.push(g),h.push(1)):e.dtc&&_.dtc&&(c.push(g),h.push(2)))}this.strobeIdx=Int32Array.from(c);const u=c.length,d=new Float32Array(Math.max(1,u));for(let g=0;g<u;g++){const _=t[c[g]];d[g]=h[g]===1?_.ma0/360*.6%1:(_.plane*.618%1+_.norad%7*.05)%1}const f=new Zt(Float32Array.from(h.length?h:[0]),1);this.strobeGeo.setAttribute("position",new Zt(new Float32Array(Math.max(1,u)*3),3)),this.strobeGeo.setAttribute("aKind",f),this.strobeGeo.setAttribute("aPhase",new Zt(d,1)),this.strobeGeo.setDrawRange(0,u)}const r=this.strobeGeo.getAttribute("position").array,a=this.strobeIdx;for(let c=0;c<a.length;c++){const h=a[c]*3,u=this.satScene[h],d=this.satScene[h+1],f=this.satScene[h+2],g=Math.hypot(u,d,f)>1.02;r[c*3]=g?u:0,r[c*3+1]=g?d:0,r[c*3+2]=g?f:0}this.strobeGeo.getAttribute("position").needsUpdate=!0}applyStrobeLook(){const t=(e,i)=>{const s=pa(Ue[e]),r=this.bright[e]??1,a=this.opacity[e]??1,o=Ve(s,this.hue[e]??us(Ue[e]),r);i.set(o[0]*a,o[1]*a,o[2]*a)};t("newest",this.strobeMat.uniforms.uNew.value),t("dtc",this.strobeMat.uniforms.uDtc.value)}refreshSatStyle(t){let e="";for(const i of Object.keys(os))e+=`${i}:${t[i]?1:0}:${this.hue[i]}:${this.bright[i]}:${this.opacity[i]}|`;if(e===this.satStyleKey)return!1;this.satStyleKey=e;for(const i of Object.keys(os)){const s=this.bright[i]??1,r=this.opacity[i]??1,a=Ve(os[i],this.hue[i]??sl(os[i]),s);this.satRgb[i]=[a[0]*r,a[1]*r,a[2]*r]}return!0}setGateways(t,e){var a,o;const i=Math.min(t.length,400),s=`${i}:${e.gateway?1:0}:${e.planned?1:0}:${((a=t[0])==null?void 0:a.name)??""}:${((o=t[i-1])==null?void 0:o.name)??""}`;if(s===this.gwStyleKey&&this.gwN===i){for(let l=0;l<i;l++){const c=rh(t[l].status),h=c===1?e.gateway:c===2?e.planned:e.gateway||e.planned;this.gwKind[l]=h?c:0}return}this.gwStyleKey=s,this.gwN=i;const r=this.gwGeo.getAttribute("position");for(let l=0;l<i;l++){const c=t[l],h=rh(c.status),u=h===1?e.gateway:h===2?e.planned:e.gateway||e.planned,[d,f,g]=kn(c.lat,c.lon,18);r.setXYZ(l,d,f,g),this.gwKind[l]=u?h:0}r.needsUpdate=!0,this.gwGeo.setDrawRange(0,i)}pulseGateways(t){if(this.gwN===0)return;const e=this.gwGeo.getAttribute("aColor"),i=this.gwGeo.getAttribute("aSize");for(let s=0;s<this.gwN;s++){const r=this.gwKind[s];if(r===0){i.setX(s,0);continue}const a=this.gwPhase[s],o=.5+.5*Math.sin(t*7.4+a)*Math.sin(t*3.05+a*1.8),l=r===2?"planned":"gateway",c=this.bright[l]??1,h=this.hue[l]??140,u=this.opacity[l]??1;if(c<=.02||u<=.02){i.setX(s,0);continue}const d=c;if(r===3){const f=.5+.5*Math.sin(t*5.8+a),g=[ls[0]+(ho[0]-ls[0])*f,ls[1]+(ho[1]-ls[1])*f,ls[2]+(ho[2]-ls[2])*f],_=Ve(g,h,c);e.setXYZ(s,_[0]*u,_[1]*u,_[2]*u),i.setX(s,rl*(.72+.5*o)*d)}else if(r===1){const f=.72+.4*o,g=Ve(bv,h,c*f);e.setXYZ(s,g[0]*u,g[1]*u,g[2]*u),i.setX(s,rl*(.78+.34*o)*d)}else{const f=.7+.35*o,g=Ve(Ev,h,c*f);e.setXYZ(s,g[0]*u,g[1]*u,g[2]*u),i.setX(s,Sv*(.8+.3*o)*d)}}e.needsUpdate=!0,i.needsUpdate=!0}setLines(t,e,i,s,r=new Uint8Array(0),a=new Uint8Array(0),o){this.setIsl(t,i,r,a,o),oh(this.feederGeo,e),this.feederGeo.computeBoundingSphere(),this.feederShown=s,this.applyLinkBright()}setIsl(t,e,i=new Uint8Array(0),s=new Uint8Array(0),r){const a=new Zt(new Float32Array(t),3);a.setUsage(Kn),this.islGeo.setAttribute("position",a),this.islGeo.setDrawRange(0,t.length/3);const o=t.length/3,l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o);for(let d=0;d+1<o;d+=2){l[d+1]=1;const f=d>>1,g=r?r[f]:Math.abs(Math.sin(t[d*3]*91.7+t[d*3+1]*47.3+t[d*3+2]*13.1)*43758.5453)%1;c[d]=g,c[d+1]=g;const _=s[f]??0?.55:0;h[d]=_,h[d+1]=_}this.islGeo.setAttribute("aT",new Zt(l,1)),this.islGeo.setAttribute("aSeed",new Zt(c,1)),this.islGeo.setAttribute("aCross",new Zt(h,1));const u=new Zt(new Float32Array(t.length),3);u.setUsage(Kn),this.islGeo.setAttribute("aOther",u),this.syncIslOther(),this.islKind=i,this.islShown=e,this.applyLinkBright()}moveIsl(t){const e=this.islGeo.getAttribute("position");if(!e)return!1;const i=e.array,s=i.length/6;return t(i)!==s?!1:(e.needsUpdate=!0,this.syncIslOther(),!0)}islLineCount(){const t=this.islGeo.getAttribute("position");return t?t.count/2:0}syncIslOther(){const t=this.islGeo.getAttribute("position"),e=this.islGeo.getAttribute("aOther");if(!t||!e)return;const i=t.array,s=e.array;for(let r=0;r+5<i.length;r+=6)s[r]=i[r+3],s[r+1]=i[r+4],s[r+2]=i[r+5],s[r+3]=i[r],s[r+4]=i[r+1],s[r+5]=i[r+2];e.needsUpdate=!0}setLayerBright(t,e){this.bright[t]=e,this.applyLayerLook(t)}setLayerOpacity(t,e){this.opacity[t]=Math.max(0,Math.min(1,e)),this.applyLayerLook(t)}applyLayerLook(t){(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setLayerHue(t,e){this.hue[t]=(e%360+360)%360,(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setGalaxyLayer(t){this.galaxyOn!==t&&(this.galaxyOn=t,t?this.applyGalaxyLook():(this.galaxyGroup.visible=!1,this.galaxyEquatorMat.uniforms.uOpacity.value=0,this.galaxyDonutMat.uniforms.uGain.value=0,this.clearSgrHold()))}setEarthLayer(t){this.earthOn!==t&&(this.earthOn=t,this.applyEarthLook())}setCoastLayer(t){this.coastOn!==t&&(this.coastOn=t,t?this.applyCoastLook():(this.coastLine.visible=!1,this.coastMat.uniforms.uOpacity.value=0))}setShellsLayer(t){this.shellsOn!==t&&(this.shellsOn=t,this.applyShellsLook())}buildFccShells(){const e=[];wu.forEach((r,a)=>{const o=r.incDeg*Math.PI/180,l=a*40,c=f=>{const g=Math.asin(Math.sin(o)*Math.sin(f))*180/Math.PI,_=l+Math.atan2(Math.cos(o)*Math.sin(f),Math.cos(f))*180/Math.PI;return kn(g,_,r.altKm)};for(let f=0;f<192;f++)e.push(...c(f/192*Math.PI*2),...c((f+1)/192*Math.PI*2));const h=`FCC-authorized · ${r.altKm} km · ${r.incDeg}°${r.note?` (${r.note})`:""}`,u=Yv(h);this.shellLabelMats.push(u.material);const d=c(Math.PI/2+a*.35);u.position.set(d[0]*1.012,d[1]*1.012,d[2]*1.012),this.shellGroup.add(u)});const i=new Se;i.setAttribute("position",new be(e,3));const s=new as(i,this.shellMat);s.frustumCulled=!1,this.shellGroup.add(s);for(const r of[.9975,1.0025]){const a=new as(i,this.shellHaloMat);a.scale.setScalar(r),a.frustumCulled=!1,this.shellGroup.add(a)}this.shellGroup.renderOrder=1,this.scene.add(this.shellGroup),this.applyShellsLook()}applyShellsLook(){const t=this.bright.shells??1,e=this.opacity.shells??1,i=Ve([.62,.71,1],this.hue.shells??us(Ue.shells),Math.max(0,t)),s=this.shellsOn&&t>.02&&e>.02;this.shellMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellHaloMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellMat.uniforms.uOpacity.value=s?Math.min(.9,.5*Math.pow(t,.8)*e):0,this.shellHaloMat.uniforms.uOpacity.value=s?Math.min(.35,.16*Math.pow(t,.8)*e):0;for(const r of this.shellLabelMats)r.opacity=s?Math.min(.95,.62*Math.pow(t,.6)*e):0,r.color.setRGB(i[0],i[1],i[2]);this.shellGroup.visible=s}async captureJpeg(){await this.ensureGaia8k();const t=this.renderer.domElement,e=Math.max(.25,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight)),i=this.renderer.getContext(),s=Math.min(8192,Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE))||8192,Number(i.getParameter(i.MAX_TEXTURE_SIZE))||8192),r=s>=8192?[8192,4096]:[Math.min(s,4096)];for(const a of r){const o=this.captureAt(a,e);if(o)return o}return this.render(),this.renderer.domElement.toDataURL("image/jpeg",.92)}async upgradeSkyTo8k(){await this.ensureGaia8k();const t=this.gaia8k;if(!t)return;const e=this.starShell.material,i=e.map;i!==t&&(e.map=t,e.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=t,i==null||i.dispose())}setReducedMotion(t){this.reducedMotion=t,this.setMeshFlow(t?0:1),this.setScintillate(t?0:this.scintWanted)}setScintillate(t){this.reducedMotion||(this.scintWanted=Math.max(0,Math.min(1,t))),this.scint=this.reducedMotion?0:Math.max(0,Math.min(1,t)),this.satMat.uniforms.uScint.value=this.scint,this.islMat.uniforms.uScint.value=this.scint,ma.uScint.value=this.scint*.9}setMeshFlow(t){this.islMat.uniforms.uFlow.value=Math.max(0,Math.min(1,t))}zoomBy(t){if(!Number.isFinite(t)||t<=0)return;const{min:e,max:i}=this.zoomLimits();if(this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold){this.sgrDist=hs.clamp(this.sgrDist*t,e,i),this.updateSgrWorld(),this.poseSgrLock();return}const s=hs.clamp(this.camera.position.length()*t,e,i);this.camera.position.setLength(s),this.controls.update()}async ensureGaia8k(){if(this.gaia8k||this.gaia8kTried)return;this.gaia8kTried=!0;const e=this.starShell.material.map;await new Promise(i=>{new nl().load(Qe("textures/gaia-starmap-8k.jpg"),s=>{s.colorSpace=Ie,s.anisotropy=8,s.flipY=!0,s.wrapS=sr,s.wrapT=Bn,this.gaia8k=s,i()},void 0,()=>i())}),e&&this.gaia8k}captureAt(t,e){const i=e>=1?t:Math.max(1,Math.round(t*e)),s=e>=1?Math.max(1,Math.round(t/e)):t,r=this.starShell.material,a=r.map,o=this.galaxyDonutMat.uniforms.uGaia.value,l=new pi(i,s,{minFilter:on,magFilter:on,format:ln,type:Tn,colorSpace:Ie}),c=this.renderer.getPixelRatio(),h=this.camera.aspect,u=this.satMat.uniforms.uScale.value;try{this.gaia8k&&(r.map=this.gaia8k,r.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=this.gaia8k),this.renderer.setPixelRatio(1),this.renderer.setRenderTarget(l),this.camera.aspect=i/s,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=s*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,this.renderer.render(this.scene,this.camera);const d=new Uint8Array(i*s*4);this.renderer.readRenderTargetPixels(l,0,0,i,s,d);const f=document.createElement("canvas");f.width=i,f.height=s;const g=f.getContext("2d");if(!g)return null;const _=g.createImageData(i,s),m=i*4;for(let p=0;p<s;p++){const w=(s-1-p)*m;_.data.set(d.subarray(w,w+m),p*m)}return g.putImageData(_,0,0),f.toDataURL("image/jpeg",.9)}catch{return null}finally{this.renderer.setRenderTarget(null),this.renderer.setPixelRatio(c),this.camera.aspect=h,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=u,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,a&&(r.map=a,r.needsUpdate=!0),this.galaxyDonutMat.uniforms.uGaia.value=o,l.dispose()}}setOrbitLayer(t){this.orbitOn!==t&&(this.orbitOn=t,t?this.applyTrailBright():this.trailLine.visible=!1)}applyTrailBright(){const t=this.bright.orbit??1,e=this.opacity.orbit??1,i=Ve([.12,.72,.92],this.hue.orbit??188,t),s=this.trailLine.material;s.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),s.uniforms.uOpacity.value=Math.min(1,.92*Math.pow(t,1.2)*e),this.trailLine.visible=this.orbitOn&&this.trailHeld&&t>.02&&e>.02}applyGalaxyLook(){const t=this.bright.galaxy??1,e=this.opacity.galaxy??1,i=Ve([1,.694,.29],this.hue.galaxy??32,t);this.galaxyEquatorMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.galaxyEquatorMat.uniforms.uOpacity.value=Math.min(1,.92*e),this.galaxyDonutMat.uniforms.uTint.value.set(i[0],i[1],i[2]),this.galaxyDonutMat.uniforms.uGain.value=Math.min(1.35,Math.pow(t,.7))*e,this.galaxyGroup.visible=this.galaxyOn&&(t>.02||e>.02)&&e>.02}applyEarthLook(){const t=this.bright.earth??1,e=this.opacity.earth??1,i=us(Ue.earth),s=this.hue.earth??i,r=Ve(pa(Ue.earth),s,1),a=Math.abs((s-i+540)%360-180),o=Math.max(0,Math.min(1,a/18));this.earthMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.earthMat.uniforms.uLum.value=Math.max(0,t)*e,this.earthMat.uniforms.uMix.value=o,this.atmoMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.atmoMat.uniforms.uLum.value=Math.max(0,t)*e;const l=this.earthOn&&t>.02&&e>.02;this.earthMesh.visible=l,this.atmoMesh.visible=l}applyCoastLook(){const t=this.bright.coast??1,e=this.opacity.coast??1,i=Ve([.91,.89,.86],this.hue.coast??us(Ue.coast),Math.max(0,t)),s=.55+.9*Math.pow(Math.max(0,t),.65);this.coastMat.uniforms.uColor.value.setRGB(i[0]*s,i[1]*s,i[2]*s),this.coastMat.uniforms.uOpacity.value=this.coastOn&&t>.02&&e>.02?Math.min(1,(.42+.58*Math.pow(t,.5))*e):0,this.coastLine.visible=this.coastOn&&t>.02&&e>.02}applyLinkBright(){const t=this.bright.isl??1,e=this.bright.feeder??1,i=this.opacity.isl??1,s=this.opacity.feeder??1,r=Ve([.18,.878,.784],this.hue.feeder??174,e);if(this.islMat.uniforms.uOpacity.value=this.islShown&&t>.02&&i>.02?Math.min(1,.24*Math.pow(t,1.45)*i):0,this.feederMat.uniforms.uOpacity.value=this.feederShown&&e>.02&&s>.02?Math.min(1,.78*Math.pow(e,1.25)*s):0,this.islMat.uniforms.uColor.value.setRGB(1,1,1),this.feederMat.uniforms.uColor.value.setRGB(r[0],r[1],r[2]),this.islSegs.visible=this.islShown&&t>.02&&i>.02,this.feederSegs.visible=this.feederShown&&e>.02&&s>.02,this.paintIslColors(),this.pathShown){const a=Ve([1,.945,.659],this.hue.isl??44,t);this.pathMat.uniforms.uOpacity.value=Math.min(1,.95*Math.pow(t,1.25)*i),this.pathMat.uniforms.uColor.value.setRGB(a[0],a[1],a[2]),this.pathSegs.visible=!0}}paintIslColors(){const t=this.islGeo.getAttribute("position"),e=t?t.count:0;if(e<=0)return;let i=this.islGeo.getAttribute("aColor");(!i||i.count!==e)&&(i=new Zt(new Float32Array(e*3),3),i.setUsage(Kn),this.islGeo.setAttribute("aColor",i));const s=i.array,r=["leo53","leo43","polar","raising","deorbit","vleo"],a=Ve([.878,.706,.227],this.hue.isl??44,this.bright.isl??1),o=this.opacity.isl??1;for(let l=0;l<e;l++){const c=this.islKind[l],h=r[c],u=h?Ve(os[h],this.hue[h]??sl(os[h]),this.bright[h]??1):a,d=h?this.opacity[h]??1:o,f=l*3;s[f]=u[0]*d,s[f+1]=u[1]*d,s[f+2]=u[2]*d}i.needsUpdate=!0}setUsers(t){this.userMesh.count=t.length;for(let e=0;e<t.length;e++){const[i,s,r]=kn(t[e].lat,t[e].lon,24);this.dummy.position.set(i,s,r),this.dummy.quaternion.identity(),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.userMesh.setMatrixAt(e,this.dummy.matrix)}this.userMesh.instanceMatrix.needsUpdate=!0}setUserPath(t){oh(this.pathGeo,t),this.pathGeo.computeBoundingSphere(),this.pathShown=t.length>=6,this.pathShown?this.applyLinkBright():(this.pathMat.uniforms.uOpacity.value=0,this.pathSegs.visible=!1)}setDishLook(t){if(!t){this.dishGroup.visible=!1,this.dishLook=null,this.packets.count=0;for(const a of this.holoBeams)Yr(a);this.fly=null,this.nadirHold=!1,this.clearSgrHold(),this.controls.enabled=!0;return}const e=new I(...kn(t.lat,t.lon,t.altKm??.012)),i=new I(t.dir[0],t.dir[1],t.dir[2]).normalize();this.dishLook={origin:e,boresight:i,locks:Gv(t)},this.dishGroup.visible=!0;const s=new I(0,1,0);this.dishGroup.position.copy(e),this.dishPanel.quaternion.setFromUnitVectors(s,i),this.dishPanel.position.copy(i.clone().multiplyScalar(.004));const r=e.clone().normalize();this.dishStem.position.copy(r.clone().multiplyScalar(-.006)),this.dishStem.quaternion.setFromUnitVectors(s,r),t.frame&&this.frameToDish(e,i)}frameToDish(t,e){this.clearSgrHold();const{min:i,max:s}=this.zoomLimits(),[r,a,o]=id({location:[t.x,t.y,t.z],camera:[this.camera.position.x,this.camera.position.y,this.camera.position.z],minDist:i,maxDist:s});this.startFly(new I(r,a,o))}frameSgrA(){if(!this.galaxyOn){this.clearSgrHold();return}this.updateSgrWorld();const{min:t,max:e}=this.zoomLimits();this.sgrDist=hs.clamp(e,t,e),this.sgrHold=!0,this.controls.enableZoom=!0,this.syncLensScale(),this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist))}setSgrZoom(t){if(!this.galaxyOn){this.clearSgrHold();return}const{min:e,max:i}=this.zoomLimits(),s=Math.max(0,Math.min(1,t));this.sgrDist=i+s*(e-i),this.sgrHold=!0,this.nadirHold=!0,this.controls.enableZoom=!0,this.fly=null,this.controls.enabled=!0,this.updateSgrWorld(),this.poseSgrLock()}sgrZoomT(){const{min:t,max:e}=this.zoomLimits();return e<=t?0:Math.max(0,Math.min(1,(e-this.sgrDist)/(e-t)))}setSgrScale(t){this.sgrScale=Math.max(0,Math.min(1,t)),this.syncLensScale()}sgrScaleT(){return this.sgrScale}skyProbe(t){this.setSun(t),this.updateSgrWorld(),this.galaxyDonut.updateMatrixWorld(!0);const e=new I().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();return{sgr:this.sgrWorld.toArray(),marker:e.toArray(),shell:this.starShell.matrixWorld.toArray()}}updateSgrWorld(){this.starShell.updateMatrixWorld(!0),this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize()}poseSgrLock(){this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist),this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)}clearSgrHold(){this.sgrHold&&this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold&&(this.nadirHold=!1),this.sgrHold=!1,this.controls.enableZoom=!0}startFly(t){this.nadirHold=!0,!(t.distanceToSquared(this.camera.position)<1e-8)&&(this.fly={from:this.camera.position.clone(),to:t,t:0},this.controls.enabled=!1)}updateDishLocks(t){this.dishLook&&(this.dishLook.locks=t.map(e=>({pos:new I(...e.pos),role:e.role,strength:e.strength})))}pickEarth(t,e){const i=this.renderer.domElement.getBoundingClientRect(),s=new Dt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),r=new Jc;r.setFromCamera(s,this.camera);const a=r.ray.origin,o=r.ray.direction,l=o.dot(o),c=2*a.dot(o),h=a.dot(a)-1,u=c*c-4*l*h;if(u<0)return null;const d=Math.sqrt(u);let f=(-c-d)/(2*l);if(f<0&&(f=(-c+d)/(2*l)),f<0)return null;const g=a.x+o.x*f,_=a.y+o.y*f,m=a.z+o.z*f,p=g,w=-m,M=Math.atan2(_,Math.hypot(p,w))*180/Math.PI,L=Math.atan2(w,p)*180/Math.PI;return{lat:M,lon:L}}setTrail(t){if(!t||t.length<6){this.trailHeld=!1,this.trailLine.visible=!1;return}const e=t.length/3,i=new Float32Array(e*3);let s=0;for(let r=0;r<e;r++){const a=t[r*3],o=t[r*3+1],l=t[r*3+2];if(a===0&&o===0&&l===0)continue;const[c,h,u]=Ni(a,o,l);i[s*3]=c,i[s*3+1]=h,i[s*3+2]=u,s++}if(s<2){this.trailHeld=!1,this.trailLine.visible=!1;return}this.trailGeo.setAttribute("position",new Zt(i,3)),this.trailGeo.setDrawRange(0,s),this.trailGeo.computeBoundingSphere(),this.trailHeld=!0,this.applyTrailBright()}pick(t,e,i,s){const r=this.renderer.domElement.getBoundingClientRect(),a=new Dt((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),o=new Jc;o.setFromCamera(a,this.camera);const l=o.ray.origin,c=o.ray.direction;let h=-1,u=.03;const d=this.camera.position.length();u*=d*.45;for(let f=0;f<this.satCount;f++){if(!s[i[f].kind])continue;const g=this.satScene[f*3],_=this.satScene[f*3+1],m=this.satScene[f*3+2];if(Math.hypot(g,_,m)<1.02)continue;const w=g-l.x,S=_-l.y,M=m-l.z,L=w*c.x+S*c.y+M*c.z;if(L<0)continue;const T=l.x+c.x*L-g,R=l.y+c.y*L-_,P=l.z+c.z*L-m,b=Math.hypot(T,R,P);b<u&&(u=b,h=f)}return h}satScenePos(t){return[this.satScene[t*3],this.satScene[t*3+1],this.satScene[t*3+2]]}async loadCoastlines(t){try{const e=await fetch(Qe("data/coastline.bin"));if(!e.ok)return;const i=new Float32Array(await e.arrayBuffer()),s=new Se;s.setAttribute("position",new Zt(i,3)),t.geometry.dispose(),t.geometry=s,this.applyCoastLook()}catch{}}setSun(t){this.starShell.rotation.y=-hd(t)}applyHorizonGrab(){const t=this.camera.position.length();if(t<1e-6)return;const{min:e,cover:i}=this.zoomLimits(),s=i*.92,r=e+.012;let a=0;if(t<=r)a=1;else if(t<s){const c=(s-t)/(s-r);a=c*c*(3-2*c)}if(this.controls.rotateSpeed=.6*(1-.42*a),this.camera.up.copy(this.worldUp),a<=.001){this.camera.lookAt(0,0,0);return}this.nadir.copy(this.camera.position).multiplyScalar(1/t),this.ahead.copy(this.worldUp).addScaledVector(this.nadir,-this.worldUp.dot(this.nadir)),this.ahead.lengthSq()<1e-8&&(this.ahead.set(1,0,0).addScaledVector(this.nadir,-this.nadir.x),this.ahead.lengthSq()<1e-8&&this.ahead.set(0,0,1).addScaledVector(this.nadir,-this.nadir.z)),this.ahead.normalize();const o=Math.asin(Math.min(.999,1/t)),l=a*o;this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(l)).addScaledVector(this.ahead,Math.sin(l)),this.visualUp.copy(this.worldUp).lerp(this.nadir,a).normalize(),this.camera.up.copy(this.visualUp),this.camera.lookAt(this.camera.position.x+this.lookDir.x,this.camera.position.y+this.lookDir.y,this.camera.position.z+this.lookDir.z)}render(){const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.frameMs)/1e3));if(this.frameMs=t,this.controls.dampingFactor=1-Math.pow(1-this.dampBase,e*60),this.camera.up.copy(this.worldUp),this.controls.target.set(0,0,0),this.fly){this.fly.t=Math.min(1,this.fly.t+e/.45);const a=1-(1-this.fly.t)**3;this.camera.position.lerpVectors(this.fly.from,this.fly.to,a);const o=this.fly.from.length(),l=this.fly.to.length();this.camera.position.setLength(o+(l-o)*a),this.camera.lookAt(0,0,0),this.fly.t>=1&&(this.fly=null,this.controls.enabled=!0,this.controls.update())}else this.sgrHold||this.controls.update();if(this.sgrHold&&!this.fly){this.controls.update();const{min:a,max:o}=this.zoomLimits();this.sgrDist=hs.clamp(this.camera.position.length(),a,o),this.updateSgrWorld(),this.poseSgrLock()}else this.fly||this.nadirHold?(this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)):this.applyHorizonGrab();const i=this.camera.position,s=t*.001;this.islMat.uniforms.uCam.value.copy(i),this.feederMat.uniforms.uCam.value.copy(i),this.pathMat.uniforms.uCam.value.copy(i),this.coastMat.uniforms.uCam.value.copy(i),this.shellMat.uniforms.uCam.value.copy(i),this.shellHaloMat.uniforms.uCam.value.copy(i),this.pulseGateways(s);const r=this.reducedMotion?12.5:s;this.strobeMat.uniforms.uTime.value=r,this.islMat.uniforms.uTime.value=r,this.satMat.uniforms.uTime.value=r,ma.uTime.value=r,this.dishLook&&this.poseHoloBeams(s),this.galaxyOn&&(this.galaxyDonut.lookAt(i),this.starShell.updateMatrixWorld(!0),this.shellInv.copy(this.starShell.matrixWorld).invert(),this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv),this.galaxyDonutMat.uniforms.uTime.value=s,this.galaxyEquatorMat.uniforms.uTime.value=this.reducedMotion?0:s),this.renderer.render(this.scene,this.camera)}poseHoloBeams(t){const e=this.dishLook;if(!e)return;const{origin:i,boresight:s,locks:r}=e,a=[8,6,2];let o=0;if(r.length===0){const l=Wv(i,s,Vv);o+=ah(this.holoBeams[0],this.dummy,this.packets,s,l,t,.7,o,6,!1);for(let c=1;c<this.holoBeams.length;c++)Yr(this.holoBeams[c]);this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0);return}for(let l=0;l<this.holoBeams.length;l++){const c=r[l],h=this.holoBeams[l];if(!c||c.strength<.02){Yr(h);continue}const u=c.pos.clone().sub(i),d=Math.max(.035,u.length());if(u.lengthSq()<1e-10){Yr(h);continue}u.normalize(),o+=ah(h,this.dummy,this.packets,u,d,t,c.strength,o,a[l]??0,!0)}this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0)}}function Gv(n){var t;return(t=n.locks)!=null&&t.length?n.locks.map(e=>({pos:new I(...e.pos),role:e.role,strength:e.strength})):n.lock?[{pos:new I(...n.lock),role:"active",strength:1}]:[]}function Hv(n,t){const e=Xv(8317183,16769162,t),i=new Ee(n,e);i.frustumCulled=!1,i.visible=!1;const s=[];for(let o=0;o<5;o++)s.push($v(10285055));const r=new Ee(new lr(.01,0),new wn({color:8317183,transparent:!0,opacity:.95,blending:Je,depthWrite:!1})),a=new Ee(new lr(.016,0),new wn({color:16726858,transparent:!0,opacity:.55,blending:Je,depthWrite:!1,wireframe:!0}));return r.visible=!1,a.visible=!1,{cone:i,coneMat:e,rings:s,mark:r,markWire:a}}function Yr(n){n.cone.visible=!1,n.mark.visible=!1,n.markWire.visible=!1;for(const t of n.rings)t.visible=!1}function ah(n,t,e,i,s,r,a,o,l,c){const h=new I(0,1,0),u=new mi().setFromUnitVectors(h,i);n.cone.visible=!0,n.coneMat.uniforms.uOpacity.value=.9*a,n.coneMat.uniforms.uTime.value=r,n.cone.position.copy(i).multiplyScalar(s*.5),n.cone.quaternion.copy(u);const d=Ph(s);n.cone.scale.set(d.radial,d.length,d.radial);const f=n.rings.length;for(let _=0;_<f;_++){const m=(r*.22+_/f)%1,p=.012+m*Math.max(.02,s-.02),w=Math.min(1,p/Math.max(s,1e-4));n.rings[_].visible=!0,qv(n.rings[_],i,u,p,nd(s,w),(1-m)*.8*a)}if(c){const _=i.clone().multiplyScalar(s);n.mark.visible=!0,n.markWire.visible=!0,n.mark.position.copy(_),n.markWire.position.copy(_);const m=1+.18*Math.sin(r*5);n.mark.scale.setScalar(m*(.72+.28*a)),n.markWire.scale.setScalar((1.15+.2*Math.sin(r*3.4+1.2))*(.72+.28*a)),n.mark.material.opacity=.95*a,n.markWire.material.opacity=.55*a,n.mark.material.color.set(a>.8?8317183:16769162)}else n.mark.visible=!1,n.markWire.visible=!1;const g=new Bt(a>.8?12186879:16769162);for(let _=0;_<l;_++){const p=.01+(r*.42+_/Math.max(1,l))%1*Math.max(.02,s-.02);t.position.copy(i).multiplyScalar(p),t.quaternion.copy(u),t.scale.setScalar(.75+.25*a),t.updateMatrix(),e.setMatrixAt(o+_,t.matrix),e.setColorAt(o+_,g)}return l}const Vv=1.094;function Wv(n,t,e){const i=2*n.dot(t),s=n.lengthSq()-e*e,r=i*i-4*s;if(r<=0)return .086;const a=Math.sqrt(r),o=(-i+a)/2;return!Number.isFinite(o)||o<.03?.086:Math.min(o,.16)}function Xv(n,t,e){return new Re({uniforms:{uTime:{value:0},uColor:{value:new Bt(n)},uTip:{value:new Bt(t)},uOpacity:{value:.9},uFlow:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:pn,blending:Je})}function $v(n){const t=new Ee(new Al(.9,1,48),new wn({color:n,transparent:!0,opacity:.7,side:pn,blending:Je,depthWrite:!1}));return t.frustumCulled=!1,t}function qv(n,t,e,i,s,r){n.position.copy(t).multiplyScalar(i),n.quaternion.copy(e),n.scale.set(s,s,s),n.material.opacity=r}function Yv(n){const i=document.createElement("canvas"),s=i.getContext("2d");s.font="500 44px -apple-system, system-ui, sans-serif";const r=Math.ceil(s.measureText(n).width)+32;i.width=r,i.height=72,s.font="500 44px -apple-system, system-ui, sans-serif",s.fillStyle="#ffffff",s.textBaseline="middle",s.fillText(n,16,i.height/2);const a=new Z_(i);a.colorSpace=Ie;const o=new gu({map:a,transparent:!0,depthWrite:!1,depthTest:!0,opacity:.4}),l=new q_(o),c=.031;return l.scale.set(c*i.width/i.height,c,1),l}function oh(n,t){n.setAttribute("position",new Zt(t,3)),n.setDrawRange(0,t.length/3)}const jv=(17+45/60+40.04/3600)/24*Math.PI*2,Kv=-29.00781111111111*Math.PI/180;function Zv(n,t,e){const i=Math.cos(t)*Math.cos(n),s=Math.sin(t),r=Math.cos(t)*Math.sin(n);return new I(i,s,r).multiplyScalar(e)}function Jv(n){const t=new Ai,e=new vu(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;const i=new Re({uniforms:{uColor:{value:new Bt(16757066)},uOpacity:{value:.92},uTime:{value:0}},vertexShader:Ov,fragmentShader:kv,transparent:!0,depthWrite:!1,depthTest:!0,side:Fe,toneMapped:!1}),s=new Ee(new Li(27.92,96,72),i);s.frustumCulled=!1,s.renderOrder=-5,t.add(s);const r=new Re({uniforms:{uGaia:{value:e},uSgr:{value:n.clone().normalize()},uWorldToShell:{value:new Wt},uTint:{value:new Bt(1,.694,.29)},uGain:{value:1},uTime:{value:0},uBsh:{value:Ih},uBph:{value:Uv},uBph2:{value:Iv}},vertexShader:Nv,fragmentShader:Fv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ri,side:Xn,toneMapped:!1}),a=new Ee(new wl(1,128),r);return a.position.copy(n).multiplyScalar(Dh),a.lookAt(0,0,0),a.renderOrder=-4,a.frustumCulled=!1,t.add(a),t.frustumCulled=!1,{group:t,equator:s,equatorMat:i,donut:a,donutMat:r}}const ma={uScint:{value:0},uTime:{value:0}};function Qv(n){const t=new wn({side:Fe,depthWrite:!1,depthTest:!1,fog:!1,color:0});t.onBeforeCompile=i=>{i.uniforms.uScint=ma.uScint,i.uniforms.uTime=ma.uTime,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float uScint;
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
        #endif`)},new nl().load(Qe("textures/gaia-starmap.jpg"),i=>{i.colorSpace=Ie,i.anisotropy=8,i.flipY=!0,i.wrapS=sr,i.wrapT=Bn,t.map=i,t.color.setRGB(1.38,1.34,1.42),t.needsUpdate=!0,n==null||n(i)});const e=new Ee(new Li(28,96,72),t);return e.frustumCulled=!1,e.renderOrder=-10,e}const Au=`<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;function ii(n){return`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${Au}${n}</svg>`}function jr(n){return`<text x="13" y="24.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.2" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${n}</text>`}const ga={leo53:ii(jr("53")),leo43:ii(jr("43")),vleo:ii(jr("V")),newest:ii(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${jr("NEW")}`),dtc:ii('<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>'),polar:ii('<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>'),raising:ii('<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>'),deorbit:ii('<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>'),gateway:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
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
  </svg>`},Cu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${Au}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${Ue.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${Ue.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${Ue.leo43}" stroke="none"/>
</svg>`,Ru=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`,Lu=`<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`,Pu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3.2 14.4 10.4 22.4 22.8 4.2"/>
</svg>`,Du=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`,Iu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" aria-hidden="true">
  <path d="M13 4.6v16.8"/>
</svg>`,Uu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true">
  <circle cx="13" cy="13" r="7.35"/>
</svg>`,Nu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`,Fu=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8.1 7.2a7.35 7.35 0 1 1-1.55 5.55"/>
  <path d="M8.1 3.4v4.5H3.6"/>
</svg>`;function cs(n,t){return`<span class="ui-mark ${n}" aria-hidden="true">${t}</span>`}function tx(n){return`<span class="ui-tile" style="color:${Ue[n]}" aria-hidden="true">${ga[n]}</span>`}function Si(n,t,e){return`<div class="ui-item">${n}<p><b>${t}.</b> ${e}</p></div>`}function ex(){const n=[Si(cs("ui-btn",'<span class="tool-letters">Ui</span>'),"Ui","This page. Covers the globe down to the home bar. Tap it again to close."),Si(cs("about-btn",'<span class="tool-letters">i</span>'),"Information","Full-screen data sheet. Catalog, model, and credits. Tap it again to close."),Si(cs("dish-btn",Ru),"Location","This dish. On the iPhone app, join Starlink Wi-Fi so the phone can reach 192.168.100.1; the terminal’s GPS and look angle lock the hologram. The vibealive.us web globe cannot reach that LAN address from the browser, so Location uses device GPS and a modeled look only. First tap starts tracking. Second tap hides coordinates. Third tap stops."),Si(cs("net-btn",Cu),"Equipment","Opens the layer stack on the left. Tap again to put it away."),Si(cs("scint-btn",Lu),"Scintillate","Makes the stars, satellites, and laser links twinkle and flicker. Tap again to calm the sky. It stays still while Reduce Motion is on."),Si(cs("capture-btn",Du),"Capture","Saves an 8K render of the globe to Photos, sampling the NASA SVS 4851 Gaia map. That is the only export.")].join(""),t={polar:"Near-polar paths. Cover far north and south the mid-latitude shells miss.",leo53:"Most of the working fleet — what a mid-latitude dish usually sees.",leo43:"Flatter paths. More time over the tropics and warmer latitudes.",vleo:"Much lower birds (~330–370 km), including Direct-to-Cell. Still usable as serving sat and laser hop.",newest:"Strobes the three most recent Starlink launches so a fresh train stands out. Tap one for its launch date.",dtc:"Direct to Cell birds — cell towers in space for ordinary phones. Pink ripples mark them.",raising:"New launches still climbing. Visible, but skipped for serving and laser hops.",deorbit:"Coming down (below ~315 km). Shown for completeness; skipped by routing.",gateway:"Live ground stations. The modeled dish path exits here into fiber.",planned:"Filed or reported sites, not confirmed live. Dimmer; never a path exit.",isl:"Up to three nearest-neighbour lasers per bird inside its shell, about one bird in a hundred hopping to the shell above or below, each link lit by chance. Light pulses run along them. Not live SpaceX traffic.",feeder:"One live gateway to one satellite overhead. A modeled landing point, not live traffic.",orbit:"~96 minutes of path for the selected or dish-locked bird — about one trip around Earth.",earth:"Night Earth and city lights. Off hides the globe and atmosphere.",coast:"Glowing continent outlines. A map, not country borders.",shells:"Soft glowing rings for the FCC-authorized Gen2 shells (DA 26-36, Jan 2026). Reference only, not satellites.",galaxy:"Milky Way band plus a lensed Sagittarius A*. Tap to fly onto the Earth–black-hole line; leave the tile or turn the layer off to unlock."},e=[...Ll,...Pl].map(i=>Si(tx(i),qs[i],t[i])).join("");return`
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
      Tap Equipment to hang a 12 mm icon column on the right, no panel.
      Newest launches sits on top, then Polar through Orbital path, with Direct to Cell under VLEO.
      Earth, Continents, and Galactic center sit in their own three-tile stack at the bottom.
      Active tiles glow in their color. Inactive tiles dim.
    </p>
    ${e}
    <h2>Notes window</h2>
    <p>
      Tap any stack icon and a window opens just left of the stack. Hue and luminosity sliders float beside the stack,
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
      <span class="sheet-btn sheet-mark" style="color:${Ue.polar}">${ga.polar}</span>
      <span class="sheet-btn sheet-check">${Pu}</span>
      <span class="sheet-btn vis-on on">${Iu}</span>
      <span class="sheet-btn vis-off">${Uu}</span>
      <span class="sheet-btn sheet-save">${Nu}</span>
      <span class="sheet-btn sheet-reset">${Fu}</span>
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
  `}const nx=1,ix=1,Nn=0,Ys=2.25,Ou="meshweave.layerLook.v1",sx=["globalweave.layerLook.v1","orbitweave.layerLook.v1"];function Fn(n){return ra.includes(n)}function ds(n){return Math.max(Nn,Math.min(Ys,n))}function fs(n){return(n%360+360)%360}function js(n){return Math.max(0,Math.min(1,n))}function _a(n){return{lum:nx,hue:us(Ue[n]),opacity:ix}}function rx(){const n=Object.fromEntries(di.map(t=>[t,_a(t)]));try{const t=[Ou,...sx].map(i=>localStorage.getItem(i)).find(i=>i),e=JSON.parse(t||"");if(e&&typeof e=="object")for(const i of di){const s=e[i];if(!s||typeof s!="object")continue;const r=Number(s.lum),a=Number(s.hue),o=Number(s.opacity);if(Number.isFinite(r)&&(n[i].lum=ds(r)),Number.isFinite(a)&&(n[i].hue=fs(a)),Number.isFinite(o)&&(n[i].opacity=js(o)),Fn(i))if(s.own===!0)n[i].own=!0;else if(s.own===!1)n[i].own=!1;else{const l=_a(i);(n[i].hue!==l.hue||Math.abs(n[i].lum-l.lum)>.001)&&(n[i].own=!0)}}}catch{}return n}function lh(n){try{localStorage.setItem(Ou,JSON.stringify(n))}catch{}}function ax(n,t,e,i,s,r,a,o,l,c,h,u=()=>{}){var tt,mt,pt,kt;n.innerHTML=`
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
          ${Ru}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${Cu}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${Lu}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — save to Photos">
          ${Du}<span class="sr">Capture</span>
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
            ${Eu.map(A=>{const V=A.areaM2==null?"not published":`est. ${bu(A.areaM2).map(Q=>Q.toFixed(0)).join("–")} kW`;return`<tr><td>${A.name}</td><td>${A.arrays}${A.areaM2!=null?` · ${A.areaM2} m²`:""}<br><small>${A.areaNote}</small></td><td>${V}</td><td>${A.comms}</td></tr>`}).join("")}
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
          ${ex()}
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
  `;const d=n.querySelector("#dock-tiles"),f=n.querySelector("#dock-globe"),g=n.querySelector("#dock"),_=n.querySelector("#bright-panel"),m=n.querySelector("#hue-slide"),p=n.querySelector("#hue-thumb"),w=n.querySelector("#opacity-slide"),S=n.querySelector("#opacity-fill"),M=n.querySelector("#opacity-thumb"),L=n.querySelector("#lum-slide"),T=n.querySelector("#lum-fill"),R=n.querySelector("#lum-thumb"),P=n.querySelector("#hue-readout"),b=n.querySelector("#lum-readout"),y=n.querySelector("#opacity-readout"),D=n.querySelector("#sgr-scale"),z=n.querySelector("#sgr-scale-slide"),G=n.querySelector("#sgr-scale-fill"),q=n.querySelector("#sgr-scale-thumb"),nt=n.querySelector("#clock");let K="";const Z=rx();let W=null;const st=n.querySelector("#tray"),Mt=n.querySelector("#copy-pane"),ut=n.querySelector("#layer-info"),zt=n.querySelector("#data-sheet"),te=n.querySelector("#ui-sheet"),J=n.querySelector("#info-toggle"),at=n.querySelector("#ui-toggle"),yt=n.querySelector("#net-toggle"),dt=()=>{Mt.classList.toggle("open",ut.classList.contains("open"))},Lt=()=>{n.classList.toggle("sheet-open",zt.classList.contains("open")||te.classList.contains("open"))},Ut=()=>{zt.classList.remove("open"),J.classList.remove("on"),J.setAttribute("aria-expanded","false"),Lt()},Ft=()=>{te.classList.remove("open"),at.classList.remove("on"),at.setAttribute("aria-expanded","false"),Lt()},ae=A=>co(Ue[A],Z[A].hue,Z[A].lum),Yt=A=>{const V=n.querySelector(`.layer[data-layer="${A}"]`);V&&(V.style.color=ae(A))},oe=A=>{const V=ae(A);if(Yt(A),W===A){_.style.setProperty("--bright",V),_.style.setProperty("--look-base",co(Ue[A],Z[A].hue,1)),ut.style.setProperty("--look",V);const Q=ut.querySelector(".sheet-mark");Q&&(Q.style.color=V)}for(const Q of n.querySelectorAll(`.inspect-card[data-layer="${A}"]`))Q.style.color=V},N=A=>{const V=fs(A)/360;p.style.bottom=`${V*100}%`;const Q=Math.round(fs(A));m.setAttribute("aria-valuenow",String(Q)),m.setAttribute("aria-valuetext",`${Q} degrees`),P.textContent=`${Q}°`},Ae=A=>{const V=(ds(A)-Nn)/(Ys-Nn);T.style.height=`${V*100}%`,R.style.bottom=`${V*100}%`,L.setAttribute("aria-valuenow",String(Math.round(V*100)));const Q=Math.round(ds(A)*100);L.setAttribute("aria-valuetext",`${Q} percent luminosity`),L.style.setProperty("--glow",V.toFixed(3)),b.textContent=`${Q}%`},Gt=A=>{const V=js(A);S.style.height=`${V*100}%`,M.style.bottom=`${V*100}%`,w.setAttribute("aria-valuenow",String(Math.round(V*100))),w.setAttribute("aria-valuetext",`${Math.round(V*100)} percent opacity`),y.textContent=`${Math.round(V*100)}%`},Ot=A=>{const V=Math.max(0,Math.min(1,A));G.style.height=`${V*100}%`,q.style.bottom=`${V*100}%`,z.setAttribute("aria-valuenow",String(Math.round(V*100)))},St=A=>{D.classList.toggle("open",A),g.classList.toggle("sgr-locked",A)},le=A=>{const V=ut.querySelector("#vis-on"),Q=ut.querySelector("#vis-off");!V||!Q||(V.classList.toggle("on",A),Q.classList.toggle("on",!A),V.setAttribute("aria-pressed",String(A)),Q.setAttribute("aria-pressed",String(!A)))},O=(A,V,Q,_t=!1)=>{if(Z[A].opacity=js(V),Fn(A)&&!_t&&(Z[A].own=!0),c(A,Z[A].opacity),oe(A),W===A&&Gt(Z[A].opacity),A==="isl"&&!_t)for(const bt of ra)Z[bt].own||O(bt,Z[A].opacity,!1,!0)},x=(A,V,Q,_t=!1)=>{if(Z[A].lum=ds(V),Fn(A)&&!_t&&(Z[A].own=!0),s(A,Z[A].lum),oe(A),W===A&&Ae(Z[A].lum),A==="isl"&&!_t)for(const bt of ra)Z[bt].own||x(bt,Z[A].lum,!1,!0);Q&&lh(Z)},v=(A,V,Q,_t=!1)=>{if(Z[A].hue=fs(V),Fn(A)&&!_t&&(Z[A].own=!0),r(A,Z[A].hue),oe(A),W===A&&N(Z[A].hue),A==="isl"&&!_t)for(const bt of ra)Z[bt].own||v(bt,Z[A].hue,!1,!0)},C=()=>{ut.classList.remove("open"),dt()},F=()=>{(W==="galaxy"||ut.dataset.layer==="galaxy")&&l(),ut.classList.remove("open"),ut.innerHTML="",ut.dataset.layer="",_.classList.remove("open"),_.classList.remove("hue-off"),g.classList.remove("expanded"),St(!1),W=null;for(const A of n.querySelectorAll(".layer[data-layer]"))A.classList.remove("picked");dt()},j=()=>{st.classList.remove("dismissing"),st.style.transition="",st.style.transform="",st.style.opacity=""},H=()=>{j(),st.classList.add("open"),n.classList.add("tray-open"),yt.setAttribute("aria-expanded","true")},rt=()=>{j(),st.classList.remove("open"),n.classList.remove("tray-open"),yt.setAttribute("aria-expanded","false"),F()},et=()=>{if(!st.classList.contains("open")||st.classList.contains("dismissing"))return;st.classList.add("dismissing");const A=Math.max(st.getBoundingClientRect().height,280);st.style.transition="transform 0.34s ease-in, opacity 0.34s ease-in",st.style.transform=`translateY(${-A}px)`,st.style.opacity="0";let V=!1;const Q=()=>{V||(V=!0,st.removeEventListener("transitionend",Q),rt())};st.addEventListener("transitionend",Q),window.setTimeout(Q,420)},ct=A=>{var jt,Xt,ne,xe,en,cn,vn,qn;const V=Mv[A];Ut(),Ft(),H();for(const _e of n.querySelectorAll(".layer[data-layer]"))_e.classList.toggle("picked",_e.dataset.layer===A);ut.dataset.layer=A,ut.classList.add("open"),W=A,_.classList.add("open"),_.classList.toggle("hue-off",A==="isl"),g.classList.add("expanded"),St(A==="galaxy"),A==="galaxy"?(Ot(1),h(1),(Xt=(jt=n.querySelector('.layer[data-layer="galaxy"]'))==null?void 0:jt.closest(".chip"))==null||Xt.scrollIntoView({block:"nearest"})):l();const Q=Z[A],_t=ae(A);_.style.setProperty("--bright",_t),_.style.setProperty("--look-base",co(Ue[A],Q.hue,1));{const _e=_a(A);_.style.setProperty("--factory-hue",(fs(_e.hue)/360).toFixed(4)),_.style.setProperty("--factory-lum",((ds(_e.lum)-Nn)/(Ys-Nn)).toFixed(4)),_.style.setProperty("--factory-opacity",js(_e.opacity).toFixed(4))}ut.style.setProperty("--look",_t),N(Q.hue),Gt(Q.opacity),Ae(Q.lum);const bt=((ne=n.querySelector(`.layer[data-layer="${A}"]`))==null?void 0:ne.getAttribute("aria-pressed"))==="true";ut.innerHTML=`<section class="sheet">
      <div class="sheet-head">
        <button type="button" class="sheet-btn sheet-mark" style="color:${_t}" title="${qs[A]}">${ga[A]}<span class="sr">${qs[A]}</span></button>
        <button type="button" class="sheet-btn sheet-check" title="Close notes">${Pu}<span class="sr">Close notes</span></button>
        <button type="button" class="sheet-btn vis-on" id="vis-on" title="On">${Iu}<span class="sr">On</span></button>
        <button type="button" class="sheet-btn vis-off" id="vis-off" title="Off">${Uu}<span class="sr">Off</span></button>
        <button type="button" class="sheet-btn sheet-save" id="bright-save" title="Save">${Nu}<span class="sr">Save</span></button>
        <button type="button" class="sheet-btn sheet-reset" id="bright-reset" title="Reset">${Fu}<span class="sr">Reset</span></button>
      </div>
      <h2>${V.name}</h2>
      <p class="sheet-type">${V.type}</p>
      <p class="sheet-detail">${V.capabilities}</p>
      <p class="sheet-detail">${V.detail}</p>
    </section>`,le(bt),(xe=ut.querySelector(".sheet-check"))==null||xe.addEventListener("click",_e=>{_e.stopPropagation(),C()}),(en=ut.querySelector("#vis-on"))==null||en.addEventListener("click",_e=>{_e.stopPropagation(),t(A,!0),A==="galaxy"&&(St(!0),o())}),(cn=ut.querySelector("#vis-off"))==null||cn.addEventListener("click",_e=>{_e.stopPropagation(),t(A,!1),A==="galaxy"&&(St(!1),l())}),(vn=ut.querySelector("#bright-save"))==null||vn.addEventListener("click",_e=>{_e.stopPropagation(),Fn(A)&&(Z[A].own=!0),lh(Z),oe(A);const Ye=_e.currentTarget;Ye.classList.add("flash"),_.classList.add("saved"),window.setTimeout(()=>{Ye.classList.remove("flash"),_.classList.remove("saved")},720)}),(qn=ut.querySelector("#bright-reset"))==null||qn.addEventListener("click",_e=>{_e.stopPropagation(),Fn(A)&&(Z[A].own=!1);const Ye=_a(A);v(A,Ye.hue,!1,Fn(A)),O(A,Ye.opacity,!1,Fn(A)),x(A,Ye.lum,!0,Fn(A)),A==="galaxy"&&(Ot(1),h(1));const An=_e.currentTarget;An.classList.add("flash"),window.setTimeout(()=>An.classList.remove("flash"),520)}),dt()},Rt=(A,V)=>{var _t;const Q=document.createElement("div");Q.className="chip",Q.innerHTML=`
      <button type="button" class="layer tile" data-layer="${V}" aria-pressed="true" aria-label="${qs[V]}" title="${sh[V]}" style="color:${Ue[V]}">
        ${ga[V]}<span class="sr" data-count>0</span>
      </button>
    `,A.appendChild(Q),(_t=Q.querySelector(".layer"))==null||_t.addEventListener("click",()=>{if(ut.classList.contains("open")&&ut.dataset.layer===V){F();return}V==="galaxy"&&(t(V,!0),o()),ct(V)})};for(const A of Ll)Rt(d,A);for(const A of Pl)Rt(f,A);const it=(A,V)=>{const Q=A.querySelector(".bright-track").getBoundingClientRect();return Q.height<=0?0:Math.max(0,Math.min(1,(Q.bottom-V)/Q.height))},ft=(A,V,Q,_t=()=>{})=>{let bt=!1;A.addEventListener("keydown",xe=>{if(!W)return;const en=xe.shiftKey?.1:.02,cn={ArrowUp:en,ArrowRight:en,ArrowDown:-en,ArrowLeft:-en};xe.key in cn&&(xe.preventDefault(),V(W,Math.max(0,Math.min(1,Q(W)+cn[xe.key]))),_t(W))});const jt=xe=>{W&&(bt=!0,A.classList.add("dragging"),A.setPointerCapture(xe.pointerId),V(W,it(A,xe.clientY)),xe.preventDefault(),xe.stopPropagation())},Xt=xe=>{!bt||!W||(V(W,it(A,xe.clientY)),xe.preventDefault(),xe.stopPropagation())},ne=xe=>{if(bt){bt=!1,A.classList.remove("dragging");try{A.releasePointerCapture(xe.pointerId)}catch{}xe.stopPropagation()}};A.addEventListener("pointerdown",jt),A.addEventListener("pointermove",Xt),A.addEventListener("pointerup",ne),A.addEventListener("pointercancel",ne)};ft(m,(A,V)=>v(A,V*360),A=>fs(Z[A].hue)/360),ft(w,(A,V)=>O(A,V),A=>js(Z[A].opacity)),ft(L,(A,V)=>x(A,Nn+V*(Ys-Nn),!1),A=>(ds(Z[A].lum)-Nn)/(Ys-Nn));{let A=!1;const V=bt=>{A=!0,z.classList.add("dragging"),z.setPointerCapture(bt.pointerId);const jt=it(z,bt.clientY);Ot(jt),h(jt),bt.preventDefault(),bt.stopPropagation()},Q=bt=>{if(!A)return;const jt=it(z,bt.clientY);Ot(jt),h(jt),bt.preventDefault(),bt.stopPropagation()},_t=bt=>{if(A){A=!1,z.classList.remove("dragging");try{z.releasePointerCapture(bt.pointerId)}catch{}bt.stopPropagation()}};z.addEventListener("pointerdown",V),z.addEventListener("pointermove",Q),z.addEventListener("pointerup",_t),z.addEventListener("pointercancel",_t)}for(const A of di)s(A,Z[A].lum),r(A,Z[A].hue),c(A,Z[A].opacity),Yt(A);const Pt=()=>{const A=[...n.querySelectorAll(".layer[data-layer]")].some(V=>V.getAttribute("aria-pressed")==="true");yt.classList.toggle("on",A),yt.setAttribute("aria-pressed",String(A))};yt.addEventListener("click",()=>{[...n.querySelectorAll(".layer[data-layer]")].some(V=>V.getAttribute("aria-pressed")==="true")||i(),st.classList.contains("open")?et():(Ut(),Ft(),F(),H()),Pt()}),(tt=n.querySelector("#dish-toggle"))==null||tt.addEventListener("click",()=>{Ut(),Ft(),e()}),J.addEventListener("click",()=>{if(!zt.classList.contains("open")){Ft(),F(),st.classList.contains("open")&&rt(),zt.classList.add("open"),n.classList.add("sheet-open"),J.classList.add("on"),J.setAttribute("aria-expanded","true");return}Ut()});{const A="meshweave.scintillate.v1",V=n.querySelector("#scint-toggle"),Q=(mt=window.matchMedia)==null?void 0:mt.call(window,"(prefers-reduced-motion: reduce)");let _t=!1;try{_t=localStorage.getItem(A)==="1"}catch{}const bt=()=>{V==null||V.classList.toggle("on",_t),V==null||V.setAttribute("aria-pressed",String(_t));const jt=(Q==null?void 0:Q.matches)??!1;V==null||V.setAttribute("title",jt?"Scintillate — paused while Reduce Motion is on":_t?"Scintillate on — tap to calm the sky":"Scintillate — stars and satellites twinkle"),V==null||V.classList.toggle("still",jt)};V==null||V.addEventListener("click",()=>{_t=!_t;try{localStorage.setItem(A,_t?"1":"0")}catch{}bt(),u(_t)}),(pt=Q==null?void 0:Q.addEventListener)==null||pt.call(Q,"change",bt),bt(),u(_t)}(kt=n.querySelector("#capture-toggle"))==null||kt.addEventListener("click",()=>{Ut(),Ft(),st.classList.contains("open")&&rt();const A=n.querySelector("#capture-toggle");A==null||A.classList.add("on"),window.setTimeout(()=>A==null?void 0:A.classList.remove("on"),420),a()}),at.addEventListener("click",()=>{if(!te.classList.contains("open")){Ut(),F(),st.classList.contains("open")&&rt(),te.classList.add("open"),n.classList.add("sheet-open"),at.classList.add("on"),at.setAttribute("aria-expanded","true");return}Ft()});let It=0,vt=0,Vt=!1,Nt=!1;const se=A=>{A.touches.length!==1||st.classList.contains("dismissing")||(Vt=!0,Nt=!1,vt=A.touches[0].clientX,It=A.touches[0].clientY,st.style.transition="none")},U=A=>{if(!Vt||A.touches.length!==1||d.scrollTop>1)return;const V=A.touches[0].clientX-vt,Q=A.touches[0].clientY-It;if(!Nt){if(Q>-10||Math.abs(Q)<=Math.abs(V)*1.15)return;Nt=!0}const _t=Math.min(0,Q);st.style.transform=`translateY(${_t}px)`,st.style.opacity=String(Math.max(.2,1+_t/260))},ht=A=>{if(!Vt)return;Vt=!1;const V=A.changedTouches[0],Q=V.clientX-vt,_t=V.clientY-It,bt=_t<-56&&Math.abs(_t)>Math.abs(Q)*1.15;(Nt||bt)&&(bt||_t<-48?et():(st.style.transition="transform 0.22s ease-out, opacity 0.22s ease-out",st.style.transform="",st.style.opacity="")),Nt=!1},Y=n.querySelector(".dock-icons");return Y.addEventListener("touchstart",se,{passive:!0}),Y.addEventListener("touchmove",U,{passive:!0}),Y.addEventListener("touchend",ht,{passive:!0}),Y.addEventListener("touchcancel",ht,{passive:!0}),{setStatus(A){const V=n.querySelector("#status-line");V&&(V.textContent=A)},setSource(A,V,Q){const _t=n.querySelector("#source-line");if(!_t)return;const jt=[A==="supgp"?"SpaceX SupGP":A==="gp"?"GP fallback":"Bundled snapshot"];if(V!=null&&jt.push(V.toLocaleString()),Q!=null&&Number.isFinite(Q)){const Xt=Math.max(0,(Date.now()-Q)/36e5);jt.push(Xt<1?"<1 h old":`${Xt.toFixed(0)} h old`)}_t.textContent=jt.join(" · "),_t.title="Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort."},setLoading(A){const V=n.querySelector("#load"),Q=n.querySelector("#load-text");V&&(A==null?V.classList.add("hide"):(V.classList.remove("hide"),Q&&(Q.textContent=A)))},setCounts(A){for(const V of n.querySelectorAll(".layer[data-layer]")){const Q=V.dataset.layer,_t=A[Q]??0,bt=V.querySelector("[data-count]");bt&&(bt.textContent=_t.toLocaleString()),V.title=`${qs[Q]} · ${_t.toLocaleString()} — ${sh[Q]}`}},setCount(A,V){const Q=n.querySelector(`.layer[data-layer="${A}"]`),_t=Q==null?void 0:Q.querySelector("[data-count]");_t&&(_t.textContent=V.toLocaleString())},setPressed(A,V){const Q=n.querySelector(`.layer[data-layer="${A}"]`);Q==null||Q.setAttribute("aria-pressed",String(V)),W===A&&le(V);const _t=[...n.querySelectorAll(".layer[data-layer]")].some(jt=>jt.getAttribute("aria-pressed")==="true"),bt=n.querySelector("#net-toggle");bt==null||bt.classList.toggle("on",_t),bt==null||bt.setAttribute("aria-pressed",String(_t))},setClock(A){const V=`${A.toISOString().slice(0,19).replace("T"," ")}Z`;V!==K&&(K=V,nt&&(nt.textContent=V))},setInspect(A){const V=n.querySelector("#inspect");if(V){if(!A){V.classList.remove("show"),V.innerHTML="";return}V.classList.add("show"),V.innerHTML=A;for(const Q of V.querySelectorAll("[data-layer]")){const _t=Q.dataset.layer;_t in Z&&(Q.style.color=ae(_t))}}},setDishMode(A){const V=n.querySelector("#dish-toggle");V&&(n.classList.toggle("dish-on",A!=="off"),V.classList.toggle("on",A!=="off"),V.classList.toggle("obscure",A==="obscure"),V.setAttribute("aria-pressed",String(A!=="off")),V.setAttribute("title",A==="off"?"Location — this dish":A==="on"?"Location — hide GPS":"Location — stop tracking"))}}}function ox(n,t){const e=Math.min(n,t),i=Math.max(n,t);return e>=420&&e<600&&i/e<1.6}function lx(n,t){var i;const e=()=>{const s=ox(window.innerWidth,window.innerHeight);document.documentElement.classList.toggle("duo-front",s),s?t.isConnected&&t.remove():t.isConnected||n.prepend(t)};e(),window.addEventListener("resize",e),(i=window.visualViewport)==null||i.addEventListener("resize",e)}const ch=.48,cx=ch*ch,hx=Math.sin(25*Math.PI/180);function cr(n,t){return Ni(n[t*3],n[t*3+1],n[t*3+2])}function hh(n,t){const e=(t-n.epochMs)/864e5;return ld(n.ma0+n.meanMotion*360*e)}function ux(n,t,e,i){const s=t.length,r=new Map;for(let l=0;l<s;l++){const c=t[l];if(c.kind==="deorbit"||c.kind==="raising"||!i[c.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0)continue;const u=`${c.kind}:${c.plane}`,d=r.get(u);d?d.push(l):r.set(u,[l])}const a=[],o=(l,c)=>{const[h,u,d]=cr(n,l),[f,g,_]=cr(n,c),m=h-f,p=u-g,w=d-_,S=m*m+p*p+w*w;S>cx||S<1e-6||Nh(h,u,d,f,g,_,1.03)&&a.push([l,c])};for(const l of r.values()){l.sort((h,u)=>hh(t[h],e)-hh(t[u],e));const c=l.length;if(!(c<2)){for(let h=0;h<c-1;h++)o(l[h],l[h+1]);c>=3&&o(l[0],l[c-1])}}return a}function ku(n,t,e,i){const s=t.length,r=[],a=[];for(const h of e)h.status==="operational"&&a.push(h);for(let h=0;h<a.length;h++){const u=a[h],d=kn(u.lat,u.lon,18),f=Math.hypot(d[0],d[1],d[2])||1,g=d[0]/f,_=d[1]/f,m=d[2]/f;for(let p=0;p<s;p++){const w=t[p];if(w.kind==="deorbit"||w.kind==="raising"||!i[w.kind])continue;const S=cr(n,p);if(S[0]===0&&S[1]===0&&S[2]===0)continue;const M=S[0]-d[0],L=S[1]-d[1],T=S[2]-d[2],R=Math.hypot(M,L,T)||1,P=(M*g+L*_+T*m)/R;P<hx||Nh(d[0],d[1],d[2],S[0],S[1],S[2],.99)&&r.push({gi:h,sat:p,sinEl:P,gwPos:d,satPos:S})}}r.sort((h,u)=>u.sinEl-h.sinEl);const o=new Set,l=new Set,c=[];for(const h of r)o.has(h.gi)||l.has(h.sat)||(o.add(h.gi),l.add(h.sat),c.push({gateway:a[h.gi],sat:h.sat,gwPos:h.gwPos,satPos:h.satPos}));return c}const uh={leo53:0,leo43:1,polar:2,raising:3,deorbit:4,vleo:5};function dx(n,t){const e=Math.min(n,t),i=Math.max(n,t);return Math.abs(Math.sin(e*12.9898+i*78.233)*43758.5453)%1}function fx(n,t,e,i,s){const r=e.length>>1,a=new Float32Array(r*6),o=new Uint8Array(r*2),l=new Uint8Array(r),c=new Float32Array(r);let h=0;for(let u=0;u<r;u++){const d=e[u*2],f=e[u*2+1],g=t[d],_=t[f];if(!g||!_||!s[g.kind]||!s[_.kind]||n[d*3]===0&&n[d*3+1]===0&&n[d*3+2]===0||n[f*3]===0&&n[f*3+1]===0&&n[f*3+2]===0)continue;const[m,p,w]=cr(n,d),[S,M,L]=cr(n,f),T=h*6;a[T]=m,a[T+1]=p,a[T+2]=w,a[T+3]=S,a[T+4]=M,a[T+5]=L,o[h*2]=uh[g.kind],o[h*2+1]=uh[_.kind],l[h]=u>=i?1:0,c[h]=dx(d,f),h++}return{xyz:a.subarray(0,h*6),kind:o.subarray(0,h*2),cross:l.subarray(0,h),seed:c.subarray(0,h)}}function px(n,t,e,i,s){const r=e.length>>1;let a=0;for(let o=0;o<r&&a*6<s.length;o++){const l=e[o*2],c=e[o*2+1],h=t[l],u=t[c];if(!h||!u||!i[h.kind]||!i[u.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0||n[c*3]===0&&n[c*3+1]===0&&n[c*3+2]===0)continue;const d=1/Pi,f=a*6;s[f]=n[l*3]*d,s[f+1]=n[l*3+2]*d,s[f+2]=-n[l*3+1]*d,s[f+3]=n[c*3]*d,s[f+4]=n[c*3+2]*d,s[f+5]=-n[c*3+1]*d,a++}return a}function mx(n,t,e,i,s){if(!s)return new Float32Array(0);const r=ku(n,t,e,i),a=new Float32Array(r.length*6);let o=0;for(const l of r)a[o++]=l.gwPos[0],a[o++]=l.gwPos[1],a[o++]=l.gwPos[2],a[o++]=l.satPos[0],a[o++]=l.satPos[1],a[o++]=l.satPos[2];return a}function dh(n,t,e){const i=n.map(([o,l])=>o.length+l.length),s=Math.max(1,...i),r=Math.max(0,e-t);return{sizes:i.map(o=>t+r*Math.sqrt(o)/Math.sqrt(s)),degree:i,maxDegree:s}}function gx(n){return[...n].sort((t,e)=>t[1]-e[1]||t[0]-e[0])}function _x(n,t){let e=0,i=n.length;for(;e<i;){const s=e+i>>1;n[s][1]<t?e=s+1:i=s}return e}function vx(n){const t=[];return n.forEach((e,i)=>{i>0&&e.slice(0,4)!==n[i-1].slice(0,4)&&t.push(i)}),t.push(n.length),t}function xx(n,t){return n.find(e=>e>t)??n[n.length-1]}function yx(n,t,e,i){return Math.max(0,Math.min(t,Math.floor(n+Math.max(0,e)/i*t)))}function Mx(n,t,e,i,s=12,r=!1){const a=e+s,o=i-s;return!r&&n>=a&&t<=o?0:(n+t)/2-(a+o)/2}const yn={d2c:"#6fd3ff",launch:"#ff9a5c",intl:"#b59cff",transfer:"#ffd36a",ghzmid:"#5fe0a8",debris:"#c9c3a8",unknown:"#6e6e74"},fh={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International coordination",transfer:"Third-party transfers",ghzmid:"12 GHz & mid-band spectrum",debris:"Orbital debris",unknown:"Unknown"},ph="#cfc9bb",Sx="#050506",bx=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],mh=22,gh=6,Ex=12e3,wx=900,Tx=5,_h=[{w:1.6,a:.55},{w:1,a:.4},{w:.6,a:.22}],uo={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>'},Mn=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Kr=n=>{const[t,e,i]=n.split("-");return`${bx[Number(e)-1]} ${Number(i)}, ${t}`},Ax=n=>`https://www.fcc.gov/ecfs/document/${encodeURIComponent(n)}/1`,vh=()=>{var n;return((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1};function Cx(n,t,e){const s=Math.max(12,Math.floor((n-12)/18)),r=(n-12)/s,a=Math.max(8,Math.min(13,r-5)),o=a+15,l=34,c=Math.ceil(t/s),h=l+a/2,u=h+(c-1)*o+a/2+15;return{w:n,h:Math.ceil(u+30),dpr:e,cols:s,px:r,py:o,cell:a,x0:6+r/2,y0:h}}function Rx(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function fo(n){const t=document.createElement("canvas");t.width=Math.round(n.w*n.dpr),t.height=Math.round(n.h*n.dpr);const e=t.getContext("2d");return e.scale(n.dpr,n.dpr),e.lineCap="round",[t,e]}function Lx(n){for(let t=n.parentElement;t;t=t.parentElement){const e=getComputedStyle(t).overflowY;if((e==="auto"||e==="scroll")&&t.scrollHeight>t.clientHeight+2)return t}return document.scrollingElement??document.documentElement}function Px(n){n.innerHTML=`
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <div class="fcc-conc-tl" hidden>
      <button type="button" class="fcc-conc-play" aria-label="Play timeline">${uo.play}</button>
      <input type="range" class="fcc-conc-scrub" min="0" value="0" step="1" aria-label="Timeline: filings shown up to">
      <span class="fcc-conc-when" aria-live="polite"></span>
      <button type="button" class="fcc-conc-today">Today</button>
    </div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;const t=n.querySelector(".fcc-conc-wrap"),e=n.querySelector(".fcc-conc-canvas"),i=n.querySelector(".fcc-conc-mark"),s=n.querySelector(".fcc-conc-counts"),r=n.querySelector(".fcc-conc-readout"),a=n.querySelector(".fcc-conc-tl"),o=n.querySelector(".fcc-conc-play"),l=n.querySelector(".fcc-conc-scrub"),c=n.querySelector(".fcc-conc-when"),h=n.querySelector(".fcc-conc-today"),u=e.getContext("2d");let d=null,f=null,g=null,_=[],m=[],p=[],w=[],S=[],M=new Map,L=-1,T=1,R=0;const P=new Set;let b=0,y=!1,D=0,z=0,G=null;const q=()=>(d==null?void 0:d.nodes.length)??0;function nt(O,x,v){const C=_[O],F=_[x],j=f,H=Rx(O*7919+x*104729),rt=new Path2D,et=F.x-C.x,ct=F.y-C.y,Rt=Math.hypot(et,ct)||1,it=-ct/Rt,ft=et/Rt,Pt=5,It=j.h-5,vt=3,Vt=j.w-3,Nt=jt=>Math.max(Pt,Math.min(It,jt)),se=jt=>Math.max(vt,Math.min(Vt,jt));if(Rt<j.px*1.2){const jt=(C.x+F.x)/2,Xt=Math.max(Pt+10,(C.y+F.y)/2-j.cell*.55);return rt.moveTo(C.x,C.y),rt.bezierCurveTo(C.x,Xt-6,jt+6,Xt-9,jt+3,Xt),rt.bezierCurveTo(jt,Xt+6,jt-7,Xt-4,jt-2,Xt-7),rt.bezierCurveTo(jt+4,Xt-11,F.x,Xt-6,F.x,F.y),{path:rt,len:Rt+40}}const U=Math.min(90,10+Rt*.32)*(H()<.5?1:-1)*(.75+H()*.5),ht=se(C.x+et*.25+it*U),Y=Nt(C.y+ct*.25+ft*U),tt=se(C.x+et*.75+it*U),mt=Nt(C.y+ct*.75+ft*U),pt=Math.max(10,Math.min(48,Math.round(Rt/9))),kt=1.5+H()*2.5,A=1+Math.min(3.2,Rt/90),V=H()*6.283;let Q=C.x,_t=C.y,bt=0;rt.moveTo(C.x,C.y);for(let jt=1;jt<=pt;jt++){const Xt=jt/pt,ne=1-Xt,xe=ne*ne*ne*C.x+3*ne*ne*Xt*ht+3*ne*Xt*Xt*tt+Xt*Xt*Xt*F.x,en=ne*ne*ne*C.y+3*ne*ne*Xt*Y+3*ne*Xt*Xt*mt+Xt*Xt*Xt*F.y,cn=3*ne*ne*(ht-C.x)+6*ne*Xt*(tt-ht)+3*Xt*Xt*(F.x-tt),vn=3*ne*ne*(Y-C.y)+6*ne*Xt*(mt-Y)+3*Xt*Xt*(F.y-mt),qn=Math.hypot(cn,vn)||1,_e=Math.sin(Xt*Math.PI)*A*Math.sin(V+Xt*kt*6.283),Ye=Math.max(vt,Math.min(Vt,xe-vn/qn*_e)),An=Math.max(Pt,Math.min(It,en+cn/qn*_e));jt===pt?rt.quadraticCurveTo(Q,_t,F.x,F.y):rt.quadraticCurveTo(Q,_t,(Q+Ye)/2,(_t+An)/2),bt+=Math.hypot(Ye-Q,An-_t),Q=Ye,_t=An}return{path:rt,len:bt}}function K(O,x){const v=O<x?`${O}-${x}`:`${x}-${O}`;let C=M.get(v);return C||M.set(v,C=nt(Math.min(O,x),Math.max(O,x))),C}function Z(O,x){const{x:v,y:C}=_[x],F=m[x]??f.cell;O.beginPath(),O.roundRect?O.roundRect(v-F/2,C-F/2,F,F,Math.min(3,F/4)):O.rect(v-F/2,C-F/2,F,F)}function W(O,x){O.fillStyle=yn[d.nodes[x].bucket]??yn.unknown,Z(O,x),O.fill()}function st(O,[x,v,C]){const F=d,j=F.nodes[x].bucket,H=F.nodes[v].bucket;O.lineWidth=_h[C].w,O.globalAlpha=_h[C].a,O.strokeStyle=C===2?ph:C===1||j===H?yn[H]:"#9a978f",O.stroke(K(x,v).path),O.globalAlpha=1}function Mt(O){const x=d,v=f;O.font="600 8.5px ui-monospace, Menlo, monospace",p=[];let C=-1,F=-1e9,j="";x.nodes.forEach((H,rt)=>{const et=H.date.slice(0,4);if(et===j)return;j=et;const ct=Math.floor(rt/v.cols),Rt="’"+et.slice(2),it=O.measureText(Rt).width;let ft=_[rt].x-v.cell/2;ct===C&&ft<F+3&&(ft=F+3),p.push({i:rt,x:ft,y:_[rt].y+v.cell/2+10.5,text:Rt,w:it}),C=ct,F=ft+it})}function ut(O,x){const v=f;O.font="600 8.5px ui-monospace, Menlo, monospace",O.textBaseline="alphabetic",O.fillStyle="rgba(5,5,6,0.82)",O.fillRect(x.x-1.5,x.y-8,x.w+3,10),O.fillStyle="#a8a397",O.fillText(x.text,x.x,x.y),O.fillRect(_[x.i].x-v.cell/2,_[x.i].y+v.cell/2+1.5,1,2.5)}function zt(){const O=d,[x,v]=fo(f);Mt(v);for(const C of[2,1,0])for(const F of O.loops)F[2]===C&&st(v,F);O.nodes.forEach((C,F)=>W(v,F));for(const C of p)ut(v,C);g=x}function te(){const[O,x]=fo(f),[v,C]=fo(f);G={loops:O,lctx:x,cells:v,cctx:C,k:0,l:0}}function J(O){(!G||O<G.k)&&te();const x=G,v=_x(w,O);for(;x.l<v;x.l++)st(x.lctx,w[x.l]);for(const C of p)C.i>=x.k&&C.i<O&&ut(x.cctx,C);for(;x.k<O;x.k++)W(x.cctx,x.k)}function at(O){const[x,v,C]=d.links[O];return[...C.map(([F])=>({kind:2,j:F})),...v.map(F=>({kind:1,j:F})),...x.map(F=>({kind:0,j:F}))]}function yt(){const O=performance.now();dt();const x=performance.now()-O;e.dataset.drawMs=x.toFixed(2),y&&(e.dataset.playMaxMs=Math.max(Number(e.dataset.playMaxMs??0),x).toFixed(2))}function dt(){if(!d||!f||!g)return;const O=f;if(u.setTransform(O.dpr,0,0,O.dpr,0,0),u.globalAlpha=1,u.fillStyle=Sx,u.fillRect(0,0,O.w,O.h),b<q()){if(J(b),u.drawImage(G.loops,0,0,O.w,O.h),u.drawImage(G.cells,0,0,O.w,O.h),b>0){const{x:H,y:rt}=_[b-1],et=O.cell+5;u.strokeStyle="rgba(231,228,220,0.55)",u.lineWidth=1,u.beginPath(),u.roundRect?u.roundRect(H-et/2,rt-et/2,et,et,4):u.rect(H-et/2,rt-et/2,et,et),u.stroke()}return}if(u.drawImage(g,0,0,O.w,O.h),L<0)return;u.fillStyle="rgba(5,5,6,0.8)",u.fillRect(0,0,O.w,O.h);const x=at(L),v=yn[d.nodes[L].bucket]??yn.unknown;u.lineCap="round";for(const{kind:H,j:rt}of x){const et=K(L,rt);u.globalAlpha=H===2?.45:.92,u.strokeStyle=H===2?ph:H===0?"#ffffff":v,u.lineWidth=H===0?2:H===1?1.4:.9,T<1&&u.setLineDash([et.len*T,et.len+50]),u.stroke(et.path)}u.setLineDash([]),u.globalAlpha=1;for(const{j:H}of x)W(u,H);W(u,L),u.strokeStyle="#ffffff",u.lineWidth=2;const{x:C,y:F}=_[L],j=Math.max(m[L],7)+6;u.beginPath(),u.roundRect?u.roundRect(C-j/2,F-j/2,j,j,4):u.rect(C-j/2,F-j/2,j,j),u.stroke()}function Lt(){if(!d)return;const O=Math.floor(t.clientWidth),x=Math.min(3,window.devicePixelRatio||1);if(O<120||f&&f.w===O&&f.dpr===x)return;f=Cx(O,d.nodes.length,x),_=d.nodes.map((C,F)=>({x:f.x0+F%f.cols*f.px,y:f.y0+Math.floor(F/f.cols)*f.py})),m=dh(d.links,Tx,f.cell).sizes,M=new Map,e.width=Math.round(f.w*x),e.height=Math.round(f.h*x),e.style.width=`${f.w}px`,e.style.height=`${f.h}px`;const v=performance.now();zt(),e.dataset.layerMs=(performance.now()-v).toFixed(1),G=null,yt(),L>=0&&Ft(L)}function Ut(O,x){const v=f,C=q(),F=Math.round((O-v.x0)/v.px),j=Math.round((x-v.y0)/v.py);let H=-1,rt=mh*mh;for(let et=j-1;et<=j+1;et++)for(let ct=F-1;ct<=F+1;ct++){if(et<0||ct<0||ct>=v.cols)continue;const Rt=et*v.cols+ct;if(Rt>=C||Rt>=b)continue;const it=(_[Rt].x-O)**2+(_[Rt].y-x)**2;it<rt&&(rt=it,H=Rt)}return H}function Ft(O){i.style.left=`${_[O].x-22}px`,i.style.top=`${_[O].y-22}px`}function ae(O,x){Ft(O);const v=Lx(n),C=v===document.scrollingElement||v===document.documentElement;let F=x;for(let j=0;j<3;j++){const H=i.getBoundingClientRect(),rt=C?0:v.getBoundingClientRect().top,et=C?window.innerHeight:v.getBoundingClientRect().bottom,ct=r.hidden?null:r.getBoundingClientRect(),Rt=ct&&ct.top<et?Math.max(rt+60,ct.top):et,it=Mx(H.top+8,H.bottom-8,rt,Rt,12,F);if(Math.abs(it)<4)break;const ft=v.scrollTop;if(v.scrollTop+=it,v.scrollTop===ft)break;F=!0}}function Yt(O,x){const v=d.nodes[O];return`<li><button type="button" class="fcc-conc-item" data-i="${O}"><span class="fcc-conc-dot" style="background:${yn[v.bucket]??yn.unknown}"></span><span class="fcc-date">${Mn(Kr(v.date))}</span> <span class="fcc-conc-t">${Mn(v.title)}</span>${x?`<span class="fcc-conc-why">${Mn(x)}</span>`:""}</button></li>`}function oe(O,x,v,C){const F=P.has(O),j=F?v:v.slice(0,gh);return`<section class="fcc-conc-sec k${O}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${O}"></span><b>${Mn(x)}</b><span class="fcc-count">${v.length}</span></div>
      ${v.length?`<ol class="fcc-conc-list">${j.map(H=>Yt(H.j,H.note)).join("")}</ol>`:`<p class="fcc-note">${Mn(C)}</p>`}
      ${v.length>gh?`<button type="button" class="fcc-conc-more" data-k="${O}">${F?"Show fewer":`Show all ${v.length}`}</button>`:""}
    </section>`}function N(){if(L<0){r.hidden=!0,r.innerHTML="";return}const O=d,x=O.nodes[L],[v,C,F]=O.links[L],j=(rt,et)=>O.nodes[et].date.localeCompare(O.nodes[rt].date),H=x.dockets[0]??"no docket";r.hidden=!1,r.innerHTML=`
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${yn[x.bucket]??yn.unknown}"></span>
        <span class="fcc-date">${Mn(Kr(x.date))}</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${Mn(x.title)}</div>
      <div class="fcc-note">Docket${x.dockets.length===1?"":"s"}: ${x.dockets.length?Mn(x.dockets.join(", ")):"none"} · Group: ${Mn(fh[x.bucket]??x.bucket)}</div>
      <a class="fcc-conc-link" href="${Mn(Ax(x.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${oe(0,`Same docket · ${H}`,[...v].sort(j).map(rt=>({j:rt})),"No other filing has this primary docket.")}
      ${oe(1,`Same group · ${fh[x.bucket]??x.bucket}`,[...C].sort(j).map(rt=>({j:rt})),x.bucket==="unknown"?"Unknown is not a group, so it has no group links.":"No other filing in this group outside its docket.")}
      ${oe(2,"Loose association · strongest first",F.map(([rt,et])=>({j:rt,note:O.reasons[et]})),"No loose associations.")}`}function Ae(O,x=!1){if(L=O,N(),cancelAnimationFrame(R),O<0){T=1,yt();return}if(ae(O,x),vh()){T=1,yt();return}const v=performance.now(),C=F=>{T=Math.min(1,(F-v)/320),yt(),T<1&&(R=requestAnimationFrame(C))};T=0,R=requestAnimationFrame(C)}function Gt(){const O=q();l.max=String(O),l.value=String(b),o.innerHTML=y?uo.pause:uo.play,o.setAttribute("aria-label",y?"Pause timeline":"Play timeline"),o.classList.toggle("on",y),h.disabled=b>=O&&!y,c.textContent=b>=O?`All ${O} · to ${Kr(d.nodes[O-1].date)}`:b===0?"Start":`${b} · ${Kr(d.nodes[b-1].date)}`}function Ot(){y=!1,cancelAnimationFrame(D),clearTimeout(z)}function St(O){b=Math.max(0,Math.min(q(),O)),b<q()&&L>=0&&(L=-1,N()),yt(),Gt()}function le(){if(!d)return;if(b>=q()&&St(0),y=!0,e.dataset.playMaxMs="0",Gt(),vh()){const C=()=>{if(St(xx(S,b)),b>=q()){Ot(),Gt();return}z=window.setTimeout(C,wx)};z=window.setTimeout(C,0);return}const O=b,x=performance.now(),v=C=>{if(!y)return;const F=yx(O,q(),C-x,Ex*((q()-O)/q()));if(F!==b&&St(F),b>=q()){Ot(),Gt();return}D=requestAnimationFrame(v)};D=requestAnimationFrame(v)}o.addEventListener("click",()=>{y?(Ot(),Gt()):le()}),l.addEventListener("input",()=>{Ot(),St(Number(l.value))}),h.addEventListener("click",()=>{Ot(),St(q())}),e.addEventListener("click",O=>{if(!d||!f)return;const x=e.getBoundingClientRect(),v=Ut((O.clientX-x.left)*f.w/x.width,(O.clientY-x.top)*f.h/x.height);if(b<q()){if(v<0)return;Ot(),St(q())}P.clear(),Ae(v===L?-1:v)}),r.addEventListener("click",O=>{const x=O.target.closest("button");if(x){if(x.classList.contains("fcc-conc-close")){P.clear(),Ae(-1);return}if(x.classList.contains("fcc-conc-more")){const v=Number(x.dataset.k);P.has(v)?P.delete(v):P.add(v),N();return}x.dataset.i&&(P.clear(),Ae(Number(x.dataset.i),!0))}}),fetch(Qe("data/fcc-concordance.json")).then(O=>O.ok?O.json():Promise.reject(new Error(String(O.status)))).then(O=>{var C,F;d=O,b=O.nodes.length,w=gx(O.loops),S=vx(O.nodes.map(j=>j.date));const x=O.counts,{maxDegree:v}=dh(O.links,0,1);s.innerHTML=`${x.nodes} filings · ${x.pruned.total} loops drawn (${x.pruned.sameDocket} same docket, ${x.pruned.sameGroup} same group, ${x.pruned.loose} loose) out of ${x.unpruned.total.toLocaleString()} links.
        <span class="fcc-conc-size">Cell size: <i class="s0"></i><i class="s1"></i><i class="s2"></i> 0 to ${v} same-docket and same-group links (square-root scale).</span>`,a.hidden=!1,Gt(),new ResizeObserver(()=>Lt()).observe(t),(F=(C=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener)==null||F.call(C,"change",()=>Lt()),Lt()}).catch(()=>{var O;(O=n.querySelector(".fcc-conc-wrap"))==null||O.remove(),a.remove(),s.textContent="Concordance data unavailable in this build."})}const Dx={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International",transfer:"Transfers",ghzmid:"12 GHz & mid-band",debris:"Orbital debris",unknown:"Unknown"},Dl=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function re(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function xs(n){const[t,e,i]=n.split("-");return`${Dl[Number(e)-1]} ${Number(i)}, ${t}`}function Ix(n){const i=n.years,s=Math.max(1,...i.map(f=>f.count)),r=300/Math.max(1,i.length),a=i.map((f,g)=>{const _=f.count/s*56;return`<rect x="${(g*r+1.5).toFixed(1)}" y="${(70-_).toFixed(1)}" width="${(r-3).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.year}: ${f.count} (running ${f.cumulative})</title></rect><text x="${(g*r+r/2).toFixed(1)}" y="${(68-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text>`}).join(""),o=i.map((f,g)=>`${(g*r+r/2).toFixed(1)},${(70-f.cumulative/Math.max(1,n.total)*56).toFixed(1)}`).join(" "),l=i.filter((f,g)=>g===0||g===i.length-1||g%3===0).map(f=>`<text x="${(i.indexOf(f)*r+r/2).toFixed(1)}" y="80" text-anchor="middle">${f.year}</text>`).join(""),c=n.months,h=Math.max(1,...c.map(f=>f.count)),u=300/Math.max(1,c.length),d=c.map((f,g)=>{const _=f.count/h*34;return`<rect x="${(g*u+2).toFixed(1)}" y="${(46-_).toFixed(1)}" width="${(u-4).toFixed(1)}" height="${_.toFixed(1)}" rx="1.5"><title>${f.month}: ${f.count}</title></rect><text x="${(g*u+u/2).toFixed(1)}" y="${(44-_).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text><text x="${(g*u+u/2).toFixed(1)}" y="58" text-anchor="middle">${Dl[Number(f.month.slice(5))-1][0]}</text>`}).join("");return`
    <svg class="fcc-chart" viewBox="0 0 300 82" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${a}</g>
      <polyline class="cum" points="${o}"/>
      <g class="lbl">${l}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 300 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${d}</g>
    </svg>`}function Ks(n){const[t,e]=n.split("-");return`${Dl[Number(e)-1]} ${t}`}function Ux(n,t){const e=n.monthly??[];if(!e.length||!(t!=null&&t.first)||!t.last)return"";const i=e.length,s=22,r=Math.max(1,...e),a=g=>(s-1-g/r*(s-6)).toFixed(2),o=e.map((g,_)=>`${_+.5},${a(g)}`).join(" "),l=t.first,c=g=>{const[_,m]=l.split("-").map(Number),[p,w]=g.split("-").map(Number);return(p-_)*12+(w-m)},h=n.fronts??[],u=h.map(g=>{const _=c(g.month)+.5;return`<line class="fcc-front" x1="${_}" x2="${_}" y1="0" y2="3.5"><title>${re(Ks(g.month))}: ${g.count} filings (12-month mean ${g.mean})</title></line>`}).join(""),d=`${n.label}: filings per month, ${Ks(l)} to ${Ks(t.last)}, peak ${r}`,f=h.length?`New front${h.length>1?"s":""}: ${h.map(g=>`${Ks(g.month)} (${g.count})`).join(", ")}`:"No new-front months";return`<div class="fcc-spark">
    <svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="${re(d)}">
      <polyline points="${o}" />${u}
    </svg>
    <div class="fcc-spark-axis"><span>${re(l.slice(0,4))}</span><span>${re(f)}</span><span>${re(t.last.slice(0,4))}</span></div>
  </div>`}function Nx(n,t){var a;const e=o=>Dx[o]??o,i=n.buckets.filter(o=>o.count>0).map(o=>`<span class="fcc-seg b-${re(o.id)}" style="flex:${o.count}" title="${re(o.label)}: ${o.count}"></span>`).join(""),s=n.buckets.map(o=>{const l=t?Math.round(o.count/t*100):0,c=o.topDockets.map(d=>`${re(d.docket)} (${d.count})`).join(", "),h=o.newest.map(d=>`<li><span class="fcc-date">${re(xs(d.date))}</span> <a href="${re(d.url)}" target="_blank" rel="noreferrer">${re(d.summary)}</a></li>`).join(""),u=o.id==="unknown"?`<p class="fcc-note">${n.unknown.none} matched no rule · ${n.unknown.conflict} matched rules from more than one bucket${Object.keys(n.unknown.pairs).length?` (${Object.entries(n.unknown.pairs).map(([d,f])=>`${re(d.split("+").map(e).join(" + "))}: ${f}`).join("; ")})`:""}.</p>`:"";return`<li class="fcc-bucket b-${re(o.id)}">
        ${o.description?`<div class="fcc-up"><p class="fcc-desc">${re(o.description)}</p></div>`:""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${re(o.label)}</b><span class="fcc-count">${o.count} · ${l}%</span></div>
          ${Ux(o,n.monthRange)}
          ${c?`<div class="fcc-note">Busiest dockets: ${c}</div>`:""}
          ${u}
          ${h?`<details><summary>Newest ${o.newest.length}</summary><ol class="fcc-list">${h}</ol></details>`:""}
        </div>
      </li>`}).join(""),r=n.rules.map(o=>`<li><b>${re(e(o.bucket))}</b>: ${re(o.why)}</li>`).join("");return`
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${i}</div>
    <ul class="fcc-buckets">${s}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${re(n.unknownRule)}</p>
      ${n.frontRule?`<p class="fcc-note">Each row's faint line is that group's filings per month since ${re(Ks(((a=n.monthRange)==null?void 0:a.first)??""))}, scaled to its own busiest month; small marks above it are new-front months. ${re(n.frontRule)}</p>`:""}
      <ul class="fcc-note">${r}</ul>
    </details>`}function Fx(n,t){const e=((n==null?void 0:n.dataAsOf)??t.generatedAt).slice(0,10),i=n!=null&&n.lastRun?n.lastRun.slice(0,10):null,s=n&&n.status!=="ok"?` · last check ${re(xs(i??e))} failed, showing earlier data`:"";return`<p class="fcc-updated">FCC data updated ${re(xs(e))}${s}</p>`}async function Ox(n){var e,i;const t=n.querySelector("#fcc-box");if(t)try{const s=await fetch(Qe("data/fcc.json"));if(!s.ok)throw new Error(String(s.status));const r=await s.json(),a=await fetch(Qe("data/fcc-status.json")).then(h=>h.ok?h.json():null).catch(()=>null),o=r.months.reduce((h,u)=>h+u.count,0),l=r.recent.map(h=>`<li><span class="fcc-date">${re(xs(h.date))}</span>${h.docket?` <span class="fcc-docket">${re(h.docket)}</span>`:""}${h.kind==="Order"?' <span class="fcc-order">FCC order</span>':""}<br><a href="${re(h.url)}" target="_blank" rel="noreferrer">${re(h.summary)}</a></li>`).join("");t.innerHTML=`
      <p class="fcc-total"><b>${r.total.toLocaleString()}</b> ECFS filings by SpaceX since ${re(xs(r.firstDate??""))} ·
        <b>${((e=r.years.at(-1))==null?void 0:e.count)??0}</b> in ${re(((i=r.years.at(-1))==null?void 0:i.year)??"")} · <b>${o}</b> in the last 12 months</p>
      ${Ix(r)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${r.clusters?Nx(r.clusters,r.total):""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${l}</ol>
      <p class="fcc-note">${re(r.method)} ${re(r.excludes)} Built ${re(xs(r.generatedAt.slice(0,10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${Fx(a,r)}`;const c=t.querySelector("#fcc-conc");c&&Px(c)}catch{t.textContent="FCC filing list unavailable in this build."}}function kx(n,t){const e=Ni(n[t*3],n[t*3+1],n[t*3+2]);return e[0]===0&&e[1]===0&&e[2]===0?null:e}function Bx(n,t,e){const i=e[0]-n[0],s=e[1]-n[1],r=e[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*t[0]+s*t[1]+r*t[2])/a}function zx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*n[0]+s*n[1]+r*n[2])/(e*a)}function Gx(n,t,e,i,s,r=2){const a=[];for(let o=0;o<i.length;o++){const l=i[o];if(l.kind==="deorbit"||l.kind==="raising"||!s[l.kind])continue;const c=kx(e,o);if(!c||zx(n,c)<.02)continue;const h=Bx(n,t,c);a.push({index:o,angleDeg:Math.acos(Math.min(1,Math.max(-1,h)))*180/Math.PI})}return a.sort((o,l)=>o.angleDeg-l.angleDeg),a.slice(0,Math.max(0,r))}function Hx(n,t){const e=n*Math.PI/180,i=t*Math.PI/180,s=Math.cos(i);return[Math.sin(e)*s,Math.cos(e)*s,Math.sin(i)]}function Vx(n,t,e,i){const[s,r,a]=Hx(e,i),o=n*Math.PI/180,l=t*Math.PI/180,c=Math.sin(o),h=Math.cos(o),u=Math.sin(l),d=Math.cos(l),f=[-u,d,0],g=[-c*d,-c*u,h],_=[h*d,h*u,c],m=s*f[0]+r*g[0]+a*_[0],p=s*f[1]+r*g[1]+a*_[1],w=s*f[2]+r*g[2]+a*_[2],S=m,M=w,L=-p,T=Math.hypot(S,M,L)||1;return[S/T,M/T,L/T]}function Wx(n,t,e=.008){return kn(n,t,e)}function Xx(n,t,e){const i=kn(n,t,.01),s=e[0]-i[0],r=e[1]-i[1],a=e[2]-i[2],o=s,l=-a,c=r,h=n*Math.PI/180,u=t*Math.PI/180,d=Math.sin(h),f=Math.cos(h),g=Math.sin(u),_=Math.cos(u),m=[-g,_,0],p=[-d*_,-d*g,f],w=[f*_,f*g,d],S=o*m[0]+l*m[1]+c*m[2],M=o*p[0]+l*p[1]+c*p[2],L=o*w[0]+l*w[1]+c*w[2],T=Math.atan2(L,Math.hypot(S,M))*180/Math.PI;let R=Math.atan2(S,M)*180/Math.PI;return R<0&&(R+=360),{az:R,el:T}}const $x=Math.sin(25*Math.PI/180);function al(n,t){return Ni(n[t*3],n[t*3+1],n[t*3+2])}function qx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=n[0]/e,s=n[1]/e,r=n[2]/e,a=t[0]-n[0],o=t[1]-n[1],l=t[2]-n[2],c=Math.hypot(a,o,l)||1;return(a*i+o*s+l*r)/c}function Yx(n,t){return n.kind==="deorbit"||n.kind==="raising"?!1:t[n.kind]}function Bu(n,t,e,i){let s=-1,r=$x;for(let a=0;a<e.length;a++){if(!Yx(e[a],i))continue;const o=al(t,a);if(o[0]===0&&o[1]===0&&o[2]===0)continue;const l=qx(n,o);l>r&&(r=l,s=a)}return s}function jx(n,t,e){if(e.has(t))return[t];const i=new Map,s=new Map,r=[{i:t,d:0}];for(i.set(t,0);r.length;){let a=0;for(let c=1;c<r.length;c++)r[c].d<r[a].d&&(a=c);const o=r.splice(a,1)[0];if(o.d!==i.get(o.i))continue;if(e.has(o.i)){const c=[o.i];let h=s.get(o.i);for(;h!==void 0;)c.push(h),h=s.get(h);return c.reverse(),c}const l=n.get(o.i);if(l)for(const c of l){const h=o.d+1;h<(i.get(c)??1e9)&&(i.set(c,h),s.set(c,o.i),r.push({i:c,d:h}))}}return null}function Kx(n,t,e,i,s,r){const a=ux(t,e,s,r),o=new Map,l=(d,f)=>{const g=o.get(d);g?g.includes(f)||g.push(f):o.set(d,[f])};for(const[d,f]of a)l(d,f),l(f,d);const c=new Map;for(const d of ku(t,e,i,r))c.set(d.sat,d.gateway);const h=new Set(c.keys()),u=[];for(const d of n){const f=kn(d.lat,d.lon,8);let g=-1;if(d.lockedServe!=null&&d.lockedServe>=0&&d.lockedServe<e.length){const T=al(t,d.lockedServe);T[0]===0&&T[1]===0&&T[2]===0||(g=d.lockedServe)}if(g<0&&(g=Bu(f,t,e,r)),g<0)continue;const _=jx(o,g,h)??[g],m=_[_.length-1],p=c.get(m),w=[{kind:"user",name:d.label??`User ${d.lat.toFixed(2)}°, ${d.lon.toFixed(2)}°`}],S=[f];for(const T of _)w.push({kind:"sat",name:e[T].name}),S.push(al(t,T));p&&(w.push({kind:"gateway",name:p.name}),S.push(kn(p.lat,p.lon,18)));const M=[],L=d.dish?1:0;for(let T=L;T<S.length-1;T++)M.push(S[T][0],S[T][1],S[T][2],S[T+1][0],S[T+1][1],S[T+1][2]);u.push({pin:d,hops:w,line:M})}return u}function Ds(){var t,e,i;const n=window.webkit;return((t=n==null?void 0:n.messageHandlers)==null?void 0:t.meshweave)??((e=n==null?void 0:n.messageHandlers)==null?void 0:e.globalweave)??((i=n==null?void 0:n.messageHandlers)==null?void 0:i.orbitweave)}const Gn=document.querySelector("#globe"),pr=document.querySelector("#hud"),Ct=new zv(Gn);Ds()||document.documentElement.classList.add("web");const Qt=Object.fromEntries(di.map(n=>[n,!0])),Kt=ax(pr,(n,t)=>{Qt[n]=t,Kt.setPressed(n,t),As=!0,n==="orbit"&&t&&(Ne&&qe>=0?ba(qe,!0):_n>=0&&ba(_n,!0)),Ct.setGalaxyLayer(Qt.galaxy),Ct.setCoastLayer(Qt.coast),Ct.setShellsLayer(Qt.shells),Ct.setEarthLayer(Qt.earth)},sy,Qx,(n,t)=>{Ct.setLayerBright(n,t)},(n,t)=>{Ct.setLayerHue(n,t)},Jx,()=>Ct.frameSgrA(),()=>Ct.clearSgrHold(),(n,t)=>{Ct.setLayerOpacity(n,t)},n=>Ct.setSgrScale(n),n=>Ct.setScintillate(n?1:0));var Th,Ah;{const n=(Th=window.matchMedia)==null?void 0:Th.call(window,"(prefers-reduced-motion: reduce)");Ct.setReducedMotion((n==null?void 0:n.matches)??!1),(Ah=n==null?void 0:n.addEventListener)==null||Ah.call(n,"change",()=>Ct.setReducedMotion(n.matches))}if(Ds()){const n=pr.querySelector("a.home-star");n&&(n.href="https://vibealive.us/")}if(location.search.includes("mwprobe")){const n=window;n.__mwProbe=t=>Ct.skyProbe(new Date(t)),window.__mwMesh=()=>({lines:Ct.islLineCount(),hop:Cs.length/2-Ul,workerMs:Gu}),n.__mwCam=()=>Ct.camera.position.length()}window.__meshweaveZoom=(n,t,e)=>{t!=null&&e!=null&&document.elementFromPoint(t,e)!==Gn||Ct.zoomBy(n)};const Il=new Set;Gn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Il.add(n.pointerId)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>Il.delete(t.pointerId));if(Ds())Gn.addEventListener("wheel",n=>{n.preventDefault(),n.stopImmediatePropagation()},{capture:!0,passive:!1});else{let n=1;const t=i=>{i.preventDefault(),n=i.scale||1},e=i=>{if(i.preventDefault(),Il.size>=2)return;const s=i.scale||1;Ct.zoomBy(n/s),n=s};Gn.addEventListener("gesturestart",t,{passive:!1}),Gn.addEventListener("gesturechange",e,{passive:!1}),Gn.addEventListener("gestureend",(i=>i.preventDefault()),{passive:!1})}function Zx(n){var t;(t=Ds())==null||t.postMessage(n)}function Jx(){Kt.setStatus("Rendering 8K…"),Ct.captureJpeg().then(n=>{if(Ds()){Zx({type:"capture",dataUrl:n});return}const t=document.createElement("a");t.href=n,t.download=`meshweave-${Date.now()}.jpg`,t.click()}).catch(()=>{Kt.setStatus("Could not render 8K capture")})}function zu(n){const t=n.detail;t==="saved"?Kt.setStatus("Saved to Photos"):t==="denied"?Kt.setStatus("Photos access needed to save"):Kt.setStatus("Could not save to Photos")}window.addEventListener("meshweave-photos",zu);window.addEventListener("globalweave-photos",zu);function Qx(){for(const n of di)Qt[n]=!0,Kt.setPressed(n,!0);Ct.setGalaxyLayer(!0),Ct.setCoastLayer(!0),Ct.setShellsLayer(!0),Ct.setEarthLayer(!0),As=!0}let Jt=[],Ci=[],li=new Float32Array(0),ys=new Float32Array(0),bn=new Float32Array(0),ol=0,ll=0,_n=-1,As=!0,xh=0,nr=!1,fi=[],yh=0,Ne=!1,ir=!1,aa=null,qe=-1,gn=dl,va=0,xa=!1,Ii=-1,ya=0,On=null,ue=null,Mh=0,Sh=0,hr=0;const ty=0,Ui=new Worker(new URL(""+new URL("worker-B-QfLc3x.js",import.meta.url).href,import.meta.url),{type:"module"}),cl=new Worker(new URL(""+new URL("mesh-worker-EtrBX7Fn.js",import.meta.url).href,import.meta.url),{type:"module"});let oa=0,hl=null,Cs=new Int32Array(0),Ul=0,Zs=0,Js=!1,Gu=0,Zr=0;const ey={xyz:new Float32Array(0),kind:new Uint8Array(0),cross:new Uint8Array(0),seed:new Float32Array(0)};cl.onmessage=n=>{const t=n.data;Zs=0,t.gen===oa&&(Cs=t.idx,Ul=t.hop,Gu=t.ms,Js=!0)};function ny(n,t){hl!==Jt&&(oa++,hl=Jt,Cs=new Int32Array(0),Zs=0,cl.postMessage({type:"sats",gen:oa,kinds:Jt.map(e=>e.kind),cls:new Uint8Array(Jt.map(e=>_v[Su(e)]))})),!(Zs&&t-Zs<5e3)&&(Zs=t,cl.postMessage({type:"build",gen:oa,ecef:n.slice(),on:Rs(),now:t}))}function bh(n){return!Qt.isl||hl!==Jt||!Cs.length?ey:fx(n,Jt,Cs,Ul,Rs())}function Hu(n){let t=Number.NaN;for(const e of n)e.epochMs<=t||(t=e.epochMs);return t}function Rs(){return{leo53:Qt.leo53,leo43:Qt.leo43,vleo:Qt.vleo,polar:Qt.polar,raising:Qt.raising,deorbit:Qt.deorbit}}function Ma(n){if(bn.length===0)return li;if(ys.length!==bn.length)return li.set(bn),li;const t=ll-ol,e=t<=0?1:Math.max(0,Math.min(1,(n-ol)/t)),i=bn.length;for(let s=0;s<i;s++)li[s]=ys[s]+(bn[s]-ys[s])*e;return li}function iy(){if(!nr||li.length===0)return;const n=Date.now(),t=Ma(n);Ct.setSatellites(t,Jt,Qt);const e=n-xh>2500||As;if(e){Ct.setGateways(Ci,Qt),Ct.setOrbitLayer(Qt.orbit),Ct.setGalaxyLayer(Qt.galaxy),Ct.setCoastLayer(Qt.coast),Ct.setShellsLayer(Qt.shells),Ct.setEarthLayer(Qt.earth),Qt.isl&&ny(t,n);const i=bh(t);Js=!1,Zr=n;const s=Qt.feeder?mx(t,Jt,Ci,Rs(),Qt.gateway):new Float32Array(0);Ct.setLines(i.xyz,s,Qt.isl,Qt.feeder,i.kind,i.cross,i.seed),Kt.setCounts({leo53:Jt.filter(r=>r.kind==="leo53").length,leo43:Jt.filter(r=>r.kind==="leo43").length,vleo:Jt.filter(r=>r.kind==="vleo").length,newest:Jt.filter(r=>r.newest).length,dtc:Jt.filter(r=>r.dtc).length,polar:Jt.filter(r=>r.kind==="polar").length,raising:Jt.filter(r=>r.kind==="raising").length,deorbit:Jt.filter(r=>r.kind==="deorbit").length,gateway:Ci.filter(r=>r.status==="operational").length,planned:Ci.filter(r=>r.status!=="operational").length,isl:i.xyz.length/6,feeder:s.length/6,orbit:Qt.orbit&&(_n>=0||Ne&&qe>=0)?1:0,earth:Qt.earth?1:0,coast:Qt.coast?1:0,shells:Qt.shells?wu.length:0,galaxy:Qt.galaxy?1:0}),xh=n,As=!1}else if(Qt.isl&&Js){const i=bh(t);Ct.setIsl(i.xyz,!0,i.kind,i.cross,i.seed),Kt.setCount("isl",i.xyz.length/6),Js=!1,Zr=n}else Qt.isl&&n-Zr>100&&(Ct.moveIsl(i=>px(t,Jt,Cs,Rs(),i))||(Js=!0),Zr=n);Ne?n-va>200?(Sa(t),va=n):Ct.updateDishLocks(Xu(t,n)):fi.length&&(n-yh>1e3||e)&&(Vu(t,n),yh=n),!Ne&&_n>=0&&n-Mh>500&&(Nl(_n,!1),Mh=n)}function Vu(n,t){if(Ct.setUsers([]),!fi.length){Ct.setUserPath(new Float32Array(0));return}const e=Kx(fi,n,Jt,Ci,t,Rs()),i=[];for(const l of e)i.push(...l.line);Ct.setUserPath(new Float32Array(i));const r=e.find(l=>l.pin.dish)??e[e.length-1];if(!r||Ne)return;const a=r.hops.map(l=>l.name).join(" → "),o=Math.max(0,r.hops.filter(l=>l.kind==="sat").length-1);Kt.setInspect(`<b>Modeled user path</b><br>${a}<br>${o} laser hop${o===1?"":"s"}. Not live Starlink traffic.`)}function sy(){if(Ne&&!ir){ir=!0,Kt.setDishMode("obscure");const n=Ma(Date.now());li.length?Sa(n):Kt.setStatus("GPS hidden");return}if(Ne){ry();return}Ne=!0,ir=!1,qe=-1,gn=dl,va=0,xa=!1,Ii=-1,ya=0,_n=-1,Ct.setTrail(null),Ct.setTracking(!0),Ct.setUserPath(new Float32Array(0)),Kt.setDishMode("on"),Kt.setStatus("Polling this dish for GPS and look angle…"),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{On={lat:n.coords.latitude,lon:n.coords.longitude},Ne&&Sa(Ma(Date.now()))},()=>{},{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}),Eh(),aa=window.setInterval(()=>void Eh(),2500)}function ry(){Ne=!1,ir=!1,Kt.setDishMode("off"),aa!=null&&(clearInterval(aa),aa=null),ue=null,qe=-1,gn=dl,va=0,xa=!1,Ii=-1,ya=0,fi=fi.filter(n=>!n.dish),_n=-1,Ct.setTrail(null),Ct.setTracking(!1),Ct.setDishLook(null),Ct.setUsers(fi),As=!0,Ct.setUserPath(new Float32Array(0)),Kt.setInspect(null),Kt.setStatus(Jt.length?`${Jt.length.toLocaleString()} spacecraft`:"Dish tracking off")}function Wu(){return(ue==null?void 0:ue.lat)!=null&&(ue==null?void 0:ue.lon)!=null?{lat:ue.lat,lon:ue.lon}:(On==null?void 0:On.lat)!=null&&(On==null?void 0:On.lon)!=null?{lat:On.lat,lon:On.lon}:{}}async function Eh(){if(!Ne)return;ue=await bd();const t=Ma(Date.now());if(!Sa(t))return;const{lat:e,lon:i}=Wu();e==null||i==null||(fi=[{id:ty,lat:e,lon:i,dish:!0,label:"This dish",lockedServe:qe>=0?qe:void 0},...fi.filter(s=>!s.dish)],Vu(t,Date.now()))}function Sa(n){var w;const{lat:t,lon:e}=Wu();if(t==null||e==null)return Kt.setStatus(ue!=null&&ue.reachable?"Dish reachable — waiting on GPS":"Dish not on LAN — enable location, or join Starlink Wi‑Fi"),!1;const i=Wx(t,e,((ue==null?void 0:ue.altKm)??0)+.012);let s=ue==null?void 0:ue.az,r=ue==null?void 0:ue.el;const a=Rs();let o=!1;if(s==null||r==null){const S=n.length?Bu(i,n,Jt,a):-1;if(S>=0){const M=Ni(n[S*3],n[S*3+1],n[S*3+2]),L=Xx(t,e,M);s=L.az,r=L.el}else s=0,r=90;o=!0}const l=Vx(t,e,s,r),c=n.length?Gx(i,l,n,Jt,a,2):[],h=Date.now();gn=Ed(gn,c.map(S=>S.index),h),qe=gn.active;const u=Xu(n,h),d=((w=u.find(S=>S.role==="active"))==null?void 0:w.pos)??null;Ct.setDishLook({lat:t,lon:e,altKm:((ue==null?void 0:ue.altKm)??0)+.012,az:s,el:r,dir:l,lock:d,locks:u,frame:!xa}),xa=!0;const f=c.find(S=>S.index===qe);oy(qe,n,f==null?void 0:f.angleDeg);const g=ue!=null&&ue.reachable?ue.lat!=null&&ue.lon!=null?"dish GPS":"phone GPS + dish look":"phone GPS",_=o?"modeled look (no boresight)":"dish boresight",m=ay(f==null?void 0:f.angleDeg),p=ir?"GPS hidden":`${t.toFixed(3)}°, ${e.toFixed(3)}°`;return Kt.setStatus(`${p} · ${s.toFixed(1)}° az ${r.toFixed(1)}° el · ${m} · ${g}, ${_}`),!0}function Xu(n,t){const e=[];for(const i of fl(gn,t)){if(n.length<i.index*3+3)continue;const s=Ni(n[i.index*3],n[i.index*3+1],n[i.index*3+2]);s[0]===0&&s[1]===0&&s[2]===0||e.push({pos:s,role:i.role,strength:i.strength})}return e}function ay(n){if(qe<0||!Jt[qe])return"no TLE lock";const t=[`${Jt[qe].name}`];return n!=null&&Number.isFinite(n)&&t.push(`${n.toFixed(1)}° off axis`),gn.previous>=0&&Jt[gn.previous]&&t.push(`prev ${Jt[gn.previous].name}`),fl(gn,Date.now()).some(i=>i.role==="fading")&&t.push("handover"),t.join(" · ")}function $u(n,t,e=""){const i=Jt[n],[s,r,a]=t&&t.length>=n*3+3?Ni(t[n*3],t[n*3+1],t[n*3+2]):Ct.satScenePos(n),o=Math.hypot(s,r,a),l=o>1e-6?`${Math.max(0,sd(o)-6378.137).toFixed(0)} km alt`:"alt —",c=[];i.dtc&&c.push('<span class="tag tag-dtc">Direct to Cell</span>'),i.newest?c.push(`<span class="tag tag-new">New · ${i.launchDate?`launched ${i.launchDate}`:"just launched"}</span>`):i.launchDate&&c.push(`<span class="tag">Launched ${i.launchDate}</span>`);const h=c.length?`<br>${c.join(" ")}`:"",u=`<br><span class="cap-line">${yv(i)}</span>`;return`<div class="inspect-card" data-layer="${i.newest?"newest":i.dtc?"dtc":i.kind}"><b>${i.name}</b><br>NORAD ${i.norad} · ${i.objectId}<br>${i.inc.toFixed(2)}° inc · ${l} · ${i.kind}${h}${u}${e}</div>`}function ba(n,t=!1){if(!Qt.orbit){Ct.setTrail(null);return}const e=Date.now();!t&&n===Ii&&e-ya<18e3||(Ii=n,ya=e,Ui.postMessage({type:"trail",index:n,t:e,minutes:96,samples:128}))}function oy(n,t,e){const i=fl(gn,Date.now()).filter(r=>r.role!=="fading"&&Jt[r.index]);if(!i.length||n<0||!Jt[n]){Ne&&Kt.setInspect('<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>'),Ii!==-1&&(Ct.setTrail(null),Ii=-1);return}_n=n;const s=i.map(r=>{const a=[r.role];return r.role==="active"&&e!=null&&Number.isFinite(e)&&a.push(`${e.toFixed(1)}° off boresight`),$u(r.index,t,`<br>${a.join(" · ")}`)});Kt.setInspect(s.join("")),ba(n)}function Nl(n,t=!0){if(_n=n,n<0){Ne||(Kt.setInspect(null),Ct.setTrail(null),Ii=-1);return}Kt.setInspect($u(n,null)),t&&ba(n,!0)}Ui.onerror=n=>{Kt.setLoading(null),Kt.setStatus(n.message||"Worker failed")};Ui.onmessage=n=>{const t=n.data;if(t.type==="ready"){nr||Kt.setLoading("Propagating constellation"),_n=-1,Ct.setTrail(null),Ne||Kt.setInspect(null),Ct.allocateSats(t.count),li=new Float32Array(t.count*3),ys=new Float32Array(0),bn=new Float32Array(0),Ui.postMessage({type:"tick",t:Date.now()});return}if(t.type==="state"){bn.length===0?(ys=new Float32Array(t.xyz),bn=new Float32Array(t.xyz)):(ys=bn,bn=new Float32Array(t.xyz)),ol=ll||t.t,ll=t.t,nr||(nr=!0,Kt.setLoading(null),As=!0);return}t.type==="trail"&&(t.index===_n||Ne&&t.index===qe)&&Ct.setTrail(Qt.orbit?t.xyz:null)};const Ea={x:0,y:0};Gn.addEventListener("pointerdown",n=>{Ea.x=n.clientX,Ea.y=n.clientY});Gn.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-Ea.x,n.clientY-Ea.y)>8||Ne)return;const t=Ct.pick(n.clientX,n.clientY,Jt,Qt);t>=0&&Nl(t)});var Ch;(Ch=pr.querySelector("#inspect"))==null||Ch.addEventListener("click",n=>{if(Ne)return;const t=n.target;t!=null&&t.closest(".inspect-card")&&(n.preventDefault(),Nl(-1))});function wh(n){Jt=n.sats,Kt.setSource(n.source,Jt.length,Hu(Jt)),Kt.setStatus(""),Kt.setLoading("Initializing SGP4"),Ui.postMessage({type:"init",omm:n.omm})}async function ly(){Kt.setLoading("Loading catalog");try{const[n,t]=await Promise.all([md(),zl()]);Ci=t,wh(n);const e=()=>void Bl().then(i=>{i.omm.length<Jt.length*.9||(Jt=i.sats,Kt.setSource(i.source,i.sats.length,Hu(i.sats)),Kt.setStatus(""),Ui.postMessage({type:"init",omm:i.omm}))}).catch(()=>{});window.setTimeout(e,3e3),window.setInterval(e,2*3600*1e3)}catch{try{const[n,t]=await Promise.all([Bl(),zl()]);Ci=t,wh(n)}catch(n){Kt.setLoading(null),Kt.setStatus(n instanceof Error?n.message:"Failed to load catalog")}}}function Fl(){if(document.hidden){hr=0;return}hr=requestAnimationFrame(Fl);try{const n=Date.now();Ct.setSun(new Date(n)),n-Sh>=250&&(Kt.setClock(new Date(n)),Sh=n),nr&&iy()}catch(n){console.error(n),Kt.setStatus(n instanceof Error?n.message:"update failed")}Ct.render()}document.addEventListener("visibilitychange",()=>{!document.hidden&&!hr&&(hr=requestAnimationFrame(Fl))});hr=requestAnimationFrame(Fl);ly();const qu=pr.querySelector(".chrome");Ox(qu);Ds()&&lx(pr,qu);setInterval(()=>{Jt.length&&Ui.postMessage({type:"tick",t:Date.now()})},1e3);
