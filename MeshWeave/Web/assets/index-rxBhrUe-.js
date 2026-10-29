var Eu=Object.defineProperty;var wu=(n,t,e)=>t in n?Eu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var lt=(n,t,e)=>wu(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ri=6378.137,Tu=398600.4418;function Au(n){const t=86400/n;return Math.cbrt(Tu*(t/(2*Math.PI))**2)-Ri}function Ii(n,t,e){const i=1/Ri;return[n*i,e*i,-t*i]}const Cu=8*Math.PI/180,_h=.0042,vh=.001;function xh(n){const t=Math.max(.0025,n*Math.tan(Cu)),e=t/_h;return{radial:e,length:n,satR:t,dishR:vh*e}}function Ru(n,t){const{satR:e,dishR:i}=xh(n),s=Math.max(0,Math.min(1,t));return i+(e-i)*s}function Fn(n,t,e=0){const i=n*Math.PI/180,s=t*Math.PI/180,r=(Ri+e)/Ri,a=Math.cos(i),o=r*a*Math.cos(s),l=r*a*Math.sin(s),c=r*Math.sin(i);return[o,c,-l]}function Lu(n){const[t,e,i]=n.location,s=Math.hypot(t,e,i);if(s<1e-8)return[n.camera[0],n.camera[1],n.camera[2]];const a=tl(Math.hypot(n.camera[0],n.camera[1],n.camera[2]),n.minDist,n.maxDist)/s;return[t*a,e*a,i*a]}function Pu(n){return n*Ri}function tl(n,t,e){return Math.max(t,Math.min(e,n))}const yh=26.2,Mh=.54,Du=1/500;function Sh(n){const t=Math.max(n,1.01);return(t+yh)/Math.sqrt(Math.max(t*t-1,.01))/Mh}function Iu(n){return Sh(n)*Du}function Uu(n,t){const e=Iu(t),i=Sh(t),s=tl(n,0,1);return e+s*(i-e)}function Nu(n){const t=n%360;return t<0?t+360:t}function Fu(n){return n.getTime()/864e5+24405875e-1}function ku(n){const e=(Fu(n)-2451545)/36525;let i=67310.54841+(876600*3600+8640184812866e-6)*e+.093104*e*e-62e-7*e*e*e;return i=(i%86400+86400)%86400,i/240*(Math.PI/180)}function bh(n,t,e,i,s,r,a=1.02){const o=i-n,l=s-t,c=r-e,h=o*o+l*l+c*c;if(h<1e-12)return!1;let u=-(n*o+t*l+e*c)/h;u=tl(u,0,1);const d=n+o*u,f=t+l*u,g=e+c*u;return d*d+f*f+g*g>a*a}function Ou(n){const t=Au(n.MEAN_MOTION),e=n.INCLINATION;let i;t<315?i="deorbit":t<400&&e<68?i="vleo":t<430?i="raising":e>=68?i="polar":e<48?i="leo43":i="leo53";const s=Date.parse(n.EPOCH),r=Math.round(e),a=Math.round((n.RA_OF_ASC_NODE%360+360)%360/5)%72;return{name:n.OBJECT_NAME.trim(),norad:n.NORAD_CAT_ID,objectId:n.OBJECT_ID,kind:i,inc:e,raan:n.RA_OF_ASC_NODE,ma0:n.MEAN_ANOMALY,meanMotion:n.MEAN_MOTION,epochMs:Number.isFinite(s)?s:Date.now(),plane:r*100+a,altEpochKm:t,launch:Bu(n.OBJECT_ID),dtc:/\[DTC\]/i.test(n.OBJECT_NAME),newest:!1}}function Bu(n){const t=/^(\d{4})-(\d{3})/.exec((n??"").trim());return t?`${t[1]}-${t[2]}`:""}function zu(n,t=3,e={}){const i=[...new Set(n.map(r=>r.launch).filter(Boolean))].sort().reverse().slice(0,t),s=new Set(i);for(const r of n){r.newest=s.has(r.launch);const a=e[r.launch];a&&(r.launchDate=a)}return i}function Ze(n){const t=n.replace(/^\//,"");return typeof document<"u"&&document.baseURI?new URL(t,document.baseURI).href:`/${t}`}async function da(n,t){const e=new AbortController,i=setTimeout(()=>e.abort(),t);try{const s=await fetch(n,{signal:e.signal});if(!s.ok)throw new Error(`${n} → ${s.status}`);return await s.json()}finally{clearTimeout(i)}}function Eh(n){if(!Array.isArray(n))throw new Error("catalog is not an array");return n.filter(t=>t&&typeof t=="object"&&"MEAN_MOTION"in t)}let Al=null;function Gu(){return Al??(Al=da(Ze("data/launch-dates.json"),8e3).then(n=>n&&typeof n=="object"?n:{}).catch(()=>({}))),Al}async function wh(n,t){const e=n.map(Ou),i=zu(e,3,await Gu());return{omm:n,sats:e,source:t,fetchedAt:Date.now(),newest:i}}async function Hu(){const n=Eh(await da(Ze("data/starlink-omm.json"),2e4));if(n.length<100)throw new Error(`cached catalog only ${n.length} records`);return await wh(n,"cache")}async function Cl(){const n=[{url:Ze("api/supgp"),source:"supgp"},{url:Ze("api/gp"),source:"gp"}];let t=null;for(const e of n)try{const i=Eh(await da(e.url,2e4));if(i.length<100)throw new Error(`only ${i.length} records`);return await wh(i,e.source)}catch(i){t=i}throw t instanceof Error?t:new Error("live catalog failed")}async function Rl(){const n=await da(Ze("data/gateways.json"),1e4);return Array.isArray(n)?n.filter(t=>t&&typeof t.lat=="number"&&typeof t.lon=="number"):[]}function Vu(n){if(n.length<5)return n;const t=n[0],e=(n[1]<<24|n[2]<<16|n[3]<<8|n[4])>>>0;return e===0&&n.length>5,(t&127)===0&&e>0&&5+e<=n.length?n.subarray(5,5+e):n}function xa(n,t){let e=0,i=0;for(;t<n.length;){const s=n[t++];if(e+=(s&127)*2**i,(s&128)===0)return[e,t];if(i+=7,i>56)break}return[e,t]}function Th(n,t=0,e=n.length){const i=new Map,s=new DataView(n.buffer,n.byteOffset,n.byteLength);let r=t;for(;r<e;){const[a,o]=xa(n,r);r=o;const l=a>>>3,c=a&7;let h=null;if(c===0){const[d,f]=xa(n,r);r=f,h={k:"varint",n:d}}else if(c===1){if(r+8>e)break;h={k:"f64",n:s.getFloat64(r,!0)},r+=8}else if(c===2){const[d,f]=xa(n,r);if(r=f,r+d>e)break;h={k:"bytes",b:n.subarray(r,r+d)},r+=d}else if(c===5){if(r+4>e)break;h={k:"f32",n:s.getFloat32(r,!0)},r+=4}else break;if(!h)continue;const u=i.get(l);u?u.push(h):i.set(l,[h])}return i}function ce(n,t){var e;return(e=n.get(t))==null?void 0:e[0]}function zn(n){return n&&n.k==="bytes"?Th(n.b):null}function ii(n){if(n&&(n.k==="f32"&&Number.isFinite(n.n)||n.k==="f64"&&Number.isFinite(n.n)))return n.n}function ls(n){if(n&&(n.k==="f64"&&Number.isFinite(n.n)||n.k==="f32"&&Number.isFinite(n.n)))return n.n}function no(n){return n&&n.k==="varint"?n.n:void 0}function Zr(n){if(!(!n||n.k!=="bytes"))try{return new TextDecoder().decode(n.b)}catch{return}}function Jr(n,t,e){if(!(n==null||!Number.isFinite(n))&&!(n<t||n>e))return n}function Gr(n,t,e={}){const i=Jr(n,-360,360),s=Jr(t,-5,95);i!=null&&(e.az=(i%360+360)%360),s!=null&&(e.el=s)}function Ah(n,t,e,i={}){const s=Jr(n,-90,90),r=Jr(t,-180,180);s!=null&&(i.lat=s),r!=null&&(i.lon=r),e!=null&&Number.isFinite(e)&&Math.abs(e)<2e4&&(i.altKm=e/1e3)}function Wu(n,t){Gr(ii(ce(n,1011)),ii(ce(n,1012)),t);const e=zn(ce(n,1027));e&&(Gr(ii(ce(e,4)),ii(ce(e,5)),t),(t.az==null||t.el==null)&&Gr(ii(ce(e,8)),ii(ce(e,9)),t));const i=zn(ce(n,1015));if(i){const r=no(ce(i,1));r!=null&&(t.gpsValid=r!==0);const a=no(ce(i,2));a!=null&&(t.gpsSats=a)}const s=zn(ce(n,1));s&&(t.hardware=Zr(ce(s,2))??t.hardware,t.software=Zr(ce(s,3))??t.software)}function Xu(n,t){const e=zn(ce(n,1));e&&Ah(ls(ce(e,1)),ls(ce(e,2)),ls(ce(e,3)),t)}function $u(n,t){t.hardware=Zr(ce(n,2))??t.hardware,t.software=Zr(ce(n,3))??t.software;const e=zn(ce(n,8));if(e){const s=no(ce(e,1));s!=null&&(t.locationEnabled=s!==0),s!==0&&Ah(ls(ce(e,2)),ls(ce(e,3)),ls(ce(e,4)),t)}const i=zn(ce(n,9));i&&Gr(ii(ce(i,1)),ii(ce(i,2)),t)}function qu(n){const t=Vu(n),e=Th(t),i={},s=zn(ce(e,2004));s&&Wu(s,i);const r=zn(ce(e,1017));r&&Xu(r,i);const a=zn(ce(e,6001));return a&&$u(a,i),i}function Yu(n){const t={};for(const e of n)e.lat!=null&&(t.lat=e.lat),e.lon!=null&&(t.lon=e.lon),e.altKm!=null&&(t.altKm=e.altKm),e.az!=null&&(t.az=e.az),e.el!=null&&(t.el=e.el),e.gpsValid!=null&&(t.gpsValid=e.gpsValid),e.gpsSats!=null&&(t.gpsSats=e.gpsSats),e.hardware&&(t.hardware=e.hardware),e.software&&(t.software=e.software),e.locationEnabled!=null&&(t.locationEnabled=e.locationEnabled);return t}function ju(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}async function Ku(n=3500){const t=new AbortController,e=setTimeout(()=>t.abort(),n);try{const i=await fetch(Ze("api/dish"),{signal:t.signal,cache:"no-store"}),s=await i.json();if(!s.ok&&!s.status&&!s.diagnostics&&!s.location)return{reachable:!1,error:s.error||`dish ${i.status}`};const r=[];for(const l of["diagnostics","status","location"]){const c=s[l];if(c)try{r.push(qu(ju(c)))}catch{}}const a=Yu(r),o=s.ok!==!1&&(a.az!=null||a.el!=null||a.lat!=null);return{...a,reachable:o,error:o?void 0:s.error}}catch(i){return{reachable:!1,error:i instanceof Error?i.message:"dish unreachable"}}finally{clearTimeout(e)}}const Ch=500,el={active:-1,previous:-1,fading:-1,fadeUntil:0};function Zu(n,t,e){const i=t[0]??-1;let s=Ju(n,i,e);if(s.previous>=0&&t.length>0&&!t.includes(s.previous)&&s.previous!==s.active){const r=t.find(a=>a!==s.active)??-1;s={...s,previous:r}}if(s.previous<0){const r=t.find(a=>a!==s.active)??-1;r>=0&&(s={...s,previous:r})}return s}function Ju(n,t,e){let{active:i,previous:s,fading:r,fadeUntil:a}=n;return r>=0&&e>=a&&(r=-1),t!==i&&(i>=0&&(s>=0&&s!==t&&s!==i&&(r=s,a=e+Ch),s=i),i=t),s===i&&(s=-1),(r===i||r===s)&&(r=-1),{active:i,previous:s,fading:r,fadeUntil:a}}function nl(n,t){const e=n.fading>=0&&t<n.fadeUntil?n.fading:-1,i=e>=0?(n.fadeUntil-t)/Ch:0,s=[];return n.active>=0&&s.push({index:n.active,role:"active",strength:1}),n.previous>=0&&s.push({index:n.previous,role:"previous",strength:.55}),e>=0&&s.push({index:e,role:"fading",strength:.35*i}),s}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const il="170",cs={ROTATE:0,DOLLY:1,PAN:2},li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,Ll=1,td=2,Rh=1,ed=2,Dn=3,Hn=0,Ue=1,un=2,ci=0,Ai=1,Ke=2,Pl=3,Dl=4,nd=5,Si=100,id=101,sd=102,rd=103,ad=104,od=200,ld=201,cd=202,hd=203,io=204,so=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,_d=212,vd=213,xd=214,ro=0,ao=1,oo=2,ps=3,lo=4,co=5,ho=6,uo=7,Lh=0,yd=1,Md=2,hi=0,Sd=1,bd=2,Ed=3,wd=4,Td=5,Ad=6,Cd=7,Ph=300,ms=301,gs=302,fo=303,po=304,fa=306,js=1e3,kn=1001,mo=1002,Je=1003,Rd=1004,or=1005,rn=1006,ya=1007,Ei=1008,bn=1009,Dh=1010,Ih=1011,Ks=1012,sl=1013,Li=1014,yn=1015,nr=1016,rl=1017,al=1018,_s=1020,Uh=35902,Nh=1021,Fh=1022,an=1023,kh=1024,Oh=1025,hs=1026,vs=1027,ol=1028,ll=1029,Bh=1030,cl=1031,hl=1033,Hr=33776,Vr=33777,Wr=33778,Xr=33779,go=35840,_o=35841,vo=35842,xo=35843,yo=36196,Mo=37492,So=37496,bo=37808,Eo=37809,wo=37810,To=37811,Ao=37812,Co=37813,Ro=37814,Lo=37815,Po=37816,Do=37817,Io=37818,Uo=37819,No=37820,Fo=37821,$r=36492,ko=36494,Oo=36495,zh=36283,Bo=36284,zo=36285,Go=36286,Ld=3200,Pd=3201,Dd=0,Id=1,ri="",Pe="srgb",bs="srgb-linear",pa="linear",he="srgb",Oi=7680,Il=519,Ud=512,Nd=513,Fd=514,Gh=515,kd=516,Od=517,Bd=518,zd=519,Ul=35044,jn=35048,Nl="300 es",On=2e3,Qr=2001;class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const Ws=Math.PI/180,Zs=180/Math.PI;function Es(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function ke(n,t,e){return Math.max(t,Math.min(e,n))}function ul(n,t){return(n%t+t)%t}function Gd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Hd(n,t,e){return n!==t?(e-n)/(t-n):0}function Xs(n,t,e){return(1-e)*n+e*t}function Vd(n,t,e,i){return Xs(n,t,1-Math.exp(-e*i))}function Wd(n,t=1){return t-Math.abs(ul(n,t*2)-t)}function Xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $d(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function qd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yd(n,t){return n+Math.random()*(t-n)}function jd(n){return n*(.5-Math.random())}function Kd(n){n!==void 0&&(Fl=n);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zd(n){return n*Ws}function Jd(n){return n*Zs}function Qd(n){return(n&n-1)===0&&n!==0}function tf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const is={DEG2RAD:Ws,RAD2DEG:Zs,generateUUID:Es,clamp:ke,euclideanModulo:ul,mapLinear:Gd,inverseLerp:Hd,lerp:Xs,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:$d,randInt:qd,randFloat:Yd,randFloatSpread:jd,seededRandom:Kd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:Ge,denormalize:ns};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,i,s,r,a,o,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],T=s[1],b=s[4],S=s[7],P=s[2],A=s[5],L=s[8];return r[0]=a*x+o*T+l*P,r[3]=a*m+o*b+l*A,r[6]=a*p+o*S+l*L,r[1]=c*x+h*T+u*P,r[4]=c*m+h*b+u*A,r[7]=c*p+h*S+u*L,r[2]=d*x+f*T+g*P,r[5]=d*m+f*b+g*A,r[8]=d*p+f*S+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Gt;function Hh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sf(){const n=Js("canvas");return n.style.display="block",n}const kl={};function ks(n){n in kl||(kl[n]=!0,console.warn(n))}function rf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function af(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(n.r=us(n.r),n.g=us(n.g),n.b=us(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ri?pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ol=[.64,.33,.3,.6,.15,.06],Bl=[.2126,.7152,.0722],zl=[.3127,.329],Gl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[bs]:{primaries:Ol,whitePoint:zl,transfer:pa,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:Bl,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Ol,whitePoint:zl,transfer:he,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:Bl,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Bi;class lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Js("canvas")),Bi.width=t.width,Bi.height=t.height;const i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Js("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cf=0;class Vh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class Oe extends Ui{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=kn,s=kn,r=rn,a=Ei,o=an,l=bn,c=Oe.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Es(),this.name="",this.source=new Vh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Ph;Oe.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,i=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(f+1)/2,P=(p+1)/2,A=(h+d)/4,L=(u+x)/4,D=(g+m)/4;return b>S&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=L/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=L/r,s=D/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends Ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Oe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends uf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Wh extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*x,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),A=Math.atan2(P,p*T);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const S=o*T;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+x*S,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new U,Vl=new fi;class Ni{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lr.copy(i.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),cr.subVectors(this.max,Ls),zi.subVectors(t.a,Ls),Gi.subVectors(t.b,Ls),Hi.subVectors(t.c,Ls),Kn.subVectors(Gi,zi),Zn.subVectors(Hi,Gi),pi.subVectors(zi,Hi);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!Ea(e,zi,Gi,Hi,cr)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,zi,Gi,Hi,cr))?!1:(hr.crossVectors(Kn,Zn),e=[hr.x,hr.y,hr.z],Ea(e,zi,Gi,Hi,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,lr=new Ni,zi=new U,Gi=new U,Hi=new U,Kn=new U,Zn=new U,pi=new U,Ls=new U,cr=new U,hr=new U,mi=new U;function Ea(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mi.fromArray(n,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=i.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ff=new Ni,Ps=new U,wa=new U;class Fi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ff.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(wa)),this.expandByPoint(Ps.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new U,Ta=new U,ur=new U,Jn=new U,Aa=new U,dr=new U,Ca=new U;class ir{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ta.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Ta);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=Jn.dot(this.direction),l=-Jn.dot(ur),c=Jn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ta).addScaledVector(ur,d),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,i,s,r){Aa.subVectors(e,t),dr.subVectors(i,t),Ca.crossVectors(Aa,dr);let a=this.direction.dot(Ca),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);const l=o*this.direction.dot(dr.crossVectors(Jn,dr));if(l<0)return null;const c=o*this.direction.dot(Aa.cross(Jn));if(c<0||l+c>a)return null;const h=-o*Jn.dot(Ca);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,i){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Qn.crossVectors(i,Ye),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Qn.crossVectors(i,Ye)),Qn.normalize(),fr.crossVectors(Ye,Qn),s[0]=Qn.x,s[4]=fr.x,s[8]=Ye.x,s[1]=Qn.y,s[5]=fr.y,s[9]=Ye.y,s[2]=Qn.z,s[6]=fr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],T=i[3],b=i[7],S=i[11],P=i[15],A=s[0],L=s[4],D=s[8],E=s[12],M=s[1],I=s[5],X=s[9],G=s[13],$=s[2],j=s[6],q=s[10],ot=s[14],K=s[3],rt=s[7],yt=s[11],xt=s[15];return r[0]=a*A+o*M+l*$+c*K,r[4]=a*L+o*I+l*j+c*rt,r[8]=a*D+o*X+l*q+c*yt,r[12]=a*E+o*G+l*ot+c*xt,r[1]=h*A+u*M+d*$+f*K,r[5]=h*L+u*I+d*j+f*rt,r[9]=h*D+u*X+d*q+f*yt,r[13]=h*E+u*G+d*ot+f*xt,r[2]=g*A+x*M+m*$+p*K,r[6]=g*L+x*I+m*j+p*rt,r[10]=g*D+x*X+m*q+p*yt,r[14]=g*E+x*G+m*ot+p*xt,r[3]=T*A+b*M+S*$+P*K,r[7]=T*L+b*I+S*j+P*rt,r[11]=T*D+b*X+S*q+P*yt,r[15]=T*E+b*G+S*ot+P*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],T=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,b=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,S=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,P=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*T+i*b+s*S+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/A;return t[0]=T*L,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*L,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*L,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*L,t[4]=b*L,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*L,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*L,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*L,t[8]=S*L,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*L,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*L,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*L,t[12]=P*L,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*L,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*L,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*L,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,T=l*c,b=l*h,S=l*u,P=i.x,A=i.y,L=i.z;return s[0]=(1-(x+p))*P,s[1]=(f+S)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+p))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+b)*L,s[9]=(m-T)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=On){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(o===On)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Qr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=On){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h;let g,x;if(o===On)g=(a+r)*u,x=-2*u;else if(o===Qr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vi=new U,cn=new de,pf=new U(0,0,0),mf=new U(1,1,1),Qn=new U,fr=new U,Ye=new U,Wl=new de,Xl=new fi;class Vn{constructor(t=0,e=0,i=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const $l=new U,Wi=new fi,Rn=new de,pr=new U,Ds=new U,_f=new U,vf=new fi,ql=new U(1,0,0),Yl=new U(0,1,0),jl=new U(0,0,1),Kl={type:"added"},xf={type:"removed"},Xi={type:"childadded",child:null},Ra={type:"childremoved",child:null};class Be extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new U,e=new Vn,i=new fi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Gt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pr.copy(t):pr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Ds,pr,this.up):Rn.lookAt(pr,Ds,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new U(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new U,Ln=new U,La=new U,Pn=new U,$i=new U,qi=new U,Zl=new U,Pa=new U,Da=new U,Ia=new U,Ua=new Se,Na=new Se,Fa=new Se;class dn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hn.subVectors(s,e),Ln.subVectors(i,e),La.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Ln),l=hn.dot(La),c=Ln.dot(Ln),h=Ln.dot(La),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,i),Fa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(t,e,i,s){return hn.subVectors(i,e),Ln.subVectors(t,e),hn.cross(Ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;$i.subVectors(s,i),qi.subVectors(r,i),Pa.subVectors(t,i);const l=$i.dot(Pa),c=qi.dot(Pa);if(l<=0&&c<=0)return e.copy(i);Da.subVectors(t,s);const h=$i.dot(Da),u=qi.dot(Da);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector($i,a);Ia.subVectors(t,r);const f=$i.dot(Ia),g=qi.dot(Ia);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(qi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Zl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Zl,o);const p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector($i,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},mr={h:0,s:0,l:0};function ka(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=ul(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ka(a,r,t+1/3),this.g=ka(a,r,t),this.b=ka(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=Xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ee.fromWorkingColorSpace(Fe.copy(this),t),Math.round(ke(Fe.r*255,0,255))*65536+Math.round(ke(Fe.g*255,0,255))*256+Math.round(ke(Fe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Fe.copy(this),e);const i=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Pe){ee.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,i=Fe.g,s=Fe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(mr);const i=Xs(ti.h,mr.h,e),s=Xs(ti.s,mr.s,e),r=Xs(ti.l,mr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ot;Ot.NAMES=Xh;let yf=0;class ws extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Es(),this.name="",this.blending=Ai,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==io&&(i.blendSrc=this.blendSrc),this.blendDst!==so&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new U,gr=new Nt;class Kt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}}class $h extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class qh extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class me extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Mf=0;const nn=new de,Oa=new Be,Yi=new U,je=new Ni,Is=new Ni,Ce=new U;class ge extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?qh:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(je.min,Is.min),je.expandByPoint(Ce),Ce.addVectors(je.max,Is.max),je.expandByPoint(Ce)):(je.expandByPoint(Is.min),je.expandByPoint(Is.max))}je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Ce.add(Yi)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;const c=new U,h=new U,u=new U,d=new Nt,f=new Nt,g=new Nt,x=new U,m=new U;function p(D,E,M){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(x),o[E].add(x),o[M].add(x),l[D].add(m),l[E].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,E=T.length;D<E;++D){const M=T[D],I=M.start,X=M.count;for(let G=I,$=I+X;G<$;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const b=new U,S=new U,P=new U,A=new U;function L(D){P.fromBufferAttribute(s,D),A.copy(P);const E=o[D];b.copy(E),b.sub(P.multiplyScalar(P.dot(E))).normalize(),S.crossVectors(A,E);const I=S.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,E=T.length;D<E;++D){const M=T[D],I=M.start,X=M.count;for(let G=I,$=I+X;G<$;G+=3)L(t.getX(G+0)),L(t.getX(G+1)),L(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new de,gi=new ir,_r=new Fi,Ql=new U,vr=new U,xr=new U,yr=new U,Ba=new U,Mr=new U,tc=new U,Sr=new U;class ve extends Be{constructor(t=new ge,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ba.fromBufferAttribute(u,t),a?Mr.addScaledVector(Ba,h):Mr.addScaledVector(Ba.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(_r.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_r,Ql)===null||gi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Jl),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,P=b;S<P;S+=3){const A=o.getX(S),L=o.getX(S+1),D=o.getX(S+2);s=br(this,p,t,i,c,h,u,A,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=br(this,a,t,i,c,h,u,T,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,P=b;S<P;S+=3){const A=S,L=S+1,D=S+2;s=br(this,p,t,i,c,h,u,A,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=m,b=m+1,S=m+2;s=br(this,a,t,i,c,h,u,T,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sf(n,t,e,i,s,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:n}}function br(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,vr),n.getVertexPosition(l,xr),n.getVertexPosition(c,yr);const h=Sf(n,t,e,i,vr,xr,yr,tc);if(h){const u=new U;dn.getBarycoord(tc,vr,xr,yr,u),s&&(h.uv=dn.getInterpolatedAttribute(s,o,l,c,u,new Nt)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,l,c,u,new Nt)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};dn.getNormal(vr,xr,yr,d.normal),h.face=d,h.barycoord=u}return h}class sr extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(x,m,p,T,b,S,P,A,L,D,E){const M=S/L,I=P/D,X=S/2,G=P/2,$=A/2,j=L+1,q=D+1;let ot=0,K=0;const rt=new U;for(let yt=0;yt<q;yt++){const xt=yt*I-G;for(let Lt=0;Lt<j;Lt++){const ne=Lt*M-X;rt[x]=ne*T,rt[m]=xt*b,rt[p]=$,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Lt/L),u.push(1-yt/D),ot+=1}}for(let yt=0;yt<D;yt++)for(let xt=0;xt<L;xt++){const Lt=d+xt+j*yt,ne=d+xt+j*(yt+1),Q=d+(xt+1)+j*(yt+1),it=d+(xt+1)+j*yt;l.push(Lt,ne,it),l.push(ne,Q,it),K+=6}o.addGroup(f,K,E),f+=K,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ve(n){const t={};for(let e=0;e<n.length;e++){const i=xs(n[e]);for(const s in i)t[s]=i[s]}return t}function bf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Ef={clone:xs,merge:Ve};var wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class jh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new U,ec=new Nt,nc=new Nt;class sn extends jh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Ki=1;class Af extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(ji,Ki,t,e);s.layers=this.layers,this.add(s);const r=new sn(ji,Ki,t,e);r.layers=this.layers,this.add(r);const a=new sn(ji,Ki,t,e);a.layers=this.layers,this.add(a);const o=new sn(ji,Ki,t,e);o.layers=this.layers,this.add(o);const l=new sn(ji,Ki,t,e);l.layers=this.layers,this.add(l);const c=new sn(ji,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Kh extends Oe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cf extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:ci});r.uniforms.tEquirect.value=e;const a=new ve(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=rn),new Af(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const za=new U,Rf=new U,Lf=new Gt;class si{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=za.subVectors(i,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Lf.getNormalMatrix(t),s=this.coplanarPoint(za).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Fi,Er=new U;class Zh{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],T=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,m-f,S-p).normalize(),i[1].setComponents(l+r,d+c,m+f,S+p).normalize(),i[2].setComponents(l+a,d+h,m+g,S+T).normalize(),i[3].setComponents(l-a,d-h,m-g,S-T).normalize(),i[4].setComponents(l-o,d-u,m-x,S-b).normalize(),e===On)i[5].setComponents(l+o,d+u,m+x,S+b).normalize();else if(e===Qr)i[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pf(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ma extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const T=p*d-a;for(let b=0;b<c;b++){const S=b*u-r;g.push(S,-T,0),x.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){const b=T+c*p,S=T+c*(p+1),P=T+1+c*(p+1),A=T+1+c*p;f.push(b,S,A),f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.width,t.height,t.widthSegments,t.heightSegments)}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Lp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Df,alphahash_pars_fragment:If,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:kf,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:zf,batching_vertex:Gf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Kf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Ep,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:_p,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Pp,lights_fragment_maps:Dp,lights_fragment_end:Ip,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:kp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:zp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:$p,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:jp,normal_fragment_maps:Kp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:bm,tonemapping_pars_fragment:Em,transmission_fragment:wm,transmission_pars_fragment:Tm,uv_pars_fragment:Am,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Lm,background_vert:Pm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:km,depth_frag:Om,distanceRGBA_vert:Bm,distanceRGBA_frag:zm,equirect_vert:Gm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:$m,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:jm,meshmatcap_frag:Km,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},vn={basic:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ve([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ve([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ve([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ve([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ve([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ve([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ve([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ve([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};vn.physical={uniforms:Ve([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const wr={r:0,b:0,g:0},vi=new Vn,ug=new de;function dg(n,t,e,i,s,r,a){const o=new Ot(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1;const S=g(T);S===null?p(o,l):S&&S.isColor&&(p(S,1),b=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===fa)?(h===void 0&&(h=new ve(new sr(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:xs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(b.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(vi)),h.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ve(new ma(2,2),new we({name:"BackgroundMaterial",uniforms:xs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,b){T.getRGB(wr,Yh(n)),i.buffers.color.setClear(wr.r,wr.g,wr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:x,addToRenderList:m}}function fg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(M,I,X,G,$){let j=!1;const q=u(G,X,I);r!==q&&(r=q,c(r.object)),j=f(M,G,X,$),j&&g(M,G,X,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(M,I,X,G),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,X){const G=X.wireframe===!0;let $=i[M.id];$===void 0&&($={},i[M.id]=$);let j=$[I.id];j===void 0&&(j={},$[I.id]=j);let q=j[G];return q===void 0&&(q=d(l()),j[G]=q),q}function d(M){const I=[],X=[],G=[];for(let $=0;$<e;$++)I[$]=0,X[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:X,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,I,X,G){const $=r.attributes,j=I.attributes;let q=0;const ot=X.getAttributes();for(const K in ot)if(ot[K].location>=0){const yt=$[K];let xt=j[K];if(xt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),yt===void 0||yt.attribute!==xt||xt&&yt.data!==xt.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function g(M,I,X,G){const $={},j=I.attributes;let q=0;const ot=X.getAttributes();for(const K in ot)if(ot[K].location>=0){let yt=j[K];yt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor));const xt={};xt.attribute=yt,yt&&yt.data&&(xt.data=yt.data),$[K]=xt,q++}r.attributes=$,r.attributesNum=q,r.index=G}function x(){const M=r.newAttributes;for(let I=0,X=M.length;I<X;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const X=r.newAttributes,G=r.enabledAttributes,$=r.attributeDivisors;X[M]=1,G[M]===0&&(n.enableVertexAttribArray(M),G[M]=1),$[M]!==I&&(n.vertexAttribDivisor(M,I),$[M]=I)}function T(){const M=r.newAttributes,I=r.enabledAttributes;for(let X=0,G=I.length;X<G;X++)I[X]!==M[X]&&(n.disableVertexAttribArray(X),I[X]=0)}function b(M,I,X,G,$,j,q){q===!0?n.vertexAttribIPointer(M,I,X,$,j):n.vertexAttribPointer(M,I,X,G,$,j)}function S(M,I,X,G){x();const $=G.attributes,j=X.getAttributes(),q=I.defaultAttributeValues;for(const ot in j){const K=j[ot];if(K.location>=0){let rt=$[ot];if(rt===void 0&&(ot==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),ot==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const yt=rt.normalized,xt=rt.itemSize,Lt=t.get(rt);if(Lt===void 0)continue;const ne=Lt.buffer,Q=Lt.type,it=Lt.bytesPerElement,St=Q===n.INT||Q===n.UNSIGNED_INT||rt.gpuType===sl;if(rt.isInterleavedBufferAttribute){const mt=rt.data,At=mt.stride,It=rt.offset;if(mt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<K.locationSize;Bt++)p(K.location+Bt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<K.locationSize;Bt++)m(K.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Bt=0;Bt<K.locationSize;Bt++)b(K.location+Bt,xt/K.locationSize,Q,yt,At*it,(It+xt/K.locationSize*Bt)*it,St)}else{if(rt.isInstancedBufferAttribute){for(let mt=0;mt<K.locationSize;mt++)p(K.location+mt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<K.locationSize;mt++)m(K.location+mt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let mt=0;mt<K.locationSize;mt++)b(K.location+mt,xt/K.locationSize,Q,yt,xt*it,xt/K.locationSize*mt*it,St)}}else if(q!==void 0){const yt=q[ot];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(K.location,yt);break;case 3:n.vertexAttrib3fv(K.location,yt);break;case 4:n.vertexAttrib4fv(K.location,yt);break;default:n.vertexAttrib1fv(K.location,yt)}}}}T()}function P(){D();for(const M in i){const I=i[M];for(const X in I){const G=I[X];for(const $ in G)h(G[$].object),delete G[$];delete I[X]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const I=i[M.id];for(const X in I){const G=I[X];for(const $ in G)h(G[$].object),delete G[$];delete I[X]}delete i[M.id]}function L(M){for(const I in i){const X=i[I];if(X[M.id]===void 0)continue;const G=X[M.id];for(const $ in G)h(G[$].object),delete G[$];delete X[M.id]}}function D(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function pg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==an&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const D=L===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==bn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==yn&&!D)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:A}}function gg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new si,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:i,b=T*4;let S=p.clippingState||null;l.value=S,S=h(g,d,b,f);for(let P=0;P!==b;++P)S[P]=e[P];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==x;++b,S+=4)a.copy(u[b]).applyMatrix4(T,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _g(n){let t=new WeakMap;function e(a,o){return o===fo?a.mapping=ms:o===po&&(a.mapping=gs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Cf(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class vg extends jh{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,ic=[.125,.215,.35,.446,.526,.582],bi=20,Ga=new vg,sc=new Ot;let Ha=null,Va=0,Wa=0,Xa=!1;const yi=(1+Math.sqrt(5))/2,Zi=1/yi,rc=[new U(-yi,Zi,0),new U(yi,Zi,0),new U(-Zi,0,yi),new U(Zi,0,yi),new U(0,yi,-Zi),new U(0,yi,Zi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class ac{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:nr,format:an,colorSpace:bs,depthBuffer:!1},s=oc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=yg(r,t,e)}return s}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,i,s){const o=new sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sc),h.toneMapping=hi,h.autoClear=!1;const f=new Mn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new ve(new sr,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(sc),x=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const b=this._cubeSize;Tr(s,T*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Tr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ga)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rc[(s-r-1)%rc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ve(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let T=0;for(let L=0;L<bi;++L){const D=L/x,E=Math.exp(-D*D/2);p.push(E),L===0?T+=E:L<m&&(T+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const S=this._sizeLods[s],P=3*S*(s>b-os?s-b+os:0),A=4*(this._cubeSize-S);Tr(e,P,A,3*S,2*S),l.setRenderTarget(e),l.render(u,Ga)}}function xg(n){const t=[],e=[],i=[];let s=n;const r=n-os+1+ic.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-os?l=ic[a-n+os-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),b=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){const L=A%3*2/3-1,D=A>2?0:-1,E=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];T.set(E,x*g*A),b.set(d,m*g*A);const M=[A,A,A,A,A,A];S.set(M,p*g*A)}const P=new ge;P.setAttribute("position",new Kt(T,x)),P.setAttribute("uv",new Kt(b,m)),P.setAttribute("faceIndex",new Kt(S,p)),t.push(P),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function oc(n,t,e){const i=new di(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function yg(n,t,e){const i=new Float32Array(bi),s=new U(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function lc(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function cc(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function Mg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===fo||l===po,h=l===ms||l===gs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ac(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ac(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Sg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bg(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const T=f.array;x=f.version;for(let b=0,S=T.length;b<S;b+=3){const P=T[b+0],A=T[b+1],L=T[b+2];d.push(P,A,A,L,L,P)}}else if(g!==void 0){const T=g.array;x=g.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const P=b+0,A=b+1,L=b+2;d.push(P,A,A,L,L,P)}}else return;const m=new(Hh(d)?qh:$h)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Eg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Tg(n,t,e){const i=new WeakMap,s=new Se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let E=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*P*4*u),L=new Wh(A,S,P,u);L.type=yn,L.needsUpdate=!0;const D=b*4;for(let M=0;M<u;M++){const I=m[M],X=p[M],G=T[M],$=S*P*4*M;for(let j=0;j<I.count;j++){const q=j*D;f===!0&&(s.fromBufferAttribute(I,j),A[$+q+0]=s.x,A[$+q+1]=s.y,A[$+q+2]=s.z,A[$+q+3]=0),g===!0&&(s.fromBufferAttribute(X,j),A[$+q+4]=s.x,A[$+q+5]=s.y,A[$+q+6]=s.z,A[$+q+7]=0),x===!0&&(s.fromBufferAttribute(G,j),A[$+q+8]=s.x,A[$+q+9]=s.y,A[$+q+10]=s.z,A[$+q+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new Nt(S,P)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ag(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Qh extends Oe{constructor(t,e,i,s,r,a,o,l,c,h=hs){if(h!==hs&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hs&&(i=Li),i===void 0&&h===vs&&(i=_s),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tu=new Oe,hc=new Qh(1,1),eu=new Wh,nu=new df,iu=new Kh,uc=[],dc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function Ts(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ga(n,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function Lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function Dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;mc.set(i),n.uniformMatrix2fv(this.addr,!1,mc),Ae(e,i)}}function Ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;pc.set(i),n.uniformMatrix3fv(this.addr,!1,pc),Ae(e,i)}}function Ug(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;fc.set(i),n.uniformMatrix4fv(this.addr,!1,fc),Ae(e,i)}}function Ng(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function Bg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function Gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function Vg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hc.compareFunction=Gh,r=hc):r=tu,e.setTexture2D(t||r,s)}function Wg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nu,s)}function Xg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||iu,s)}function $g(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||eu,s)}function qg(n){switch(n){case 5126:return Cg;case 35664:return Rg;case 35665:return Lg;case 35666:return Pg;case 35674:return Dg;case 35675:return Ig;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return kg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return $g}}function Yg(n,t){n.uniform1fv(this.addr,t)}function jg(n,t){const e=Ts(t,this.size,2);n.uniform2fv(this.addr,e)}function Kg(n,t){const e=Ts(t,this.size,3);n.uniform3fv(this.addr,e)}function Zg(n,t){const e=Ts(t,this.size,4);n.uniform4fv(this.addr,e)}function Jg(n,t){const e=Ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qg(n,t){const e=Ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t0(n,t){const e=Ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e0(n,t){n.uniform1iv(this.addr,t)}function n0(n,t){n.uniform2iv(this.addr,t)}function i0(n,t){n.uniform3iv(this.addr,t)}function s0(n,t){n.uniform4iv(this.addr,t)}function r0(n,t){n.uniform1uiv(this.addr,t)}function a0(n,t){n.uniform2uiv(this.addr,t)}function o0(n,t){n.uniform3uiv(this.addr,t)}function l0(n,t){n.uniform4uiv(this.addr,t)}function c0(n,t,e){const i=this.cache,s=t.length,r=ga(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||tu,r[a])}function h0(n,t,e){const i=this.cache,s=t.length,r=ga(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nu,r[a])}function u0(n,t,e){const i=this.cache,s=t.length,r=ga(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||iu,r[a])}function d0(n,t,e){const i=this.cache,s=t.length,r=ga(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||eu,r[a])}function f0(n){switch(n){case 5126:return Yg;case 35664:return jg;case 35665:return Kg;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}class p0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}}class m0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}}class g0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function gc(n,t){n.seq.push(t),n.map[t.id]=t}function _0(n,t,e){const i=n.name,s=i.length;for($a.lastIndex=0;;){const r=$a.exec(i),a=$a.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gc(e,c===void 0?new p0(o,n,t):new m0(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new g0(o),gc(e,u)),e=u}}}class qr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_0(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function _c(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const v0=37297;let x0=0;function y0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const vc=new Gt;function M0(n){ee._getMatrix(vc,ee.workingColorSpace,n);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y0(n.getShaderSource(t),a)}else return s}function S0(n,t){const e=M0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b0(n,t){let e;switch(t){case Sd:e="Linear";break;case bd:e="Reinhard";break;case Ed:e="Cineon";break;case wd:e="ACESFilmic";break;case Ad:e="AgX";break;case Cd:e="Neutral";break;case Td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new U;function E0(){ee.getLuminanceCoefficients(Ar);const n=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function T0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Os(n){return n!==""}function yc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(n){return n.replace(C0,L0)}const R0=new Map;function L0(n,t){let e=Vt[t];if(e===void 0){const i=R0.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ho(e)}const P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(n){return n.replace(P0,D0)}function D0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function I0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function F0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case yd:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function k0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function O0(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=I0(e),c=U0(e),h=N0(e),u=F0(e),d=k0(e),f=w0(e),g=T0(r),x=s.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==hi?b0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),E0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=Ho(a),a=yc(a,e),a=Mc(a,e),o=Ho(o),o=yc(o,e),o=Mc(o,e),a=Sc(a),o=Sc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+m+a,S=T+p+o,P=_c(s,s.VERTEX_SHADER,b),A=_c(s,s.FRAGMENT_SHADER,S);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(I){if(n.debug.checkShaderErrors){const X=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(A).trim();let j=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,A);else{const ot=xc(s,P,"vertex"),K=xc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ot+`
`+K)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||$==="")&&(q=!1);q&&(I.diagnostics={runnable:j,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(P),s.deleteShader(A),D=new qr(s,x),E=A0(s,x)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,v0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let B0=0;class z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new G0(t),e.set(t,i)),i}}class G0{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}}function H0(n,t,e,i,s,r,a){const o=new dl,l=new z0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,I,X,G){const $=X.fog,j=G.geometry,q=E.isMeshStandardMaterial?X.environment:null,ot=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),K=ot&&ot.mapping===fa?ot.image.height:null,rt=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xt=yt!==void 0?yt.length:0;let Lt=0;j.morphAttributes.position!==void 0&&(Lt=1),j.morphAttributes.normal!==void 0&&(Lt=2),j.morphAttributes.color!==void 0&&(Lt=3);let ne,Q,it,St;if(rt){const Ht=vn[rt];ne=Ht.vertexShader,Q=Ht.fragmentShader}else ne=E.vertexShader,Q=E.fragmentShader,l.update(E),it=l.getVertexShaderID(E),St=l.getFragmentShaderID(E);const mt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),It=G.isInstancedMesh===!0,Bt=G.isBatchedMesh===!0,re=!!E.map,Wt=!!E.matcap,ie=!!ot,k=!!E.aoMap,_e=!!E.lightMap,Ut=!!E.bumpMap,Dt=!!E.normalMap,bt=!!E.displacementMap,Jt=!!E.emissiveMap,O=!!E.metalnessMap,y=!!E.roughnessMap,v=E.anisotropy>0,R=E.clearcoat>0,B=E.dispersion>0,Z=E.iridescence>0,H=E.sheen>0,at=E.transmission>0,et=v&&!!E.anisotropyMap,ct=R&&!!E.clearcoatMap,Ct=R&&!!E.clearcoatNormalMap,st=R&&!!E.clearcoatRoughnessMap,ft=Z&&!!E.iridescenceMap,Rt=Z&&!!E.iridescenceThicknessMap,Pt=H&&!!E.sheenColorMap,_t=H&&!!E.sheenRoughnessMap,zt=!!E.specularMap,Ft=!!E.specularColorMap,Qt=!!E.specularIntensityMap,N=at&&!!E.transmissionMap,ut=at&&!!E.thicknessMap,Y=!!E.gradientMap,tt=!!E.alphaMap,pt=E.alphaTest>0,dt=!!E.alphaHash,kt=!!E.extensions;let fe=hi;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(fe=n.toneMapping);const xe={shaderID:rt,shaderType:E.type,shaderName:E.name,vertexShader:ne,fragmentShader:Q,defines:E.defines,customVertexShaderID:it,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&G._colorsTexture!==null,instancing:It,instancingColor:It&&G.instanceColor!==null,instancingMorph:It&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:bs,alphaToCoverage:!!E.alphaToCoverage,map:re,matcap:Wt,envMap:ie,envMapMode:ie&&ot.mapping,envMapCubeUVHeight:K,aoMap:k,lightMap:_e,bumpMap:Ut,normalMap:Dt,displacementMap:d&&bt,emissiveMap:Jt,normalMapObjectSpace:Dt&&E.normalMapType===Id,normalMapTangentSpace:Dt&&E.normalMapType===Dd,metalnessMap:O,roughnessMap:y,anisotropy:v,anisotropyMap:et,clearcoat:R,clearcoatMap:ct,clearcoatNormalMap:Ct,clearcoatRoughnessMap:st,dispersion:B,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:H,sheenColorMap:Pt,sheenRoughnessMap:_t,specularMap:zt,specularColorMap:Ft,specularIntensityMap:Qt,transmission:at,transmissionMap:N,thicknessMap:ut,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Ai&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:pt,alphaHash:dt,combine:E.combine,mapUv:re&&x(E.map.channel),aoMapUv:k&&x(E.aoMap.channel),lightMapUv:_e&&x(E.lightMap.channel),bumpMapUv:Ut&&x(E.bumpMap.channel),normalMapUv:Dt&&x(E.normalMap.channel),displacementMapUv:bt&&x(E.displacementMap.channel),emissiveMapUv:Jt&&x(E.emissiveMap.channel),metalnessMapUv:O&&x(E.metalnessMap.channel),roughnessMapUv:y&&x(E.roughnessMap.channel),anisotropyMapUv:et&&x(E.anisotropyMap.channel),clearcoatMapUv:ct&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(E.sheenRoughnessMap.channel),specularMapUv:zt&&x(E.specularMap.channel),specularColorMapUv:Ft&&x(E.specularColorMap.channel),specularIntensityMapUv:Qt&&x(E.specularIntensityMap.channel),transmissionMapUv:N&&x(E.transmissionMap.channel),thicknessMapUv:ut&&x(E.thicknessMap.channel),alphaMapUv:tt&&x(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Dt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!j.attributes.uv&&(re||tt),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:G.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:re&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===he,decodeVideoTextureEmissive:Jt&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===he,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===un,flipSided:E.side===Ue,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)M.push(I),M.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(T(M,E),b(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function T(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function b(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const M=g[E.type];let I;if(M){const X=vn[M];I=Ef.clone(X.uniforms)}else I=E.uniforms;return I}function P(E,M){let I;for(let X=0,G=h.length;X<G;X++){const $=h[X];if($.cacheKey===M){I=$,++I.usedTimes;break}}return I===void 0&&(I=new O0(n,M,E,r),h.push(I)),I}function A(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function L(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:P,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:D}}function V0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ec(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||W0),i.length>1&&i.sort(d||Ec),s.length>1&&s.sort(d||Ec)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function X0(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new wc,n.set(i,[a])):s>=r.length?(a=new wc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function $0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function q0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Y0=0;function j0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K0(n){const t=new $0,e=q0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,b=0,S=0,P=0,A=0,L=0;c.sort(j0);for(let E=0,M=c.length;E<M;E++){const I=c[E],X=I.color,G=I.intensity,$=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=X.r*G,u+=X.g*G,d+=X.b*G;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],G);L++}else if(I.isDirectionalLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ot=I.shadow,K=e.get(I);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=I.shadow.matrix,T++}i.directional[f]=q,f++}else if(I.isSpotLight){const q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(X).multiplyScalar(G),q.distance=$,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[x]=q;const ot=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,ot.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=ot.matrix,I.castShadow){const K=e.get(I);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=j,S++}x++}else if(I.isRectAreaLight){const q=t.get(I);q.color.copy(X).multiplyScalar(G),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=q,m++}else if(I.isPointLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const ot=I.shadow,K=e.get(I);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,K.shadowCameraNear=ot.camera.near,K.shadowCameraFar=ot.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=q,g++}else if(I.isHemisphereLight){const q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(G),q.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==T||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==P||D.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=T,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=P,D.numLightProbes=L,i.version=Y0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const b=c[p];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Tc(n){const t=new K0(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Z0(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Tc(n),t.set(s,[o])):r>=a.length?(o=new Tc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class J0 extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Q0 extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function n_(n,t,e){let i=new Zh;const s=new Nt,r=new Nt,a=new Se,o=new J0({depthPacking:Pd}),l=new Q0,c={},h=e.maxTextureSize,u={[Hn]:Ue,[Ue]:Hn,[un]:un},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(A,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),X=n.state;X.setBlending(ci),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const G=p!==Dn&&this.type===Dn,$=p===Dn&&this.type!==Dn;for(let j=0,q=A.length;j<q;j++){const ot=A[j],K=ot.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const rt=K.getFrameExtents();if(s.multiply(rt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,K.mapSize.y=r.y)),K.map===null||G===!0||$===!0){const xt=this.type!==Dn?{minFilter:Je,magFilter:Je}:{};K.map!==null&&K.map.dispose(),K.map=new di(s.x,s.y,xt),K.map.texture.name=ot.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();const yt=K.getViewportCount();for(let xt=0;xt<yt;xt++){const Lt=K.getViewport(xt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),X.viewport(a),K.updateMatrices(ot,xt),i=K.getFrustum(),S(L,D,K.camera,ot,this.type)}K.isPointLightShadow!==!0&&this.type===Dn&&T(K,D),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,I)};function T(A,L){const D=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,D,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,D,f,x,null)}function b(A,L,D,E){let M=null;const I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const X=M.uuid,G=L.uuid;let $=c[X];$===void 0&&($={},c[X]=$);let j=$[G];j===void 0&&(j=M.clone(),$[G]=j,L.addEventListener("dispose",P)),M=j}if(M.visible=L.visible,M.wireframe=L.wireframe,E===Dn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=n.properties.get(M);X.light=D}return M}function S(A,L,D,E,M){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Dn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const G=t.update(A),$=A.material;if(Array.isArray($)){const j=G.groups;for(let q=0,ot=j.length;q<ot;q++){const K=j[q],rt=$[K.materialIndex];if(rt&&rt.visible){const yt=b(A,rt,E,M);A.onBeforeShadow(n,A,L,D,G,yt,K),n.renderBufferDirect(D,null,G,yt,A,K),A.onAfterShadow(n,A,L,D,G,yt,K)}}}else if($.visible){const j=b(A,$,E,M);A.onBeforeShadow(n,A,L,D,G,j,null),n.renderBufferDirect(D,null,G,j,A,null),A.onAfterShadow(n,A,L,D,G,j,null)}}const X=A.children;for(let G=0,$=X.length;G<$;G++)S(X[G],L,D,E,M)}function P(A){A.target.removeEventListener("dispose",P);for(const D in c){const E=c[D],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const i_={[ro]:ao,[oo]:ho,[lo]:uo,[ps]:co,[ao]:ro,[ho]:oo,[uo]:lo,[co]:ps};function s_(n,t){function e(){let N=!1;const ut=new Se;let Y=null;const tt=new Se(0,0,0,0);return{setMask:function(pt){Y!==pt&&!N&&(n.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){N=pt},setClear:function(pt,dt,kt,fe,xe){xe===!0&&(pt*=fe,dt*=fe,kt*=fe),ut.set(pt,dt,kt,fe),tt.equals(ut)===!1&&(n.clearColor(pt,dt,kt,fe),tt.copy(ut))},reset:function(){N=!1,Y=null,tt.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,Y=null,tt=null,pt=null;return{setReversed:function(dt){if(ut!==dt){const kt=t.get("EXT_clip_control");ut?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const fe=pt;pt=null,this.setClear(fe)}ut=dt},getReversed:function(){return ut},setTest:function(dt){dt?mt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!N&&(n.depthMask(dt),Y=dt)},setFunc:function(dt){if(ut&&(dt=i_[dt]),tt!==dt){switch(dt){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=dt}},setLocked:function(dt){N=dt},setClear:function(dt){pt!==dt&&(ut&&(dt=1-dt),n.clearDepth(dt),pt=dt)},reset:function(){N=!1,Y=null,tt=null,pt=null,ut=!1}}}function s(){let N=!1,ut=null,Y=null,tt=null,pt=null,dt=null,kt=null,fe=null,xe=null;return{setTest:function(Ht){N||(Ht?mt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(Ht){ut!==Ht&&!N&&(n.stencilMask(Ht),ut=Ht)},setFunc:function(Ht,ye,We){(Y!==Ht||tt!==ye||pt!==We)&&(n.stencilFunc(Ht,ye,We),Y=Ht,tt=ye,pt=We)},setOp:function(Ht,ye,We){(dt!==Ht||kt!==ye||fe!==We)&&(n.stencilOp(Ht,ye,We),dt=Ht,kt=ye,fe=We)},setLocked:function(Ht){N=Ht},setClear:function(Ht){xe!==Ht&&(n.clearStencil(Ht),xe=Ht)},reset:function(){N=!1,ut=null,Y=null,tt=null,pt=null,dt=null,kt=null,fe=null,xe=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,b=null,S=null,P=null,A=null,L=new Ot(0,0,0),D=0,E=!1,M=null,I=null,X=null,G=null,$=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ot>=1):K.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ot>=2);let rt=null,yt={};const xt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),ne=new Se().fromArray(xt),Q=new Se().fromArray(Lt);function it(N,ut,Y,tt){const pt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(N,dt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Y;kt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ut+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return dt}const St={};St[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(ps),Ut(!1),Dt(Ll),mt(n.CULL_FACE),k(ci);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function It(N,ut){return u[N]!==ut?(n.bindFramebuffer(N,ut),u[N]=ut,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Bt(N,ut){let Y=f,tt=!1;if(N){Y=d.get(ut),Y===void 0&&(Y=[],d.set(ut,Y));const pt=N.textures;if(Y.length!==pt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,kt=pt.length;dt<kt;dt++)Y[dt]=n.COLOR_ATTACHMENT0+dt;Y.length=pt.length,tt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Y)}function re(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Wt={[Si]:n.FUNC_ADD,[id]:n.FUNC_SUBTRACT,[sd]:n.FUNC_REVERSE_SUBTRACT};Wt[rd]=n.MIN,Wt[ad]=n.MAX;const ie={[od]:n.ZERO,[ld]:n.ONE,[cd]:n.SRC_COLOR,[io]:n.SRC_ALPHA,[md]:n.SRC_ALPHA_SATURATE,[fd]:n.DST_COLOR,[ud]:n.DST_ALPHA,[hd]:n.ONE_MINUS_SRC_COLOR,[so]:n.ONE_MINUS_SRC_ALPHA,[pd]:n.ONE_MINUS_DST_COLOR,[dd]:n.ONE_MINUS_DST_ALPHA,[gd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function k(N,ut,Y,tt,pt,dt,kt,fe,xe,Ht){if(N===ci){x===!0&&(At(n.BLEND),x=!1);return}if(x===!1&&(mt(n.BLEND),x=!0),N!==nd){if(N!==m||Ht!==E){if((p!==Si||S!==Si)&&(n.blendEquation(n.FUNC_ADD),p=Si,S=Si),Ht)switch(N){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ke:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ke:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,b=null,P=null,A=null,L.set(0,0,0),D=0,m=N,E=Ht}return}pt=pt||ut,dt=dt||Y,kt=kt||tt,(ut!==p||pt!==S)&&(n.blendEquationSeparate(Wt[ut],Wt[pt]),p=ut,S=pt),(Y!==T||tt!==b||dt!==P||kt!==A)&&(n.blendFuncSeparate(ie[Y],ie[tt],ie[dt],ie[kt]),T=Y,b=tt,P=dt,A=kt),(fe.equals(L)===!1||xe!==D)&&(n.blendColor(fe.r,fe.g,fe.b,xe),L.copy(fe),D=xe),m=N,E=!1}function _e(N,ut){N.side===un?At(n.CULL_FACE):mt(n.CULL_FACE);let Y=N.side===Ue;ut&&(Y=!Y),Ut(Y),N.blending===Ai&&N.transparent===!1?k(ci):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const tt=N.stencilWrite;o.setTest(tt),tt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Jt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function Dt(N){N!==Qu?(mt(n.CULL_FACE),N!==I&&(N===Ll?n.cullFace(n.BACK):N===td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),I=N}function bt(N){N!==X&&(q&&n.lineWidth(N),X=N)}function Jt(N,ut,Y){N?(mt(n.POLYGON_OFFSET_FILL),(G!==ut||$!==Y)&&(n.polygonOffset(ut,Y),G=ut,$=Y)):At(n.POLYGON_OFFSET_FILL)}function O(N){N?mt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function y(N){N===void 0&&(N=n.TEXTURE0+j-1),rt!==N&&(n.activeTexture(N),rt=N)}function v(N,ut,Y){Y===void 0&&(rt===null?Y=n.TEXTURE0+j-1:Y=rt);let tt=yt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},yt[Y]=tt),(tt.type!==N||tt.texture!==ut)&&(rt!==Y&&(n.activeTexture(Y),rt=Y),n.bindTexture(N,ut||St[N]),tt.type=N,tt.texture=ut)}function R(){const N=yt[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function B(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function _t(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function zt(N,ut){let Y=c.get(ut);Y===void 0&&(Y=new WeakMap,c.set(ut,Y));let tt=Y.get(N);tt===void 0&&(tt=n.getUniformBlockIndex(ut,N.name),Y.set(N,tt))}function Ft(N,ut){const tt=c.get(ut).get(N);l.get(ut)!==tt&&(n.uniformBlockBinding(ut,tt,N.__bindingPointIndex),l.set(ut,tt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,yt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,b=null,S=null,P=null,A=null,L=new Ot(0,0,0),D=0,E=!1,M=null,I=null,X=null,G=null,$=null,ne.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:At,bindFramebuffer:It,drawBuffers:Bt,useProgram:re,setBlending:k,setMaterial:_e,setFlipSided:Ut,setCullFace:Dt,setLineWidth:bt,setPolygonOffset:Jt,setScissorTest:O,activeTexture:y,bindTexture:v,unbindTexture:R,compressedTexImage2D:B,compressedTexImage3D:Z,texImage2D:ft,texImage3D:Rt,updateUBOMapping:zt,uniformBlockBinding:Ft,texStorage2D:Ct,texStorage3D:st,texSubImage2D:H,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:ct,scissor:Pt,viewport:_t,reset:Qt}}function Ac(n,t,e,i){const s=r_(i);switch(e){case Nh:return n*t;case kh:return n*t;case Oh:return n*t*2;case ol:return n*t/s.components*s.byteLength;case ll:return n*t/s.components*s.byteLength;case Bh:return n*t*2/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case Fh:return n*t*3/s.components*s.byteLength;case an:return n*t*4/s.components*s.byteLength;case hl:return n*t*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _o:case xo:return Math.max(n,16)*Math.max(t,8)/4;case go:case vo:return Math.max(n,8)*Math.max(t,8)/2;case yo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $r:case ko:case Oo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zh:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zo:case Go:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r_(n){switch(n){case bn:case Dh:return{byteLength:1,components:1};case Ks:case Ih:case nr:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Li:case sl:case yn:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function a_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return f?new OffscreenCanvas(y,v):Js("canvas")}function x(y,v,R){let B=1;const Z=O(y);if((Z.width>R||Z.height>R)&&(B=R/Math.max(Z.width,Z.height)),B<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const H=Math.floor(B*Z.width),at=Math.floor(B*Z.height);u===void 0&&(u=g(H,at));const et=v?g(H,at):u;return et.width=H,et.height=at,et.getContext("2d").drawImage(y,0,0,H,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+at+")."),et}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){n.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(y,v,R,B,Z=!1){if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let H=v;if(v===n.RED&&(R===n.FLOAT&&(H=n.R32F),R===n.HALF_FLOAT&&(H=n.R16F),R===n.UNSIGNED_BYTE&&(H=n.R8)),v===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.R8UI),R===n.UNSIGNED_SHORT&&(H=n.R16UI),R===n.UNSIGNED_INT&&(H=n.R32UI),R===n.BYTE&&(H=n.R8I),R===n.SHORT&&(H=n.R16I),R===n.INT&&(H=n.R32I)),v===n.RG&&(R===n.FLOAT&&(H=n.RG32F),R===n.HALF_FLOAT&&(H=n.RG16F),R===n.UNSIGNED_BYTE&&(H=n.RG8)),v===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RG8UI),R===n.UNSIGNED_SHORT&&(H=n.RG16UI),R===n.UNSIGNED_INT&&(H=n.RG32UI),R===n.BYTE&&(H=n.RG8I),R===n.SHORT&&(H=n.RG16I),R===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGB8UI),R===n.UNSIGNED_SHORT&&(H=n.RGB16UI),R===n.UNSIGNED_INT&&(H=n.RGB32UI),R===n.BYTE&&(H=n.RGB8I),R===n.SHORT&&(H=n.RGB16I),R===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),R===n.UNSIGNED_INT&&(H=n.RGBA32UI),R===n.BYTE&&(H=n.RGBA8I),R===n.SHORT&&(H=n.RGBA16I),R===n.INT&&(H=n.RGBA32I)),v===n.RGB&&R===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),v===n.RGBA){const at=Z?pa:ee.getTransfer(B);R===n.FLOAT&&(H=n.RGBA32F),R===n.HALF_FLOAT&&(H=n.RGBA16F),R===n.UNSIGNED_BYTE&&(H=at===he?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function S(y,v){let R;return y?v===null||v===Li||v===_s?R=n.DEPTH24_STENCIL8:v===yn?R=n.DEPTH32F_STENCIL8:v===Ks&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Li||v===_s?R=n.DEPTH_COMPONENT24:v===yn?R=n.DEPTH_COMPONENT32F:v===Ks&&(R=n.DEPTH_COMPONENT16),R}function P(y,v){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==Je&&y.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function A(y){const v=y.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&h.delete(v)}function L(y){const v=y.target;v.removeEventListener("dispose",L),M(v)}function D(y){const v=i.get(y);if(v.__webglInit===void 0)return;const R=y.source,B=d.get(R);if(B){const Z=B[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(y),Object.keys(B).length===0&&d.delete(R)}i.remove(y)}function E(y){const v=i.get(y);n.deleteTexture(v.__webglTexture);const R=y.source,B=d.get(R);delete B[v.__cacheKey],a.memory.textures--}function M(y){const v=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(v.__webglFramebuffer[B]))for(let Z=0;Z<v.__webglFramebuffer[B].length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[B][Z]);else n.deleteFramebuffer(v.__webglFramebuffer[B]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[B])}else{if(Array.isArray(v.__webglFramebuffer))for(let B=0;B<v.__webglFramebuffer.length;B++)n.deleteFramebuffer(v.__webglFramebuffer[B]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let B=0;B<v.__webglColorRenderbuffer.length;B++)v.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[B]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const R=y.textures;for(let B=0,Z=R.length;B<Z;B++){const H=i.get(R[B]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(R[B])}i.remove(y)}let I=0;function X(){I=0}function G(){const y=I;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),I+=1,y}function $(y){const v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function j(y,v){const R=i.get(y);if(y.isVideoTexture&&bt(y),y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){const B=y.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(R,y,v);return}}e.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+v)}function q(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){Q(R,y,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+v)}function ot(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){Q(R,y,v);return}e.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+v)}function K(y,v){const R=i.get(y);if(y.version>0&&R.__version!==y.version){it(R,y,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+v)}const rt={[js]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[mo]:n.MIRRORED_REPEAT},yt={[Je]:n.NEAREST,[Rd]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},xt={[Ud]:n.NEVER,[zd]:n.ALWAYS,[Nd]:n.LESS,[Gh]:n.LEQUAL,[Fd]:n.EQUAL,[Bd]:n.GEQUAL,[kd]:n.GREATER,[Od]:n.NOTEQUAL};function Lt(y,v){if(v.type===yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===rn||v.magFilter===ya||v.magFilter===or||v.magFilter===Ei||v.minFilter===rn||v.minFilter===ya||v.minFilter===or||v.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,rt[v.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,rt[v.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,rt[v.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,yt[v.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,yt[v.minFilter]),v.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Je||v.minFilter!==or&&v.minFilter!==Ei||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const R=t.get("EXT_texture_filter_anisotropic");n.texParameterf(y,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ne(y,v){let R=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",A));const B=v.source;let Z=d.get(B);Z===void 0&&(Z={},d.set(B,Z));const H=$(v);if(H!==y.__cacheKey){Z[H]===void 0&&(Z[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,R=!0),Z[H].usedTimes++;const at=Z[y.__cacheKey];at!==void 0&&(Z[y.__cacheKey].usedTimes--,at.usedTimes===0&&E(v)),y.__cacheKey=H,y.__webglTexture=Z[H].texture}return R}function Q(y,v,R){let B=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(B=n.TEXTURE_3D);const Z=ne(y,v),H=v.source;e.bindTexture(B,y.__webglTexture,n.TEXTURE0+R);const at=i.get(H);if(H.version!==at.__version||Z===!0){e.activeTexture(n.TEXTURE0+R);const et=ee.getPrimaries(ee.workingColorSpace),ct=v.colorSpace===ri?null:ee.getPrimaries(v.colorSpace),Ct=v.colorSpace===ri||et===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let st=x(v.image,!1,s.maxTextureSize);st=Jt(v,st);const ft=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type);let Pt=b(v.internalFormat,ft,Rt,v.colorSpace,v.isVideoTexture);Lt(B,v);let _t;const zt=v.mipmaps,Ft=v.isVideoTexture!==!0,Qt=at.__version===void 0||Z===!0,N=H.dataReady,ut=P(v,st);if(v.isDepthTexture)Pt=S(v.format===vs,v.type),Qt&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Pt,st.width,st.height,0,ft,Rt,null));else if(v.isDataTexture)if(zt.length>0){Ft&&Qt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,zt[0].width,zt[0].height);for(let Y=0,tt=zt.length;Y<tt;Y++)_t=zt[Y],Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,ft,Rt,_t.data):e.texImage2D(n.TEXTURE_2D,Y,Pt,_t.width,_t.height,0,ft,Rt,_t.data);v.generateMipmaps=!1}else Ft?(Qt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,st.width,st.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,ft,Rt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,st.width,st.height,0,ft,Rt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ft&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Pt,zt[0].width,zt[0].height,st.depth);for(let Y=0,tt=zt.length;Y<tt;Y++)if(_t=zt[Y],v.format!==an)if(ft!==null)if(Ft){if(N)if(v.layerUpdates.size>0){const pt=Ac(_t.width,_t.height,v.format,v.type);for(const dt of v.layerUpdates){const kt=_t.data.subarray(dt*pt/_t.data.BYTES_PER_ELEMENT,(dt+1)*pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,dt,_t.width,_t.height,1,ft,kt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,st.depth,ft,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Pt,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,st.depth,ft,Rt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Pt,_t.width,_t.height,st.depth,0,ft,Rt,_t.data)}else{Ft&&Qt&&e.texStorage2D(n.TEXTURE_2D,ut,Pt,zt[0].width,zt[0].height);for(let Y=0,tt=zt.length;Y<tt;Y++)_t=zt[Y],v.format!==an?ft!==null?Ft?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,_t.width,_t.height,ft,Rt,_t.data):e.texImage2D(n.TEXTURE_2D,Y,Pt,_t.width,_t.height,0,ft,Rt,_t.data)}else if(v.isDataArrayTexture)if(Ft){if(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Pt,st.width,st.height,st.depth),N)if(v.layerUpdates.size>0){const Y=Ac(st.width,st.height,v.format,v.type);for(const tt of v.layerUpdates){const pt=st.data.subarray(tt*Y/st.data.BYTES_PER_ELEMENT,(tt+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,ft,Rt,pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Rt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,ft,Rt,st.data);else if(v.isData3DTexture)Ft?(Qt&&e.texStorage3D(n.TEXTURE_3D,ut,Pt,st.width,st.height,st.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Rt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,ft,Rt,st.data);else if(v.isFramebufferTexture){if(Qt)if(Ft)e.texStorage2D(n.TEXTURE_2D,ut,Pt,st.width,st.height);else{let Y=st.width,tt=st.height;for(let pt=0;pt<ut;pt++)e.texImage2D(n.TEXTURE_2D,pt,Pt,Y,tt,0,ft,Rt,null),Y>>=1,tt>>=1}}else if(zt.length>0){if(Ft&&Qt){const Y=O(zt[0]);e.texStorage2D(n.TEXTURE_2D,ut,Pt,Y.width,Y.height)}for(let Y=0,tt=zt.length;Y<tt;Y++)_t=zt[Y],Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ft,Rt,_t):e.texImage2D(n.TEXTURE_2D,Y,Pt,ft,Rt,_t);v.generateMipmaps=!1}else if(Ft){if(Qt){const Y=O(st);e.texStorage2D(n.TEXTURE_2D,ut,Pt,Y.width,Y.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Rt,st)}else e.texImage2D(n.TEXTURE_2D,0,Pt,ft,Rt,st);m(v)&&p(B),at.__version=H.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function it(y,v,R){if(v.image.length!==6)return;const B=ne(y,v),Z=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+R);const H=i.get(Z);if(Z.version!==H.__version||B===!0){e.activeTexture(n.TEXTURE0+R);const at=ee.getPrimaries(ee.workingColorSpace),et=v.colorSpace===ri?null:ee.getPrimaries(v.colorSpace),ct=v.colorSpace===ri||at===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let tt=0;tt<6;tt++)!Ct&&!st?ft[tt]=x(v.image[tt],!0,s.maxCubemapSize):ft[tt]=st?v.image[tt].image:v.image[tt],ft[tt]=Jt(v,ft[tt]);const Rt=ft[0],Pt=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),zt=b(v.internalFormat,Pt,_t,v.colorSpace),Ft=v.isVideoTexture!==!0,Qt=H.__version===void 0||B===!0,N=Z.dataReady;let ut=P(v,Rt);Lt(n.TEXTURE_CUBE_MAP,v);let Y;if(Ct){Ft&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,zt,Rt.width,Rt.height);for(let tt=0;tt<6;tt++){Y=ft[tt].mipmaps;for(let pt=0;pt<Y.length;pt++){const dt=Y[pt];v.format!==an?Pt!==null?Ft?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,dt.width,dt.height,Pt,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,zt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,dt.width,dt.height,Pt,_t,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,zt,dt.width,dt.height,0,Pt,_t,dt.data)}}}else{if(Y=v.mipmaps,Ft&&Qt){Y.length>0&&ut++;const tt=O(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ft[tt].width,ft[tt].height,Pt,_t,ft[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,zt,ft[tt].width,ft[tt].height,0,Pt,_t,ft[tt].data);for(let pt=0;pt<Y.length;pt++){const kt=Y[pt].image[tt].image;Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,kt.width,kt.height,Pt,_t,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,zt,kt.width,kt.height,0,Pt,_t,kt.data)}}else{Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt,_t,ft[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,zt,Pt,_t,ft[tt]);for(let pt=0;pt<Y.length;pt++){const dt=Y[pt];Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,Pt,_t,dt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,zt,Pt,_t,dt.image[tt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),H.__version=Z.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function St(y,v,R,B,Z,H){const at=r.convert(R.format,R.colorSpace),et=r.convert(R.type),ct=b(R.internalFormat,at,et,R.colorSpace),Ct=i.get(v),st=i.get(R);if(st.__renderTarget=v,!Ct.__hasExternalTextures){const ft=Math.max(1,v.width>>H),Rt=Math.max(1,v.height>>H);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,H,ct,ft,Rt,v.depth,0,at,et,null):e.texImage2D(Z,H,ct,ft,Rt,0,at,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,y),Dt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,Z,st.__webglTexture,0,Ut(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,Z,st.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(y,v,R){if(n.bindRenderbuffer(n.RENDERBUFFER,y),v.depthBuffer){const B=v.depthTexture,Z=B&&B.isDepthTexture?B.type:null,H=S(v.stencilBuffer,Z),at=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=Ut(v);Dt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,H,v.width,v.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,y)}else{const B=v.textures;for(let Z=0;Z<B.length;Z++){const H=B[Z],at=r.convert(H.format,H.colorSpace),et=r.convert(H.type),ct=b(H.internalFormat,at,et,H.colorSpace),Ct=Ut(v);R&&Dt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,ct,v.width,v.height):Dt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,ct,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ct,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const B=i.get(v.depthTexture);B.__renderTarget=v,(!B.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);const Z=B.__webglTexture,H=Ut(v);if(v.depthTexture.format===hs)Dt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(v.depthTexture.format===vs)Dt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function It(y){const v=i.get(y),R=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){const B=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),B){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,B.removeEventListener("dispose",Z)};B.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=B}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");At(v.__webglFramebuffer,y)}else if(R){v.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[B]),v.__webglDepthbuffer[B]===void 0)v.__webglDepthbuffer[B]=n.createRenderbuffer(),mt(v.__webglDepthbuffer[B],y,!1);else{const Z=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,H)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),mt(v.__webglDepthbuffer,y,!1);else{const B=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(y,v,R){const B=i.get(y);v!==void 0&&St(B.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&It(y)}function re(y){const v=y.texture,R=i.get(y),B=i.get(v);y.addEventListener("dispose",L);const Z=y.textures,H=y.isWebGLCubeRenderTarget===!0,at=Z.length>1;if(at||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=v.version,a.memory.textures++),H){R.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer[et]=[];for(let ct=0;ct<v.mipmaps.length;ct++)R.__webglFramebuffer[et][ct]=n.createFramebuffer()}else R.__webglFramebuffer[et]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)R.__webglFramebuffer[et]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(at)for(let et=0,ct=Z.length;et<ct;et++){const Ct=i.get(Z[et]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(y.samples>0&&Dt(y)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let et=0;et<Z.length;et++){const ct=Z[et];R.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[et]);const Ct=r.convert(ct.format,ct.colorSpace),st=r.convert(ct.type),ft=b(ct.internalFormat,Ct,st,ct.colorSpace,y.isXRRenderTarget===!0),Rt=Ut(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,ft,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,R.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(R.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)St(R.__webglFramebuffer[et][ct],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,ct);else St(R.__webglFramebuffer[et],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let et=0,ct=Z.length;et<ct;et++){const Ct=Z[et],st=i.get(Ct);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),Lt(n.TEXTURE_2D,Ct),St(R.__webglFramebuffer,y,Ct,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,0),m(Ct)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(et=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,B.__webglTexture),Lt(et,v),v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)St(R.__webglFramebuffer[ct],y,v,n.COLOR_ATTACHMENT0,et,ct);else St(R.__webglFramebuffer,y,v,n.COLOR_ATTACHMENT0,et,0);m(v)&&p(et),e.unbindTexture()}y.depthBuffer&&It(y)}function Wt(y){const v=y.textures;for(let R=0,B=v.length;R<B;R++){const Z=v[R];if(m(Z)){const H=T(y),at=i.get(Z).__webglTexture;e.bindTexture(H,at),p(H),e.unbindTexture()}}}const ie=[],k=[];function _e(y){if(y.samples>0){if(Dt(y)===!1){const v=y.textures,R=y.width,B=y.height;let Z=n.COLOR_BUFFER_BIT;const H=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=i.get(y),et=v.length>1;if(et)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,at.__webglColorRenderbuffer[ct]);const Ct=i.get(v[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,R,B,0,0,R,B,Z,n.NEAREST),l===!0&&(ie.length=0,k.length=0,ie.push(n.COLOR_ATTACHMENT0+ct),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ie.push(H),k.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,at.__webglColorRenderbuffer[ct]);const Ct=i.get(v[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,at.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const v=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ut(y){return Math.min(s.maxSamples,y.samples)}function Dt(y){const v=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(y){const v=a.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function Jt(y,v){const R=y.colorSpace,B=y.format,Z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||R!==bs&&R!==ri&&(ee.getTransfer(R)===he?(B!==an||Z!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),v}function O(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=K,this.rebindTextures=Bt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Dt}function o_(n,t){function e(i,s=ri){let r;const a=ee.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===an)return n.RGBA;if(i===kh)return n.LUMINANCE;if(i===Oh)return n.LUMINANCE_ALPHA;if(i===hs)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===ol)return n.RED;if(i===ll)return n.RED_INTEGER;if(i===Bh)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===Hr||i===Vr||i===Wr||i===Xr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===go||i===_o||i===vo||i===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===Mo||i===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yo||i===Mo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===So)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bo||i===Eo||i===wo||i===To||i===Ao||i===Co||i===Ro||i===Lo||i===Po||i===Do||i===Io||i===Uo||i===No||i===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$r||i===ko||i===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$r)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===Bo||i===zo||i===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class l_ extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class wi extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const c_={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`;class d_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Oe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new we({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends Ui{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new d_,m=e.getContextAttributes();let p=null,T=null;const b=[],S=[],P=new Nt;let A=null;const L=new sn;L.viewport=new Se;const D=new sn;D.viewport=new Se;const E=[L,D],M=new l_;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=b[Q];return it===void 0&&(it=new qa,b[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=b[Q];return it===void 0&&(it=new qa,b[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=b[Q];return it===void 0&&(it=new qa,b[Q]=it),it.getHandSpace()};function G(Q){const it=S.indexOf(Q.inputSource);if(it===-1)return;const St=b[it];St!==void 0&&(St.update(Q.inputSource,Q.frame,c||a),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<b.length;Q++){const it=S[Q];it!==null&&(S[Q]=null,b[Q].disconnect(it))}I=null,X=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,T=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new di(f.framebufferWidth,f.framebufferHeight,{format:an,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,St=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?vs:hs,St=m.stencil?_s:Li);const At={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new di(d.textureWidth,d.textureHeight,{format:an,type:bn,depthTexture:new Qh(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(Q){for(let it=0;it<Q.removed.length;it++){const St=Q.removed[it],mt=S.indexOf(St);mt>=0&&(S[mt]=null,b[mt].disconnect(St))}for(let it=0;it<Q.added.length;it++){const St=Q.added[it];let mt=S.indexOf(St);if(mt===-1){for(let It=0;It<b.length;It++)if(It>=S.length){S.push(St),mt=It;break}else if(S[It]===null){S[It]=St,mt=It;break}if(mt===-1)break}const At=b[mt];At&&At.connect(St)}}const q=new U,ot=new U;function K(Q,it,St){q.setFromMatrixPosition(it.matrixWorld),ot.setFromMatrixPosition(St.matrixWorld);const mt=q.distanceTo(ot),At=it.projectionMatrix.elements,It=St.projectionMatrix.elements,Bt=At[14]/(At[10]-1),re=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],ie=(At[9]-1)/At[5],k=(At[8]-1)/At[0],_e=(It[8]+1)/It[0],Ut=Bt*k,Dt=Bt*_e,bt=mt/(-k+_e),Jt=bt*-k;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Jt),Q.translateZ(bt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),At[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const O=Bt+bt,y=re+bt,v=Ut-Jt,R=Dt+(mt-Jt),B=Wt*re/y*O,Z=ie*re/y*O;Q.projectionMatrix.makePerspective(v,R,B,Z,O,y),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function rt(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let it=Q.near,St=Q.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(St=x.depthFar)),M.near=D.near=L.near=it,M.far=D.far=L.far=St,(I!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,X=M.far),L.layers.mask=Q.layers.mask|2,D.layers.mask=Q.layers.mask|4,M.layers.mask=L.layers.mask|D.layers.mask;const mt=Q.parent,At=M.cameras;rt(M,mt);for(let It=0;It<At.length;It++)rt(At[It],mt);At.length===2?K(M,L,D):M.projectionMatrix.copy(L.projectionMatrix),yt(Q,M,mt)};function yt(Q,it,St){St===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Zs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let xt=null;function Lt(Q,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let mt=!1;St.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let It=0;It<St.length;It++){const Bt=St[It];let re=null;if(f!==null)re=f.getViewport(Bt);else{const ie=u.getViewSubImage(d,Bt);re=ie.viewport,It===0&&(t.setRenderTargetTextures(T,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(T))}let Wt=E[It];Wt===void 0&&(Wt=new sn,Wt.layers.enable(It),Wt.viewport=new Se,E[It]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(re.x,re.y,re.width,re.height),It===0&&(M.matrix.copy(Wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(Wt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const It=u.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let St=0;St<b.length;St++){const mt=S[St],At=b[St];mt!==null&&At!==void 0&&At.update(mt,it,c||a)}xt&&xt(Q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const ne=new Jh;ne.setAnimationLoop(Lt),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}}const xi=new Vn,p_=new de;function m_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Yh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),b=T.envMap,S=T.envMapRotation;b&&(m.envMap.value=b,xi.copy(S),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(xi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const S=b.program;i.uniformBlockBinding(T,S)}function c(T,b){let S=s[T.id];S===void 0&&(g(T),S=h(T),s[T.id]=S,T.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(T,P);const A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){const b=u();T.__bindingPointIndex=b;const S=n.createBuffer(),P=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const b=s[T.id],S=T.uniforms,P=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,L=S.length;A<L;A++){const D=Array.isArray(S[A])?S[A]:[S[A]];for(let E=0,M=D.length;E<M;E++){const I=D[E];if(f(I,A,E,P)===!0){const X=I.__offset,G=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let j=0;j<G.length;j++){const q=G[j],ot=x(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,X+$,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,$),$+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,b,S,P){const A=T.value,L=b+"_"+S;if(P[L]===void 0)return typeof A=="number"||typeof A=="boolean"?P[L]=A:P[L]=A.clone(),!0;{const D=P[L];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[L]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(T){const b=T.uniforms;let S=0;const P=16;for(let L=0,D=b.length;L<D;L++){const E=Array.isArray(b[L])?b[L]:[b[L]];for(let M=0,I=E.length;M<I;M++){const X=E[M],G=Array.isArray(X.value)?X.value:[X.value];for(let $=0,j=G.length;$<j;$++){const q=G[$],ot=x(q),K=S%P,rt=K%ot.boundary,yt=K+rt;S+=rt,yt!==0&&P-yt<ot.storage&&(S+=P-yt),X.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=S,S+=ot.storage}}}const A=S%P;return A>0&&(S+=P-A),T.__size=S,T.__cache={},this}function x(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class __{constructor(t={}){const{canvas:e=sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=hi,this.toneMappingExposure=1;const S=this;let P=!1,A=0,L=0,D=null,E=-1,M=null;const I=new Se,X=new Se;let G=null;const $=new Ot(0);let j=0,q=e.width,ot=e.height,K=1,rt=null,yt=null;const xt=new Se(0,0,q,ot),Lt=new Se(0,0,q,ot);let ne=!1;const Q=new Zh;let it=!1,St=!1;const mt=new de,At=new de,It=new U,Bt=new Se,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ie(){return D===null?K:1}let k=i;function _e(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),k===null){const F="webgl2";if(k=_e(F,w),k===null)throw _e(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ut,Dt,bt,Jt,O,y,v,R,B,Z,H,at,et,ct,Ct,st,ft,Rt,Pt,_t,zt,Ft,Qt,N;function ut(){Ut=new Sg(k),Ut.init(),Ft=new o_(k,Ut),Dt=new mg(k,Ut,t,Ft),bt=new s_(k,Ut),Dt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Jt=new wg(k),O=new V0,y=new a_(k,Ut,bt,O,Dt,Ft,Jt),v=new _g(S),R=new Mg(S),B=new Pf(k),Qt=new fg(k,B),Z=new bg(k,B,Jt,Qt),H=new Ag(k,Z,B,Jt),Pt=new Tg(k,Dt,y),st=new gg(O),at=new H0(S,v,R,Ut,Dt,Qt,st),et=new m_(S,O),ct=new X0,Ct=new Z0(Ut),Rt=new dg(S,v,R,bt,H,f,l),ft=new n_(S,H,Dt),N=new g_(k,Jt,Dt,bt),_t=new pg(k,Ut,Jt),zt=new Eg(k,Ut,Jt),Jt.programs=at.programs,S.capabilities=Dt,S.extensions=Ut,S.properties=O,S.renderLists=ct,S.shadowMap=ft,S.state=bt,S.info=Jt}ut();const Y=new f_(S,k);this.xr=Y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(q,ot,!1))},this.getSize=function(w){return w.set(q,ot)},this.setSize=function(w,F,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,ot=F,e.width=Math.floor(w*K),e.height=Math.floor(F*K),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(q*K,ot*K).floor()},this.setDrawingBufferSize=function(w,F,V){q=w,ot=F,K=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,F,V,W){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,F,V,W),bt.viewport(I.copy(xt).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,F,V,W){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,F,V,W),bt.scissor(X.copy(Lt).multiplyScalar(K).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){bt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let _=!1;if(D!==null){const C=D.texture.format;_=C===hl||C===cl||C===ll}if(_){const C=D.texture.type,z=C===bn||C===Li||C===Ks||C===_s||C===rl||C===al,J=Rt.getClearColor(),nt=Rt.getClearAlpha(),vt=J.r,Et=J.g,Mt=J.b;z?(g[0]=vt,g[1]=Et,g[2]=Mt,g[3]=nt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=vt,x[1]=Et,x[2]=Mt,x[3]=nt,k.clearBufferiv(k.COLOR,0,x))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT),V&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ct.dispose(),Ct.dispose(),O.dispose(),v.dispose(),R.dispose(),H.dispose(),Qt.dispose(),N.dispose(),at.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Me),Y.removeEventListener("sessionend",Yt),Xt.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=Jt.autoReset,F=ft.enabled,V=ft.autoUpdate,W=ft.needsUpdate,_=ft.type;ut(),Jt.autoReset=w,ft.enabled=F,ft.autoUpdate=V,ft.needsUpdate=W,ft.type=_}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){const F=w.target;F.removeEventListener("dispose",kt),fe(F)}function fe(w){xe(w),O.remove(w)}function xe(w){const F=O.get(w).programs;F!==void 0&&(F.forEach(function(V){at.releaseProgram(V)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,_,C){F===null&&(F=re);const z=_.isMesh&&_.matrixWorld.determinant()<0,J=va(w,F,V,W,_);bt.setMaterial(W,z);let nt=V.index,vt=1;if(W.wireframe===!0){if(nt=Z.getWireframeAttribute(V),nt===void 0)return;vt=2}const Et=V.drawRange,Mt=V.attributes.position;let wt=Et.start*vt,$t=(Et.start+Et.count)*vt;C!==null&&(wt=Math.max(wt,C.start*vt),$t=Math.min($t,(C.start+C.count)*vt)),nt!==null?(wt=Math.max(wt,0),$t=Math.min($t,nt.count)):Mt!=null&&(wt=Math.max(wt,0),$t=Math.min($t,Mt.count));const ae=$t-wt;if(ae<0||ae===1/0)return;Qt.setup(_,W,J,V,nt);let Re,te=_t;if(nt!==null&&(Re=B.get(nt),te=zt,te.setIndex(Re)),_.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*ie()),te.setMode(k.LINES)):te.setMode(k.TRIANGLES);else if(_.isLine){let ht=W.linewidth;ht===void 0&&(ht=1),bt.setLineWidth(ht*ie()),_.isLineSegments?te.setMode(k.LINES):_.isLineLoop?te.setMode(k.LINE_LOOP):te.setMode(k.LINE_STRIP)}else _.isPoints?te.setMode(k.POINTS):_.isSprite&&te.setMode(k.TRIANGLES);if(_.isBatchedMesh)if(_._multiDrawInstances!==null)te.renderMultiDrawInstances(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount,_._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))te.renderMultiDraw(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount);else{const ht=_._multiDrawStarts,Le=_._multiDrawCounts,se=_._multiDrawCount,qe=nt?B.get(nt).bytesPerElement:1,$n=O.get(W).currentProgram.getUniforms();for(let ze=0;ze<se;ze++)$n.setValue(k,"_gl_DrawID",ze),te.render(ht[ze]/qe,Le[ze])}else if(_.isInstancedMesh)te.renderInstances(wt,ae,_.count);else if(V.isInstancedBufferGeometry){const ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Le=Math.min(V.instanceCount,ht);te.renderInstances(wt,ae,Le)}else te.render(wt,ae)};function Ht(w,F,V){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,Qe(w,F,V),w.side=Hn,w.needsUpdate=!0,Qe(w,F,V),w.side=un):Qe(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),p=Ct.get(V),p.init(F),b.push(p),V.traverseVisible(function(_){_.isLight&&_.layers.test(F.layers)&&(p.pushLight(_),_.castShadow&&p.pushShadow(_))}),w!==V&&w.traverseVisible(function(_){_.isLight&&_.layers.test(F.layers)&&(p.pushLight(_),_.castShadow&&p.pushShadow(_))}),p.setupLights();const W=new Set;return w.traverse(function(_){if(!(_.isMesh||_.isPoints||_.isLine||_.isSprite))return;const C=_.material;if(C)if(Array.isArray(C))for(let z=0;z<C.length;z++){const J=C[z];Ht(J,V,_),W.add(J)}else Ht(C,V,_),W.add(C)}),b.pop(),p=null,W},this.compileAsync=function(w,F,V=null){const W=this.compile(w,F,V);return new Promise(_=>{function C(){if(W.forEach(function(z){O.get(z).currentProgram.isReady()&&W.delete(z)}),W.size===0){_(w);return}setTimeout(C,10)}Ut.get("KHR_parallel_shader_compile")!==null?C():setTimeout(C,10)})};let ye=null;function We(w){ye&&ye(w)}function Me(){Xt.stop()}function Yt(){Xt.start()}const Xt=new Jh;Xt.setAnimationLoop(We),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(w){ye=w,Y.setAnimationLoop(w),w===null?Xt.stop():Xt.start()},Y.addEventListener("sessionstart",Me),Y.addEventListener("sessionend",Yt),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,F,D),p=Ct.get(w,b.length),p.init(F),b.push(p),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(At),St=this.localClippingEnabled,it=st.init(this.clippingPlanes,St),m=ct.get(w,T.length),m.init(),T.push(m),Y.enabled===!0&&Y.isPresenting===!0){const C=S.xr.getDepthSensingMesh();C!==null&&En(C,F,-1/0,S.sortObjects)}En(w,F,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(rt,yt),Wt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Wt&&Rt.addToRenderList(m,w),this.info.render.frame++,it===!0&&st.beginShadows();const V=p.state.shadowsArray;ft.render(V,w,F),it===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,_=m.transmissive;if(p.setupLights(),F.isArrayCamera){const C=F.cameras;if(_.length>0)for(let z=0,J=C.length;z<J;z++){const nt=C[z];Wn(W,_,w,nt)}Wt&&Rt.render(w);for(let z=0,J=C.length;z<J;z++){const nt=C[z];wn(m,w,nt,nt.viewport)}}else _.length>0&&Wn(W,_,w,F),Wt&&Rt.render(w),wn(m,w,F);D!==null&&(y.updateMultisampleRenderTarget(D),y.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(S,w,F),Qt.resetDefaultState(),E=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],it===!0&&st.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function En(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Q.intersectsSprite(w)){W&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const z=H.update(w),J=w.material;J.visible&&m.push(w,z,J,V,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Q.intersectsObject(w))){const z=H.update(w),J=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Bt.copy(z.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(J)){const nt=z.groups;for(let vt=0,Et=nt.length;vt<Et;vt++){const Mt=nt[vt],wt=J[Mt.materialIndex];wt&&wt.visible&&m.push(w,z,wt,V,Bt.z,Mt)}}else J.visible&&m.push(w,z,J,V,Bt.z,null)}}const C=w.children;for(let z=0,J=C.length;z<J;z++)En(C[z],F,V,W)}function wn(w,F,V,W){const _=w.opaque,C=w.transmissive,z=w.transparent;p.setupLightsView(V),it===!0&&st.setGlobalState(S.clippingPlanes,V),W&&bt.viewport(I.copy(W)),_.length>0&&on(_,F,V),C.length>0&&on(C,F,V),z.length>0&&on(z,F,V),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Wn(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?nr:bn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const C=p.state.transmissionRenderTarget[W.id],z=W.viewport||I;C.setSize(z.z,z.w);const J=S.getRenderTarget();S.setRenderTarget(C),S.getClearColor($),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),Wt&&Rt.render(V);const nt=S.toneMapping;S.toneMapping=hi;const vt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),it===!0&&st.setGlobalState(S.clippingPlanes,W),on(w,V,W),y.updateMultisampleRenderTarget(C),y.updateRenderTargetMipmap(C),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Mt=0,wt=F.length;Mt<wt;Mt++){const $t=F[Mt],ae=$t.object,Re=$t.geometry,te=$t.material,ht=$t.group;if(te.side===un&&ae.layers.test(W.layers)){const Le=te.side;te.side=Ue,te.needsUpdate=!0,Tn(ae,V,W,Re,te,ht),te.side=Le,te.needsUpdate=!0,Et=!0}}Et===!0&&(y.updateMultisampleRenderTarget(C),y.updateRenderTargetMipmap(C))}S.setRenderTarget(J),S.setClearColor($,j),vt!==void 0&&(W.viewport=vt),S.toneMapping=nt}function on(w,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let _=0,C=w.length;_<C;_++){const z=w[_],J=z.object,nt=z.geometry,vt=W===null?z.material:W,Et=z.group;J.layers.test(V.layers)&&Tn(J,F,V,nt,vt,Et)}}function Tn(w,F,V,W,_,C){w.onBeforeRender(S,F,V,W,_,C),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),_.onBeforeRender(S,F,V,W,w,C),_.transparent===!0&&_.side===un&&_.forceSinglePass===!1?(_.side=Ue,_.needsUpdate=!0,S.renderBufferDirect(V,F,W,_,w,C),_.side=Hn,_.needsUpdate=!0,S.renderBufferDirect(V,F,W,_,w,C),_.side=un):S.renderBufferDirect(V,F,W,_,w,C),w.onAfterRender(S,F,V,W,_,C)}function Qe(w,F,V){F.isScene!==!0&&(F=re);const W=O.get(w),_=p.state.lights,C=p.state.shadowsArray,z=_.state.version,J=at.getParameters(w,_.state,C,F,V),nt=at.getProgramCacheKey(J);let vt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?R:v).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,vt===void 0&&(w.addEventListener("dispose",kt),vt=new Map,W.programs=vt);let Et=vt.get(nt);if(Et!==void 0){if(W.currentProgram===Et&&W.lightsStateVersion===z)return Xn(w,J),Et}else J.uniforms=at.getUniforms(w),w.onBeforeCompile(J,S),Et=at.acquireProgram(J,nt),vt.set(nt,Et),W.uniforms=J.uniforms;const Mt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=st.uniform),Xn(w,J),W.needsLights=ki(w),W.lightsStateVersion=z,W.needsLights&&(Mt.ambientLightColor.value=_.state.ambient,Mt.lightProbe.value=_.state.probe,Mt.directionalLights.value=_.state.directional,Mt.directionalLightShadows.value=_.state.directionalShadow,Mt.spotLights.value=_.state.spot,Mt.spotLightShadows.value=_.state.spotShadow,Mt.rectAreaLights.value=_.state.rectArea,Mt.ltc_1.value=_.state.rectAreaLTC1,Mt.ltc_2.value=_.state.rectAreaLTC2,Mt.pointLights.value=_.state.point,Mt.pointLightShadows.value=_.state.pointShadow,Mt.hemisphereLights.value=_.state.hemi,Mt.directionalShadowMap.value=_.state.directionalShadowMap,Mt.directionalShadowMatrix.value=_.state.directionalShadowMatrix,Mt.spotShadowMap.value=_.state.spotShadowMap,Mt.spotLightMatrix.value=_.state.spotLightMatrix,Mt.spotLightMap.value=_.state.spotLightMap,Mt.pointShadowMap.value=_.state.pointShadowMap,Mt.pointShadowMatrix.value=_.state.pointShadowMatrix),W.currentProgram=Et,W.uniformsList=null,Et}function tn(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=qr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Xn(w,F){const V=O.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function va(w,F,V,W,_){F.isScene!==!0&&(F=re),y.resetTextureUnits();const C=F.fog,z=W.isMeshStandardMaterial?F.environment:null,J=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:bs,nt=(W.isMeshStandardMaterial?R:v).get(W.envMap||z),vt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Et=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Mt=!!V.morphAttributes.position,wt=!!V.morphAttributes.normal,$t=!!V.morphAttributes.color;let ae=hi;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ae=S.toneMapping);const Re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=Re!==void 0?Re.length:0,ht=O.get(W),Le=p.state.lights;if(it===!0&&(St===!0||w!==M)){const en=w===M&&W.id===E;st.setState(W,w,en)}let se=!1;W.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Le.state.version||ht.outputColorSpace!==J||_.isBatchedMesh&&ht.batching===!1||!_.isBatchedMesh&&ht.batching===!0||_.isBatchedMesh&&ht.batchingColor===!0&&_.colorTexture===null||_.isBatchedMesh&&ht.batchingColor===!1&&_.colorTexture!==null||_.isInstancedMesh&&ht.instancing===!1||!_.isInstancedMesh&&ht.instancing===!0||_.isSkinnedMesh&&ht.skinning===!1||!_.isSkinnedMesh&&ht.skinning===!0||_.isInstancedMesh&&ht.instancingColor===!0&&_.instanceColor===null||_.isInstancedMesh&&ht.instancingColor===!1&&_.instanceColor!==null||_.isInstancedMesh&&ht.instancingMorph===!0&&_.morphTexture===null||_.isInstancedMesh&&ht.instancingMorph===!1&&_.morphTexture!==null||ht.envMap!==nt||W.fog===!0&&ht.fog!==C||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==st.numPlanes||ht.numIntersection!==st.numIntersection)||ht.vertexAlphas!==vt||ht.vertexTangents!==Et||ht.morphTargets!==Mt||ht.morphNormals!==wt||ht.morphColors!==$t||ht.toneMapping!==ae||ht.morphTargetsCount!==te)&&(se=!0):(se=!0,ht.__version=W.version);let qe=ht.currentProgram;se===!0&&(qe=Qe(W,F,_));let $n=!1,ze=!1,Cs=!1;const pe=qe.getUniforms(),mn=ht.uniforms;if(bt.useProgram(qe.program)&&($n=!0,ze=!0,Cs=!0),W.id!==E&&(E=W.id,ze=!0),$n||M!==w){bt.buffers.depth.getReversed()?(mt.copy(w.projectionMatrix),af(mt),of(mt),pe.setValue(k,"projectionMatrix",mt)):pe.setValue(k,"projectionMatrix",w.projectionMatrix),pe.setValue(k,"viewMatrix",w.matrixWorldInverse);const qn=pe.map.cameraPosition;qn!==void 0&&qn.setValue(k,It.setFromMatrixPosition(w.matrixWorld)),Dt.logarithmicDepthBuffer&&pe.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ze=!0,Cs=!0)}if(_.isSkinnedMesh){pe.setOptional(k,_,"bindMatrix"),pe.setOptional(k,_,"bindMatrixInverse");const en=_.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),pe.setValue(k,"boneTexture",en.boneTexture,y))}_.isBatchedMesh&&(pe.setOptional(k,_,"batchingTexture"),pe.setValue(k,"batchingTexture",_._matricesTexture,y),pe.setOptional(k,_,"batchingIdTexture"),pe.setValue(k,"batchingIdTexture",_._indirectTexture,y),pe.setOptional(k,_,"batchingColorTexture"),_._colorsTexture!==null&&pe.setValue(k,"batchingColorTexture",_._colorsTexture,y));const Rs=V.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Pt.update(_,V,qe),(ze||ht.receiveShadow!==_.receiveShadow)&&(ht.receiveShadow=_.receiveShadow,pe.setValue(k,"receiveShadow",_.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(mn.envMap.value=nt,mn.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),ze&&(pe.setValue(k,"toneMappingExposure",S.toneMappingExposure),ht.needsLights&&ar(mn,Cs),C&&W.fog===!0&&et.refreshFogUniforms(mn,C),et.refreshMaterialUniforms(mn,W,K,ot,p.state.transmissionRenderTarget[w.id]),qr.upload(k,tn(ht),mn,y)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qr.upload(k,tn(ht),mn,y),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(k,"center",_.center),pe.setValue(k,"modelViewMatrix",_.modelViewMatrix),pe.setValue(k,"normalMatrix",_.normalMatrix),pe.setValue(k,"modelMatrix",_.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const en=W.uniformsGroups;for(let qn=0,Yn=en.length;qn<Yn;qn++){const Tl=en[qn];N.update(Tl,qe),N.bind(Tl,qe)}}return qe}function ar(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function ki(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,V){O.get(w.texture).__webglTexture=F,O.get(w.depthTexture).__webglTexture=V;const W=O.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const V=O.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,V=0){D=w,A=F,L=V;let W=!0,_=null,C=!1,z=!1;if(w){const nt=O.get(w);if(nt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(k.FRAMEBUFFER,null),W=!1;else if(nt.__webglFramebuffer===void 0)y.setupRenderTarget(w);else if(nt.__hasExternalTextures)y.rebindTextures(w,O.get(w.texture).__webglTexture,O.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Mt=w.depthTexture;if(nt.__boundDepthTexture!==Mt){if(Mt!==null&&O.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(w)}}const vt=w.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(z=!0);const Et=O.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?_=Et[F][V]:_=Et[F],C=!0):w.samples>0&&y.useMultisampledRTT(w)===!1?_=O.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?_=Et[V]:_=Et,I.copy(w.viewport),X.copy(w.scissor),G=w.scissorTest}else I.copy(xt).multiplyScalar(K).floor(),X.copy(Lt).multiplyScalar(K).floor(),G=ne;if(bt.bindFramebuffer(k.FRAMEBUFFER,_)&&W&&bt.drawBuffers(w,_),bt.viewport(I),bt.scissor(X),bt.setScissorTest(G),C){const nt=O.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,nt.__webglTexture,V)}else if(z){const nt=O.get(w.texture),vt=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.__webglTexture,V||0,vt)}E=-1},this.readRenderTargetPixels=function(w,F,V,W,_,C,z){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let J=O.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&z!==void 0&&(J=J[z]),J){bt.bindFramebuffer(k.FRAMEBUFFER,J);try{const nt=w.texture,vt=nt.format,Et=nt.type;if(!Dt.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-_&&k.readPixels(F,V,W,_,Ft.convert(vt),Ft.convert(Et),C)}finally{const nt=D!==null?O.get(D).__webglFramebuffer:null;bt.bindFramebuffer(k.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,_,C,z){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let J=O.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&z!==void 0&&(J=J[z]),J){const nt=w.texture,vt=nt.format,Et=nt.type;if(!Dt.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-_){bt.bindFramebuffer(k.FRAMEBUFFER,J);const Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,C.byteLength,k.STREAM_READ),k.readPixels(F,V,W,_,Ft.convert(vt),Ft.convert(Et),0);const wt=D!==null?O.get(D).__webglFramebuffer:null;bt.bindFramebuffer(k.FRAMEBUFFER,wt);const $t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rf(k,$t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,C),k.deleteBuffer(Mt),k.deleteSync($t),C}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),_=Math.floor(w.image.width*W),C=Math.floor(w.image.height*W),z=F!==null?F.x:0,J=F!==null?F.y:0;y.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,z,J,_,C),bt.unbindTexture()},this.copyTextureToTexture=function(w,F,V=null,W=null,_=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],_=arguments[3]||0,V=null);let C,z,J,nt,vt,Et,Mt,wt,$t;const ae=w.isCompressedTexture?w.mipmaps[_]:w.image;V!==null?(C=V.max.x-V.min.x,z=V.max.y-V.min.y,J=V.isBox3?V.max.z-V.min.z:1,nt=V.min.x,vt=V.min.y,Et=V.isBox3?V.min.z:0):(C=ae.width,z=ae.height,J=ae.depth||1,nt=0,vt=0,Et=0),W!==null?(Mt=W.x,wt=W.y,$t=W.z):(Mt=0,wt=0,$t=0);const Re=Ft.convert(F.format),te=Ft.convert(F.type);let ht;F.isData3DTexture?(y.setTexture3D(F,0),ht=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(y.setTexture2DArray(F,0),ht=k.TEXTURE_2D_ARRAY):(y.setTexture2D(F,0),ht=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Le=k.getParameter(k.UNPACK_ROW_LENGTH),se=k.getParameter(k.UNPACK_IMAGE_HEIGHT),qe=k.getParameter(k.UNPACK_SKIP_PIXELS),$n=k.getParameter(k.UNPACK_SKIP_ROWS),ze=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ae.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,nt),k.pixelStorei(k.UNPACK_SKIP_ROWS,vt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Et);const Cs=w.isDataArrayTexture||w.isData3DTexture,pe=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const mn=O.get(w),Rs=O.get(F),en=O.get(mn.__renderTarget),qn=O.get(Rs.__renderTarget);bt.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<J;Yn++)Cs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,O.get(w).__webglTexture,_,Et+Yn),w.isDepthTexture?(pe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,O.get(F).__webglTexture,_,$t+Yn),k.blitFramebuffer(nt,vt,C,z,Mt,wt,C,z,k.DEPTH_BUFFER_BIT,k.NEAREST)):pe?k.copyTexSubImage3D(ht,_,Mt,wt,$t+Yn,nt,vt,C,z):k.copyTexSubImage2D(ht,_,Mt,wt,$t+Yn,nt,vt,C,z);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pe?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(ht,_,Mt,wt,$t,C,z,J,Re,te,ae.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(ht,_,Mt,wt,$t,C,z,J,Re,ae.data):k.texSubImage3D(ht,_,Mt,wt,$t,C,z,J,Re,te,ae):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_,Mt,wt,C,z,Re,te,ae.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_,Mt,wt,ae.width,ae.height,Re,ae.data):k.texSubImage2D(k.TEXTURE_2D,_,Mt,wt,C,z,Re,te,ae);k.pixelStorei(k.UNPACK_ROW_LENGTH,Le),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se),k.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),k.pixelStorei(k.UNPACK_SKIP_ROWS,$n),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ze),_===0&&F.generateMipmaps&&k.generateMipmap(ht),bt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,W=null,_=0){return w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],_=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,V,W,_)},this.initRenderTarget=function(w){O.get(w).__webglFramebuffer===void 0&&y.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?y.setTextureCube(w,0):w.isData3DTexture?y.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?y.setTexture2DArray(w,0):y.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){A=0,L=0,D=null,bt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class v_ extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class su extends Oe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends Kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new de,Rc=new de,Cr=[],Lc=new Ni,x_=new de,Us=new ve,Ns=new Fi;class Pc extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,x_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ji),Lc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ji),Ns.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(i),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Rc.multiplyMatrices(i,Ji),Us.matrixWorld=Rc,Us.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){const l=Cr[a];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,ol,yn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class y_ extends ws{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new U,ea=new U,Dc=new de,Fs=new ir,Rr=new Fi,Ya=new U,Ic=new U;class ru extends Be{constructor(t=new ge,e=new y_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;Dc.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(Dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),T=h.getX(x+1),b=Lr(this,t,Fs,l,p,T);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=Lr(this,t,Fs,l,x,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=Lr(this,t,Fs,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Lr(this,t,Fs,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lr(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(ta.fromBufferAttribute(a,s),ea.fromBufferAttribute(a,r),e.distanceSqToSegment(ta,ea,Ya,Ic)>i)return;Ya.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:Ic.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Uc=new U,Nc=new U;class Qi extends ru{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Uc.fromBufferAttribute(e,s),Nc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uc.distanceTo(Nc);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class M_ extends ws{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fc=new de,Vo=new ir,Pr=new Fi,Dr=new U;class ja extends Be{constructor(t=new ge,e=new M_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;Fc.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Dr.fromBufferAttribute(u,m),kc(Dr,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Dr.fromBufferAttribute(u,g),kc(Dr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function kc(n,t,e,i,s,r,a){const o=Vo.distanceSqToPoint(n);if(o<e){const l=new U;Vo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class pl extends ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $s extends ge{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=i/2;let p=0;T(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function T(){const S=new U,P=new U;let A=0;const L=(e-t)/i;for(let D=0;D<=r;D++){const E=[],M=D/r,I=M*(e-t)+t;for(let X=0;X<=s;X++){const G=X/s,$=G*l+o,j=Math.sin($),q=Math.cos($);P.x=I*j,P.y=-M*i+m,P.z=I*q,u.push(P.x,P.y,P.z),S.set(j,L,q).normalize(),d.push(S.x,S.y,S.z),f.push(G,1-M),E.push(g++)}x.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){const M=x[E][D],I=x[E+1][D],X=x[E+1][D+1],G=x[E][D+1];(t>0||E!==0)&&(h.push(M,I,G),A+=3),(e>0||E!==r-1)&&(h.push(I,X,G),A+=3)}c.addGroup(p,A,0),p+=A}function b(S){const P=g,A=new Nt,L=new U;let D=0;const E=S===!0?t:e,M=S===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let X=0;X<=s;X++){const $=X/s*l+o,j=Math.cos($),q=Math.sin($);L.x=E*q,L.y=m*M,L.z=E*j,u.push(L.x,L.y,L.z),d.push(0,M,0),A.x=j*.5+.5,A.y=q*.5*M+.5,f.push(A.x,A.y),g++}for(let X=0;X<s;X++){const G=P+X,$=I+X;S===!0?h.push($,$+1,G):h.push($+1,$,G),D+=3}c.addGroup(p,D,S===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ml extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){const b=new U,S=new U,P=new U;for(let A=0;A<e.length;A+=3)f(e[A+0],b),f(e[A+1],S),f(e[A+2],P),l(b,S,P,T)}function l(T,b,S,P){const A=P+1,L=[];for(let D=0;D<=A;D++){L[D]=[];const E=T.clone().lerp(S,D/A),M=b.clone().lerp(S,D/A),I=A-D;for(let X=0;X<=I;X++)X===0&&D===A?L[D][X]=E:L[D][X]=E.clone().lerp(M,X/I)}for(let D=0;D<A;D++)for(let E=0;E<2*(A-D)-1;E++){const M=Math.floor(E/2);E%2===0?(d(L[D][M+1]),d(L[D+1][M]),d(L[D][M])):(d(L[D][M+1]),d(L[D+1][M+1]),d(L[D+1][M]))}}function c(T){const b=new U;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(T),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){const T=new U;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];const S=m(T)/2/Math.PI+.5,P=p(T)/Math.PI+.5;a.push(S,1-P)}g(),u()}function u(){for(let T=0;T<a.length;T+=6){const b=a[T+0],S=a[T+2],P=a[T+4],A=Math.max(b,S,P),L=Math.min(b,S,P);A>.9&&L<.1&&(b<.2&&(a[T+0]+=1),S<.2&&(a[T+2]+=1),P<.2&&(a[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function f(T,b){const S=T*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function g(){const T=new U,b=new U,S=new U,P=new U,A=new Nt,L=new Nt,D=new Nt;for(let E=0,M=0;E<r.length;E+=9,M+=6){T.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),A.set(a[M+0],a[M+1]),L.set(a[M+2],a[M+3]),D.set(a[M+4],a[M+5]),P.copy(T).add(b).add(S).divideScalar(3);const I=m(P);x(A,M+0,T,I),x(L,M+2,b,I),x(D,M+4,S,I)}}function x(T,b,S,P){P<0&&T.x===1&&(a[b]=T.x-1),S.x===0&&S.z===0&&(a[b]=P/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.vertices,t.indices,t.radius,t.details)}}class Qs extends ml{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qs(t.radius,t.detail)}}class gl extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new U,g=new Nt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const T=p+m,b=T,S=T+i+1,P=T+i+2,A=T+1;o.push(b,S,A),o.push(S,P,A)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ci extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const T=[],b=p/i;let S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+S,1-b),T.push(c++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){const b=h[p][T+1],S=h[p][T],P=h[p+1][T],A=h[p+1][T+1];(p!==0||a>0)&&f.push(b,S,A),(p!==i-1||l<Math.PI)&&f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const Oc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class S_{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const b_=new S_;class _l{constructor(t){this.manager=t!==void 0?t:b_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_l.DEFAULT_MATERIAL_NAME="__DEFAULT";class E_ extends _l{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Oc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Js("img");function l(){h(),Oc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Wo extends _l{constructor(t){super(t)}load(t,e,i,s){const r=new Oe,a=new E_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}const Bc=new de;class zc{constructor(t,e,i=0,s=1/0){this.ray=new ir(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,i=[]){return Xo(t,this,i,e),i.sort(Gc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xo(t[s],this,i,e);return i.sort(Gc),i}}function Gc(n,t){return n.distance-t.distance}function Xo(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Xo(r[a],t,e,!0)}}class Hc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class w_ extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);const Vc={type:"change"},vl={type:"start"},au={type:"end"},Ir=new ir,Wc=new si,T_=Math.cos(70*is.DEG2RAD),Ee=new U,Xe=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ka=1e-6;class A_ extends w_{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new fi,this._lastTargetPosition=new U,this._quat=new fi().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hc,this._sphericalDelta=new Hc,this._scale=1,this._panOffset=new U,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new U,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=L_.bind(this),this._onContextMenu=k_.bind(this),this._onMouseWheel=I_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=N_.bind(this),this._onTouchMove=F_.bind(this),this._onMouseDown=P_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=O_.bind(this),this._interceptControlUp=B_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vc),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Ee.copy(e).sub(this.target),Ee.applyQuaternion(this._quat),this._spherical.setFromVector3(Ee),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ee.setFromSpherical(this._spherical),Ee.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ee.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ir.origin.copy(this.object.position),Ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ir.direction))<T_?this.object.lookAt(this.target):(Wc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ir.intersectPlane(Wc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ka||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ka||this._lastTargetPosition.distanceToSquared(this.target)>Ka?(this.dispatchEvent(Vc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ee.setFromMatrixColumn(e,0),Ee.multiplyScalar(-t),this._panOffset.add(Ee)}_panUp(t,e){this.screenSpacePanning===!0?Ee.setFromMatrixColumn(e,1):(Ee.setFromMatrixColumn(e,0),Ee.crossVectors(this.object.up,Ee)),Ee.multiplyScalar(t),this._panOffset.add(Ee)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ee.copy(s).sub(this.target);let r=Ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function C_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function R_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function L_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(au),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function P_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(vl)}function D_(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function I_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(vl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(au))}function U_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function N_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(vl)}function F_(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function k_(n){this.enabled!==!1&&n.preventDefault()}function O_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function na(n){const t=n.replace("#",""),e=t.length===3?t.split("").map(s=>s+s).join(""):t,i=parseInt(e,16);return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function ou(n,t,e){const i=Math.max(n,t,e),s=Math.min(n,t,e),r=(i+s)/2;if(i===s)return{h:0,s:0,l:r};const a=i-s,o=r>.5?a/(2-i-s):a/(i+s);let l=0;return i===n?l=((t-e)/a+(t<e?6:0))/6:i===t?l=((e-n)/a+2)/6:l=((n-t)/a+4)/6,{h:l*360,s:o,l:r}}function z_(n,t,e){const i=(n%360+360)%360/360;if(t<=1e-6)return[e,e,e];const s=(o,l,c)=>{let h=c;return h<0&&(h+=1),h>1&&(h-=1),h<1/6?o+(l-o)*6*h:h<1/2?l:h<2/3?o+(l-o)*(2/3-h)*6:o},r=e<.5?e*(1+t):e+t-e*t,a=2*e-r;return[s(a,r,i+1/3),s(a,r,i),s(a,r,i-1/3)]}function $o(n){return ou(n[0],n[1],n[2]).h}function ss(n){return $o(na(n))}function He(n,t,e){const{h:i,s,l:r}=ou(n[0],n[1],n[2]),a=Math.abs((t-i+540)%360-180),o=Math.max(0,Math.min(1,a/16)),l=s+(Math.max(s,.78)-s)*o,c=r+(Math.min(r,.54)-r)*o,[h,u,d]=z_(t,l,c),f=Math.max(0,e);return[h*f,u*f,d*f]}function Za(n,t,e){const[i,s,r]=He(na(n),t,Math.max(.35,Math.min(1.35,e))),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));return`rgb(${a(i)}, ${a(s)}, ${a(r)})`}const G_={unknown:0,"v1.0":1,"v1.5":2,"V2 Mini":3};function lu(n){const t=n.launchDate??(/^\d{4}-\d{3}/.test(n.launch)?`${n.launch.slice(0,4)}-07-01`:"");return t?t<"2021-09-01"?"v1.0":t<"2023-02-27"?"v1.5":"V2 Mini":"unknown"}const ai={v2MiniDownGbps:96,v3DownGbps:1024,laserSustainedGbps:100,laserPeakGbps:200},Xc=1361,H_=.18,V_=.22;function cu(n){return[n*Xc*H_/1e3,n*Xc*V_/1e3]}const hu=[{id:"v1",name:"v1.0 / v1.5",arrays:"one wing, 8.1 × 2.8 m",areaM2:22.68,areaNote:"SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",comms:"Ku/Ka; v1.5 added lasers, v1.0 mostly flew without"},{id:"v2mini",name:"V2 Mini",arrays:"two wings, 12.8 × 4.1 m each (≈52.5 m²)",areaM2:104.96,areaNote:"SpaceX FCC filing (F9-2); Mallama 2023",comms:`~${ai.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${ai.laserSustainedGbps} Gbps sustained, ${ai.laserPeakGbps} Gbps peak`},{id:"v2opt",name:"V2 Mini optimized",arrays:"array size not published; assumed same as V2 Mini",areaM2:104.96,areaNote:"assumption, not a filed figure",comms:`V2 Mini class (~${ai.v2MiniDownGbps} Gbps per SpaceX)`},{id:"dtc",name:"Direct to Cell (V2 Mini bus)",arrays:"two wings, 12.8 × 4.1 m each",areaM2:105,areaNote:"SpaceX FCC filing (F9-3 SCS)",comms:"phone-band payload plus V2 Mini backhaul and lasers"},{id:"v3",name:"V3 (Starship)",arrays:"two wings, 20.2 × 6.36 m each (Starship form factor as filed)",areaM2:256.94,areaNote:"SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",comms:`>1 Tbps downlink (${ai.v3DownGbps} Gbps design target, SpaceX); not yet in service`}];function Ur(n){return hu.find(t=>t.id===n)}function Nr(n){if(n.areaM2==null)return"solar power not published";const[t,e]=cu(n.areaM2);return`solar est. ${t.toFixed(0)}–${e.toFixed(0)} kW (BOL, ${n.areaM2} m²)`}function W_(n){const t=lu(n);if(n.dtc){const e=Ur("dtc");return`Direct to Cell on a V2 Mini bus · ${Nr(e)} · lasers ${ai.laserSustainedGbps} Gbps sustained`}return t==="V2 Mini"?`V2 Mini or V2 Mini optimized (inferred from launch date) · ~${ai.v2MiniDownGbps} Gbps downlink · lasers ${ai.laserSustainedGbps} Gbps sustained · ${Nr(Ur("v2mini"))}`:t==="v1.5"?`v1.5 (inferred from launch date) · laser links · ${Nr(Ur("v1"))}`:t==="v1.0"?`v1.0 (inferred from launch date) · most flew without lasers · ${Nr(Ur("v1"))}`:"Class unknown (no launch date)"}const _a=[{altKm:340,incDeg:53},{altKm:345,incDeg:48},{altKm:350,incDeg:38},{altKm:355,incDeg:43},{altKm:360,incDeg:96.9},{altKm:365,incDeg:32,note:"or 28°"},{altKm:475,incDeg:32,note:"or 28°"},{altKm:480,incDeg:53},{altKm:485,incDeg:43}],xl=["newest","polar","leo53","leo43","vleo","dtc","raising","deorbit","gateway","planned","isl","feeder","orbit"],yl=["earth","coast","shells","galaxy"],Yr=["leo53","leo43","vleo"],Sn=[...xl,...yl],Mi={polar:"Polar / SSO",leo53:"53° shell",leo43:"43° shell",vleo:"VLEO shell",newest:"Newest launches",dtc:"Direct to Cell",raising:"Raising",deorbit:"Deorbit",gateway:"Gateway",planned:"Planned GW",isl:"Laser mesh",feeder:"Feeder",orbit:"Orbital path",earth:"Earth",coast:"Continents",galaxy:"Galactic center",shells:"FCC shells"},Ja={leo53:"Operational Starlink in the ~53° shells",leo43:"Operational Starlink in the ~43° shells",vleo:"Operational Starlink in the ~330–370 km VLEO shells",newest:"Strobes the spacecraft from the three most recent Starlink launches in the catalog",dtc:'Direct to Cell satellites ("[DTC]" in the CelesTrak name) with a cell-tower ripple',polar:"70° and sun-synchronous planes",raising:"Below shell altitude, still climbing",deorbit:"Low altitude, likely leaving orbit",gateway:"Live Ka/E-band gateway earth stations",planned:"Filed or reported, not confirmed live",isl:"Up to three nearest lasers per bird, ~1 in 100 hopping shells, lit by chance; a style, not real traffic",feeder:"One gateway to one satellite above a 25° mask",orbit:"96-minute SGP4 trail of the selected spacecraft",earth:"Night globe: hue and luminosity of city lights",coast:"Glowing continent outlines on the night globe",galaxy:"Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",shells:"Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)"},X_={newest:{name:"Newest launches",type:"Fresh Starlink batches",capabilities:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",detail:"Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too."},dtc:{name:"Direct to Cell",type:"Cell towers in space",capabilities:'Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them "[DTC]".',detail:"They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure)."},polar:{name:"Polar / SSO",type:"High-latitude satellites",capabilities:"These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",detail:"Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map."},leo53:{name:"53° shell",type:"Working mid-latitude satellites",capabilities:"Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",detail:"Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Laser mesh can tint this shell with the 43° and VLEO shells until you save your own look for this tile. Positions are public SGP4 — not SpaceX’s internal ephemeris."},leo43:{name:"43° shell",type:"Working lower-inclination satellites",capabilities:"Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",detail:"Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Laser mesh can paint this shell with the 53° shell; saving this tile keeps its own look."},vleo:{name:"VLEO shell",type:"Very-low working satellites",capabilities:"Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",detail:"Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Laser mesh can tint this shell with the others until you save its own color. Below ~315 km is Deorbit, not VLEO."},raising:{name:"Raising",type:"Satellites still climbing",capabilities:"Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",detail:"Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them."},deorbit:{name:"Deorbit",type:"Satellites coming down",capabilities:"Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",detail:"Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders."},gateway:{name:"Gateway",type:"Live ground station",capabilities:"Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",detail:"Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map."},planned:{name:"Planned GW",type:"Filed or reported ground station",capabilities:"Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",detail:"Shown for siting context only. The modeled dish path will not end here."},isl:{name:"Laser mesh",type:"Modeled laser links (not live traffic)",capabilities:"Lines between neighboring satellites in the same shell — a necklace look. Brightness only; SpaceX does not publish live laser traffic.",detail:"Each working bird links to up to three nearest birds in its own shell; about one in a hundred also reaches the shell above or below. Each link is lit by a slow, stable random roll (shorter, main-shell, higher-capacity links win), so the mesh stays unsaturated. Links Earth blocks are dropped. Raising and deorbit birds stay unlinked. Dragging luminosity paints the 53°, 43°, and VLEO shells plus their links; a shell you then save keeps its own color. This is a connectivity cartoon, not real routing. The dish hologram’s beams are the user link, not these lasers."},feeder:{name:"Feeder",type:"Modeled gateway uplink",capabilities:"Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",detail:"One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover."},orbit:{name:"Orbital path",type:"One-orbit trail",capabilities:"Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",detail:"Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it."},earth:{name:"Earth",type:"Night globe",capabilities:"The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",detail:"Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky."},coast:{name:"Continents",type:"Land outlines",capabilities:"Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",detail:"Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow."},galaxy:{name:"Galactic center",type:"Milky Way sky overlay",capabilities:"Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",detail:"Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render."},shells:{name:"FCC-authorized shells",type:"Reference rings, not satellites",capabilities:"One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",detail:"The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own."}},ts={leo53:[.749,.89,1],leo43:[.55,.82,.95],vleo:[.96,.64,.36],polar:[.58,.42,.98],raising:[.37,.92,.82],deorbit:[.98,.45,.52]},De={leo53:"#bfe3ff",leo43:"#8cd1f2",vleo:"#f4a35c",newest:"#fff4c2",dtc:"#ff5edb",polar:"#9470fa",raising:"#5eebcf",deorbit:"#fb7385",gateway:"#3ee07a",planned:"#1ee8d6",isl:"#e0b43a",feeder:"#2ee0c8",orbit:"#8af0ff",earth:"#d4b07a",coast:"#e7e4dc",galaxy:"#ffd36a",shells:"#9fb4ff"},uu={leo53:6.8,leo43:6.8,vleo:7,polar:7.2,raising:5.8,deorbit:5.4},qo=uu.leo53*3,$_=qo*.75,q_=[.243,.878,.478],Y_=[.118,.91,.839],es=[.9,.66,.16],Qa=[.12,.82,.74];function $c(n){const t=n.toLowerCase();return/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(t)?3:t==="operational"||t==="online"||t==="active"?1:t==="planned"||t==="filed"||t==="proposed"?2:3}const j_=`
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
`,K_=`
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`,Z_=`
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
`,J_=`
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
`,Q_=`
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
`,tv=`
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
`,ev=`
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
`,nv=`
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
`,iv=.61,sv=.7,rv=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,av=`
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
`,ov=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,lv=`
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
`;function Fr(n,t){const e=new we({uniforms:{uCam:{value:new U},uColor:{value:n},uOpacity:{value:t}},vertexShader:j_,fragmentShader:K_,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke});return e.defaultAttributeValues.aColor=[1,1,1],e}function cv(n,t){return new we({uniforms:{uColor:{value:n},uOpacity:{value:t}},vertexShader:`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke})}class hv{constructor(t){lt(this,"renderer");lt(this,"scene",new v_);lt(this,"camera");lt(this,"controls");lt(this,"earthMat");lt(this,"earthMesh");lt(this,"atmoMesh");lt(this,"earthOn",!0);lt(this,"satGeo");lt(this,"satMat");lt(this,"strobeGeo");lt(this,"strobeMat");lt(this,"strobeIdx",new Int32Array(0));lt(this,"strobeKey","");lt(this,"islGeo");lt(this,"feederGeo");lt(this,"trailGeo");lt(this,"trailLine");lt(this,"gwGeo");lt(this,"gwPoints");lt(this,"gwN",0);lt(this,"gwKind",new Uint8Array(400));lt(this,"gwPhase",new Float32Array(400));lt(this,"bright",Object.fromEntries(Sn.map(t=>[t,1])));lt(this,"opacity",Object.fromEntries(Sn.map(t=>[t,1])));lt(this,"hue",Object.fromEntries(Sn.map(t=>[t,ss(De[t])])));lt(this,"islShown",!1);lt(this,"islKind",new Uint8Array(0));lt(this,"feederShown",!1);lt(this,"pathShown",!1);lt(this,"orbitOn",!0);lt(this,"trailHeld",!1);lt(this,"islMat");lt(this,"feederMat");lt(this,"pathMat");lt(this,"pathGeo");lt(this,"islSegs");lt(this,"feederSegs");lt(this,"pathSegs");lt(this,"userMesh");lt(this,"coastMat");lt(this,"coastLine");lt(this,"coastOn",!0);lt(this,"shellsOn",!0);lt(this,"shellMat",Fr(new Ot(10466559),.5));lt(this,"shellHaloMat",Fr(new Ot(10466559),.16));lt(this,"shellGroup",new wi);lt(this,"atmoMat");lt(this,"dishGroup",new wi);lt(this,"dishPanel");lt(this,"dishStem");lt(this,"holoBeams",[]);lt(this,"packets");lt(this,"size2",new Nt);lt(this,"satCount",0);lt(this,"satScene",new Float32Array(0));lt(this,"dummy",new Be);lt(this,"dishLook",null);lt(this,"tracking",!1);lt(this,"fly",null);lt(this,"nadirHold",!1);lt(this,"sgrHold",!1);lt(this,"sgrDist",0);lt(this,"sgrScale",1);lt(this,"starShell");lt(this,"galaxyGroup");lt(this,"galaxyEquatorMat");lt(this,"galaxyDonut");lt(this,"galaxyDonutMat");lt(this,"sgrLocal");lt(this,"shellInv",new de);lt(this,"sgrWorld",new U);lt(this,"galaxyOn",!1);lt(this,"gaia8k",null);lt(this,"gaia8kTried",!1);lt(this,"worldUp",new U(0,1,0));lt(this,"nadir",new U);lt(this,"ahead",new U);lt(this,"lookDir",new U);lt(this,"visualUp",new U);lt(this,"frameMs",0);lt(this,"satStyleKey","");lt(this,"satRgb",{});lt(this,"gwStyleKey","");lt(this,"dampBase",.08);lt(this,"scint",0);lt(this,"reducedMotion",!1);lt(this,"scintWanted",0);this.renderer=new __({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.frameMs=performance.now(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=Pe,this.camera=new sn(42,window.innerWidth/window.innerHeight,.008,80),this.camera.up.set(0,1,0),this.camera.position.set(.2,.45,1),this.controls=new A_(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=this.dampBase,this.controls.enablePan=!1,this.controls.enableRotate=!0,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.2,this.controls.screenSpacePanning=!1,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI,this.controls.rotateSpeed=.6,this.controls.touches.ONE=li.ROTATE,this.controls.touches.TWO=li.DOLLY_ROTATE,this.controls.addEventListener("start",()=>{this.nadirHold=!1,this.clearSgrHold()}),this.applyZoomLimits(!0);const e=new Wo().load(Ze("textures/earth-night.jpg"));e.colorSpace=Pe,e.anisotropy=8,this.earthMat=new we({uniforms:{uNight:{value:e},uTint:{value:new Ot(13938810)},uLum:{value:1},uMix:{value:0}},vertexShader:`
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
      `}),this.earthMesh=new ve(new Ci(1,96,96),this.earthMat),this.scene.add(this.earthMesh),this.coastMat=new we({uniforms:{uCam:{value:new U},uColor:{value:new Ot(15197404)},uOpacity:{value:1}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke}),this.coastLine=new Qi(new ge,this.coastMat),this.coastLine.frustumCulled=!1,this.coastLine.renderOrder=2,this.coastLine.scale.setScalar(1.004),this.scene.add(this.coastLine),this.loadCoastlines(this.coastLine),this.buildFccShells(),this.atmoMat=new we({uniforms:{uTint:{value:new Ot(.16,.28,.62)},uLum:{value:1}},vertexShader:`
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
      `,side:Ue,transparent:!0,depthWrite:!1}),this.atmoMesh=new ve(new Ci(1.028,64,64),this.atmoMat),this.scene.add(this.atmoMesh),this.applyEarthLook(),this.sgrLocal=yv(vv,xv,1);const i=Mv(this.sgrLocal);this.galaxyGroup=i.group,this.galaxyEquatorMat=i.equatorMat,this.galaxyDonut=i.donut,this.galaxyDonutMat=i.donutMat,this.starShell=Sv(l=>{this.galaxyDonutMat.uniforms.uGaia.value=l,this.renderer.capabilities.maxTextureSize>=8192&&window.setTimeout(()=>void this.upgradeSkyTo8k(),4e3)}),this.scene.add(this.starShell),this.starShell.add(this.galaxyGroup),this.galaxyOn=!0,this.galaxyGroup.visible=!0,this.syncLensScale(),this.satGeo=new ge,this.satGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aColor",new Kt(new Float32Array(3),3)),this.satGeo.setAttribute("aSize",new Kt(new Float32Array(1),1)),this.satMat=new we({uniforms:{uScale:{value:1},uScint:{value:0},uTime:{value:0}},vertexShader:Q_,fragmentShader:tv,transparent:!0,depthWrite:!1,blending:Ke});const s=new ja(this.satGeo,this.satMat);s.frustumCulled=!1,this.scene.add(s),this.strobeGeo=new ge,this.strobeGeo.setAttribute("position",new Kt(new Float32Array(3),3)),this.strobeGeo.setAttribute("aKind",new Kt(new Float32Array(1),1)),this.strobeGeo.setAttribute("aPhase",new Kt(new Float32Array(1),1)),this.strobeGeo.setDrawRange(0,0),this.strobeMat=new we({uniforms:{uScale:{value:1},uTime:{value:0},uNew:{value:new U(1,.96,.76)},uDtc:{value:new U(1,.37,.86)}},vertexShader:ev,fragmentShader:nv,transparent:!0,depthWrite:!1,blending:Ke});const r=new ja(this.strobeGeo,this.strobeMat);r.frustumCulled=!1,r.renderOrder=2,this.scene.add(r),this.islMat=new we({uniforms:{uCam:{value:new U},uColor:{value:new Ot(14726202)},uOpacity:{value:.26},uTime:{value:0},uFlow:{value:1},uScint:{value:0}},vertexShader:Z_,fragmentShader:J_,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ke}),this.islMat.defaultAttributeValues.aColor=[1,1,1],this.islMat.defaultAttributeValues.aT=0,this.islMat.defaultAttributeValues.aSeed=0,this.islMat.defaultAttributeValues.aCross=0,this.islMat.defaultAttributeValues.aOther=[0,0,0],this.feederMat=Fr(new Ot(3072200),.82),this.pathMat=Fr(new Ot(16773544),.95),this.islGeo=new ge,this.feederGeo=new ge,this.pathGeo=new ge,this.islSegs=new Qi(this.islGeo,this.islMat),this.feederSegs=new Qi(this.feederGeo,this.feederMat),this.pathSegs=new Qi(this.pathGeo,this.pathMat),this.islSegs.frustumCulled=!1,this.feederSegs.frustumCulled=!1,this.pathSegs.frustumCulled=!1,this.pathSegs.renderOrder=3,this.scene.add(this.islSegs,this.feederSegs,this.pathSegs),this.userMesh=new Pc(new Ci(.016,12,10),new Mn({color:10414079}),8),this.userMesh.count=0,this.userMesh.instanceMatrix.setUsage(jn),this.scene.add(this.userMesh),this.dishPanel=new ve(new $s(.011,.011,.0024,6),new Mn({color:15258762})),this.dishStem=new ve(new $s(.0012,.0018,.012,6),new Mn({color:12886602}));const a=new $s(_h,vh,1,28,1,!0);for(let l=0;l<3;l++){const c=dv(a,l===0?1:.7);this.holoBeams.push(c),this.dishGroup.add(c.cone,c.mark,c.markWire,...c.rings)}this.packets=new Pc(new Qs(.0024,0),new Mn({vertexColors:!0,transparent:!0,opacity:.95,blending:Ke,depthWrite:!1}),16),this.packets.instanceMatrix.setUsage(jn),this.packets.count=0,this.packets.frustumCulled=!1;const o=new Ot;for(let l=0;l<16;l++)o.set(12186879),this.packets.setColorAt(l,o);this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0),this.dishGroup.add(this.dishPanel,this.dishStem,this.packets),this.dishGroup.visible=!1,this.dishGroup.renderOrder=4,this.scene.add(this.dishGroup),this.trailGeo=new ge,this.trailLine=new ru(this.trailGeo,cv(new Ot(9105663),.92)),this.trailLine.renderOrder=5,this.trailLine.visible=!1,this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this.gwGeo=new ge,this.gwGeo.setAttribute("position",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aColor",new Kt(new Float32Array(400*3),3)),this.gwGeo.setAttribute("aSize",new Kt(new Float32Array(400),1)),this.gwGeo.setDrawRange(0,0),this.gwPoints=new ja(this.gwGeo,this.satMat),this.gwPoints.frustumCulled=!1,this.scene.add(this.gwPoints);for(let l=0;l<400;l++)this.gwPhase[l]=Math.random()*Math.PI*2;window.addEventListener("resize",()=>this.resize()),typeof ResizeObserver<"u"&&new ResizeObserver(()=>this.resize()).observe(t),window.addEventListener("orientationchange",()=>{requestAnimationFrame(()=>this.resize()),window.setTimeout(()=>this.resize(),350)}),this.syncSatScale()}viewSize(){const t=this.renderer.domElement;return{w:t.clientWidth||window.innerWidth,h:t.clientHeight||window.innerHeight}}resize(){const{w:t,h:e}=this.viewSize();this.camera.aspect=t/e||1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.syncSatScale(),this.applyZoomLimits(!1)}syncSatScale(){this.satMat.uniforms.uScale.value=this.renderer.getSize(this.size2).y*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value}coverDistance(){const t=this.camera.fov*Math.PI/180,e=2*Math.atan(Math.tan(t/2)*Math.max(this.camera.aspect,.05));return 1.02/Math.tan(Math.min(t,e)/2)}zoomLimits(){const t=this.coverDistance();return{min:1.048,max:Math.max(t*4.2,12),cover:t}}applyZoomLimits(t){const{min:e,max:i,cover:s}=this.zoomLimits();this.controls.target.set(0,0,0),this.controls.minDistance=e,this.controls.maxDistance=i;const r=this.camera.position.clone();r.lengthSq()<1e-8&&r.set(.2,.45,1);const a=t?s:is.clamp(r.length(),e,i);r.setLength(a),this.camera.position.copy(r),this.controls.update(),this.syncLensScale()}syncLensScale(){if(!this.galaxyDonut)return;const t=this.zoomLimits().max;this.galaxyDonut.scale.setScalar(Uu(this.sgrScale,t))}setTracking(t){if(this.tracking===t)return;this.tracking=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.25:2));const{w:e,h:i}=this.viewSize();this.renderer.setSize(e,i,!1),this.syncSatScale()}allocateSats(t){this.satCount=t,this.satScene=new Float32Array(t*3);const e=new Kt(new Float32Array(t*3),3),i=new Kt(new Float32Array(t*3),3),s=new Kt(new Float32Array(t),1);e.setUsage(jn),i.setUsage(jn),s.setUsage(jn),this.satGeo.setAttribute("position",e),this.satGeo.setAttribute("aColor",i),this.satGeo.setAttribute("aSize",s),this.satGeo.setDrawRange(0,t),this.satStyleKey=""}setSatellites(t,e,i){const s=this.satGeo.getAttribute("position"),r=this.satGeo.getAttribute("aColor"),a=this.satGeo.getAttribute("aSize"),o=s.array,l=a.array,c=r.array,h=Math.min(e.length,this.satCount),u=1/Ri,d=this.refreshSatStyle(i);for(let f=0;f<h;f++){const g=f*3,x=t[g]*u,m=t[g+2]*u,p=-t[g+1]*u;this.satScene[g]=x,this.satScene[g+1]=m,this.satScene[g+2]=p,o[g]=x,o[g+1]=m,o[g+2]=p;const T=e[f].kind,b=this.bright[T]??1,S=this.opacity[T]??1,P=i[T]&&b>.02&&S>.02&&(x!==0||m!==0||p!==0)&&Math.hypot(x,m,p)>1.02;if(l[f]=P?uu[T]*Math.max(.22,Math.min(2.2,b)):0,d){const A=this.satRgb[T];c[g]=A[0],c[g+1]=A[1],c[g+2]=A[2]}}s.needsUpdate=!0,a.needsUpdate=!0,d&&(r.needsUpdate=!0),this.updateStrobes(e,i,h)}updateStrobes(t,e,i){var o,l;const s=`${i}:${e.newest?1:0}:${e.dtc?1:0}:${((o=t[0])==null?void 0:o.norad)??0}:${((l=t[i-1])==null?void 0:l.norad)??0}`;if(s!==this.strobeKey){this.strobeKey=s;const c=[],h=[];for(let g=0;g<i;g++){const x=t[g];e[x.kind]&&(e.newest&&x.newest?(c.push(g),h.push(1)):e.dtc&&x.dtc&&(c.push(g),h.push(2)))}this.strobeIdx=Int32Array.from(c);const u=c.length,d=new Float32Array(Math.max(1,u));for(let g=0;g<u;g++){const x=t[c[g]];d[g]=h[g]===1?x.ma0/360*.6%1:(x.plane*.618%1+x.norad%7*.05)%1}const f=new Kt(Float32Array.from(h.length?h:[0]),1);this.strobeGeo.setAttribute("position",new Kt(new Float32Array(Math.max(1,u)*3),3)),this.strobeGeo.setAttribute("aKind",f),this.strobeGeo.setAttribute("aPhase",new Kt(d,1)),this.strobeGeo.setDrawRange(0,u)}const r=this.strobeGeo.getAttribute("position").array,a=this.strobeIdx;for(let c=0;c<a.length;c++){const h=a[c]*3,u=this.satScene[h],d=this.satScene[h+1],f=this.satScene[h+2],g=Math.hypot(u,d,f)>1.02;r[c*3]=g?u:0,r[c*3+1]=g?d:0,r[c*3+2]=g?f:0}this.strobeGeo.getAttribute("position").needsUpdate=!0}applyStrobeLook(){const t=(e,i)=>{const s=na(De[e]),r=this.bright[e]??1,a=this.opacity[e]??1,o=He(s,this.hue[e]??ss(De[e]),r);i.set(o[0]*a,o[1]*a,o[2]*a)};t("newest",this.strobeMat.uniforms.uNew.value),t("dtc",this.strobeMat.uniforms.uDtc.value)}refreshSatStyle(t){let e="";for(const i of Object.keys(ts))e+=`${i}:${t[i]?1:0}:${this.hue[i]}:${this.bright[i]}:${this.opacity[i]}|`;if(e===this.satStyleKey)return!1;this.satStyleKey=e;for(const i of Object.keys(ts)){const s=this.bright[i]??1,r=this.opacity[i]??1,a=He(ts[i],this.hue[i]??$o(ts[i]),s);this.satRgb[i]=[a[0]*r,a[1]*r,a[2]*r]}return!0}setGateways(t,e){var a,o;const i=Math.min(t.length,400),s=`${i}:${e.gateway?1:0}:${e.planned?1:0}:${((a=t[0])==null?void 0:a.name)??""}:${((o=t[i-1])==null?void 0:o.name)??""}`;if(s===this.gwStyleKey&&this.gwN===i){for(let l=0;l<i;l++){const c=$c(t[l].status),h=c===1?e.gateway:c===2?e.planned:e.gateway||e.planned;this.gwKind[l]=h?c:0}return}this.gwStyleKey=s,this.gwN=i;const r=this.gwGeo.getAttribute("position");for(let l=0;l<i;l++){const c=t[l],h=$c(c.status),u=h===1?e.gateway:h===2?e.planned:e.gateway||e.planned,[d,f,g]=Fn(c.lat,c.lon,18);r.setXYZ(l,d,f,g),this.gwKind[l]=u?h:0}r.needsUpdate=!0,this.gwGeo.setDrawRange(0,i)}pulseGateways(t){if(this.gwN===0)return;const e=this.gwGeo.getAttribute("aColor"),i=this.gwGeo.getAttribute("aSize");for(let s=0;s<this.gwN;s++){const r=this.gwKind[s];if(r===0){i.setX(s,0);continue}const a=this.gwPhase[s],o=.5+.5*Math.sin(t*7.4+a)*Math.sin(t*3.05+a*1.8),l=r===2?"planned":"gateway",c=this.bright[l]??1,h=this.hue[l]??140,u=this.opacity[l]??1;if(c<=.02||u<=.02){i.setX(s,0);continue}const d=c;if(r===3){const f=.5+.5*Math.sin(t*5.8+a),g=[es[0]+(Qa[0]-es[0])*f,es[1]+(Qa[1]-es[1])*f,es[2]+(Qa[2]-es[2])*f],x=He(g,h,c);e.setXYZ(s,x[0]*u,x[1]*u,x[2]*u),i.setX(s,qo*(.72+.5*o)*d)}else if(r===1){const f=.72+.4*o,g=He(q_,h,c*f);e.setXYZ(s,g[0]*u,g[1]*u,g[2]*u),i.setX(s,qo*(.78+.34*o)*d)}else{const f=.7+.35*o,g=He(Y_,h,c*f);e.setXYZ(s,g[0]*u,g[1]*u,g[2]*u),i.setX(s,$_*(.8+.3*o)*d)}}e.needsUpdate=!0,i.needsUpdate=!0}setLines(t,e,i,s,r=new Uint8Array(0),a=new Uint8Array(0),o){this.setIsl(t,i,r,a,o),Yc(this.feederGeo,e),this.feederGeo.computeBoundingSphere(),this.feederShown=s,this.applyLinkBright()}setIsl(t,e,i=new Uint8Array(0),s=new Uint8Array(0),r){const a=new Kt(new Float32Array(t),3);a.setUsage(jn),this.islGeo.setAttribute("position",a),this.islGeo.setDrawRange(0,t.length/3);const o=t.length/3,l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o);for(let d=0;d+1<o;d+=2){l[d+1]=1;const f=d>>1,g=r?r[f]:Math.abs(Math.sin(t[d*3]*91.7+t[d*3+1]*47.3+t[d*3+2]*13.1)*43758.5453)%1;c[d]=g,c[d+1]=g;const x=s[f]??0?.55:0;h[d]=x,h[d+1]=x}this.islGeo.setAttribute("aT",new Kt(l,1)),this.islGeo.setAttribute("aSeed",new Kt(c,1)),this.islGeo.setAttribute("aCross",new Kt(h,1));const u=new Kt(new Float32Array(t.length),3);u.setUsage(jn),this.islGeo.setAttribute("aOther",u),this.syncIslOther(),this.islKind=i,this.islShown=e,this.applyLinkBright()}moveIsl(t){const e=this.islGeo.getAttribute("position");if(!e)return!1;const i=e.array,s=i.length/6;return t(i)!==s?!1:(e.needsUpdate=!0,this.syncIslOther(),!0)}islLineCount(){const t=this.islGeo.getAttribute("position");return t?t.count/2:0}syncIslOther(){const t=this.islGeo.getAttribute("position"),e=this.islGeo.getAttribute("aOther");if(!t||!e)return;const i=t.array,s=e.array;for(let r=0;r+5<i.length;r+=6)s[r]=i[r+3],s[r+1]=i[r+4],s[r+2]=i[r+5],s[r+3]=i[r],s[r+4]=i[r+1],s[r+5]=i[r+2];e.needsUpdate=!0}setLayerBright(t,e){this.bright[t]=e,this.applyLayerLook(t)}setLayerOpacity(t,e){this.opacity[t]=Math.max(0,Math.min(1,e)),this.applyLayerLook(t)}applyLayerLook(t){(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setLayerHue(t,e){this.hue[t]=(e%360+360)%360,(t==="newest"||t==="dtc")&&this.applyStrobeLook(),t==="isl"||t==="feeder"?this.applyLinkBright():(t==="leo53"||t==="leo43"||t==="vleo"||t==="polar"||t==="raising"||t==="deorbit")&&this.paintIslColors(),t==="orbit"&&this.applyTrailBright(),t==="galaxy"&&this.applyGalaxyLook(),t==="coast"&&this.applyCoastLook(),t==="shells"&&this.applyShellsLook(),t==="earth"&&this.applyEarthLook()}setGalaxyLayer(t){this.galaxyOn!==t&&(this.galaxyOn=t,t?this.applyGalaxyLook():(this.galaxyGroup.visible=!1,this.galaxyEquatorMat.uniforms.uOpacity.value=0,this.galaxyDonutMat.uniforms.uGain.value=0,this.clearSgrHold()))}setEarthLayer(t){this.earthOn!==t&&(this.earthOn=t,this.applyEarthLook())}setCoastLayer(t){this.coastOn!==t&&(this.coastOn=t,t?this.applyCoastLook():(this.coastLine.visible=!1,this.coastMat.uniforms.uOpacity.value=0))}setShellsLayer(t){this.shellsOn!==t&&(this.shellsOn=t,this.applyShellsLook())}buildFccShells(){const e=[];_a.forEach((r,a)=>{const o=r.incDeg*Math.PI/180,l=a*40,c=h=>{const u=Math.asin(Math.sin(o)*Math.sin(h))*180/Math.PI,d=l+Math.atan2(Math.cos(o)*Math.sin(h),Math.cos(h))*180/Math.PI;return Fn(u,d,r.altKm)};for(let h=0;h<192;h++)e.push(...c(h/192*Math.PI*2),...c((h+1)/192*Math.PI*2))});const i=new ge;i.setAttribute("position",new me(e,3));const s=new Qi(i,this.shellMat);s.frustumCulled=!1,this.shellGroup.add(s);for(const r of[.9975,1.0025]){const a=new Qi(i,this.shellHaloMat);a.scale.setScalar(r),a.frustumCulled=!1,this.shellGroup.add(a)}this.shellGroup.renderOrder=1,this.scene.add(this.shellGroup),this.applyShellsLook()}applyShellsLook(){const t=this.bright.shells??1,e=this.opacity.shells??1,i=He([.62,.71,1],this.hue.shells??ss(De.shells),Math.max(0,t)),s=this.shellsOn&&t>.02&&e>.02;this.shellMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellHaloMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.shellMat.uniforms.uOpacity.value=s?Math.min(.9,.5*Math.pow(t,.8)*e):0,this.shellHaloMat.uniforms.uOpacity.value=s?Math.min(.35,.16*Math.pow(t,.8)*e):0,this.shellGroup.visible=s}async captureJpeg(){await this.ensureGaia8k();const t=this.renderer.domElement,e=Math.max(.25,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight)),i=this.renderer.getContext(),s=Math.min(8192,Number(i.getParameter(i.MAX_RENDERBUFFER_SIZE))||8192,Number(i.getParameter(i.MAX_TEXTURE_SIZE))||8192),r=s>=8192?[8192,4096]:[Math.min(s,4096)];for(const a of r){const o=this.captureAt(a,e);if(o)return o}return this.render(),this.renderer.domElement.toDataURL("image/jpeg",.92)}async upgradeSkyTo8k(){await this.ensureGaia8k();const t=this.gaia8k;if(!t)return;const e=this.starShell.material,i=e.map;i!==t&&(e.map=t,e.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=t,i==null||i.dispose())}setReducedMotion(t){this.reducedMotion=t,this.setMeshFlow(t?0:1),this.setScintillate(t?0:this.scintWanted)}setScintillate(t){this.reducedMotion||(this.scintWanted=Math.max(0,Math.min(1,t))),this.scint=this.reducedMotion?0:Math.max(0,Math.min(1,t)),this.satMat.uniforms.uScint.value=this.scint,this.islMat.uniforms.uScint.value=this.scint,ia.uScint.value=this.scint*.9}setMeshFlow(t){this.islMat.uniforms.uFlow.value=Math.max(0,Math.min(1,t))}zoomBy(t){if(!Number.isFinite(t)||t<=0)return;const{min:e,max:i}=this.zoomLimits();if(this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold){this.sgrDist=is.clamp(this.sgrDist*t,e,i),this.updateSgrWorld(),this.poseSgrLock();return}const s=is.clamp(this.camera.position.length()*t,e,i);this.camera.position.setLength(s),this.controls.update()}async ensureGaia8k(){if(this.gaia8k||this.gaia8kTried)return;this.gaia8kTried=!0;const e=this.starShell.material.map;await new Promise(i=>{new Wo().load(Ze("textures/gaia-starmap-8k.jpg"),s=>{s.colorSpace=Pe,s.anisotropy=8,s.flipY=!0,s.wrapS=js,s.wrapT=kn,this.gaia8k=s,i()},void 0,()=>i())}),e&&this.gaia8k}captureAt(t,e){const i=e>=1?t:Math.max(1,Math.round(t*e)),s=e>=1?Math.max(1,Math.round(t/e)):t,r=this.starShell.material,a=r.map,o=this.galaxyDonutMat.uniforms.uGaia.value,l=new di(i,s,{minFilter:rn,magFilter:rn,format:an,type:bn,colorSpace:Pe}),c=this.renderer.getPixelRatio(),h=this.camera.aspect,u=this.satMat.uniforms.uScale.value;try{this.gaia8k&&(r.map=this.gaia8k,r.needsUpdate=!0,this.galaxyDonutMat.uniforms.uGaia.value=this.gaia8k),this.renderer.setPixelRatio(1),this.renderer.setRenderTarget(l),this.camera.aspect=i/s,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=s*.0011,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,this.renderer.render(this.scene,this.camera);const d=new Uint8Array(i*s*4);this.renderer.readRenderTargetPixels(l,0,0,i,s,d);const f=document.createElement("canvas");f.width=i,f.height=s;const g=f.getContext("2d");if(!g)return null;const x=g.createImageData(i,s),m=i*4;for(let p=0;p<s;p++){const T=(s-1-p)*m;x.data.set(d.subarray(T,T+m),p*m)}return g.putImageData(x,0,0),f.toDataURL("image/jpeg",.9)}catch{return null}finally{this.renderer.setRenderTarget(null),this.renderer.setPixelRatio(c),this.camera.aspect=h,this.camera.updateProjectionMatrix(),this.satMat.uniforms.uScale.value=u,this.strobeMat.uniforms.uScale.value=this.satMat.uniforms.uScale.value,a&&(r.map=a,r.needsUpdate=!0),this.galaxyDonutMat.uniforms.uGaia.value=o,l.dispose()}}setOrbitLayer(t){this.orbitOn!==t&&(this.orbitOn=t,t?this.applyTrailBright():this.trailLine.visible=!1)}applyTrailBright(){const t=this.bright.orbit??1,e=this.opacity.orbit??1,i=He([.12,.72,.92],this.hue.orbit??188,t),s=this.trailLine.material;s.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),s.uniforms.uOpacity.value=Math.min(1,.92*Math.pow(t,1.2)*e),this.trailLine.visible=this.orbitOn&&this.trailHeld&&t>.02&&e>.02}applyGalaxyLook(){const t=this.bright.galaxy??1,e=this.opacity.galaxy??1,i=He([1,.694,.29],this.hue.galaxy??32,t);this.galaxyEquatorMat.uniforms.uColor.value.setRGB(i[0],i[1],i[2]),this.galaxyEquatorMat.uniforms.uOpacity.value=Math.min(1,.92*e),this.galaxyDonutMat.uniforms.uTint.value.set(i[0],i[1],i[2]),this.galaxyDonutMat.uniforms.uGain.value=Math.min(1.35,Math.pow(t,.7))*e,this.galaxyGroup.visible=this.galaxyOn&&(t>.02||e>.02)&&e>.02}applyEarthLook(){const t=this.bright.earth??1,e=this.opacity.earth??1,i=ss(De.earth),s=this.hue.earth??i,r=He(na(De.earth),s,1),a=Math.abs((s-i+540)%360-180),o=Math.max(0,Math.min(1,a/18));this.earthMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.earthMat.uniforms.uLum.value=Math.max(0,t)*e,this.earthMat.uniforms.uMix.value=o,this.atmoMat.uniforms.uTint.value.setRGB(r[0],r[1],r[2]),this.atmoMat.uniforms.uLum.value=Math.max(0,t)*e;const l=this.earthOn&&t>.02&&e>.02;this.earthMesh.visible=l,this.atmoMesh.visible=l}applyCoastLook(){const t=this.bright.coast??1,e=this.opacity.coast??1,i=He([.91,.89,.86],this.hue.coast??ss(De.coast),Math.max(0,t)),s=.55+.9*Math.pow(Math.max(0,t),.65);this.coastMat.uniforms.uColor.value.setRGB(i[0]*s,i[1]*s,i[2]*s),this.coastMat.uniforms.uOpacity.value=this.coastOn&&t>.02&&e>.02?Math.min(1,(.42+.58*Math.pow(t,.5))*e):0,this.coastLine.visible=this.coastOn&&t>.02&&e>.02}applyLinkBright(){const t=this.bright.isl??1,e=this.bright.feeder??1,i=this.opacity.isl??1,s=this.opacity.feeder??1,r=He([.18,.878,.784],this.hue.feeder??174,e);if(this.islMat.uniforms.uOpacity.value=this.islShown&&t>.02&&i>.02?Math.min(1,.24*Math.pow(t,1.45)*i):0,this.feederMat.uniforms.uOpacity.value=this.feederShown&&e>.02&&s>.02?Math.min(1,.78*Math.pow(e,1.25)*s):0,this.islMat.uniforms.uColor.value.setRGB(1,1,1),this.feederMat.uniforms.uColor.value.setRGB(r[0],r[1],r[2]),this.islSegs.visible=this.islShown&&t>.02&&i>.02,this.feederSegs.visible=this.feederShown&&e>.02&&s>.02,this.paintIslColors(),this.pathShown){const a=He([1,.945,.659],this.hue.isl??44,t);this.pathMat.uniforms.uOpacity.value=Math.min(1,.95*Math.pow(t,1.25)*i),this.pathMat.uniforms.uColor.value.setRGB(a[0],a[1],a[2]),this.pathSegs.visible=!0}}paintIslColors(){const t=this.islGeo.getAttribute("position"),e=t?t.count:0;if(e<=0)return;let i=this.islGeo.getAttribute("aColor");(!i||i.count!==e)&&(i=new Kt(new Float32Array(e*3),3),i.setUsage(jn),this.islGeo.setAttribute("aColor",i));const s=i.array,r=["leo53","leo43","polar","raising","deorbit","vleo"],a=He([.878,.706,.227],this.hue.isl??44,this.bright.isl??1),o=this.opacity.isl??1;for(let l=0;l<e;l++){const c=this.islKind[l],h=r[c],u=h?He(ts[h],this.hue[h]??$o(ts[h]),this.bright[h]??1):a,d=h?this.opacity[h]??1:o,f=l*3;s[f]=u[0]*d,s[f+1]=u[1]*d,s[f+2]=u[2]*d}i.needsUpdate=!0}setUsers(t){this.userMesh.count=t.length;for(let e=0;e<t.length;e++){const[i,s,r]=Fn(t[e].lat,t[e].lon,24);this.dummy.position.set(i,s,r),this.dummy.quaternion.identity(),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.userMesh.setMatrixAt(e,this.dummy.matrix)}this.userMesh.instanceMatrix.needsUpdate=!0}setUserPath(t){Yc(this.pathGeo,t),this.pathGeo.computeBoundingSphere(),this.pathShown=t.length>=6,this.pathShown?this.applyLinkBright():(this.pathMat.uniforms.uOpacity.value=0,this.pathSegs.visible=!1)}setDishLook(t){if(!t){this.dishGroup.visible=!1,this.dishLook=null,this.packets.count=0;for(const a of this.holoBeams)kr(a);this.fly=null,this.nadirHold=!1,this.clearSgrHold(),this.controls.enabled=!0;return}const e=new U(...Fn(t.lat,t.lon,t.altKm??.012)),i=new U(t.dir[0],t.dir[1],t.dir[2]).normalize();this.dishLook={origin:e,boresight:i,locks:uv(t)},this.dishGroup.visible=!0;const s=new U(0,1,0);this.dishGroup.position.copy(e),this.dishPanel.quaternion.setFromUnitVectors(s,i),this.dishPanel.position.copy(i.clone().multiplyScalar(.004));const r=e.clone().normalize();this.dishStem.position.copy(r.clone().multiplyScalar(-.006)),this.dishStem.quaternion.setFromUnitVectors(s,r),t.frame&&this.frameToDish(e,i)}frameToDish(t,e){this.clearSgrHold();const{min:i,max:s}=this.zoomLimits(),[r,a,o]=Lu({location:[t.x,t.y,t.z],camera:[this.camera.position.x,this.camera.position.y,this.camera.position.z],minDist:i,maxDist:s});this.startFly(new U(r,a,o))}frameSgrA(){if(!this.galaxyOn){this.clearSgrHold();return}this.updateSgrWorld();const{min:t,max:e}=this.zoomLimits();this.sgrDist=is.clamp(e,t,e),this.sgrHold=!0,this.controls.enableZoom=!0,this.syncLensScale(),this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist))}setSgrZoom(t){if(!this.galaxyOn){this.clearSgrHold();return}const{min:e,max:i}=this.zoomLimits(),s=Math.max(0,Math.min(1,t));this.sgrDist=i+s*(e-i),this.sgrHold=!0,this.nadirHold=!0,this.controls.enableZoom=!0,this.fly=null,this.controls.enabled=!0,this.updateSgrWorld(),this.poseSgrLock()}sgrZoomT(){const{min:t,max:e}=this.zoomLimits();return e<=t?0:Math.max(0,Math.min(1,(e-this.sgrDist)/(e-t)))}setSgrScale(t){this.sgrScale=Math.max(0,Math.min(1,t)),this.syncLensScale()}sgrScaleT(){return this.sgrScale}skyProbe(t){this.setSun(t),this.updateSgrWorld(),this.galaxyDonut.updateMatrixWorld(!0);const e=new U().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();return{sgr:this.sgrWorld.toArray(),marker:e.toArray(),shell:this.starShell.matrixWorld.toArray()}}updateSgrWorld(){this.starShell.updateMatrixWorld(!0),this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize()}poseSgrLock(){this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist),this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)}clearSgrHold(){this.sgrHold&&this.fly&&(this.fly=null,this.controls.enabled=!0),this.sgrHold&&(this.nadirHold=!1),this.sgrHold=!1,this.controls.enableZoom=!0}startFly(t){this.nadirHold=!0,!(t.distanceToSquared(this.camera.position)<1e-8)&&(this.fly={from:this.camera.position.clone(),to:t,t:0},this.controls.enabled=!1)}updateDishLocks(t){this.dishLook&&(this.dishLook.locks=t.map(e=>({pos:new U(...e.pos),role:e.role,strength:e.strength})))}pickEarth(t,e){const i=this.renderer.domElement.getBoundingClientRect(),s=new Nt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),r=new zc;r.setFromCamera(s,this.camera);const a=r.ray.origin,o=r.ray.direction,l=o.dot(o),c=2*a.dot(o),h=a.dot(a)-1,u=c*c-4*l*h;if(u<0)return null;const d=Math.sqrt(u);let f=(-c-d)/(2*l);if(f<0&&(f=(-c+d)/(2*l)),f<0)return null;const g=a.x+o.x*f,x=a.y+o.y*f,m=a.z+o.z*f,p=g,T=-m,S=Math.atan2(x,Math.hypot(p,T))*180/Math.PI,P=Math.atan2(T,p)*180/Math.PI;return{lat:S,lon:P}}setTrail(t){if(!t||t.length<6){this.trailHeld=!1,this.trailLine.visible=!1;return}const e=t.length/3,i=new Float32Array(e*3);let s=0;for(let r=0;r<e;r++){const a=t[r*3],o=t[r*3+1],l=t[r*3+2];if(a===0&&o===0&&l===0)continue;const[c,h,u]=Ii(a,o,l);i[s*3]=c,i[s*3+1]=h,i[s*3+2]=u,s++}if(s<2){this.trailHeld=!1,this.trailLine.visible=!1;return}this.trailGeo.setAttribute("position",new Kt(i,3)),this.trailGeo.setDrawRange(0,s),this.trailGeo.computeBoundingSphere(),this.trailHeld=!0,this.applyTrailBright()}pick(t,e,i,s){const r=this.renderer.domElement.getBoundingClientRect(),a=new Nt((t-r.left)/r.width*2-1,-((e-r.top)/r.height)*2+1),o=new zc;o.setFromCamera(a,this.camera);const l=o.ray.origin,c=o.ray.direction;let h=-1,u=.03;const d=this.camera.position.length();u*=d*.45;for(let f=0;f<this.satCount;f++){if(!s[i[f].kind])continue;const g=this.satScene[f*3],x=this.satScene[f*3+1],m=this.satScene[f*3+2];if(Math.hypot(g,x,m)<1.02)continue;const T=g-l.x,b=x-l.y,S=m-l.z,P=T*c.x+b*c.y+S*c.z;if(P<0)continue;const A=l.x+c.x*P-g,L=l.y+c.y*P-x,D=l.z+c.z*P-m,E=Math.hypot(A,L,D);E<u&&(u=E,h=f)}return h}satScenePos(t){return[this.satScene[t*3],this.satScene[t*3+1],this.satScene[t*3+2]]}async loadCoastlines(t){try{const e=await fetch(Ze("data/coastline.bin"));if(!e.ok)return;const i=new Float32Array(await e.arrayBuffer()),s=new ge;s.setAttribute("position",new Kt(i,3)),t.geometry.dispose(),t.geometry=s,this.applyCoastLook()}catch{}}setSun(t){this.starShell.rotation.y=-ku(t)}applyHorizonGrab(){const t=this.camera.position.length();if(t<1e-6)return;const{min:e,cover:i}=this.zoomLimits(),s=i*.92,r=e+.012;let a=0;if(t<=r)a=1;else if(t<s){const c=(s-t)/(s-r);a=c*c*(3-2*c)}if(this.controls.rotateSpeed=.6*(1-.42*a),this.camera.up.copy(this.worldUp),a<=.001){this.camera.lookAt(0,0,0);return}this.nadir.copy(this.camera.position).multiplyScalar(1/t),this.ahead.copy(this.worldUp).addScaledVector(this.nadir,-this.worldUp.dot(this.nadir)),this.ahead.lengthSq()<1e-8&&(this.ahead.set(1,0,0).addScaledVector(this.nadir,-this.nadir.x),this.ahead.lengthSq()<1e-8&&this.ahead.set(0,0,1).addScaledVector(this.nadir,-this.nadir.z)),this.ahead.normalize();const o=Math.asin(Math.min(.999,1/t)),l=a*o;this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(l)).addScaledVector(this.ahead,Math.sin(l)),this.visualUp.copy(this.worldUp).lerp(this.nadir,a).normalize(),this.camera.up.copy(this.visualUp),this.camera.lookAt(this.camera.position.x+this.lookDir.x,this.camera.position.y+this.lookDir.y,this.camera.position.z+this.lookDir.z)}render(){const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.frameMs)/1e3));if(this.frameMs=t,this.controls.dampingFactor=1-Math.pow(1-this.dampBase,e*60),this.camera.up.copy(this.worldUp),this.controls.target.set(0,0,0),this.fly){this.fly.t=Math.min(1,this.fly.t+e/.45);const a=1-(1-this.fly.t)**3;this.camera.position.lerpVectors(this.fly.from,this.fly.to,a);const o=this.fly.from.length(),l=this.fly.to.length();this.camera.position.setLength(o+(l-o)*a),this.camera.lookAt(0,0,0),this.fly.t>=1&&(this.fly=null,this.controls.enabled=!0,this.controls.update())}else this.sgrHold||this.controls.update();if(this.sgrHold&&!this.fly){this.controls.update();const{min:a,max:o}=this.zoomLimits();this.sgrDist=is.clamp(this.camera.position.length(),a,o),this.updateSgrWorld(),this.poseSgrLock()}else this.fly||this.nadirHold?(this.camera.up.copy(this.worldUp),this.camera.lookAt(0,0,0)):this.applyHorizonGrab();const i=this.camera.position,s=t*.001;this.islMat.uniforms.uCam.value.copy(i),this.feederMat.uniforms.uCam.value.copy(i),this.pathMat.uniforms.uCam.value.copy(i),this.coastMat.uniforms.uCam.value.copy(i),this.shellMat.uniforms.uCam.value.copy(i),this.shellHaloMat.uniforms.uCam.value.copy(i),this.pulseGateways(s);const r=this.reducedMotion?12.5:s;this.strobeMat.uniforms.uTime.value=r,this.islMat.uniforms.uTime.value=r,this.satMat.uniforms.uTime.value=r,ia.uTime.value=r,this.dishLook&&this.poseHoloBeams(s),this.galaxyOn&&(this.galaxyDonut.lookAt(i),this.starShell.updateMatrixWorld(!0),this.shellInv.copy(this.starShell.matrixWorld).invert(),this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv),this.galaxyDonutMat.uniforms.uTime.value=s,this.galaxyEquatorMat.uniforms.uTime.value=this.reducedMotion?0:s),this.renderer.render(this.scene,this.camera)}poseHoloBeams(t){const e=this.dishLook;if(!e)return;const{origin:i,boresight:s,locks:r}=e,a=[8,6,2];let o=0;if(r.length===0){const l=pv(i,s,fv);o+=qc(this.holoBeams[0],this.dummy,this.packets,s,l,t,.7,o,6,!1);for(let c=1;c<this.holoBeams.length;c++)kr(this.holoBeams[c]);this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0);return}for(let l=0;l<this.holoBeams.length;l++){const c=r[l],h=this.holoBeams[l];if(!c||c.strength<.02){kr(h);continue}const u=c.pos.clone().sub(i),d=Math.max(.035,u.length());if(u.lengthSq()<1e-10){kr(h);continue}u.normalize(),o+=qc(h,this.dummy,this.packets,u,d,t,c.strength,o,a[l]??0,!0)}this.packets.count=o,this.packets.instanceMatrix.needsUpdate=!0,this.packets.instanceColor&&(this.packets.instanceColor.needsUpdate=!0)}}function uv(n){var t;return(t=n.locks)!=null&&t.length?n.locks.map(e=>({pos:new U(...e.pos),role:e.role,strength:e.strength})):n.lock?[{pos:new U(...n.lock),role:"active",strength:1}]:[]}function dv(n,t){const e=mv(8317183,16769162,t),i=new ve(n,e);i.frustumCulled=!1,i.visible=!1;const s=[];for(let o=0;o<5;o++)s.push(gv(10285055));const r=new ve(new Qs(.01,0),new Mn({color:8317183,transparent:!0,opacity:.95,blending:Ke,depthWrite:!1})),a=new ve(new Qs(.016,0),new Mn({color:16726858,transparent:!0,opacity:.55,blending:Ke,depthWrite:!1,wireframe:!0}));return r.visible=!1,a.visible=!1,{cone:i,coneMat:e,rings:s,mark:r,markWire:a}}function kr(n){n.cone.visible=!1,n.mark.visible=!1,n.markWire.visible=!1;for(const t of n.rings)t.visible=!1}function qc(n,t,e,i,s,r,a,o,l,c){const h=new U(0,1,0),u=new fi().setFromUnitVectors(h,i);n.cone.visible=!0,n.coneMat.uniforms.uOpacity.value=.9*a,n.coneMat.uniforms.uTime.value=r,n.cone.position.copy(i).multiplyScalar(s*.5),n.cone.quaternion.copy(u);const d=xh(s);n.cone.scale.set(d.radial,d.length,d.radial);const f=n.rings.length;for(let x=0;x<f;x++){const m=(r*.22+x/f)%1,p=.012+m*Math.max(.02,s-.02),T=Math.min(1,p/Math.max(s,1e-4));n.rings[x].visible=!0,_v(n.rings[x],i,u,p,Ru(s,T),(1-m)*.8*a)}if(c){const x=i.clone().multiplyScalar(s);n.mark.visible=!0,n.markWire.visible=!0,n.mark.position.copy(x),n.markWire.position.copy(x);const m=1+.18*Math.sin(r*5);n.mark.scale.setScalar(m*(.72+.28*a)),n.markWire.scale.setScalar((1.15+.2*Math.sin(r*3.4+1.2))*(.72+.28*a)),n.mark.material.opacity=.95*a,n.markWire.material.opacity=.55*a,n.mark.material.color.set(a>.8?8317183:16769162)}else n.mark.visible=!1,n.markWire.visible=!1;const g=new Ot(a>.8?12186879:16769162);for(let x=0;x<l;x++){const p=.01+(r*.42+x/Math.max(1,l))%1*Math.max(.02,s-.02);t.position.copy(i).multiplyScalar(p),t.quaternion.copy(u),t.scale.setScalar(.75+.25*a),t.updateMatrix(),e.setMatrixAt(o+x,t.matrix),e.setColorAt(o+x,g)}return l}const fv=1.094;function pv(n,t,e){const i=2*n.dot(t),s=n.lengthSq()-e*e,r=i*i-4*s;if(r<=0)return .086;const a=Math.sqrt(r),o=(-i+a)/2;return!Number.isFinite(o)||o<.03?.086:Math.min(o,.16)}function mv(n,t,e){return new we({uniforms:{uTime:{value:0},uColor:{value:new Ot(n)},uTip:{value:new Ot(t)},uOpacity:{value:.9},uFlow:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:un,blending:Ke})}function gv(n){const t=new ve(new gl(.9,1,48),new Mn({color:n,transparent:!0,opacity:.7,side:un,blending:Ke,depthWrite:!1}));return t.frustumCulled=!1,t}function _v(n,t,e,i,s,r){n.position.copy(t).multiplyScalar(i),n.quaternion.copy(e),n.scale.set(s,s,s),n.material.opacity=r}function Yc(n,t){n.setAttribute("position",new Kt(t,3)),n.setDrawRange(0,t.length/3)}const vv=(17+45/60+40.04/3600)/24*Math.PI*2,xv=-29.00781111111111*Math.PI/180;function yv(n,t,e){const i=Math.cos(t)*Math.cos(n),s=Math.sin(t),r=Math.cos(t)*Math.sin(n);return new U(i,s,r).multiplyScalar(e)}function Mv(n){const t=new wi,e=new su(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;const i=new we({uniforms:{uColor:{value:new Ot(16757066)},uOpacity:{value:.92},uTime:{value:0}},vertexShader:ov,fragmentShader:lv,transparent:!0,depthWrite:!1,depthTest:!0,side:Ue,toneMapped:!1}),s=new ve(new Ci(27.92,96,72),i);s.frustumCulled=!1,s.renderOrder=-5,t.add(s);const r=new we({uniforms:{uGaia:{value:e},uSgr:{value:n.clone().normalize()},uWorldToShell:{value:new Gt},uTint:{value:new Ot(1,.694,.29)},uGain:{value:1},uTime:{value:0},uBsh:{value:Mh},uBph:{value:sv},uBph2:{value:iv}},vertexShader:rv,fragmentShader:av,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ai,side:Hn,toneMapped:!1}),a=new ve(new pl(1,128),r);return a.position.copy(n).multiplyScalar(yh),a.lookAt(0,0,0),a.renderOrder=-4,a.frustumCulled=!1,t.add(a),t.frustumCulled=!1,{group:t,equator:s,equatorMat:i,donut:a,donutMat:r}}const ia={uScint:{value:0},uTime:{value:0}};function Sv(n){const t=new Mn({side:Ue,depthWrite:!1,depthTest:!1,fog:!1,color:0});t.onBeforeCompile=i=>{i.uniforms.uScint=ia.uScint,i.uniforms.uTime=ia.uTime,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float uScint;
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
        #endif`)},new Wo().load(Ze("textures/gaia-starmap.jpg"),i=>{i.colorSpace=Pe,i.anisotropy=8,i.flipY=!0,i.wrapS=js,i.wrapT=kn,t.map=i,t.color.setRGB(1.38,1.34,1.42),t.needsUpdate=!0,n==null||n(i)});const e=new ve(new Ci(28,96,72),t);return e.frustumCulled=!1,e.renderOrder=-10,e}const du=`<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;function ni(n){return`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${du}${n}</svg>`}function Or(n){return`<text x="13" y="24.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.2" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${n}</text>`}const Yo={leo53:ni(Or("53")),leo43:ni(Or("43")),vleo:ni(Or("V")),newest:ni(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${Or("NEW")}`),dtc:ni('<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>'),polar:ni('<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>'),raising:ni('<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>'),deorbit:ni('<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>'),gateway:`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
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
  </svg>`},bv=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${du}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${De.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${De.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${De.leo43}" stroke="none"/>
</svg>`,Ev=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`,wv=`<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`,Tv=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`,Av=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`,Cv=`<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8.1 7.2a7.35 7.35 0 1 1-1.55 5.55"/>
  <path d="M8.1 3.4v4.5H3.6"/>
</svg>`,Rv={newest:"Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, picked by international designator. A fresh batch is released low as a tight train, then spreads out along its plane as each satellite climbs to its working shell. Recent batches have gone to 53°, 70°, sun-synchronous and a new ~30° plane.",polar:"Starlink planes near 70° inclination and sun-synchronous orbits, which cross close to the poles. They cover the far north and south that the 53° and 43° shells never reach, which is what high-latitude dishes, ships and aircraft rely on. Same user beams, gateway links and laser links as the rest of the fleet.",leo53:"The original and largest Starlink shell family, at 53° and 53.2° inclination, drawn here as the thick ~450–570 km band. A dish in the U.S. or Europe is usually served by one of these. Each satellite beams to user dishes, relays over laser links to its neighbours, and lands traffic at a ground gateway when one is in view.",leo43:"Gen2 Starlink satellites on flatter ~43° paths around ~550 km. A lower inclination keeps them over the tropics and warmer mid-latitudes for more of each orbit, adding capacity where people live. Same radios and laser links as the 53° fleet.",vleo:"Working satellites flying very low, about 315–400 km at 43° and 53°, including Direct to Cell. Flying lower shortens the signal path and tightens the beam on the ground, and thicker air there pulls any satellite that fails down out of orbit far sooner. Public catalogs don’t label generation, so this layer is chosen by altitude.",dtc:"Starlink satellites that carry a phone-band payload as well as broadband, acting as cell towers in space for ordinary LTE phones in dead zones. In the U.S. the partner is T-Mobile (T-Satellite) on PCS G-block spectrum approved by the FCC in DA 24-1193; service began with text messaging. CelesTrak tags these satellites [DTC]. They fly in the low ~340–360 km planes at 53° and 43°; the pink ripple is a style, not a coverage map.",raising:"New satellites still climbing. Starlink deploys each batch below its working shell and the satellites raise their own orbits with on-board electric (Hall-effect) thrusters, a climb that takes weeks to months. A low release also means a satellite that fails a checkout falls back to Earth quickly. Shown, but skipped as serving satellites and laser hops.",deorbit:"Objects below ~315 km, coming down. At the end of a satellite’s life SpaceX lowers it with its own thrusters so the atmosphere takes it; Starlink satellites are designed to burn up completely on re-entry. Failed satellites at these heights decay on their own. Shown for completeness and left out of routing.",gateway:"Live ground stations: large Ka- and E-band dishes that hand satellite traffic into fiber and the internet, from public FCC and community lists. In this app the gold dish path exits through one of these. Laser links let traffic cross oceans and remote areas between gateways. Live load is not public.",planned:"Gateway sites that are filed, reported or under construction, not confirmed live. Drawn dimmer for siting context and never used as the dish path’s exit.",isl:"Starlink satellites carry optical (laser) inter-satellite links that relay traffic through space without touching the ground. This layer is a model, not live traffic: each working satellite links to up to three nearest neighbours in its shell, about one in a hundred reaches the shell above or below, and links Earth would block are dropped. Raising and deorbit satellites stay unlinked.",feeder:"A modeled gateway uplink: each live gateway locks to one satellite overhead, preferring the highest one above a 25° elevation mask. It shows where traffic plausibly lands on Earth, not a live map of any session.",orbit:"About 96 minutes of the selected or dish-locked satellite’s path, roughly one trip around Earth. Built from public SGP4 elements; Earth turns underneath during that time, so the trail does not close on itself.",earth:"The night Earth with city lights and its atmosphere. Turning it off leaves satellites and coastlines hanging in empty sky.",coast:"Glowing outlines of the continents on the night globe: map-style coastlines, not political borders.",shells:"Soft rings, one per Gen2 shell the FCC authorized in DA 26-36 (Space Bureau, January 2026), each drawn at its altitude and tilt. Reference only, not satellites. The bands: "+_a.map(n=>`${n.altKm} km at ${n.incDeg}°${n.note?` (${n.note})`:""}`).join("; ")+".",galaxy:"The Milky Way band along the galactic equator in the Gaia star map, with Sagittarius A*, the supermassive black hole at the centre of our galaxy, drawn as a lensed ring. The ring is a teaching render scaled so Earth can cover it; the real shadow is far too small to see."};function Lv(){const n=t=>`<button type="button" class="ui-pick" data-pick="${t}" aria-label="${Mi[t]}" style="color:${De[t]}">${Yo[t]}</button>`;return`
    <nav class="ui-stack" id="ui-stack" aria-label="Equipment stack reference">
      <div class="ui-stack-fleet">${xl.map(n).join("")}</div>
      <div class="ui-stack-globe">${yl.map(n).join("")}</div>
    </nav>
    <article class="ui-pick-desc" id="ui-pick-desc" aria-live="polite"></article>
  `}const jc=`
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
`,Pv=1,Dv=1,In=0,Bs=2.25,fu="meshweave.layerLook.v1",Iv=["globalweave.layerLook.v1","orbitweave.layerLook.v1"];function Un(n){return Yr.includes(n)}function rs(n){return Math.max(In,Math.min(Bs,n))}function as(n){return(n%360+360)%360}function zs(n){return Math.max(0,Math.min(1,n))}function sa(n){return{lum:Pv,hue:ss(De[n]),opacity:Dv}}function Uv(){const n=Object.fromEntries(Sn.map(t=>[t,sa(t)]));try{const t=[fu,...Iv].map(i=>localStorage.getItem(i)).find(i=>i),e=JSON.parse(t||"");if(e&&typeof e=="object")for(const i of Sn){const s=e[i];if(!s||typeof s!="object")continue;const r=Number(s.lum),a=Number(s.hue),o=Number(s.opacity);if(Number.isFinite(r)&&(n[i].lum=rs(r)),Number.isFinite(a)&&(n[i].hue=as(a)),Number.isFinite(o)&&(n[i].opacity=zs(o)),Un(i))if(s.own===!0)n[i].own=!0;else if(s.own===!1)n[i].own=!1;else{const l=sa(i);(n[i].hue!==l.hue||Math.abs(n[i].lum-l.lum)>.001)&&(n[i].own=!0)}}}catch{}return n}function Kc(n){try{localStorage.setItem(fu,JSON.stringify(n))}catch{}}function Nv(n,t,e,i,s,r,a,o,l,c,h,u=()=>{}){var w,F,V,W;n.innerHTML=`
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
        <button type="button" class="tool starlink-btn" id="starlink-toggle" aria-expanded="false" aria-controls="starlink-sheet" title="Starlink — capacity, shells and FCC filings">
          <span class="tool-letters" aria-hidden="true">S</span><span class="sr">Starlink</span>
        </button>
        <button type="button" class="tool dish-btn" id="dish-toggle" aria-pressed="false" title="Location — this dish">
          ${Ev}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${bv}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${wv}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — save to Photos">
          ${Tv}<span class="sr">Capture</span>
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
          <h2>Error</h2>
          <p>
            SGP4 is an approximation. Maneuvers, drag, and stale elements show up as
            kilometers of error — typically about a degree at shell altitude. Tap a
            spacecraft for name, NORAD id, and current altitude.
          </p>
          ${jc}
        </article>
      </section>
      <section class="data-sheet" id="starlink-sheet">
        <article class="info-body">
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
            ${hu.map(_=>{const C=_.areaM2==null?"not published":`est. ${cu(_.areaM2).map(z=>z.toFixed(0)).join("–")} kW`;return`<tr><td>${_.name}</td><td>${_.arrays}${_.areaM2!=null?` · ${_.areaM2} m²`:""}<br><small>${_.areaNote}</small></td><td>${C}</td><td>${_.comms}</td></tr>`}).join("")}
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
            ${jc}
          </article>
        </div>
        ${Lv()}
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
  `;const d=n.querySelector("#dock"),f=n.querySelector("#bright-panel"),g=n.querySelector("#hue-slide"),x=n.querySelector("#hue-thumb"),m=n.querySelector("#opacity-slide"),p=n.querySelector("#opacity-fill"),T=n.querySelector("#opacity-thumb"),b=n.querySelector("#lum-slide"),S=n.querySelector("#lum-fill"),P=n.querySelector("#lum-thumb"),A=n.querySelector("#hue-readout"),L=n.querySelector("#lum-readout"),D=n.querySelector("#opacity-readout"),E=n.querySelector("#sgr-scale"),M=n.querySelector("#sgr-scale-slide"),I=n.querySelector("#sgr-scale-fill"),X=n.querySelector("#sgr-scale-thumb"),G=n.querySelector("#clock");let $="";const j=Uv();let q=null;const ot=Object.fromEntries(Sn.map(_=>[_,!0])),K=()=>Sn.some(_=>ot[_]),rt=n.querySelector("#tray"),yt=n.querySelector("#copy-pane"),xt=n.querySelector("#layer-info"),Lt=n.querySelector("#layer-hold"),ne=n.querySelector("#dock-tiles"),Q=n.querySelector("#dock-globe"),it=n.querySelector(".chrome"),St=n.querySelector(".toolbar"),mt=n.querySelector("#floor"),At=n.querySelector("#data-sheet"),It=n.querySelector("#starlink-sheet"),Bt=n.querySelector("#starlink-toggle"),re=n.querySelector("#ui-sheet"),Wt=n.querySelector("#info-toggle"),ie=n.querySelector("#ui-toggle"),k=n.querySelector("#capture-toggle"),_e=n.querySelector("#net-toggle"),Ut=()=>{if(!it.isConnected)return;const _=it.getBoundingClientRect(),C=ie.getBoundingClientRect(),z=St.getBoundingClientRect(),J=mt.getBoundingClientRect();C.width&&it.style.setProperty("--pane-w",`${Math.round(C.right+10)}px`),z.height&&it.style.setProperty("--pane-top",`${Math.round(z.bottom-_.top+8)}px`),J.height&&it.style.setProperty("--pane-bottom",`${Math.round(_.bottom-J.top+6)}px`);const nt=k.getBoundingClientRect();if(nt.width){const vt=nt.bottom-_.top+8,Et=(J.height?J.top:_.bottom)-_.top-8;it.style.setProperty("--hold-top",`${Math.round(vt)}px`),it.style.setProperty("--hold-avail",`${Math.max(90,Math.round(Et-vt))}px`);const Mt=Lt.getBoundingClientRect().width||nt.width;let wt=nt.left+nt.width/2;const $t=d.getBoundingClientRect();$t.width&&wt+Mt/2>$t.left-6&&(wt=$t.left-6-Mt/2),it.style.setProperty("--hold-x",`${Math.round(wt-_.left)}px`)}};d.addEventListener("transitionend",()=>{Lt.classList.contains("open")&&Ut()}),window.addEventListener("resize",Ut),window.addEventListener("orientationchange",()=>window.setTimeout(Ut,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>Ut()).observe(it);const Dt=n.querySelector("#hold-card"),bt=500;let Jt=0,O=!1,y={x:0,y:0};const v=()=>{Dt.classList.remove("open"),Dt.textContent=""},R=_=>{Dt.textContent=_.getAttribute("title")??"",Dt.style.setProperty("--look",getComputedStyle(_).color||"var(--gold)"),Dt.classList.add("open");const C=_.getBoundingClientRect(),z=it.getBoundingClientRect(),J=Dt.getBoundingClientRect(),nt=8;let vt,Et;C.top<z.top+120?(vt=C.left+C.width/2-J.width/2,Et=C.bottom+6):(vt=C.left+C.width/2>window.innerWidth/2?C.left-J.width-8:C.right+8,Et=C.top+C.height/2-J.height/2),vt=Math.max(z.left+nt,Math.min(vt,z.right-J.width-nt)),Et=Math.max(z.top+nt,Math.min(Et,z.bottom-J.height-nt)),Dt.style.left=`${Math.round(vt-z.left)}px`,Dt.style.top=`${Math.round(Et-z.top)}px`},B=()=>{window.clearTimeout(Jt),Jt=0};it.addEventListener("pointerdown",_=>{v(),O=!1,B();const C=_.target.closest("button[title], a[title], .hold-split[title]");!C||!it.contains(C)||!C.getAttribute("title")||(y={x:_.clientX,y:_.clientY},Jt=window.setTimeout(()=>{Jt=0,O=!0,R(C)},bt))}),it.addEventListener("pointermove",_=>{Jt&&Math.hypot(_.clientX-y.x,_.clientY-y.y)>10&&B()}),it.addEventListener("pointerup",B),it.addEventListener("pointercancel",B),it.addEventListener("contextmenu",_=>{_.target.closest("button, a, .hold-split")&&_.preventDefault()}),it.addEventListener("click",_=>{O&&(O=!1,_.stopPropagation(),_.preventDefault())},!0),document.addEventListener("pointerdown",_=>{it.contains(_.target)||v()});const Z=()=>{const _=xt.classList.contains("open");_&&Ut(),yt.classList.toggle("open",_),Lt.classList.toggle("open",_),_&&requestAnimationFrame(Ut)},H=()=>{n.classList.toggle("sheet-open",At.classList.contains("open")||It.classList.contains("open")||re.classList.contains("open"))},at=()=>{At.classList.remove("open"),Wt.classList.remove("on"),Wt.setAttribute("aria-expanded","false"),It.classList.remove("open"),Bt.classList.remove("on"),Bt.setAttribute("aria-expanded","false"),H()},et=()=>{re.classList.remove("open"),ie.classList.remove("on"),ie.setAttribute("aria-expanded","false"),H()},ct=_=>Za(De[_],j[_].hue,j[_].lum),Ct=_=>{const C=n.querySelector(`.dock .layer[data-layer="${_}"]`);C&&(C.style.color=ct(_))},st=_=>{const C=ct(_);if(Ct(_),q===_){f.style.setProperty("--bright",C),f.style.setProperty("--look-base",Za(De[_],j[_].hue,1)),xt.style.setProperty("--look",C),Lt.style.setProperty("--look",C);const z=Lt.querySelector(".sheet-mark");z&&(z.style.color=C)}for(const z of n.querySelectorAll(`.inspect-card[data-layer="${_}"]`))z.style.color=C},ft=_=>{const C=as(_)/360;x.style.bottom=`${C*100}%`;const z=Math.round(as(_));g.setAttribute("aria-valuenow",String(z)),g.setAttribute("aria-valuetext",`${z} degrees`),A.textContent=`${z}°`},Rt=_=>{const C=(rs(_)-In)/(Bs-In);S.style.height=`${C*100}%`,P.style.bottom=`${C*100}%`,b.setAttribute("aria-valuenow",String(Math.round(C*100)));const z=Math.round(rs(_)*100);b.setAttribute("aria-valuetext",`${z} percent luminosity`),b.style.setProperty("--glow",C.toFixed(3)),L.textContent=`${z}%`},Pt=_=>{const C=zs(_);p.style.height=`${C*100}%`,T.style.bottom=`${C*100}%`,m.setAttribute("aria-valuenow",String(Math.round(C*100))),m.setAttribute("aria-valuetext",`${Math.round(C*100)} percent opacity`),D.textContent=`${Math.round(C*100)}%`},_t=_=>{const C=Math.max(0,Math.min(1,_));I.style.height=`${C*100}%`,X.style.bottom=`${C*100}%`,M.setAttribute("aria-valuenow",String(Math.round(C*100)))},zt=_=>{E.classList.toggle("open",_),d.classList.toggle("sgr-locked",_)},Ft=_=>{var z,J;const C=Lt.querySelector(".sheet-mark");C&&(C.classList.toggle("is-on",_),C.classList.toggle("is-off",!_),(z=C.querySelector(".half-on"))==null||z.setAttribute("aria-pressed",String(_)),(J=C.querySelector(".half-off"))==null||J.setAttribute("aria-pressed",String(!_)))},Qt=(_,C,z,J=!1)=>{if(j[_].opacity=zs(C),Un(_)&&!J&&(j[_].own=!0),c(_,j[_].opacity),st(_),q===_&&Pt(j[_].opacity),_==="isl"&&!J)for(const nt of Yr)j[nt].own||Qt(nt,j[_].opacity,!1,!0)},N=(_,C,z,J=!1)=>{if(j[_].lum=rs(C),Un(_)&&!J&&(j[_].own=!0),s(_,j[_].lum),st(_),q===_&&Rt(j[_].lum),_==="isl"&&!J)for(const nt of Yr)j[nt].own||N(nt,j[_].lum,!1,!0);z&&Kc(j)},ut=(_,C,z,J=!1)=>{if(j[_].hue=as(C),Un(_)&&!J&&(j[_].own=!0),r(_,j[_].hue),st(_),q===_&&ft(j[_].hue),_==="isl"&&!J)for(const nt of Yr)j[nt].own||ut(nt,j[_].hue,!1,!0)},Y=()=>{(q==="galaxy"||xt.dataset.layer==="galaxy")&&l(),xt.classList.remove("open"),xt.innerHTML="",xt.dataset.layer="",Lt.innerHTML="";for(const _ of n.querySelectorAll(".dock .layer[data-layer]"))_.classList.remove("picked");v(),f.classList.remove("open"),f.classList.remove("hue-off"),d.classList.remove("expanded"),zt(!1),q=null,Z()},tt=()=>{rt.classList.remove("dismissing"),rt.style.transition="",rt.style.transform="",rt.style.opacity=""},pt=()=>{tt(),rt.classList.add("open"),n.classList.add("tray-open"),_e.setAttribute("aria-expanded","true")},dt=()=>{tt(),rt.classList.remove("open"),n.classList.remove("tray-open"),_e.setAttribute("aria-expanded","false"),Y()},kt=()=>{if(!rt.classList.contains("open")||rt.classList.contains("dismissing"))return;rt.classList.add("dismissing");const _=Math.max(rt.getBoundingClientRect().height,280);rt.style.transition="transform 0.34s ease-in, opacity 0.34s ease-in",rt.style.transform=`translateY(${-_}px)`,rt.style.opacity="0";let C=!1;const z=()=>{C||(C=!0,rt.removeEventListener("transitionend",z),dt())};rt.addEventListener("transitionend",z),window.setTimeout(z,420)},fe=_=>{var Mt,wt,$t,ae,Re,te;const C=X_[_];at(),et(),pt();for(const ht of n.querySelectorAll(".dock .layer[data-layer]"))ht.classList.toggle("picked",ht.dataset.layer===_);xt.dataset.layer=_,xt.classList.add("open"),q=_,f.classList.add("open"),f.classList.toggle("hue-off",_==="isl"),d.classList.add("expanded"),zt(_==="galaxy"),_==="galaxy"?(_t(1),h(1),(wt=(Mt=n.querySelector('.layer[data-layer="galaxy"]'))==null?void 0:Mt.closest(".chip"))==null||wt.scrollIntoView({block:"nearest"})):l();const z=j[_],J=ct(_);f.style.setProperty("--bright",J),f.style.setProperty("--look-base",Za(De[_],z.hue,1));{const ht=sa(_);f.style.setProperty("--factory-hue",(as(ht.hue)/360).toFixed(4)),f.style.setProperty("--factory-lum",((rs(ht.lum)-In)/(Bs-In)).toFixed(4)),f.style.setProperty("--factory-opacity",zs(ht.opacity).toFixed(4))}xt.style.setProperty("--look",J),Lt.style.setProperty("--look",J),ft(z.hue),Pt(z.opacity),Rt(z.lum);const nt=ot[_],vt=(ht,Le,se,qe,$n,ze="")=>`
        <div class="sheet-btn hold-split ${ht}"${ze} title="${se}">
          ${Le}
          <button type="button" class="half half-off" aria-label="${qe}"></button>
          <button type="button" class="half half-on" aria-label="${$n}"></button>
        </div>`;Lt.innerHTML=vt("sheet-mark",Yo[_],Mi[_],`${Mi[_]} off`,`${Mi[_]} on`,` style="color:${J}"`)+`<button type="button" class="sheet-btn sheet-save hold-solo" id="bright-save" title="Save">${Av}<span class="sr">Save</span></button><button type="button" class="sheet-btn sheet-reset hold-solo" id="bright-reset" title="Reset">${Cv}<span class="sr">Reset</span></button>`,xt.innerHTML=`<section class="sheet">
      <h2>${C.name}</h2>
      ${_==="shells"?`<ul class="fcc-bands">${_a.map(ht=>`<li>${ht.altKm} km · ${ht.incDeg}°${ht.note?` (${ht.note})`:""}</li>`).join("")}</ul>`:`<p class="sheet-detail">${Ja[_]}</p>`}
    </section>`,Ft(nt);const Et=(ht,Le)=>{ht&&(ht.classList.add("flash"),window.setTimeout(()=>ht.classList.remove("flash"),Le))};($t=Lt.querySelector(".sheet-mark .half-on"))==null||$t.addEventListener("click",ht=>{ht.stopPropagation(),t(_,!0),_==="galaxy"&&(zt(!0),o())}),(ae=Lt.querySelector(".sheet-mark .half-off"))==null||ae.addEventListener("click",ht=>{ht.stopPropagation(),t(_,!1),_==="galaxy"&&(zt(!1),l())}),(Re=Lt.querySelector("#bright-save"))==null||Re.addEventListener("click",ht=>{ht.stopPropagation(),Un(_)&&(j[_].own=!0),Kc(j),st(_),Et(ht.currentTarget,720),f.classList.add("saved"),window.setTimeout(()=>f.classList.remove("saved"),720)}),(te=Lt.querySelector("#bright-reset"))==null||te.addEventListener("click",ht=>{ht.stopPropagation(),Un(_)&&(j[_].own=!1);const Le=sa(_);ut(_,Le.hue,!1,Un(_)),Qt(_,Le.opacity,!1,Un(_)),N(_,Le.lum,!0,Un(_)),_==="galaxy"&&(_t(1),h(1)),Et(ht.currentTarget,520)}),Z()},xe=(_,C)=>{var J;const z=document.createElement("div");z.className="chip",z.innerHTML=`
      <button type="button" class="layer tile" data-layer="${C}" aria-pressed="true" aria-label="${Mi[C]}" title="${Ja[C]}" style="color:${De[C]}">
        ${Yo[C]}<span class="sr" data-count>0</span>
      </button>
    `,_.appendChild(z),(J=z.querySelector(".layer"))==null||J.addEventListener("click",()=>{if(xt.classList.contains("open")&&xt.dataset.layer===C){Y();return}C==="galaxy"&&(t(C,!0),o()),fe(C)})};for(const _ of xl)xe(ne,_);for(const _ of yl)xe(Q,_);const Ht=(_,C)=>{const z=_.querySelector(".bright-track").getBoundingClientRect();return z.height<=0?0:Math.max(0,Math.min(1,(z.bottom-C)/z.height))},ye=(_,C,z,J=()=>{})=>{let nt=!1;_.addEventListener("keydown",wt=>{if(!q)return;const $t=wt.shiftKey?.1:.02,ae={ArrowUp:$t,ArrowRight:$t,ArrowDown:-$t,ArrowLeft:-$t};wt.key in ae&&(wt.preventDefault(),C(q,Math.max(0,Math.min(1,z(q)+ae[wt.key]))),J(q))});const vt=wt=>{q&&(nt=!0,_.classList.add("dragging"),_.setPointerCapture(wt.pointerId),C(q,Ht(_,wt.clientY)),wt.preventDefault(),wt.stopPropagation())},Et=wt=>{!nt||!q||(C(q,Ht(_,wt.clientY)),wt.preventDefault(),wt.stopPropagation())},Mt=wt=>{if(nt){nt=!1,_.classList.remove("dragging");try{_.releasePointerCapture(wt.pointerId)}catch{}wt.stopPropagation()}};_.addEventListener("pointerdown",vt),_.addEventListener("pointermove",Et),_.addEventListener("pointerup",Mt),_.addEventListener("pointercancel",Mt)};ye(g,(_,C)=>ut(_,C*360),_=>as(j[_].hue)/360),ye(m,(_,C)=>Qt(_,C),_=>zs(j[_].opacity)),ye(b,(_,C)=>N(_,In+C*(Bs-In),!1),_=>(rs(j[_].lum)-In)/(Bs-In));{let _=!1;const C=nt=>{_=!0,M.classList.add("dragging"),M.setPointerCapture(nt.pointerId);const vt=Ht(M,nt.clientY);_t(vt),h(vt),nt.preventDefault(),nt.stopPropagation()},z=nt=>{if(!_)return;const vt=Ht(M,nt.clientY);_t(vt),h(vt),nt.preventDefault(),nt.stopPropagation()},J=nt=>{if(_){_=!1,M.classList.remove("dragging");try{M.releasePointerCapture(nt.pointerId)}catch{}nt.stopPropagation()}};M.addEventListener("pointerdown",C),M.addEventListener("pointermove",z),M.addEventListener("pointerup",J),M.addEventListener("pointercancel",J)}for(const _ of Sn)s(_,j[_].lum),r(_,j[_].hue),c(_,j[_].opacity),Ct(_);const We=()=>{const _=K();_e.classList.toggle("on",_),_e.setAttribute("aria-pressed",String(_))};_e.addEventListener("click",()=>{K()||i(),rt.classList.contains("open")?kt():(at(),et(),Y(),pt()),We()}),(w=n.querySelector("#dish-toggle"))==null||w.addEventListener("click",()=>{at(),et(),e()});const Me=(_,C)=>{_.addEventListener("click",()=>{const z=!C.classList.contains("open");at(),z&&(et(),Y(),rt.classList.contains("open")&&dt(),C.classList.add("open"),n.classList.add("sheet-open"),_.classList.add("on"),_.setAttribute("aria-expanded","true"))})};Me(Wt,At),Me(Bt,It);{const _="meshweave.scintillate.v1",C=n.querySelector("#scint-toggle"),z=(F=window.matchMedia)==null?void 0:F.call(window,"(prefers-reduced-motion: reduce)");let J=!1;try{J=localStorage.getItem(_)==="1"}catch{}const nt=()=>{C==null||C.classList.toggle("on",J),C==null||C.setAttribute("aria-pressed",String(J));const vt=(z==null?void 0:z.matches)??!1;C==null||C.setAttribute("title",vt?"Scintillate — paused while Reduce Motion is on":J?"Scintillate on — tap to calm the sky":"Scintillate — stars and satellites twinkle"),C==null||C.classList.toggle("still",vt)};C==null||C.addEventListener("click",()=>{J=!J;try{localStorage.setItem(_,J?"1":"0")}catch{}nt(),u(J)}),(V=z==null?void 0:z.addEventListener)==null||V.call(z,"change",nt),nt(),u(J)}(W=n.querySelector("#capture-toggle"))==null||W.addEventListener("click",()=>{at(),et(),rt.classList.contains("open")&&dt();const _=n.querySelector("#capture-toggle");_==null||_.classList.add("on"),window.setTimeout(()=>_==null?void 0:_.classList.remove("on"),420),a()});const Yt=n.querySelector("#ui-stack"),Xt=n.querySelector("#ui-pick-desc");let En=null;const wn=()=>{if(!En||!Xt.clientHeight)return;let _=14,C=72;for(;C-_>.5;){const z=(_+C)/2;Xt.style.fontSize=`${z}px`,Xt.scrollHeight<=Xt.clientHeight+1&&Xt.scrollWidth<=Xt.clientWidth+1?_=z:C=z}Xt.style.fontSize=`${Math.floor(_)}px`},Wn=_=>{En=_;for(const C of Yt.querySelectorAll(".ui-pick")){const z=C.dataset.pick===_;C.classList.toggle("selected",z),C.setAttribute("aria-pressed",String(z)),z&&(C.classList.remove("pulse"),C.offsetWidth,C.classList.add("pulse"))}if(re.classList.toggle("picked",_!=null),!_){Xt.innerHTML="";return}Xt.style.setProperty("--look",De[_]),Xt.innerHTML=`<h2>${Mi[_]}</h2><p>${Rv[_]}</p>`,requestAnimationFrame(wn)};Yt.addEventListener("click",_=>{const C=_.target.closest(".ui-pick");if(!C)return;_.stopPropagation();const z=C.dataset.pick;Wn(En===z?null:z)}),window.addEventListener("resize",()=>requestAnimationFrame(wn)),window.addEventListener("orientationchange",()=>window.setTimeout(wn,350)),typeof ResizeObserver<"u"&&new ResizeObserver(()=>wn()).observe(Xt),ie.addEventListener("click",()=>{if(!re.classList.contains("open")){Wn(null),at(),Y(),rt.classList.contains("open")&&dt(),re.classList.add("open"),n.classList.add("sheet-open"),ie.classList.add("on"),ie.setAttribute("aria-expanded","true");return}et()});let on=0,Tn=0,Qe=!1,tn=!1;const Xn=_=>{_.touches.length!==1||rt.classList.contains("dismissing")||(Qe=!0,tn=!1,Tn=_.touches[0].clientX,on=_.touches[0].clientY,rt.style.transition="none")},va=_=>{if(!Qe||_.touches.length!==1||ne.scrollTop>1)return;const C=_.touches[0].clientX-Tn,z=_.touches[0].clientY-on;if(!tn){if(z>-10||Math.abs(z)<=Math.abs(C)*1.15)return;tn=!0}const J=Math.min(0,z);rt.style.transform=`translateY(${J}px)`,rt.style.opacity=String(Math.max(.2,1+J/260))},ar=_=>{if(!Qe)return;Qe=!1;const C=_.changedTouches[0],z=C.clientX-Tn,J=C.clientY-on,nt=J<-56&&Math.abs(J)>Math.abs(z)*1.15;(tn||nt)&&(nt||J<-48?kt():(rt.style.transition="transform 0.22s ease-out, opacity 0.22s ease-out",rt.style.transform="",rt.style.opacity="")),tn=!1},ki=n.querySelector(".dock-icons");return ki.addEventListener("touchstart",Xn,{passive:!0}),ki.addEventListener("touchmove",va,{passive:!0}),ki.addEventListener("touchend",ar,{passive:!0}),ki.addEventListener("touchcancel",ar,{passive:!0}),{setStatus(_){const C=n.querySelector("#status-line");C&&(C.textContent=_)},setSource(_,C,z){const J=n.querySelector("#source-line");if(!J)return;const vt=[_==="supgp"?"SpaceX SupGP":_==="gp"?"GP fallback":"Bundled snapshot"];if(C!=null&&vt.push(C.toLocaleString()),z!=null&&Number.isFinite(z)){const Et=Math.max(0,(Date.now()-z)/36e5);vt.push(Et<1?"<1 h old":`${Et.toFixed(0)} h old`)}J.textContent=vt.join(" · "),J.title="Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort."},setLoading(_){const C=n.querySelector("#load"),z=n.querySelector("#load-text");C&&(_==null?C.classList.add("hide"):(C.classList.remove("hide"),z&&(z.textContent=_)))},setCounts(_){for(const C of n.querySelectorAll(".dock .layer[data-layer]")){const z=C.dataset.layer,J=_[z]??0,nt=C.querySelector("[data-count]");nt&&(nt.textContent=J.toLocaleString()),C.title=`${Mi[z]} · ${J.toLocaleString()} — ${Ja[z]}`}},setCount(_,C){const z=n.querySelector(`.dock .layer[data-layer="${_}"]`),J=z==null?void 0:z.querySelector("[data-count]");J&&(J.textContent=C.toLocaleString())},setPressed(_,C){var nt;ot[_]=C,(nt=n.querySelector(`.dock .layer[data-layer="${_}"]`))==null||nt.setAttribute("aria-pressed",String(C)),q===_&&Ft(C);const z=K(),J=n.querySelector("#net-toggle");J==null||J.classList.toggle("on",z),J==null||J.setAttribute("aria-pressed",String(z))},setClock(_){const C=`${_.toISOString().slice(0,19).replace("T"," ")}Z`;C!==$&&($=C,G&&(G.textContent=C))},setInspect(_){const C=n.querySelector("#inspect");if(C){if(!_){C.classList.remove("show"),C.innerHTML="";return}C.classList.add("show"),C.innerHTML=_;for(const z of C.querySelectorAll("[data-layer]")){const J=z.dataset.layer;J in j&&(z.style.color=ct(J))}}},setDishMode(_){const C=n.querySelector("#dish-toggle");C&&(n.classList.toggle("dish-on",_!=="off"),C.classList.toggle("on",_!=="off"),C.classList.toggle("obscure",_==="obscure"),C.setAttribute("aria-pressed",String(_!=="off")),C.setAttribute("title",_==="off"?"Location — this dish":_==="on"?"Location — hide GPS":"Location — stop tracking"))}}}function Fv(n,t){const e=Math.min(n,t),i=Math.max(n,t);return e>=420&&e<600&&i/e<1.6}function kv(n,t){var i;const e=()=>{const s=Fv(document.documentElement.clientWidth||window.innerWidth,document.documentElement.clientHeight||window.innerHeight);document.documentElement.classList.toggle("duo-front",s),s?t.isConnected&&t.remove():t.isConnected||n.prepend(t)};e(),window.addEventListener("resize",e),(i=window.visualViewport)==null||i.addEventListener("resize",e),window.addEventListener("orientationchange",()=>window.setTimeout(e,350)),typeof ResizeObserver<"u"&&new ResizeObserver(e).observe(document.documentElement)}const Zc=.48,Ov=Zc*Zc,Bv=Math.sin(25*Math.PI/180);function tr(n,t){return Ii(n[t*3],n[t*3+1],n[t*3+2])}function Jc(n,t){const e=(t-n.epochMs)/864e5;return Nu(n.ma0+n.meanMotion*360*e)}function zv(n,t,e,i){const s=t.length,r=new Map;for(let l=0;l<s;l++){const c=t[l];if(c.kind==="deorbit"||c.kind==="raising"||!i[c.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0)continue;const u=`${c.kind}:${c.plane}`,d=r.get(u);d?d.push(l):r.set(u,[l])}const a=[],o=(l,c)=>{const[h,u,d]=tr(n,l),[f,g,x]=tr(n,c),m=h-f,p=u-g,T=d-x,b=m*m+p*p+T*T;b>Ov||b<1e-6||bh(h,u,d,f,g,x,1.03)&&a.push([l,c])};for(const l of r.values()){l.sort((h,u)=>Jc(t[h],e)-Jc(t[u],e));const c=l.length;if(!(c<2)){for(let h=0;h<c-1;h++)o(l[h],l[h+1]);c>=3&&o(l[0],l[c-1])}}return a}function pu(n,t,e,i){const s=t.length,r=[],a=[];for(const h of e)h.status==="operational"&&a.push(h);for(let h=0;h<a.length;h++){const u=a[h],d=Fn(u.lat,u.lon,18),f=Math.hypot(d[0],d[1],d[2])||1,g=d[0]/f,x=d[1]/f,m=d[2]/f;for(let p=0;p<s;p++){const T=t[p];if(T.kind==="deorbit"||T.kind==="raising"||!i[T.kind])continue;const b=tr(n,p);if(b[0]===0&&b[1]===0&&b[2]===0)continue;const S=b[0]-d[0],P=b[1]-d[1],A=b[2]-d[2],L=Math.hypot(S,P,A)||1,D=(S*g+P*x+A*m)/L;D<Bv||bh(d[0],d[1],d[2],b[0],b[1],b[2],.99)&&r.push({gi:h,sat:p,sinEl:D,gwPos:d,satPos:b})}}r.sort((h,u)=>u.sinEl-h.sinEl);const o=new Set,l=new Set,c=[];for(const h of r)o.has(h.gi)||l.has(h.sat)||(o.add(h.gi),l.add(h.sat),c.push({gateway:a[h.gi],sat:h.sat,gwPos:h.gwPos,satPos:h.satPos}));return c}const Qc={leo53:0,leo43:1,polar:2,raising:3,deorbit:4,vleo:5};function Gv(n,t){const e=Math.min(n,t),i=Math.max(n,t);return Math.abs(Math.sin(e*12.9898+i*78.233)*43758.5453)%1}function Hv(n,t,e,i,s){const r=e.length>>1,a=new Float32Array(r*6),o=new Uint8Array(r*2),l=new Uint8Array(r),c=new Float32Array(r);let h=0;for(let u=0;u<r;u++){const d=e[u*2],f=e[u*2+1],g=t[d],x=t[f];if(!g||!x||!s[g.kind]||!s[x.kind]||n[d*3]===0&&n[d*3+1]===0&&n[d*3+2]===0||n[f*3]===0&&n[f*3+1]===0&&n[f*3+2]===0)continue;const[m,p,T]=tr(n,d),[b,S,P]=tr(n,f),A=h*6;a[A]=m,a[A+1]=p,a[A+2]=T,a[A+3]=b,a[A+4]=S,a[A+5]=P,o[h*2]=Qc[g.kind],o[h*2+1]=Qc[x.kind],l[h]=u>=i?1:0,c[h]=Gv(d,f),h++}return{xyz:a.subarray(0,h*6),kind:o.subarray(0,h*2),cross:l.subarray(0,h),seed:c.subarray(0,h)}}function Vv(n,t,e,i,s){const r=e.length>>1;let a=0;for(let o=0;o<r&&a*6<s.length;o++){const l=e[o*2],c=e[o*2+1],h=t[l],u=t[c];if(!h||!u||!i[h.kind]||!i[u.kind]||n[l*3]===0&&n[l*3+1]===0&&n[l*3+2]===0||n[c*3]===0&&n[c*3+1]===0&&n[c*3+2]===0)continue;const d=1/Ri,f=a*6;s[f]=n[l*3]*d,s[f+1]=n[l*3+2]*d,s[f+2]=-n[l*3+1]*d,s[f+3]=n[c*3]*d,s[f+4]=n[c*3+2]*d,s[f+5]=-n[c*3+1]*d,a++}return a}function Wv(n,t,e,i,s){if(!s)return new Float32Array(0);const r=pu(n,t,e,i),a=new Float32Array(r.length*6);let o=0;for(const l of r)a[o++]=l.gwPos[0],a[o++]=l.gwPos[1],a[o++]=l.gwPos[2],a[o++]=l.satPos[0],a[o++]=l.satPos[1],a[o++]=l.satPos[2];return a}function th(n,t,e){const i=n.map(([o,l])=>o.length+l.length),s=Math.max(1,...i),r=Math.max(0,e-t);return{sizes:i.map(o=>t+r*Math.sqrt(o)/Math.sqrt(s)),degree:i,maxDegree:s}}function Xv(n){return[...n].sort((t,e)=>t[1]-e[1]||t[0]-e[0])}function $v(n,t){let e=0,i=n.length;for(;e<i;){const s=e+i>>1;n[s][1]<t?e=s+1:i=s}return e}function qv(n){const t=[];return n.forEach((e,i)=>{i>0&&e.slice(0,4)!==n[i-1].slice(0,4)&&t.push(i)}),t.push(n.length),t}function Yv(n,t){return n.find(e=>e>t)??n[n.length-1]}function jv(n,t,e,i){return Math.max(0,Math.min(t,Math.floor(n+Math.max(0,e)/i*t)))}function Kv(n,t,e,i,s=12,r=!1){const a=e+s,o=i-s;return!r&&n>=a&&t<=o?0:(n+t)/2-(a+o)/2}const gn={d2c:"#6fd3ff",launch:"#ff9a5c",intl:"#b59cff",transfer:"#ffd36a",ghzmid:"#5fe0a8",debris:"#c9c3a8",unknown:"#6e6e74"},eh={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International coordination",transfer:"Third-party transfers",ghzmid:"12 GHz & mid-band spectrum",debris:"Orbital debris",unknown:"Unknown"},nh="#cfc9bb",Zv="#050506",Jv=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ih=22,sh=6,Qv=12e3,tx=900,ex=5,rh=[{w:1.6,a:.55},{w:1,a:.4},{w:.6,a:.22}],to={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>'},_n=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Br=n=>{const[t,e,i]=n.split("-");return`${Jv[Number(e)-1]} ${Number(i)}, ${t}`},nx=n=>`https://www.fcc.gov/ecfs/document/${encodeURIComponent(n)}/1`,ah=()=>{var n;return((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1};function ix(n,t,e){const s=Math.max(12,Math.floor((n-12)/18)),r=(n-12)/s,a=Math.max(8,Math.min(13,r-5)),o=a+15,l=34,c=Math.ceil(t/s),h=l+a/2,u=h+(c-1)*o+a/2+15;return{w:n,h:Math.ceil(u+30),dpr:e,cols:s,px:r,py:o,cell:a,x0:6+r/2,y0:h}}function sx(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function eo(n){const t=document.createElement("canvas");t.width=Math.round(n.w*n.dpr),t.height=Math.round(n.h*n.dpr);const e=t.getContext("2d");return e.scale(n.dpr,n.dpr),e.lineCap="round",[t,e]}function rx(n){for(let t=n.parentElement;t;t=t.parentElement){const e=getComputedStyle(t).overflowY;if((e==="auto"||e==="scroll")&&t.scrollHeight>t.clientHeight+2)return t}return document.scrollingElement??document.documentElement}function ax(n){n.innerHTML=`
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <div class="fcc-conc-tl" hidden>
      <button type="button" class="fcc-conc-play" aria-label="Play timeline">${to.play}</button>
      <input type="range" class="fcc-conc-scrub" min="0" value="0" step="1" aria-label="Timeline: filings shown up to">
      <span class="fcc-conc-when" aria-live="polite"></span>
      <button type="button" class="fcc-conc-today">Today</button>
    </div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;const t=n.querySelector(".fcc-conc-wrap"),e=n.querySelector(".fcc-conc-canvas"),i=n.querySelector(".fcc-conc-mark"),s=n.querySelector(".fcc-conc-counts"),r=n.querySelector(".fcc-conc-readout"),a=n.querySelector(".fcc-conc-tl"),o=n.querySelector(".fcc-conc-play"),l=n.querySelector(".fcc-conc-scrub"),c=n.querySelector(".fcc-conc-when"),h=n.querySelector(".fcc-conc-today"),u=e.getContext("2d");let d=null,f=null,g=null,x=[],m=[],p=[],T=[],b=[],S=new Map,P=-1,A=1,L=0;const D=new Set;let E=0,M=!1,I=0,X=0,G=null;const $=()=>(d==null?void 0:d.nodes.length)??0;function j(O,y,v){const R=x[O],B=x[y],Z=f,H=sx(O*7919+y*104729),at=new Path2D,et=B.x-R.x,ct=B.y-R.y,Ct=Math.hypot(et,ct)||1,st=-ct/Ct,ft=et/Ct,Rt=5,Pt=Z.h-5,_t=3,zt=Z.w-3,Ft=Me=>Math.max(Rt,Math.min(Pt,Me)),Qt=Me=>Math.max(_t,Math.min(zt,Me));if(Ct<Z.px*1.2){const Me=(R.x+B.x)/2,Yt=Math.max(Rt+10,(R.y+B.y)/2-Z.cell*.55);return at.moveTo(R.x,R.y),at.bezierCurveTo(R.x,Yt-6,Me+6,Yt-9,Me+3,Yt),at.bezierCurveTo(Me,Yt+6,Me-7,Yt-4,Me-2,Yt-7),at.bezierCurveTo(Me+4,Yt-11,B.x,Yt-6,B.x,B.y),{path:at,len:Ct+40}}const N=Math.min(90,10+Ct*.32)*(H()<.5?1:-1)*(.75+H()*.5),ut=Qt(R.x+et*.25+st*N),Y=Ft(R.y+ct*.25+ft*N),tt=Qt(R.x+et*.75+st*N),pt=Ft(R.y+ct*.75+ft*N),dt=Math.max(10,Math.min(48,Math.round(Ct/9))),kt=1.5+H()*2.5,fe=1+Math.min(3.2,Ct/90),xe=H()*6.283;let Ht=R.x,ye=R.y,We=0;at.moveTo(R.x,R.y);for(let Me=1;Me<=dt;Me++){const Yt=Me/dt,Xt=1-Yt,En=Xt*Xt*Xt*R.x+3*Xt*Xt*Yt*ut+3*Xt*Yt*Yt*tt+Yt*Yt*Yt*B.x,wn=Xt*Xt*Xt*R.y+3*Xt*Xt*Yt*Y+3*Xt*Yt*Yt*pt+Yt*Yt*Yt*B.y,Wn=3*Xt*Xt*(ut-R.x)+6*Xt*Yt*(tt-ut)+3*Yt*Yt*(B.x-tt),on=3*Xt*Xt*(Y-R.y)+6*Xt*Yt*(pt-Y)+3*Yt*Yt*(B.y-pt),Tn=Math.hypot(Wn,on)||1,Qe=Math.sin(Yt*Math.PI)*fe*Math.sin(xe+Yt*kt*6.283),tn=Math.max(_t,Math.min(zt,En-on/Tn*Qe)),Xn=Math.max(Rt,Math.min(Pt,wn+Wn/Tn*Qe));Me===dt?at.quadraticCurveTo(Ht,ye,B.x,B.y):at.quadraticCurveTo(Ht,ye,(Ht+tn)/2,(ye+Xn)/2),We+=Math.hypot(tn-Ht,Xn-ye),Ht=tn,ye=Xn}return{path:at,len:We}}function q(O,y){const v=O<y?`${O}-${y}`:`${y}-${O}`;let R=S.get(v);return R||S.set(v,R=j(Math.min(O,y),Math.max(O,y))),R}function ot(O,y){const{x:v,y:R}=x[y],B=m[y]??f.cell;O.beginPath(),O.roundRect?O.roundRect(v-B/2,R-B/2,B,B,Math.min(3,B/4)):O.rect(v-B/2,R-B/2,B,B)}function K(O,y){O.fillStyle=gn[d.nodes[y].bucket]??gn.unknown,ot(O,y),O.fill()}function rt(O,[y,v,R]){const B=d,Z=B.nodes[y].bucket,H=B.nodes[v].bucket;O.lineWidth=rh[R].w,O.globalAlpha=rh[R].a,O.strokeStyle=R===2?nh:R===1||Z===H?gn[H]:"#9a978f",O.stroke(q(y,v).path),O.globalAlpha=1}function yt(O){const y=d,v=f;O.font="600 8.5px ui-monospace, Menlo, monospace",p=[];let R=-1,B=-1e9,Z="";y.nodes.forEach((H,at)=>{const et=H.date.slice(0,4);if(et===Z)return;Z=et;const ct=Math.floor(at/v.cols),Ct="’"+et.slice(2),st=O.measureText(Ct).width;let ft=x[at].x-v.cell/2;ct===R&&ft<B+3&&(ft=B+3),p.push({i:at,x:ft,y:x[at].y+v.cell/2+10.5,text:Ct,w:st}),R=ct,B=ft+st})}function xt(O,y){const v=f;O.font="600 8.5px ui-monospace, Menlo, monospace",O.textBaseline="alphabetic",O.fillStyle="rgba(5,5,6,0.82)",O.fillRect(y.x-1.5,y.y-8,y.w+3,10),O.fillStyle="#a8a397",O.fillText(y.text,y.x,y.y),O.fillRect(x[y.i].x-v.cell/2,x[y.i].y+v.cell/2+1.5,1,2.5)}function Lt(){const O=d,[y,v]=eo(f);yt(v);for(const R of[2,1,0])for(const B of O.loops)B[2]===R&&rt(v,B);O.nodes.forEach((R,B)=>K(v,B));for(const R of p)xt(v,R);g=y}function ne(){const[O,y]=eo(f),[v,R]=eo(f);G={loops:O,lctx:y,cells:v,cctx:R,k:0,l:0}}function Q(O){(!G||O<G.k)&&ne();const y=G,v=$v(T,O);for(;y.l<v;y.l++)rt(y.lctx,T[y.l]);for(const R of p)R.i>=y.k&&R.i<O&&xt(y.cctx,R);for(;y.k<O;y.k++)K(y.cctx,y.k)}function it(O){const[y,v,R]=d.links[O];return[...R.map(([B])=>({kind:2,j:B})),...v.map(B=>({kind:1,j:B})),...y.map(B=>({kind:0,j:B}))]}function St(){const O=performance.now();mt();const y=performance.now()-O;e.dataset.drawMs=y.toFixed(2),M&&(e.dataset.playMaxMs=Math.max(Number(e.dataset.playMaxMs??0),y).toFixed(2))}function mt(){if(!d||!f||!g)return;const O=f;if(u.setTransform(O.dpr,0,0,O.dpr,0,0),u.globalAlpha=1,u.fillStyle=Zv,u.fillRect(0,0,O.w,O.h),E<$()){if(Q(E),u.drawImage(G.loops,0,0,O.w,O.h),u.drawImage(G.cells,0,0,O.w,O.h),E>0){const{x:H,y:at}=x[E-1],et=O.cell+5;u.strokeStyle="rgba(231,228,220,0.55)",u.lineWidth=1,u.beginPath(),u.roundRect?u.roundRect(H-et/2,at-et/2,et,et,4):u.rect(H-et/2,at-et/2,et,et),u.stroke()}return}if(u.drawImage(g,0,0,O.w,O.h),P<0)return;u.fillStyle="rgba(5,5,6,0.8)",u.fillRect(0,0,O.w,O.h);const y=it(P),v=gn[d.nodes[P].bucket]??gn.unknown;u.lineCap="round";for(const{kind:H,j:at}of y){const et=q(P,at);u.globalAlpha=H===2?.45:.92,u.strokeStyle=H===2?nh:H===0?"#ffffff":v,u.lineWidth=H===0?2:H===1?1.4:.9,A<1&&u.setLineDash([et.len*A,et.len+50]),u.stroke(et.path)}u.setLineDash([]),u.globalAlpha=1;for(const{j:H}of y)K(u,H);K(u,P),u.strokeStyle="#ffffff",u.lineWidth=2;const{x:R,y:B}=x[P],Z=Math.max(m[P],7)+6;u.beginPath(),u.roundRect?u.roundRect(R-Z/2,B-Z/2,Z,Z,4):u.rect(R-Z/2,B-Z/2,Z,Z),u.stroke()}function At(){if(!d)return;const O=Math.floor(t.clientWidth),y=Math.min(3,window.devicePixelRatio||1);if(O<120||f&&f.w===O&&f.dpr===y)return;f=ix(O,d.nodes.length,y),x=d.nodes.map((R,B)=>({x:f.x0+B%f.cols*f.px,y:f.y0+Math.floor(B/f.cols)*f.py})),m=th(d.links,ex,f.cell).sizes,S=new Map,e.width=Math.round(f.w*y),e.height=Math.round(f.h*y),e.style.width=`${f.w}px`,e.style.height=`${f.h}px`;const v=performance.now();Lt(),e.dataset.layerMs=(performance.now()-v).toFixed(1),G=null,St(),P>=0&&Bt(P)}function It(O,y){const v=f,R=$(),B=Math.round((O-v.x0)/v.px),Z=Math.round((y-v.y0)/v.py);let H=-1,at=ih*ih;for(let et=Z-1;et<=Z+1;et++)for(let ct=B-1;ct<=B+1;ct++){if(et<0||ct<0||ct>=v.cols)continue;const Ct=et*v.cols+ct;if(Ct>=R||Ct>=E)continue;const st=(x[Ct].x-O)**2+(x[Ct].y-y)**2;st<at&&(at=st,H=Ct)}return H}function Bt(O){i.style.left=`${x[O].x-22}px`,i.style.top=`${x[O].y-22}px`}function re(O,y){Bt(O);const v=rx(n),R=v===document.scrollingElement||v===document.documentElement;let B=y;for(let Z=0;Z<3;Z++){const H=i.getBoundingClientRect(),at=R?0:v.getBoundingClientRect().top,et=R?window.innerHeight:v.getBoundingClientRect().bottom,ct=r.hidden?null:r.getBoundingClientRect(),Ct=ct&&ct.top<et?Math.max(at+60,ct.top):et,st=Kv(H.top+8,H.bottom-8,at,Ct,12,B);if(Math.abs(st)<4)break;const ft=v.scrollTop;if(v.scrollTop+=st,v.scrollTop===ft)break;B=!0}}function Wt(O,y){const v=d.nodes[O];return`<li><button type="button" class="fcc-conc-item" data-i="${O}"><span class="fcc-conc-dot" style="background:${gn[v.bucket]??gn.unknown}"></span><span class="fcc-date">${_n(Br(v.date))}</span> <span class="fcc-conc-t">${_n(v.title)}</span>${y?`<span class="fcc-conc-why">${_n(y)}</span>`:""}</button></li>`}function ie(O,y,v,R){const B=D.has(O),Z=B?v:v.slice(0,sh);return`<section class="fcc-conc-sec k${O}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${O}"></span><b>${_n(y)}</b><span class="fcc-count">${v.length}</span></div>
      ${v.length?`<ol class="fcc-conc-list">${Z.map(H=>Wt(H.j,H.note)).join("")}</ol>`:`<p class="fcc-note">${_n(R)}</p>`}
      ${v.length>sh?`<button type="button" class="fcc-conc-more" data-k="${O}">${B?"Show fewer":`Show all ${v.length}`}</button>`:""}
    </section>`}function k(){if(P<0){r.hidden=!0,r.innerHTML="";return}const O=d,y=O.nodes[P],[v,R,B]=O.links[P],Z=(at,et)=>O.nodes[et].date.localeCompare(O.nodes[at].date),H=y.dockets[0]??"no docket";r.hidden=!1,r.innerHTML=`
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${gn[y.bucket]??gn.unknown}"></span>
        <span class="fcc-date">${_n(Br(y.date))}</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${_n(y.title)}</div>
      <div class="fcc-note">Docket${y.dockets.length===1?"":"s"}: ${y.dockets.length?_n(y.dockets.join(", ")):"none"} · Group: ${_n(eh[y.bucket]??y.bucket)}</div>
      <a class="fcc-conc-link" href="${_n(nx(y.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${ie(0,`Same docket · ${H}`,[...v].sort(Z).map(at=>({j:at})),"No other filing has this primary docket.")}
      ${ie(1,`Same group · ${eh[y.bucket]??y.bucket}`,[...R].sort(Z).map(at=>({j:at})),y.bucket==="unknown"?"Unknown is not a group, so it has no group links.":"No other filing in this group outside its docket.")}
      ${ie(2,"Loose association · strongest first",B.map(([at,et])=>({j:at,note:O.reasons[et]})),"No loose associations.")}`}function _e(O,y=!1){if(P=O,k(),cancelAnimationFrame(L),O<0){A=1,St();return}if(re(O,y),ah()){A=1,St();return}const v=performance.now(),R=B=>{A=Math.min(1,(B-v)/320),St(),A<1&&(L=requestAnimationFrame(R))};A=0,L=requestAnimationFrame(R)}function Ut(){const O=$();l.max=String(O),l.value=String(E),o.innerHTML=M?to.pause:to.play,o.setAttribute("aria-label",M?"Pause timeline":"Play timeline"),o.classList.toggle("on",M),h.disabled=E>=O&&!M,c.textContent=E>=O?`All ${O} · to ${Br(d.nodes[O-1].date)}`:E===0?"Start":`${E} · ${Br(d.nodes[E-1].date)}`}function Dt(){M=!1,cancelAnimationFrame(I),clearTimeout(X)}function bt(O){E=Math.max(0,Math.min($(),O)),E<$()&&P>=0&&(P=-1,k()),St(),Ut()}function Jt(){if(!d)return;if(E>=$()&&bt(0),M=!0,e.dataset.playMaxMs="0",Ut(),ah()){const R=()=>{if(bt(Yv(b,E)),E>=$()){Dt(),Ut();return}X=window.setTimeout(R,tx)};X=window.setTimeout(R,0);return}const O=E,y=performance.now(),v=R=>{if(!M)return;const B=jv(O,$(),R-y,Qv*(($()-O)/$()));if(B!==E&&bt(B),E>=$()){Dt(),Ut();return}I=requestAnimationFrame(v)};I=requestAnimationFrame(v)}o.addEventListener("click",()=>{M?(Dt(),Ut()):Jt()}),l.addEventListener("input",()=>{Dt(),bt(Number(l.value))}),h.addEventListener("click",()=>{Dt(),bt($())}),e.addEventListener("click",O=>{if(!d||!f)return;const y=e.getBoundingClientRect(),v=It((O.clientX-y.left)*f.w/y.width,(O.clientY-y.top)*f.h/y.height);if(E<$()){if(v<0)return;Dt(),bt($())}D.clear(),_e(v===P?-1:v)}),r.addEventListener("click",O=>{const y=O.target.closest("button");if(y){if(y.classList.contains("fcc-conc-close")){D.clear(),_e(-1);return}if(y.classList.contains("fcc-conc-more")){const v=Number(y.dataset.k);D.has(v)?D.delete(v):D.add(v),k();return}y.dataset.i&&(D.clear(),_e(Number(y.dataset.i),!0))}}),fetch(Ze("data/fcc-concordance.json")).then(O=>O.ok?O.json():Promise.reject(new Error(String(O.status)))).then(O=>{var R,B;d=O,E=O.nodes.length,T=Xv(O.loops),b=qv(O.nodes.map(Z=>Z.date));const y=O.counts,{maxDegree:v}=th(O.links,0,1);s.innerHTML=`${y.nodes} filings · ${y.pruned.total} loops drawn (${y.pruned.sameDocket} same docket, ${y.pruned.sameGroup} same group, ${y.pruned.loose} loose) out of ${y.unpruned.total.toLocaleString()} links.
        <span class="fcc-conc-size">Cell size: <i class="s0"></i><i class="s1"></i><i class="s2"></i> 0 to ${v} same-docket and same-group links (square-root scale).</span>`,a.hidden=!1,Ut(),new ResizeObserver(()=>At()).observe(t),(B=(R=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)).addEventListener)==null||B.call(R,"change",()=>At()),At()}).catch(()=>{var O;(O=n.querySelector(".fcc-conc-wrap"))==null||O.remove(),a.remove(),s.textContent="Concordance data unavailable in this build."})}const ox={d2c:"Satellite-to-phone",launch:"Launch spectrum",intl:"International",transfer:"Transfers",ghzmid:"12 GHz & mid-band",debris:"Orbital debris",unknown:"Unknown"},Ml=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function oe(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function ds(n){const[t,e,i]=n.split("-");return`${Ml[Number(e)-1]} ${Number(i)}, ${t}`}function lx(n){const i=n.years,s=Math.max(1,...i.map(f=>f.count)),r=300/Math.max(1,i.length),a=i.map((f,g)=>{const x=f.count/s*56;return`<rect x="${(g*r+1.5).toFixed(1)}" y="${(70-x).toFixed(1)}" width="${(r-3).toFixed(1)}" height="${x.toFixed(1)}" rx="1.5"><title>${f.year}: ${f.count} (running ${f.cumulative})</title></rect><text x="${(g*r+r/2).toFixed(1)}" y="${(68-x).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text>`}).join(""),o=i.map((f,g)=>`${(g*r+r/2).toFixed(1)},${(70-f.cumulative/Math.max(1,n.total)*56).toFixed(1)}`).join(" "),l=i.filter((f,g)=>g===0||g===i.length-1||g%3===0).map(f=>`<text x="${(i.indexOf(f)*r+r/2).toFixed(1)}" y="80" text-anchor="middle">${f.year}</text>`).join(""),c=n.months,h=Math.max(1,...c.map(f=>f.count)),u=300/Math.max(1,c.length),d=c.map((f,g)=>{const x=f.count/h*34;return`<rect x="${(g*u+2).toFixed(1)}" y="${(46-x).toFixed(1)}" width="${(u-4).toFixed(1)}" height="${x.toFixed(1)}" rx="1.5"><title>${f.month}: ${f.count}</title></rect><text x="${(g*u+u/2).toFixed(1)}" y="${(44-x).toFixed(1)}" text-anchor="middle" class="v">${f.count}</text><text x="${(g*u+u/2).toFixed(1)}" y="58" text-anchor="middle">${Ml[Number(f.month.slice(5))-1][0]}</text>`}).join("");return`
    <svg class="fcc-chart" viewBox="0 0 300 82" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${a}</g>
      <polyline class="cum" points="${o}"/>
      <g class="lbl">${l}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 300 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${d}</g>
    </svg>`}function Gs(n){const[t,e]=n.split("-");return`${Ml[Number(e)-1]} ${t}`}function cx(n,t){const e=n.monthly??[];if(!e.length||!(t!=null&&t.first)||!t.last)return"";const i=e.length,s=22,r=Math.max(1,...e),a=g=>(s-1-g/r*(s-6)).toFixed(2),o=e.map((g,x)=>`${x+.5},${a(g)}`).join(" "),l=t.first,c=g=>{const[x,m]=l.split("-").map(Number),[p,T]=g.split("-").map(Number);return(p-x)*12+(T-m)},h=n.fronts??[],u=h.map(g=>{const x=c(g.month)+.5;return`<line class="fcc-front" x1="${x}" x2="${x}" y1="0" y2="3.5"><title>${oe(Gs(g.month))}: ${g.count} filings (12-month mean ${g.mean})</title></line>`}).join(""),d=`${n.label}: filings per month, ${Gs(l)} to ${Gs(t.last)}, peak ${r}`,f=h.length?`New front${h.length>1?"s":""}: ${h.map(g=>`${Gs(g.month)} (${g.count})`).join(", ")}`:"No new-front months";return`<div class="fcc-spark">
    <svg viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="${oe(d)}">
      <polyline points="${o}" />${u}
    </svg>
    <div class="fcc-spark-axis"><span>${oe(l.slice(0,4))}</span><span>${oe(f)}</span><span>${oe(t.last.slice(0,4))}</span></div>
  </div>`}function hx(n,t){var a;const e=o=>ox[o]??o,i=n.buckets.filter(o=>o.count>0).map(o=>`<span class="fcc-seg b-${oe(o.id)}" style="flex:${o.count}" title="${oe(o.label)}: ${o.count}"></span>`).join(""),s=n.buckets.map(o=>{const l=t?Math.round(o.count/t*100):0,c=o.topDockets.map(d=>`${oe(d.docket)} (${d.count})`).join(", "),h=o.newest.map(d=>`<li><span class="fcc-date">${oe(ds(d.date))}</span> <a href="${oe(d.url)}" target="_blank" rel="noreferrer">${oe(d.summary)}</a></li>`).join(""),u=o.id==="unknown"?`<p class="fcc-note">${n.unknown.none} matched no rule · ${n.unknown.conflict} matched rules from more than one bucket${Object.keys(n.unknown.pairs).length?` (${Object.entries(n.unknown.pairs).map(([d,f])=>`${oe(d.split("+").map(e).join(" + "))}: ${f}`).join("; ")})`:""}.</p>`:"";return`<li class="fcc-bucket b-${oe(o.id)}">
        ${o.description?`<div class="fcc-up"><p class="fcc-desc">${oe(o.description)}</p></div>`:""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${oe(o.label)}</b><span class="fcc-count">${o.count} · ${l}%</span></div>
          ${cx(o,n.monthRange)}
          ${c?`<div class="fcc-note">Busiest dockets: ${c}</div>`:""}
          ${u}
          ${h?`<details><summary>Newest ${o.newest.length}</summary><ol class="fcc-list">${h}</ol></details>`:""}
        </div>
      </li>`}).join(""),r=n.rules.map(o=>`<li><b>${oe(e(o.bucket))}</b>: ${oe(o.why)}</li>`).join("");return`
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${i}</div>
    <ul class="fcc-buckets">${s}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${oe(n.unknownRule)}</p>
      ${n.frontRule?`<p class="fcc-note">Each row's faint line is that group's filings per month since ${oe(Gs(((a=n.monthRange)==null?void 0:a.first)??""))}, scaled to its own busiest month; small marks above it are new-front months. ${oe(n.frontRule)}</p>`:""}
      <ul class="fcc-note">${r}</ul>
    </details>`}function ux(n,t){const e=((n==null?void 0:n.dataAsOf)??t.generatedAt).slice(0,10),i=n!=null&&n.lastRun?n.lastRun.slice(0,10):null,s=n&&n.status!=="ok"?` · last check ${oe(ds(i??e))} failed, showing earlier data`:"";return`<p class="fcc-updated">FCC data updated ${oe(ds(e))}${s}</p>`}async function dx(n){var e,i;const t=n.querySelector("#fcc-box");if(t)try{const s=await fetch(Ze("data/fcc.json"));if(!s.ok)throw new Error(String(s.status));const r=await s.json(),a=await fetch(Ze("data/fcc-status.json")).then(h=>h.ok?h.json():null).catch(()=>null),o=r.months.reduce((h,u)=>h+u.count,0),l=r.recent.map(h=>`<li><span class="fcc-date">${oe(ds(h.date))}</span>${h.docket?` <span class="fcc-docket">${oe(h.docket)}</span>`:""}${h.kind==="Order"?' <span class="fcc-order">FCC order</span>':""}<br><a href="${oe(h.url)}" target="_blank" rel="noreferrer">${oe(h.summary)}</a></li>`).join("");t.innerHTML=`
      <p class="fcc-total"><b>${r.total.toLocaleString()}</b> ECFS filings by SpaceX since ${oe(ds(r.firstDate??""))} ·
        <b>${((e=r.years.at(-1))==null?void 0:e.count)??0}</b> in ${oe(((i=r.years.at(-1))==null?void 0:i.year)??"")} · <b>${o}</b> in the last 12 months</p>
      ${lx(r)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${r.clusters?hx(r.clusters,r.total):""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${l}</ol>
      <p class="fcc-note">${oe(r.method)} ${oe(r.excludes)} Built ${oe(ds(r.generatedAt.slice(0,10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${ux(a,r)}`;const c=t.querySelector("#fcc-conc");c&&ax(c)}catch{t.textContent="FCC filing list unavailable in this build."}}function fx(n,t){const e=Ii(n[t*3],n[t*3+1],n[t*3+2]);return e[0]===0&&e[1]===0&&e[2]===0?null:e}function px(n,t,e){const i=e[0]-n[0],s=e[1]-n[1],r=e[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*t[0]+s*t[1]+r*t[2])/a}function mx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=t[0]-n[0],s=t[1]-n[1],r=t[2]-n[2],a=Math.hypot(i,s,r)||1;return(i*n[0]+s*n[1]+r*n[2])/(e*a)}function gx(n,t,e,i,s,r=2){const a=[];for(let o=0;o<i.length;o++){const l=i[o];if(l.kind==="deorbit"||l.kind==="raising"||!s[l.kind])continue;const c=fx(e,o);if(!c||mx(n,c)<.02)continue;const h=px(n,t,c);a.push({index:o,angleDeg:Math.acos(Math.min(1,Math.max(-1,h)))*180/Math.PI})}return a.sort((o,l)=>o.angleDeg-l.angleDeg),a.slice(0,Math.max(0,r))}function _x(n,t){const e=n*Math.PI/180,i=t*Math.PI/180,s=Math.cos(i);return[Math.sin(e)*s,Math.cos(e)*s,Math.sin(i)]}function vx(n,t,e,i){const[s,r,a]=_x(e,i),o=n*Math.PI/180,l=t*Math.PI/180,c=Math.sin(o),h=Math.cos(o),u=Math.sin(l),d=Math.cos(l),f=[-u,d,0],g=[-c*d,-c*u,h],x=[h*d,h*u,c],m=s*f[0]+r*g[0]+a*x[0],p=s*f[1]+r*g[1]+a*x[1],T=s*f[2]+r*g[2]+a*x[2],b=m,S=T,P=-p,A=Math.hypot(b,S,P)||1;return[b/A,S/A,P/A]}function xx(n,t,e=.008){return Fn(n,t,e)}function yx(n,t,e){const i=Fn(n,t,.01),s=e[0]-i[0],r=e[1]-i[1],a=e[2]-i[2],o=s,l=-a,c=r,h=n*Math.PI/180,u=t*Math.PI/180,d=Math.sin(h),f=Math.cos(h),g=Math.sin(u),x=Math.cos(u),m=[-g,x,0],p=[-d*x,-d*g,f],T=[f*x,f*g,d],b=o*m[0]+l*m[1]+c*m[2],S=o*p[0]+l*p[1]+c*p[2],P=o*T[0]+l*T[1]+c*T[2],A=Math.atan2(P,Math.hypot(b,S))*180/Math.PI;let L=Math.atan2(b,S)*180/Math.PI;return L<0&&(L+=360),{az:L,el:A}}const Mx=Math.sin(25*Math.PI/180);function jo(n,t){return Ii(n[t*3],n[t*3+1],n[t*3+2])}function Sx(n,t){const e=Math.hypot(n[0],n[1],n[2])||1,i=n[0]/e,s=n[1]/e,r=n[2]/e,a=t[0]-n[0],o=t[1]-n[1],l=t[2]-n[2],c=Math.hypot(a,o,l)||1;return(a*i+o*s+l*r)/c}function bx(n,t){return n.kind==="deorbit"||n.kind==="raising"?!1:t[n.kind]}function mu(n,t,e,i){let s=-1,r=Mx;for(let a=0;a<e.length;a++){if(!bx(e[a],i))continue;const o=jo(t,a);if(o[0]===0&&o[1]===0&&o[2]===0)continue;const l=Sx(n,o);l>r&&(r=l,s=a)}return s}function Ex(n,t,e){if(e.has(t))return[t];const i=new Map,s=new Map,r=[{i:t,d:0}];for(i.set(t,0);r.length;){let a=0;for(let c=1;c<r.length;c++)r[c].d<r[a].d&&(a=c);const o=r.splice(a,1)[0];if(o.d!==i.get(o.i))continue;if(e.has(o.i)){const c=[o.i];let h=s.get(o.i);for(;h!==void 0;)c.push(h),h=s.get(h);return c.reverse(),c}const l=n.get(o.i);if(l)for(const c of l){const h=o.d+1;h<(i.get(c)??1e9)&&(i.set(c,h),s.set(c,o.i),r.push({i:c,d:h}))}}return null}function wx(n,t,e,i,s,r){const a=zv(t,e,s,r),o=new Map,l=(d,f)=>{const g=o.get(d);g?g.includes(f)||g.push(f):o.set(d,[f])};for(const[d,f]of a)l(d,f),l(f,d);const c=new Map;for(const d of pu(t,e,i,r))c.set(d.sat,d.gateway);const h=new Set(c.keys()),u=[];for(const d of n){const f=Fn(d.lat,d.lon,8);let g=-1;if(d.lockedServe!=null&&d.lockedServe>=0&&d.lockedServe<e.length){const A=jo(t,d.lockedServe);A[0]===0&&A[1]===0&&A[2]===0||(g=d.lockedServe)}if(g<0&&(g=mu(f,t,e,r)),g<0)continue;const x=Ex(o,g,h)??[g],m=x[x.length-1],p=c.get(m),T=[{kind:"user",name:d.label??`User ${d.lat.toFixed(2)}°, ${d.lon.toFixed(2)}°`}],b=[f];for(const A of x)T.push({kind:"sat",name:e[A].name}),b.push(jo(t,A));p&&(T.push({kind:"gateway",name:p.name}),b.push(Fn(p.lat,p.lon,18)));const S=[],P=d.dish?1:0;for(let A=P;A<b.length-1;A++)S.push(b[A][0],b[A][1],b[A][2],b[A+1][0],b[A+1][1],b[A+1][2]);u.push({pin:d,hops:T,line:S})}return u}function As(){var t,e,i;const n=window.webkit;return((t=n==null?void 0:n.messageHandlers)==null?void 0:t.meshweave)??((e=n==null?void 0:n.messageHandlers)==null?void 0:e.globalweave)??((i=n==null?void 0:n.messageHandlers)==null?void 0:i.orbitweave)}const Bn=document.querySelector("#globe"),rr=document.querySelector("#hud"),Tt=new hv(Bn);As()||document.documentElement.classList.add("web");const Zt=Object.fromEntries(Sn.map(n=>[n,!0])),qt=Nv(rr,(n,t)=>{Zt[n]=t,qt.setPressed(n,t),ys=!0,n==="orbit"&&t&&(Ie&&$e>=0?ha($e,!0):pn>=0&&ha(pn,!0)),Tt.setGalaxyLayer(Zt.galaxy),Tt.setCoastLayer(Zt.coast),Tt.setShellsLayer(Zt.shells),Tt.setEarthLayer(Zt.earth)},Ix,Cx,(n,t)=>{Tt.setLayerBright(n,t)},(n,t)=>{Tt.setLayerHue(n,t)},Ax,()=>Tt.frameSgrA(),()=>Tt.clearSgrHold(),(n,t)=>{Tt.setLayerOpacity(n,t)},n=>Tt.setSgrScale(n),n=>Tt.setScintillate(n?1:0));var ph,mh;{const n=(ph=window.matchMedia)==null?void 0:ph.call(window,"(prefers-reduced-motion: reduce)");Tt.setReducedMotion((n==null?void 0:n.matches)??!1),(mh=n==null?void 0:n.addEventListener)==null||mh.call(n,"change",()=>Tt.setReducedMotion(n.matches))}if(As()){const n=rr.querySelector("a.home-star");n&&(n.href="https://vibealive.us/")}if(location.search.includes("mwprobe")){const n=window;n.__mwProbe=t=>Tt.skyProbe(new Date(t)),window.__mwMesh=()=>({lines:Tt.islLineCount(),hop:Ms.length/2-bl,workerMs:_u}),n.__mwCam=()=>Tt.camera.position.length()}window.__meshweaveZoom=(n,t,e)=>{t!=null&&e!=null&&document.elementFromPoint(t,e)!==Bn||Tt.zoomBy(n)};const Sl=new Set;Bn.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Sl.add(n.pointerId)});for(const n of["pointerup","pointercancel"])window.addEventListener(n,t=>Sl.delete(t.pointerId));if(As())Bn.addEventListener("wheel",n=>{n.preventDefault(),n.stopImmediatePropagation()},{capture:!0,passive:!1});else{let n=1;const t=i=>{i.preventDefault(),n=i.scale||1},e=i=>{if(i.preventDefault(),Sl.size>=2)return;const s=i.scale||1;Tt.zoomBy(n/s),n=s};Bn.addEventListener("gesturestart",t,{passive:!1}),Bn.addEventListener("gesturechange",e,{passive:!1}),Bn.addEventListener("gestureend",(i=>i.preventDefault()),{passive:!1})}function Tx(n){var t;(t=As())==null||t.postMessage(n)}function Ax(){qt.setStatus("Rendering 8K…"),Tt.captureJpeg().then(n=>{if(As()){Tx({type:"capture",dataUrl:n});return}const t=document.createElement("a");t.href=n,t.download=`meshweave-${Date.now()}.jpg`,t.click()}).catch(()=>{qt.setStatus("Could not render 8K capture")})}function gu(n){const t=n.detail;t==="saved"?qt.setStatus("Saved to Photos"):t==="denied"?qt.setStatus("Photos access needed to save"):qt.setStatus("Could not save to Photos")}window.addEventListener("meshweave-photos",gu);window.addEventListener("globalweave-photos",gu);function Cx(){for(const n of Sn)Zt[n]=!0,qt.setPressed(n,!0);Tt.setGalaxyLayer(!0),Tt.setCoastLayer(!0),Tt.setShellsLayer(!0),Tt.setEarthLayer(!0),ys=!0}let jt=[],Ti=[],oi=new Float32Array(0),fs=new Float32Array(0),xn=new Float32Array(0),Ko=0,Zo=0,pn=-1,ys=!0,oh=0,qs=!1,ui=[],lh=0,Ie=!1,Ys=!1,jr=null,$e=-1,fn=el,ra=0,aa=!1,Pi=-1,oa=0,Nn=null,le=null,ch=0,hh=0,er=0;const Rx=0,Di=new Worker(new URL(""+new URL("worker-B-QfLc3x.js",import.meta.url).href,import.meta.url),{type:"module"}),Jo=new Worker(new URL(""+new URL("mesh-worker-EtrBX7Fn.js",import.meta.url).href,import.meta.url),{type:"module"});let Kr=0,Qo=null,Ms=new Int32Array(0),bl=0,Hs=0,Vs=!1,_u=0,zr=0;const Lx={xyz:new Float32Array(0),kind:new Uint8Array(0),cross:new Uint8Array(0),seed:new Float32Array(0)};Jo.onmessage=n=>{const t=n.data;Hs=0,t.gen===Kr&&(Ms=t.idx,bl=t.hop,_u=t.ms,Vs=!0)};function Px(n,t){Qo!==jt&&(Kr++,Qo=jt,Ms=new Int32Array(0),Hs=0,Jo.postMessage({type:"sats",gen:Kr,kinds:jt.map(e=>e.kind),cls:new Uint8Array(jt.map(e=>G_[lu(e)]))})),!(Hs&&t-Hs<5e3)&&(Hs=t,Jo.postMessage({type:"build",gen:Kr,ecef:n.slice(),on:Ss(),now:t}))}function uh(n){return!Zt.isl||Qo!==jt||!Ms.length?Lx:Hv(n,jt,Ms,bl,Ss())}function vu(n){let t=Number.NaN;for(const e of n)e.epochMs<=t||(t=e.epochMs);return t}function Ss(){return{leo53:Zt.leo53,leo43:Zt.leo43,vleo:Zt.vleo,polar:Zt.polar,raising:Zt.raising,deorbit:Zt.deorbit}}function la(n){if(xn.length===0)return oi;if(fs.length!==xn.length)return oi.set(xn),oi;const t=Zo-Ko,e=t<=0?1:Math.max(0,Math.min(1,(n-Ko)/t)),i=xn.length;for(let s=0;s<i;s++)oi[s]=fs[s]+(xn[s]-fs[s])*e;return oi}function Dx(){if(!qs||oi.length===0)return;const n=Date.now(),t=la(n);Tt.setSatellites(t,jt,Zt);const e=n-oh>2500||ys;if(e){Tt.setGateways(Ti,Zt),Tt.setOrbitLayer(Zt.orbit),Tt.setGalaxyLayer(Zt.galaxy),Tt.setCoastLayer(Zt.coast),Tt.setShellsLayer(Zt.shells),Tt.setEarthLayer(Zt.earth),Zt.isl&&Px(t,n);const i=uh(t);Vs=!1,zr=n;const s=Zt.feeder?Wv(t,jt,Ti,Ss(),Zt.gateway):new Float32Array(0);Tt.setLines(i.xyz,s,Zt.isl,Zt.feeder,i.kind,i.cross,i.seed),qt.setCounts({leo53:jt.filter(r=>r.kind==="leo53").length,leo43:jt.filter(r=>r.kind==="leo43").length,vleo:jt.filter(r=>r.kind==="vleo").length,newest:jt.filter(r=>r.newest).length,dtc:jt.filter(r=>r.dtc).length,polar:jt.filter(r=>r.kind==="polar").length,raising:jt.filter(r=>r.kind==="raising").length,deorbit:jt.filter(r=>r.kind==="deorbit").length,gateway:Ti.filter(r=>r.status==="operational").length,planned:Ti.filter(r=>r.status!=="operational").length,isl:i.xyz.length/6,feeder:s.length/6,orbit:Zt.orbit&&(pn>=0||Ie&&$e>=0)?1:0,earth:Zt.earth?1:0,coast:Zt.coast?1:0,shells:Zt.shells?_a.length:0,galaxy:Zt.galaxy?1:0}),oh=n,ys=!1}else if(Zt.isl&&Vs){const i=uh(t);Tt.setIsl(i.xyz,!0,i.kind,i.cross,i.seed),qt.setCount("isl",i.xyz.length/6),Vs=!1,zr=n}else Zt.isl&&n-zr>100&&(Tt.moveIsl(i=>Vv(t,jt,Ms,Ss(),i))||(Vs=!0),zr=n);Ie?n-ra>200?(ca(t),ra=n):Tt.updateDishLocks(Mu(t,n)):ui.length&&(n-lh>1e3||e)&&(xu(t,n),lh=n),!Ie&&pn>=0&&n-ch>500&&(El(pn,!1),ch=n)}function xu(n,t){if(Tt.setUsers([]),!ui.length){Tt.setUserPath(new Float32Array(0));return}const e=wx(ui,n,jt,Ti,t,Ss()),i=[];for(const l of e)i.push(...l.line);Tt.setUserPath(new Float32Array(i));const r=e.find(l=>l.pin.dish)??e[e.length-1];if(!r||Ie)return;const a=r.hops.map(l=>l.name).join(" → "),o=Math.max(0,r.hops.filter(l=>l.kind==="sat").length-1);qt.setInspect(`<b>Modeled user path</b><br>${a}<br>${o} laser hop${o===1?"":"s"}. Not live Starlink traffic.`)}function Ix(){if(Ie&&!Ys){Ys=!0,qt.setDishMode("obscure");const n=la(Date.now());oi.length?ca(n):qt.setStatus("GPS hidden");return}if(Ie){Ux();return}Ie=!0,Ys=!1,$e=-1,fn=el,ra=0,aa=!1,Pi=-1,oa=0,pn=-1,Tt.setTrail(null),Tt.setTracking(!0),Tt.setUserPath(new Float32Array(0)),qt.setDishMode("on"),qt.setStatus("Polling this dish for GPS and look angle…"),navigator.geolocation&&navigator.geolocation.getCurrentPosition(n=>{Nn={lat:n.coords.latitude,lon:n.coords.longitude},Ie&&ca(la(Date.now()))},()=>{},{enableHighAccuracy:!0,timeout:12e3,maximumAge:3e4}),dh(),jr=window.setInterval(()=>void dh(),2500)}function Ux(){Ie=!1,Ys=!1,qt.setDishMode("off"),jr!=null&&(clearInterval(jr),jr=null),le=null,$e=-1,fn=el,ra=0,aa=!1,Pi=-1,oa=0,ui=ui.filter(n=>!n.dish),pn=-1,Tt.setTrail(null),Tt.setTracking(!1),Tt.setDishLook(null),Tt.setUsers(ui),ys=!0,Tt.setUserPath(new Float32Array(0)),qt.setInspect(null),qt.setStatus(jt.length?`${jt.length.toLocaleString()} spacecraft`:"Dish tracking off")}function yu(){return(le==null?void 0:le.lat)!=null&&(le==null?void 0:le.lon)!=null?{lat:le.lat,lon:le.lon}:(Nn==null?void 0:Nn.lat)!=null&&(Nn==null?void 0:Nn.lon)!=null?{lat:Nn.lat,lon:Nn.lon}:{}}async function dh(){if(!Ie)return;le=await Ku();const t=la(Date.now());if(!ca(t))return;const{lat:e,lon:i}=yu();e==null||i==null||(ui=[{id:Rx,lat:e,lon:i,dish:!0,label:"This dish",lockedServe:$e>=0?$e:void 0},...ui.filter(s=>!s.dish)],xu(t,Date.now()))}function ca(n){var T;const{lat:t,lon:e}=yu();if(t==null||e==null)return qt.setStatus(le!=null&&le.reachable?"Dish reachable — waiting on GPS":"Dish not on LAN — enable location, or join Starlink Wi‑Fi"),!1;const i=xx(t,e,((le==null?void 0:le.altKm)??0)+.012);let s=le==null?void 0:le.az,r=le==null?void 0:le.el;const a=Ss();let o=!1;if(s==null||r==null){const b=n.length?mu(i,n,jt,a):-1;if(b>=0){const S=Ii(n[b*3],n[b*3+1],n[b*3+2]),P=yx(t,e,S);s=P.az,r=P.el}else s=0,r=90;o=!0}const l=vx(t,e,s,r),c=n.length?gx(i,l,n,jt,a,2):[],h=Date.now();fn=Zu(fn,c.map(b=>b.index),h),$e=fn.active;const u=Mu(n,h),d=((T=u.find(b=>b.role==="active"))==null?void 0:T.pos)??null;Tt.setDishLook({lat:t,lon:e,altKm:((le==null?void 0:le.altKm)??0)+.012,az:s,el:r,dir:l,lock:d,locks:u,frame:!aa}),aa=!0;const f=c.find(b=>b.index===$e);Fx($e,n,f==null?void 0:f.angleDeg);const g=le!=null&&le.reachable?le.lat!=null&&le.lon!=null?"dish GPS":"phone GPS + dish look":"phone GPS",x=o?"modeled look (no boresight)":"dish boresight",m=Nx(f==null?void 0:f.angleDeg),p=Ys?"GPS hidden":`${t.toFixed(3)}°, ${e.toFixed(3)}°`;return qt.setStatus(`${p} · ${s.toFixed(1)}° az ${r.toFixed(1)}° el · ${m} · ${g}, ${x}`),!0}function Mu(n,t){const e=[];for(const i of nl(fn,t)){if(n.length<i.index*3+3)continue;const s=Ii(n[i.index*3],n[i.index*3+1],n[i.index*3+2]);s[0]===0&&s[1]===0&&s[2]===0||e.push({pos:s,role:i.role,strength:i.strength})}return e}function Nx(n){if($e<0||!jt[$e])return"no TLE lock";const t=[`${jt[$e].name}`];return n!=null&&Number.isFinite(n)&&t.push(`${n.toFixed(1)}° off axis`),fn.previous>=0&&jt[fn.previous]&&t.push(`prev ${jt[fn.previous].name}`),nl(fn,Date.now()).some(i=>i.role==="fading")&&t.push("handover"),t.join(" · ")}function Su(n,t,e=""){const i=jt[n],[s,r,a]=t&&t.length>=n*3+3?Ii(t[n*3],t[n*3+1],t[n*3+2]):Tt.satScenePos(n),o=Math.hypot(s,r,a),l=o>1e-6?`${Math.max(0,Pu(o)-6378.137).toFixed(0)} km alt`:"alt —",c=[];i.dtc&&c.push('<span class="tag tag-dtc">Direct to Cell</span>'),i.newest?c.push(`<span class="tag tag-new">New · ${i.launchDate?`launched ${i.launchDate}`:"just launched"}</span>`):i.launchDate&&c.push(`<span class="tag">Launched ${i.launchDate}</span>`);const h=c.length?`<br>${c.join(" ")}`:"",u=`<br><span class="cap-line">${W_(i)}</span>`;return`<div class="inspect-card" data-layer="${i.newest?"newest":i.dtc?"dtc":i.kind}"><b>${i.name}</b><br>NORAD ${i.norad} · ${i.objectId}<br>${i.inc.toFixed(2)}° inc · ${l} · ${i.kind}${h}${u}${e}</div>`}function ha(n,t=!1){if(!Zt.orbit){Tt.setTrail(null);return}const e=Date.now();!t&&n===Pi&&e-oa<18e3||(Pi=n,oa=e,Di.postMessage({type:"trail",index:n,t:e,minutes:96,samples:128}))}function Fx(n,t,e){const i=nl(fn,Date.now()).filter(r=>r.role!=="fading"&&jt[r.index]);if(!i.length||n<0||!jt[n]){Ie&&qt.setInspect('<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>'),Pi!==-1&&(Tt.setTrail(null),Pi=-1);return}pn=n;const s=i.map(r=>{const a=[r.role];return r.role==="active"&&e!=null&&Number.isFinite(e)&&a.push(`${e.toFixed(1)}° off boresight`),Su(r.index,t,`<br>${a.join(" · ")}`)});qt.setInspect(s.join("")),ha(n)}function El(n,t=!0){if(pn=n,n<0){Ie||(qt.setInspect(null),Tt.setTrail(null),Pi=-1);return}qt.setInspect(Su(n,null)),t&&ha(n,!0)}Di.onerror=n=>{qt.setLoading(null),qt.setStatus(n.message||"Worker failed")};Di.onmessage=n=>{const t=n.data;if(t.type==="ready"){qs||qt.setLoading("Propagating constellation"),pn=-1,Tt.setTrail(null),Ie||qt.setInspect(null),Tt.allocateSats(t.count),oi=new Float32Array(t.count*3),fs=new Float32Array(0),xn=new Float32Array(0),Di.postMessage({type:"tick",t:Date.now()});return}if(t.type==="state"){xn.length===0?(fs=new Float32Array(t.xyz),xn=new Float32Array(t.xyz)):(fs=xn,xn=new Float32Array(t.xyz)),Ko=Zo||t.t,Zo=t.t,qs||(qs=!0,qt.setLoading(null),ys=!0);return}t.type==="trail"&&(t.index===pn||Ie&&t.index===$e)&&Tt.setTrail(Zt.orbit?t.xyz:null)};const ua={x:0,y:0};Bn.addEventListener("pointerdown",n=>{ua.x=n.clientX,ua.y=n.clientY});Bn.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-ua.x,n.clientY-ua.y)>8||Ie)return;const t=Tt.pick(n.clientX,n.clientY,jt,Zt);t>=0&&El(t)});var gh;(gh=rr.querySelector("#inspect"))==null||gh.addEventListener("click",n=>{if(Ie)return;const t=n.target;t!=null&&t.closest(".inspect-card")&&(n.preventDefault(),El(-1))});function fh(n){jt=n.sats,qt.setSource(n.source,jt.length,vu(jt)),qt.setStatus(""),qt.setLoading("Initializing SGP4"),Di.postMessage({type:"init",omm:n.omm})}async function kx(){qt.setLoading("Loading catalog");try{const[n,t]=await Promise.all([Hu(),Rl()]);Ti=t,fh(n);const e=()=>void Cl().then(i=>{i.omm.length<jt.length*.9||(jt=i.sats,qt.setSource(i.source,i.sats.length,vu(i.sats)),qt.setStatus(""),Di.postMessage({type:"init",omm:i.omm}))}).catch(()=>{});window.setTimeout(e,3e3),window.setInterval(e,2*3600*1e3)}catch{try{const[n,t]=await Promise.all([Cl(),Rl()]);Ti=t,fh(n)}catch(n){qt.setLoading(null),qt.setStatus(n instanceof Error?n.message:"Failed to load catalog")}}}function wl(){if(document.hidden){er=0;return}er=requestAnimationFrame(wl);try{const n=Date.now();Tt.setSun(new Date(n)),n-hh>=250&&(qt.setClock(new Date(n)),hh=n),qs&&Dx()}catch(n){console.error(n),qt.setStatus(n instanceof Error?n.message:"update failed")}Tt.render()}document.addEventListener("visibilitychange",()=>{!document.hidden&&!er&&(er=requestAnimationFrame(wl))});er=requestAnimationFrame(wl);kx();const bu=rr.querySelector(".chrome");dx(bu);As()&&kv(rr,bu);setInterval(()=>{jt.length&&Di.postMessage({type:"tick",t:Date.now()})},1e3);
