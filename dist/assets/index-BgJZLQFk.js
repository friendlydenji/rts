var ld=Object.defineProperty;var cd=(i,e,t)=>e in i?ld(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var be=(i,e,t)=>cd(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function Ql(i){if(Object.prototype.hasOwnProperty.call(i,"__esModule"))return i;var e=i.default;if(typeof e=="function"){var t=function n(){return this instanceof n?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(i).forEach(function(n){var s=Object.getOwnPropertyDescriptor(i,n);Object.defineProperty(t,n,s.get?s:{enumerable:!0,get:function(){return i[n]}})}),t}var sa={},Dc={},Lc;function hd(){return Lc||(Lc=1,ArrayBuffer.isView||(ArrayBuffer.isView=i=>i!==null&&typeof i=="object"&&i.buffer instanceof ArrayBuffer),typeof globalThis>"u"&&typeof window<"u"&&(window.globalThis=window),typeof FormData>"u"&&(globalThis.FormData=class{})),Dc}var Gr={},nl=function(i,e){return nl=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,n){t.__proto__=n}||function(t,n){for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(t[s]=n[s])},nl(i,e)};function Cu(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");nl(i,e);function t(){this.constructor=i}i.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}var Lo=function(){return Lo=Object.assign||function(e){for(var t,n=1,s=arguments.length;n<s;n++){t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Lo.apply(this,arguments)};function Pu(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t}function Iu(i,e,t,n){var s=arguments.length,r=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(i,e,t,n);else for(var a=i.length-1;a>=0;a--)(o=i[a])&&(r=(s<3?o(r):s>3?o(e,t,r):o(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r}function Du(i,e){return function(t,n){e(t,n,i)}}function Lu(i,e,t,n,s,r){function o(_){if(_!==void 0&&typeof _!="function")throw new TypeError("Function expected");return _}for(var a=n.kind,u=a==="getter"?"get":a==="setter"?"set":"value",h=!e&&i?n.static?i:i.prototype:null,p=e||(h?Object.getOwnPropertyDescriptor(h,n.name):{}),c,f=!1,m=t.length-1;m>=0;m--){var g={};for(var y in n)g[y]=y==="access"?{}:n[y];for(var y in n.access)g.access[y]=n.access[y];g.addInitializer=function(_){if(f)throw new TypeError("Cannot add initializers after decoration has completed");r.push(o(_||null))};var x=(0,t[m])(a==="accessor"?{get:p.get,set:p.set}:p[u],g);if(a==="accessor"){if(x===void 0)continue;if(x===null||typeof x!="object")throw new TypeError("Object expected");(c=o(x.get))&&(p.get=c),(c=o(x.set))&&(p.set=c),(c=o(x.init))&&s.unshift(c)}else(c=o(x))&&(a==="field"?s.unshift(c):p[u]=c)}h&&Object.defineProperty(h,n.name,p),f=!0}function Ou(i,e,t){for(var n=arguments.length>2,s=0;s<e.length;s++)t=n?e[s].call(i,t):e[s].call(i);return n?t:void 0}function Uu(i){return typeof i=="symbol"?i:"".concat(i)}function Nu(i,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(i,"name",{configurable:!0,value:t?"".concat(t," ",e):e})}function Fu(i,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,e)}function Bu(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(p){try{h(n.next(p))}catch(c){o(c)}}function u(p){try{h(n.throw(p))}catch(c){o(c)}}function h(p){p.done?r(p.value):s(p.value).then(a,u)}h((n=n.apply(i,e||[])).next())})}function ku(i,e){var t={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},n,s,r,o=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return o.next=a(0),o.throw=a(1),o.return=a(2),typeof Symbol=="function"&&(o[Symbol.iterator]=function(){return this}),o;function a(h){return function(p){return u([h,p])}}function u(h){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,h[0]&&(t=0)),t;)try{if(n=1,s&&(r=h[0]&2?s.return:h[0]?s.throw||((r=s.return)&&r.call(s),0):s.next)&&!(r=r.call(s,h[1])).done)return r;switch(s=0,r&&(h=[h[0]&2,r.value]),h[0]){case 0:case 1:r=h;break;case 4:return t.label++,{value:h[1],done:!1};case 5:t.label++,s=h[1],h=[0];continue;case 7:h=t.ops.pop(),t.trys.pop();continue;default:if(r=t.trys,!(r=r.length>0&&r[r.length-1])&&(h[0]===6||h[0]===2)){t=0;continue}if(h[0]===3&&(!r||h[1]>r[0]&&h[1]<r[3])){t.label=h[1];break}if(h[0]===6&&t.label<r[1]){t.label=r[1],r=h;break}if(r&&t.label<r[2]){t.label=r[2],t.ops.push(h);break}r[2]&&t.ops.pop(),t.trys.pop();continue}h=e.call(i,t)}catch(p){h=[6,p],s=0}finally{n=r=0}if(h[0]&5)throw h[1];return{value:h[0]?h[1]:void 0,done:!0}}}var $o=Object.create?(function(i,e,t,n){n===void 0&&(n=t);var s=Object.getOwnPropertyDescriptor(e,t);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[t]}}),Object.defineProperty(i,n,s)}):(function(i,e,t,n){n===void 0&&(n=t),i[n]=e[t]});function zu(i,e){for(var t in i)t!=="default"&&!Object.prototype.hasOwnProperty.call(e,t)&&$o(e,i,t)}function Oo(i){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&i[e],n=0;if(t)return t.call(i);if(i&&typeof i.length=="number")return{next:function(){return i&&n>=i.length&&(i=void 0),{value:i&&i[n++],done:!i}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function ec(i,e){var t=typeof Symbol=="function"&&i[Symbol.iterator];if(!t)return i;var n=t.call(i),s,r=[],o;try{for(;(e===void 0||e-- >0)&&!(s=n.next()).done;)r.push(s.value)}catch(a){o={error:a}}finally{try{s&&!s.done&&(t=n.return)&&t.call(n)}finally{if(o)throw o.error}}return r}function Hu(){for(var i=[],e=0;e<arguments.length;e++)i=i.concat(ec(arguments[e]));return i}function Vu(){for(var i=0,e=0,t=arguments.length;e<t;e++)i+=arguments[e].length;for(var n=Array(i),s=0,e=0;e<t;e++)for(var r=arguments[e],o=0,a=r.length;o<a;o++,s++)n[s]=r[o];return n}function Gu(i,e,t){if(t||arguments.length===2)for(var n=0,s=e.length,r;n<s;n++)(r||!(n in e))&&(r||(r=Array.prototype.slice.call(e,0,n)),r[n]=e[n]);return i.concat(r||Array.prototype.slice.call(e))}function Xs(i){return this instanceof Xs?(this.v=i,this):new Xs(i)}function Wu(i,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t.apply(i,e||[]),s,r=[];return s=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",o),s[Symbol.asyncIterator]=function(){return this},s;function o(m){return function(g){return Promise.resolve(g).then(m,c)}}function a(m,g){n[m]&&(s[m]=function(y){return new Promise(function(x,_){r.push([m,y,x,_])>1||u(m,y)})},g&&(s[m]=g(s[m])))}function u(m,g){try{h(n[m](g))}catch(y){f(r[0][3],y)}}function h(m){m.value instanceof Xs?Promise.resolve(m.value.v).then(p,c):f(r[0][2],m)}function p(m){u("next",m)}function c(m){u("throw",m)}function f(m,g){m(g),r.shift(),r.length&&u(r[0][0],r[0][1])}}function $u(i){var e,t;return e={},n("next"),n("throw",function(s){throw s}),n("return"),e[Symbol.iterator]=function(){return this},e;function n(s,r){e[s]=i[s]?function(o){return(t=!t)?{value:Xs(i[s](o)),done:!1}:r?r(o):o}:r}}function Xu(i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=i[Symbol.asyncIterator],t;return e?e.call(i):(i=typeof Oo=="function"?Oo(i):i[Symbol.iterator](),t={},n("next"),n("throw"),n("return"),t[Symbol.asyncIterator]=function(){return this},t);function n(r){t[r]=i[r]&&function(o){return new Promise(function(a,u){o=i[r](o),s(a,u,o.done,o.value)})}}function s(r,o,a,u){Promise.resolve(u).then(function(h){r({value:h,done:a})},o)}}function ju(i,e){return Object.defineProperty?Object.defineProperty(i,"raw",{value:e}):i.raw=e,i}var ud=Object.create?(function(i,e){Object.defineProperty(i,"default",{enumerable:!0,value:e})}):function(i,e){i.default=e},il=function(i){return il=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},il(i)};function qu(i){if(i&&i.__esModule)return i;var e={};if(i!=null)for(var t=il(i),n=0;n<t.length;n++)t[n]!=="default"&&$o(e,i,t[n]);return ud(e,i),e}function Yu(i){return i&&i.__esModule?i:{default:i}}function Ku(i,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?i!==e||!n:!e.has(i))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(i):n?n.value:e.get(i)}function Zu(i,e,t,n,s){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?i!==e||!s:!e.has(i))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?s.call(i,t):s?s.value=t:e.set(i,t),t}function Ju(i,e){if(e===null||typeof e!="object"&&typeof e!="function")throw new TypeError("Cannot use 'in' operator on non-object");return typeof i=="function"?e===i:i.has(e)}function Qu(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,s;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(s=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");s&&(n=function(){try{s.call(this)}catch(r){return Promise.reject(r)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e}var fd=typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n};function ef(i){function e(r){i.error=i.hasError?new fd(r,i.error,"An error was suppressed during disposal."):r,i.hasError=!0}var t,n=0;function s(){for(;t=i.stack.pop();)try{if(!t.async&&n===1)return n=0,i.stack.push(t),Promise.resolve().then(s);if(t.dispose){var r=t.dispose.call(t.value);if(t.async)return n|=2,Promise.resolve(r).then(s,function(o){return e(o),s()})}else n|=1}catch(o){e(o)}if(n===1)return i.hasError?Promise.reject(i.error):Promise.resolve();if(i.hasError)throw i.error}return s()}function tf(i,e,t,n){if(typeof i=="string"&&/^\.\.?\//.test(i)){if(t)for(var s in t){var r=i.slice(-s.length);if(r===s||n&&r.toLowerCase()===s.toLowerCase()){var o=t[s];return o===s?i:i.slice(0,-s.length)+o}}return i.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i,function(a,u,h,p,c){return u?e?".jsx":".js":h&&(!p||!c)?a:h+p+"."+c.toLowerCase()+"js"})}return i}const dd={__extends:Cu,__assign:Lo,__rest:Pu,__decorate:Iu,__param:Du,__esDecorate:Lu,__runInitializers:Ou,__propKey:Uu,__setFunctionName:Nu,__metadata:Fu,__awaiter:Bu,__generator:ku,__createBinding:$o,__exportStar:zu,__values:Oo,__read:ec,__spread:Hu,__spreadArrays:Vu,__spreadArray:Gu,__await:Xs,__asyncGenerator:Wu,__asyncDelegator:$u,__asyncValues:Xu,__makeTemplateObject:ju,__importStar:qu,__importDefault:Yu,__classPrivateFieldGet:Ku,__classPrivateFieldSet:Zu,__classPrivateFieldIn:Ju,__addDisposableResource:Qu,__disposeResources:ef,__rewriteRelativeImportExtension:tf},pd=Object.freeze(Object.defineProperty({__proto__:null,__addDisposableResource:Qu,get __assign(){return Lo},__asyncDelegator:$u,__asyncGenerator:Wu,__asyncValues:Xu,__await:Xs,__awaiter:Bu,__classPrivateFieldGet:Ku,__classPrivateFieldIn:Ju,__classPrivateFieldSet:Zu,__createBinding:$o,__decorate:Iu,__disposeResources:ef,__esDecorate:Lu,__exportStar:zu,__extends:Cu,__generator:ku,__importDefault:Yu,__importStar:qu,__makeTemplateObject:ju,__metadata:Fu,__param:Du,__propKey:Uu,__read:ec,__rest:Pu,__rewriteRelativeImportExtension:tf,__runInitializers:Ou,__setFunctionName:Nu,__spread:Hu,__spreadArray:Gu,__spreadArrays:Vu,__values:Oo,default:dd},Symbol.toStringTag,{value:"Module"})),Xo=Ql(pd);var ra={},Oc;function jo(){return Oc||(Oc=1,(function(i){i.CloseCode=void 0,(function(n){n[n.CONSENTED=4e3]="CONSENTED",n[n.DEVMODE_RESTART=4010]="DEVMODE_RESTART"})(i.CloseCode||(i.CloseCode={}));class e extends Error{constructor(s,r){super(r),this.name="ServerError",this.code=s}}class t extends Error{constructor(s){super(s),this.name="AbortError"}}i.AbortError=t,i.ServerError=e})(ra)),ra}var oa={},aa={},la={},_r={exports:{}},md=_r.exports,Uc;function tc(){return Uc||(Uc=1,(function(i,e){(function(t,n){n(e)})(md,(function(t){t.OPERATION=void 0,(function(M){M[M.ADD=128]="ADD",M[M.REPLACE=0]="REPLACE",M[M.DELETE=64]="DELETE",M[M.DELETE_AND_MOVE=96]="DELETE_AND_MOVE",M[M.MOVE_AND_ADD=160]="MOVE_AND_ADD",M[M.DELETE_AND_ADD=192]="DELETE_AND_ADD",M[M.CLEAR=10]="CLEAR",M[M.REVERSE=15]="REVERSE",M[M.MOVE=32]="MOVE",M[M.DELETE_BY_REFID=33]="DELETE_BY_REFID",M[M.ADD_BY_REFID=129]="ADD_BY_REFID"})(t.OPERATION||(t.OPERATION={})),Symbol.metadata??(Symbol.metadata=Symbol.for("Symbol.metadata"));const r="~track",o="~encoder",a="~decoder",u="~filter",h="~getByIndex",p="~deleteByIndex",c="~changes",f="~childType",m="~onEncodeEnd",g="~onDecodeEnd",y="~descriptors",x="~__numFields",_="~__refTypeFieldIndexes",T="~__viewFieldIndexes",C="$__fieldIndexesByViewTag";let E;try{E=new TextEncoder}catch{}const L=new ArrayBuffer(8),I=new Int32Array(L),O=new Float32Array(L),F=new Float64Array(L),w=new BigInt64Array(L),k=typeof Buffer<"u"&&Buffer.byteLength?Buffer.byteLength:function(M,l){for(var d=0,v=0,S=0,D=M.length;S<D;S++)d=M.charCodeAt(S),d<128?v+=1:d<2048?v+=2:d<55296||d>=57344?v+=3:(S++,v+=4);return v};function Z(M,l,d){for(var v=0,S=0,D=l.length;S<D;S++)v=l.charCodeAt(S),v<128?M[d.offset++]=v:v<2048?(M[d.offset]=192|v>>6,M[d.offset+1]=128|v&63,d.offset+=2):v<55296||v>=57344?(M[d.offset]=224|v>>12,M[d.offset+1]=128|v>>6&63,M[d.offset+2]=128|v&63,d.offset+=3):(S++,v=65536+((v&1023)<<10|l.charCodeAt(S)&1023),M[d.offset]=240|v>>18,M[d.offset+1]=128|v>>12&63,M[d.offset+2]=128|v>>6&63,M[d.offset+3]=128|v&63,d.offset+=4)}function P(M,l,d){M[d.offset++]=l&255}function H(M,l,d){M[d.offset++]=l&255}function z(M,l,d){M[d.offset++]=l&255,M[d.offset++]=l>>8&255}function B(M,l,d){M[d.offset++]=l&255,M[d.offset++]=l>>8&255}function W(M,l,d){M[d.offset++]=l&255,M[d.offset++]=l>>8&255,M[d.offset++]=l>>16&255,M[d.offset++]=l>>24&255}function X(M,l,d){const v=l>>24,S=l>>16,D=l>>8,G=l;M[d.offset++]=G&255,M[d.offset++]=D&255,M[d.offset++]=S&255,M[d.offset++]=v&255}function fe(M,l,d){const v=Math.floor(l/Math.pow(2,32)),S=l>>>0;X(M,S,d),X(M,v,d)}function de(M,l,d){const v=l/Math.pow(2,32)>>0,S=l>>>0;X(M,S,d),X(M,v,d)}function Me(M,l,d){w[0]=BigInt.asIntN(64,l),W(M,I[0],d),W(M,I[1],d)}function Fe(M,l,d){w[0]=BigInt.asIntN(64,l),W(M,I[0],d),W(M,I[1],d)}function ot(M,l,d){O[0]=l,W(M,I[0],d)}function ct(M,l,d){F[0]=l,W(M,I[0],d),W(M,I[1],d)}function at(M,l,d){M[d.offset++]=l?1:0}function ue(M,l,d){l||(l="");let v=k(l,"utf8"),S=0;if(v<32)M[d.offset++]=v|160,S=1;else if(v<256)M[d.offset++]=217,M[d.offset++]=v%255,S=2;else if(v<65536)M[d.offset++]=218,B(M,v,d),S=3;else if(v<4294967296)M[d.offset++]=219,X(M,v,d),S=5;else throw new Error("String too long");return Z(M,l,d),S+v}function pe(M,l,d){if(isNaN(l))return pe(M,0,d);if(isFinite(l)){if(l!==(l|0))return Math.abs(l)<=34028235e31&&(O[0]=l,Math.abs(Math.abs(O[0])-Math.abs(l))<1e-4)?(M[d.offset++]=202,ot(M,l,d),5):(M[d.offset++]=203,ct(M,l,d),9)}else return pe(M,l>0?Number.MAX_SAFE_INTEGER:-Number.MAX_SAFE_INTEGER,d);return l>=0?l<128?(M[d.offset++]=l&255,1):l<256?(M[d.offset++]=204,M[d.offset++]=l&255,2):l<65536?(M[d.offset++]=205,B(M,l,d),3):l<4294967296?(M[d.offset++]=206,X(M,l,d),5):(M[d.offset++]=207,de(M,l,d),9):l>=-32?(M[d.offset++]=224|l+32,1):l>=-128?(M[d.offset++]=208,P(M,l,d),2):l>=-32768?(M[d.offset++]=209,z(M,l,d),3):l>=-2147483648?(M[d.offset++]=210,W(M,l,d),5):(M[d.offset++]=211,fe(M,l,d),9)}const we={int8:P,uint8:H,int16:z,uint16:B,int32:W,uint32:X,int64:fe,uint64:de,bigint64:Me,biguint64:Fe,float32:ot,float64:ct,boolean:at,string:ue,number:pe,utf8Write:Z,utf8Length:k},Ze=new ArrayBuffer(8),ke=new Int32Array(Ze),ft=new Float32Array(Ze),Zt=new Float64Array(Ze),N=new BigUint64Array(Ze),At=new BigInt64Array(Ze);function rt(M,l,d){d>M.length-l.offset&&(d=M.length-l.offset);for(var v="",S=0,D=l.offset,G=l.offset+d;D<G;D++){var Q=M[D];if((Q&128)===0){v+=String.fromCharCode(Q);continue}if((Q&224)===192){v+=String.fromCharCode((Q&31)<<6|M[++D]&63);continue}if((Q&240)===224){v+=String.fromCharCode((Q&15)<<12|(M[++D]&63)<<6|(M[++D]&63)<<0);continue}if((Q&248)===240){S=(Q&7)<<18|(M[++D]&63)<<12|(M[++D]&63)<<6|(M[++D]&63)<<0,S>=65536?(S-=65536,v+=String.fromCharCode((S>>>10)+55296,(S&1023)+56320)):v+=String.fromCharCode(S);continue}console.error("decode.utf8Read(): Invalid byte "+Q+" at offset "+D+". Skip to end of string: "+(l.offset+d));break}return l.offset+=d,v}function tt(M,l){return ze(M,l)<<24>>24}function ze(M,l){return M[l.offset++]}function Dt(M,l){return He(M,l)<<16>>16}function He(M,l){return M[l.offset++]|M[l.offset++]<<8}function Je(M,l){return M[l.offset++]|M[l.offset++]<<8|M[l.offset++]<<16|M[l.offset++]<<24}function Bt(M,l){return Je(M,l)>>>0}function kt(M,l){return ke[0]=Je(M,l),ft[0]}function U(M,l){return ke[0]=Je(M,l),ke[1]=Je(M,l),Zt[0]}function b(M,l){const d=Bt(M,l);return Je(M,l)*Math.pow(2,32)+d}function ee(M,l){const d=Bt(M,l);return Bt(M,l)*Math.pow(2,32)+d}function ce(M,l){return ke[0]=Je(M,l),ke[1]=Je(M,l),At[0]}function me(M,l){return ke[0]=Je(M,l),ke[1]=Je(M,l),N[0]}function re(M,l){return ze(M,l)>0}function qe(M,l){const d=M[l.offset++];let v;return d<192?v=d&31:d===217?v=ze(M,l):d===218?v=He(M,l):d===219&&(v=Bt(M,l)),rt(M,l,v)}function Ee(M,l){const d=M[l.offset++];if(d<128)return d;if(d===202)return kt(M,l);if(d===203)return U(M,l);if(d===204)return ze(M,l);if(d===205)return He(M,l);if(d===206)return Bt(M,l);if(d===207)return ee(M,l);if(d===208)return tt(M,l);if(d===209)return Dt(M,l);if(d===210)return Je(M,l);if(d===211)return b(M,l);if(d>223)return(255-d+1)*-1}function Xe(M,l){const d=M[l.offset];return d<192&&d>160||d===217||d===218||d===219}const Ne={utf8Read:rt,int8:tt,uint8:ze,int16:Dt,uint16:He,int32:Je,uint32:Bt,float32:kt,float64:U,int64:b,uint64:ee,bigint64:ce,biguint64:me,boolean:re,string:qe,number:Ee,stringCheck:Xe},ye={},Oe=new Map;function je(M,l){l.constructor&&(Oe.set(l.constructor,M),ye[M]=l),l.encode&&(we[M]=l.encode),l.decode&&(Ne[M]=l.decode)}function $e(M){return ye[M]}function Re(M){for(const l in M)je(l,M[l]);return l=>Ae(l)}const ii=class ii{static register(l){const d=Object.getPrototypeOf(l);if(d!==De){let v=ii.inheritedTypes.get(d);v||(v=new Set,ii.inheritedTypes.set(d,v)),v.add(l)}}static cache(l){let d=ii.cachedContexts.get(l);return d||(d=new ii(l),ii.cachedContexts.set(l,d)),d}constructor(l){this.types={},this.schemas=new Map,this.hasFilters=!1,this.parentFiltered={},l&&this.discoverTypes(l)}has(l){return this.schemas.has(l)}get(l){return this.types[l]}add(l,d=this.schemas.size){return this.schemas.has(l)?!1:(this.types[d]=l,l[Symbol.metadata]===void 0&&xe.initialize(l),this.schemas.set(l,d),!0)}getTypeId(l){return this.schemas.get(l)}discoverTypes(l,d,v,S){var Q,J;if(S&&this.registerFilteredByParent(l,d,v),!this.add(l))return;(Q=ii.inheritedTypes.get(l))==null||Q.forEach(se=>{this.discoverTypes(se,d,v,S)});let D=l;for(;(D=Object.getPrototypeOf(D))&&D!==De&&D!==Function.prototype;)this.discoverTypes(D);const G=l[J=Symbol.metadata]??(l[J]={});G[T]&&(this.hasFilters=!0);for(const se in G){const le=se,oe=G[le].type,he=G[le].tag!==void 0;if(typeof oe!="string")if(typeof oe=="function")this.discoverTypes(oe,l,le,S||he);else{const Le=Object.values(oe)[0];if(typeof Le=="string")continue;this.discoverTypes(Le,l,le,S||he)}}}registerFilteredByParent(l,d,v){let D=`${this.schemas.get(l)??this.schemas.size}`;d&&(D+=`-${this.schemas.get(d)}`),D+=`-${v}`,this.parentFiltered[D]=!0}debug(){let l="";for(const d in this.parentFiltered){const v=d.split("-").map(Number),S=v.pop();l+=`
		`,l+=`${d}: ${v.reverse().map((D,G)=>{const Q=this.types[D],J=Q[Symbol.metadata];let se=Q.name;return G===0&&(se+=`[${J[S].name}]`),`${se}`}).join(" -> ")}`}return`TypeContext ->
	Schema types: ${this.schemas.size}
	hasFilters: ${this.hasFilters}
	parentFiltered:${l}`}};ii.inheritedTypes=new Map,ii.cachedContexts=new Map;let Qe=ii;function V(M){if(Array.isArray(M))return{array:V(M[0])};if(typeof M.type<"u")return M.type;if(Se(M))return Object.keys(M).every(l=>typeof M[l]=="string")?"string":"number";if(typeof M=="object"&&M!==null){const l=Object.keys(M).find(d=>ye[d]!==void 0);if(l)return M[l]=V(M[l]),M}return M}function Se(M){if(typeof M=="function"&&M[Symbol.metadata])return!1;const l=Object.keys(M),d=l.filter(v=>/\d+/.test(v));return!!(d.length>0&&d.length===l.length/2&&M[M[d[0]]]==d[0]||l.length>0&&l.every(v=>typeof M[v]=="string"&&M[v]===v))}const xe={addField(M,l,d,v,S){if(l>64)throw new Error(`Can't define field '${d}'.
Schema instances may only have up to 64 fields.`);M[l]=Object.assign(M[l]||{},{type:V(v),index:l,name:d}),Object.defineProperty(M,y,{value:M[y]||{},enumerable:!1,configurable:!0}),S?(M[y][d]=S,M[y][`_${d}`]={value:void 0,writable:!0,enumerable:!1,configurable:!0}):M[y][d]={value:void 0,writable:!0,enumerable:!0,configurable:!0},Object.defineProperty(M,x,{value:l,enumerable:!1,configurable:!0}),Object.defineProperty(M,d,{value:l,enumerable:!1,configurable:!0}),typeof M[l].type!="string"&&(M[_]===void 0&&Object.defineProperty(M,_,{value:[],enumerable:!1,configurable:!0}),M[_].push(l))},setTag(M,l,d){const v=M[l],S=M[v];S.tag=d,M[T]||(Object.defineProperty(M,T,{value:[],enumerable:!1,configurable:!0}),Object.defineProperty(M,C,{value:{},enumerable:!1,configurable:!0})),M[T].push(v),M[C][d]||(M[C][d]=[]),M[C][d].push(v)},setFields(M,l){const d=M.prototype.constructor;Qe.register(d);const v=Object.getPrototypeOf(d),S=v&&v[Symbol.metadata],D=xe.initialize(d);d[r]||(d[r]=De[r]),d[o]||(d[o]=De[o]),d[a]||(d[a]=De[a]),d.prototype.toJSON||(d.prototype.toJSON=De.prototype.toJSON);let G=D[x]??(S&&S[x])??-1;G++;for(const Q in l){const J=V(l[Q]),se=typeof Object.keys(J)[0]=="string"&&$e(Object.keys(J)[0]),le=se?Object.values(J)[0]:J;xe.addField(D,G,Q,J,et(`_${Q}`,G,le,se)),G++}return M},isDeprecated(M,l){return M[l].deprecated===!0},init(M){const l={};M[Symbol.metadata]=l,Object.defineProperty(l,x,{value:0,enumerable:!1,configurable:!0})},initialize(M){const l=Object.getPrototypeOf(M),d=l[Symbol.metadata];let v=M[Symbol.metadata]??Object.create(null);return l!==De&&v===d&&(v=Object.create(null),d&&(Object.setPrototypeOf(v,d),Object.defineProperty(v,x,{value:d[x],enumerable:!1,configurable:!0,writable:!0}),d[T]!==void 0&&(Object.defineProperty(v,T,{value:[...d[T]],enumerable:!1,configurable:!0,writable:!0}),Object.defineProperty(v,C,{value:{...d[C]},enumerable:!1,configurable:!0,writable:!0})),d[_]!==void 0&&Object.defineProperty(v,_,{value:[...d[_]],enumerable:!1,configurable:!0,writable:!0}),Object.defineProperty(v,y,{value:{...d[y]},enumerable:!1,configurable:!0,writable:!0}))),Object.defineProperty(M,Symbol.metadata,{value:v,writable:!1,configurable:!0}),v},isValidInstance(M){return M.constructor[Symbol.metadata]&&Object.prototype.hasOwnProperty.call(M.constructor[Symbol.metadata],x)},getFields(M){const l=M[Symbol.metadata],d={};for(let v=0;v<=l[x];v++)d[l[v].name]=l[v].type;return d},hasViewTagAtIndex(M,l){var d;return(d=M==null?void 0:M[T])==null?void 0:d.includes(l)}};function Ue(M){return{indexes:{},operations:[],queueRootNode:M}}function ve(){return{next:void 0,tail:void 0}}function ae(M,l){const d=M.indexes[l];d===void 0?M.indexes[l]=M.operations.push(l)-1:M.operations[d]=l}function We(M,l){var v;let d=M.indexes[l];d===void 0&&(d=Object.values(M.indexes).at(-1),l=(v=Object.entries(M.indexes).find(([S,D])=>D===d))==null?void 0:v[0]),M.operations[d]=void 0,delete M.indexes[l]}class nt{constructor(l){var d;this.isFiltered=!1,this.indexedOperations={},this.changes={indexes:{},operations:[]},this.allChanges={indexes:{},operations:[]},this.isNew=!0,this.ref=l,this.metadata=l.constructor[Symbol.metadata],(d=this.metadata)!=null&&d[T]&&(this.allFilteredChanges={indexes:{},operations:[]},this.filteredChanges={indexes:{},operations:[]})}setRoot(l){this.root=l;const d=this.root.add(this);this.checkIsFiltered(this.parent,this.parentIndex,d),d&&this.forEachChild((v,S)=>{v.root!==l?v.setRoot(l):l.add(v)})}setParent(l,d,v){if(this.addParent(l,v),!d)return;const S=d.add(this);d!==this.root&&(this.root=d,this.checkIsFiltered(l,v,S)),S&&this.forEachChild((D,G)=>{if(D.root===d){d.add(D),d.moveNextToParent(D);return}D.setParent(this.ref,d,G)})}forEachChild(l){var d,v;if(this.ref[f]){if(typeof this.ref[f]!="string")for(const[S,D]of this.ref.entries())D&&l(D[c],((d=this.indexes)==null?void 0:d[S])??S)}else for(const S of((v=this.metadata)==null?void 0:v[_])??[]){const D=this.metadata[S],G=this.ref[D.name];G&&l(G[c],S)}}operation(l){var d,v;this.filteredChanges!==void 0?(this.filteredChanges.operations.push(-l),(d=this.root)==null||d.enqueueChangeTree(this,"filteredChanges")):(this.changes.operations.push(-l),(v=this.root)==null||v.enqueueChangeTree(this,"changes"))}change(l,d=t.OPERATION.ADD){var G,Q,J;const v=this.isFiltered||((Q=(G=this.metadata)==null?void 0:G[l])==null?void 0:Q.tag)!==void 0,S=v?this.filteredChanges:this.changes,D=this.indexedOperations[l];if(!D||D===t.OPERATION.DELETE){const se=D&&D===t.OPERATION.DELETE?t.OPERATION.DELETE_AND_ADD:d;this.indexedOperations[l]=se}ae(S,l),v?(ae(this.allFilteredChanges,l),this.root&&(this.root.enqueueChangeTree(this,"filteredChanges"),this.root.enqueueChangeTree(this,"allFilteredChanges"))):(ae(this.allChanges,l),(J=this.root)==null||J.enqueueChangeTree(this,"changes"))}shiftChangeIndexes(l){const d=this.isFiltered?this.filteredChanges:this.changes,v={},S={};for(const D in this.indexedOperations)v[Number(D)+l]=this.indexedOperations[D],S[Number(D)+l]=d.indexes[D];this.indexedOperations=v,d.indexes=S,d.operations=d.operations.map(D=>D+l)}shiftAllChangeIndexes(l,d=0){this.filteredChanges!==void 0?(this._shiftAllChangeIndexes(l,d,this.allFilteredChanges),this._shiftAllChangeIndexes(l,d,this.allChanges)):this._shiftAllChangeIndexes(l,d,this.allChanges)}_shiftAllChangeIndexes(l,d=0,v){const S={};let D=0;for(const G in v.indexes)S[D++]=v.indexes[G];v.indexes=S;for(let G=0;G<v.operations.length;G++){const Q=v.operations[G];Q>d&&(v.operations[G]=Q+l)}}indexedOperation(l,d,v=l){var S,D;this.indexedOperations[l]=d,this.filteredChanges!==void 0?(ae(this.allFilteredChanges,v),ae(this.filteredChanges,l),(S=this.root)==null||S.enqueueChangeTree(this,"filteredChanges")):(ae(this.allChanges,v),ae(this.changes,l),(D=this.root)==null||D.enqueueChangeTree(this,"changes"))}getType(l){return this.ref[f]||this.metadata[l].type}getChange(l){return this.indexedOperations[l]}getValue(l,d=!1){return this.ref[h](l,d)}delete(l,d,v=l){var G,Q,J;if(l===void 0){try{throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${l}'`)}catch(se){console.warn(se)}return}const S=this.filteredChanges!==void 0?this.filteredChanges:this.changes;this.indexedOperations[l]=d??t.OPERATION.DELETE,ae(S,l),We(this.allChanges,v);const D=this.getValue(l);return D&&D[c]&&((G=this.root)==null||G.remove(D[c])),this.filteredChanges!==void 0?(We(this.allFilteredChanges,v),(Q=this.root)==null||Q.enqueueChangeTree(this,"filteredChanges")):(J=this.root)==null||J.enqueueChangeTree(this,"changes"),D}endEncode(l){var d,v;this.indexedOperations={},this[l]=Ue(),(v=(d=this.ref)[m])==null||v.call(d),this.isNew=!1}discard(l=!1){var d,v;(v=(d=this.ref)[m])==null||v.call(d),this.indexedOperations={},this.changes=Ue(this.changes.queueRootNode),this.filteredChanges!==void 0&&(this.filteredChanges=Ue(this.filteredChanges.queueRootNode)),l&&(this.allChanges=Ue(this.allChanges.queueRootNode),this.allFilteredChanges!==void 0&&(this.allFilteredChanges=Ue(this.allFilteredChanges.queueRootNode)))}discardAll(){const l=Object.keys(this.indexedOperations);for(let d=0,v=l.length;d<v;d++){const S=this.getValue(Number(l[d]));S&&S[c]&&S[c].discardAll()}this.discard()}get changed(){return Object.entries(this.indexedOperations).length>0}checkIsFiltered(l,d,v){var S,D,G,Q;this.root.types.hasFilters&&(this._checkFilteredByParent(l,d),this.filteredChanges!==void 0&&((S=this.root)==null||S.enqueueChangeTree(this,"filteredChanges"),v&&((D=this.root)==null||D.enqueueChangeTree(this,"allFilteredChanges")))),this.isFiltered||((G=this.root)==null||G.enqueueChangeTree(this,"changes"),v&&((Q=this.root)==null||Q.enqueueChangeTree(this,"allChanges")))}_checkFilteredByParent(l,d){if(!l)return;const v=xe.isValidInstance(this.ref)?this.ref.constructor:this.ref[f];let S,D=!xe.isValidInstance(l);D?(S=l[c],l=S.parent,d=S.parentIndex):S=l[c];const G=l.constructor;let Q=`${this.root.types.getTypeId(v)}`;G&&(Q+=`-${this.root.types.schemas.get(G)}`),Q+=`-${d}`;const J=xe.hasViewTagAtIndex(G==null?void 0:G[Symbol.metadata],d);this.isFiltered=l[c].isFiltered||this.root.types.parentFiltered[Q]||J,this.isFiltered&&(this.isVisibilitySharedWithParent=S.isFiltered&&typeof v!="string"&&!J&&D,this.filteredChanges||(this.filteredChanges=Ue(),this.allFilteredChanges=Ue()),this.changes.operations.length>0&&(this.changes.operations.forEach(se=>ae(this.filteredChanges,se)),this.allChanges.operations.forEach(se=>ae(this.allFilteredChanges,se)),this.changes=Ue(),this.allChanges=Ue()))}get parent(){var l;return(l=this.parentChain)==null?void 0:l.ref}get parentIndex(){var l;return(l=this.parentChain)==null?void 0:l.index}addParent(l,d){if(this.hasParent((v,S)=>v[c]===l[c])){this.parentChain.index=d;return}this.parentChain={ref:l,index:d,next:this.parentChain}}removeParent(l=this.parent){let d=this.parentChain,v=null;for(;d;){if(d.ref[c]===l[c])return v?v.next=d.next:this.parentChain=d.next,!0;v=d,d=d.next}return this.parentChain===void 0}findParent(l){let d=this.parentChain;for(;d;){if(l(d.ref,d.index))return d;d=d.next}}hasParent(l){return this.findParent(l)!==void 0}getAllParents(){const l=[];let d=this.parentChain;for(;d;)l.push({ref:d.ref,index:d.index}),d=d.next;return l}}function bt(M,l,d,v,S,D){var G;typeof d=="string"?(G=we[d])==null||G.call(we,l,v,D):d[Symbol.metadata]!==void 0?(we.number(l,v[c].refId,D),(S&t.OPERATION.ADD)===t.OPERATION.ADD&&M.tryEncodeTypeId(l,d,v.constructor,D)):we.number(l,v[c].refId,D)}const vt=function(M,l,d,v,S,D,G,Q,J){if(l[D.offset++]=(v|S)&255,S===t.OPERATION.DELETE)return;const se=d.ref,le=J[v];bt(M,l,J[v].type,se[le.name],S,D)},An=function(M,l,d,v,S,D){if(l[D.offset++]=S&255,we.number(l,v,D),S===t.OPERATION.DELETE)return;const G=d.ref;if((S&t.OPERATION.ADD)===t.OPERATION.ADD&&typeof G.set=="function"){const se=d.ref.$indexes.get(v);we.string(l,se,D)}const Q=G[f],J=G[h](v);bt(M,l,Q,J,S,D)},Pn=function(M,l,d,v,S,D,G,Q){const J=d.ref,se=Q&&d.isFiltered&&typeof d.getType(v)!="string";let le;if(se){const Le=J.tmpItems[v];if(!Le)return;le=Le[c].refId,S===t.OPERATION.DELETE?S=t.OPERATION.DELETE_BY_REFID:S===t.OPERATION.ADD&&(S=t.OPERATION.ADD_BY_REFID)}else le=v;if(l[D.offset++]=S&255,we.number(l,le,D),S===t.OPERATION.DELETE||S===t.OPERATION.DELETE_BY_REFID)return;const oe=d.getType(v),he=d.getValue(v,G);bt(M,l,oe,he,S,D)},nr=-1;function $n(M,l,d,v,S,D,G,Q){const J=M.root,se=d[h](v);let le;if((l&t.OPERATION.DELETE)===t.OPERATION.DELETE){const oe=J.refIds.get(se);oe!==void 0&&J.removeRef(oe),l!==t.OPERATION.DELETE_AND_ADD&&d[p](v),le=void 0}if(l!==t.OPERATION.DELETE)if(De.is(S)){const oe=Ne.number(D,G);if(le=J.refs.get(oe),(l&t.OPERATION.ADD)===t.OPERATION.ADD){const he=M.getInstanceType(D,G,S);le||(le=M.createInstanceOfType(he)),J.addRef(oe,le,le!==se||l===t.OPERATION.DELETE_AND_ADD&&le===se)}}else if(typeof S=="string")le=Ne[S](D,G);else{const oe=$e(Object.keys(S)[0]),he=Ne.number(D,G),Le=J.refs.has(he)?se||J.refs.get(he):new oe.constructor;if(le=Le.clone(!0),le[f]=Object.values(S)[0],se){let Be=J.refIds.get(se);if(Be!==void 0&&he!==Be){const Te=se.entries();let _e;for(;(_e=Te.next())&&!_e.done;){const[Ge,wt]=_e.value;typeof wt=="object"&&(Be=J.refIds.get(wt),J.removeRef(Be)),Q.push({ref:se,refId:Be,op:t.OPERATION.DELETE,field:Ge,value:void 0,previousValue:wt})}}}J.addRef(he,le,Le!==se||l===t.OPERATION.DELETE_AND_ADD&&Le===se)}return{value:le,previousValue:se}}const gs=function(M,l,d,v,S){const D=l[d.offset++],G=v.constructor[Symbol.metadata],Q=D>>6<<6,J=D%(Q||255),se=G[J];if(se===void 0)return console.warn("@colyseus/schema: field not defined at",{index:J,ref:v.constructor.name,metadata:G}),nr;const{value:le,previousValue:oe}=$n(M,Q,v,J,se.type,l,d,S);le!=null&&(v[se.name]=le),oe!==le&&S.push({ref:v,refId:M.currentRefId,op:Q,field:se.name,value:le,previousValue:oe})},Yi=function(M,l,d,v,S){const D=l[d.offset++];if(D===t.OPERATION.CLEAR){M.removeChildRefs(v,S),v.clear();return}const G=Ne.number(l,d),Q=v[f];let J;(D&t.OPERATION.ADD)===t.OPERATION.ADD?typeof v.set=="function"?(J=Ne.string(l,d),v.setIndex(G,J)):J=G:J=v.getIndex(G);const{value:se,previousValue:le}=$n(M,D,v,G,Q,l,d,S);if(se!=null){if(typeof v.set=="function")v.$items.set(J,se);else if(typeof v.$setAt=="function")v.$setAt(G,se,D);else if(typeof v.add=="function"){const oe=v.add(se);typeof oe=="number"&&v.setIndex(oe,oe)}}le!==se&&S.push({ref:v,refId:M.currentRefId,op:D,field:"",dynamicIndex:J,value:se,previousValue:le})},Fr=function(M,l,d,v,S){let D=l[d.offset++],G;if(D===t.OPERATION.CLEAR){M.removeChildRefs(v,S),v.clear();return}else if(D===t.OPERATION.REVERSE){v.reverse();return}else if(D===t.OPERATION.DELETE_BY_REFID){const oe=Ne.number(l,d),he=M.root.refs.get(oe);G=v.findIndex(Le=>Le===he),v[p](G),S.push({ref:v,refId:M.currentRefId,op:t.OPERATION.DELETE,field:"",dynamicIndex:G,value:void 0,previousValue:he});return}else if(D===t.OPERATION.ADD_BY_REFID){const oe=Ne.number(l,d),he=M.root.refs.get(oe);he&&(G=v.findIndex(Le=>Le===he)),(G===-1||G===void 0)&&(G=v.length)}else G=Ne.number(l,d);const Q=v[f];let J=G;const{value:se,previousValue:le}=$n(M,D,v,G,Q,l,d,S);se!=null&&se!==le&&v.$setAt(G,se,D),le!==se&&S.push({ref:v,refId:M.currentRefId,op:D,field:"",dynamicIndex:J,value:se,previousValue:le})};class Ki extends Error{}function Br(M,l,d,v){let S,D=!1;switch(l){case"number":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":case"int64":case"uint64":case"float32":case"float64":S="number",isNaN(M)&&console.log(`trying to encode "NaN" in ${d.constructor.name}#${v}`);break;case"bigint64":case"biguint64":S="bigint";break;case"string":S="string",D=!0;break;case"boolean":return;default:return}if(typeof M!==S&&(!D||D&&M!==null)){let G=`'${JSON.stringify(M)}'${M&&M.constructor&&` (${M.constructor.name})`||""}`;throw new Ki(`a '${S}' was expected, but ${G} was provided in ${d.constructor.name}#${v}`)}}function di(M,l,d,v){if(!(M instanceof l))throw new Ki(`a '${l.name}' was expected, but '${M&&M.constructor.name}' was provided in ${d.constructor.name}#${v}`)}var ir,sr;const ia=(M,l)=>{const d=M.toString(),v=l.toString();return d<v?-1:d>v?1:0},jn=class jn{static[(ir=o,sr=a,u)](l,d,v){var S;return!v||typeof l[f]=="string"||v.isChangeTreeVisible((S=l.tmpItems[d])==null?void 0:S[c])}static is(l){return Array.isArray(l)||l.array!==void 0}static from(l){return new jn(...Array.from(l))}constructor(...l){this.items=[],this.tmpItems=[],this.deletedIndexes={},this.isMovingItems=!1,Object.defineProperty(this,f,{value:void 0,enumerable:!1,writable:!0,configurable:!0});const d=new Proxy(this,{get:(v,S)=>typeof S!="symbol"&&!isNaN(S)?this.items[S]:Reflect.get(v,S),set:(v,S,D)=>{var G;if(typeof S!="symbol"&&!isNaN(S)){if(D==null)v.$deleteAt(S);else{if(D[c]){di(D,v[f],v,S);const Q=v.items[S];v.isMovingItems?(Q!==void 0?D[c].isNew?v[c].indexedOperation(Number(S),t.OPERATION.MOVE_AND_ADD):(v[c].getChange(Number(S))&t.OPERATION.DELETE)===t.OPERATION.DELETE?v[c].indexedOperation(Number(S),t.OPERATION.DELETE_AND_MOVE):v[c].indexedOperation(Number(S),t.OPERATION.MOVE):D[c].isNew&&v[c].indexedOperation(Number(S),t.OPERATION.ADD),D[c].setParent(this,v[c].root,S)):v.$changeAt(Number(S),D),Q!==void 0&&((G=Q[c].root)==null||G.remove(Q[c]))}else v.$changeAt(Number(S),D);v.items[S]=D,v.tmpItems[S]=D}return!0}else return Reflect.set(v,S,D)},deleteProperty:(v,S)=>(typeof S=="number"?v.$deleteAt(S):delete v[S],!0),has:(v,S)=>typeof S!="symbol"&&!isNaN(Number(S))?Reflect.has(this.items,S):Reflect.has(v,S)});return Object.defineProperty(this,c,{value:new nt(d),enumerable:!1,writable:!0}),l.length>0&&this.push(...l),d}set length(l){l===0?this.clear():l<this.items.length?this.splice(l,this.length-l):console.warn("ArraySchema: can't set .length to a higher value than its length.")}get length(){return this.items.length}push(...l){var S;let d=this.tmpItems.length;const v=this[c];for(let D=0,G=l.length;D<G;D++,d++){const Q=l[D];if(Q==null)return;typeof Q=="object"&&this[f]&&di(Q,this[f],this,D),v.indexedOperation(d,t.OPERATION.ADD,this.items.length),this.items.push(Q),this.tmpItems.push(Q),(S=Q[c])==null||S.setParent(this,v.root,d)}return d}pop(){let l=-1;for(let d=this.tmpItems.length-1;d>=0;d--)if(this.deletedIndexes[d]!==!0){l=d;break}if(!(l<0))return this[c].delete(l,void 0,this.items.length-1),this.deletedIndexes[l]=!0,this.items.pop()}at(l){return l<0&&(l+=this.length),this.items[l]}$changeAt(l,d){var D;if(d==null){console.error("ArraySchema items cannot be null nor undefined; Use `deleteAt(index)` instead.");return}if(this.items[l]===d)return;const v=this.items[l]!==void 0?typeof d=="object"?t.OPERATION.DELETE_AND_ADD:t.OPERATION.REPLACE:t.OPERATION.ADD,S=this[c];S.change(l,v),(D=d[c])==null||D.setParent(this,S.root,l)}$deleteAt(l,d){this[c].delete(l,d)}$setAt(l,d,v){l===0&&v===t.OPERATION.ADD&&this.items[l]!==void 0?this.items.unshift(d):v===t.OPERATION.DELETE_AND_MOVE?(this.items.splice(l,1),this.items[l]=d):this.items[l]=d}clear(){if(this.items.length===0)return;const l=this[c];l.forEachChild((d,v)=>{var S;(S=l.root)==null||S.remove(d)}),l.discard(!0),l.operation(t.OPERATION.CLEAR),this.items.length=0,this.tmpItems.length=0}concat(...l){return new jn(...this.items.concat(...l))}join(l){return this.items.join(l)}reverse(){return this[c].operation(t.OPERATION.REVERSE),this.items.reverse(),this.tmpItems.reverse(),this}shift(){if(this.items.length===0)return;const l=this[c],d=this.tmpItems.findIndex(S=>S===this.items[0]),v=this.items.findIndex(S=>S===this.items[0]);return l.delete(d,t.OPERATION.DELETE,v),l.shiftAllChangeIndexes(-1,v),this.deletedIndexes[d]=!0,this.items.shift()}slice(l,d){const v=new jn;return v.push(...this.items.slice(l,d)),v}sort(l=ia){this.isMovingItems=!0;const d=this[c];return this.items.sort(l).forEach((S,D)=>d.change(D,t.OPERATION.REPLACE)),this.tmpItems.sort(l),this.isMovingItems=!1,this}splice(l,d,...v){var se,le,oe;const S=this[c],D=this.items.length,G=this.tmpItems.length,Q=v.length,J=[];for(let he=0;he<G;he++)this.deletedIndexes[he]!==!0&&J.push(he);if(D>l){d===void 0&&(d=D-l);for(let he=l;he<l+d;he++){const Le=J[he];S.delete(Le,t.OPERATION.DELETE),this.deletedIndexes[Le]=!0}}else d=0;if(Q>0){if(Q>d)throw console.error("Inserting more elements than deleting during ArraySchema#splice()"),new Error("ArraySchema#splice(): insertCount must be equal or lower than deleteCount.");for(let he=0;he<Q;he++){const Le=(J[l]??D)+he;S.indexedOperation(Le,this.deletedIndexes[Le]?t.OPERATION.DELETE_AND_ADD:t.OPERATION.ADD),(se=v[he][c])==null||se.setParent(this,S.root,Le)}}return d>Q&&S.shiftAllChangeIndexes(-(d-Q),J[l+Q]),S.filteredChanges!==void 0?(le=S.root)==null||le.enqueueChangeTree(S,"filteredChanges"):(oe=S.root)==null||oe.enqueueChangeTree(S,"changes"),this.items.splice(l,d,...v)}unshift(...l){const d=this[c];return d.shiftChangeIndexes(l.length),d.isFiltered?ae(d.filteredChanges,this.items.length):ae(d.allChanges,this.items.length),l.forEach((v,S)=>{d.change(S,t.OPERATION.ADD)}),this.tmpItems.unshift(...l),this.items.unshift(...l)}indexOf(l,d){return this.items.indexOf(l,d)}lastIndexOf(l,d=this.length-1){return this.items.lastIndexOf(l,d)}every(l,d){return this.items.every(l,d)}some(l,d){return this.items.some(l,d)}forEach(l,d){return this.items.forEach(l,d)}map(l,d){return this.items.map(l,d)}filter(l,d){return this.items.filter(l,d)}reduce(l,d){return this.items.reduce(l,d)}reduceRight(l,d){return this.items.reduceRight(l,d)}find(l,d){return this.items.find(l,d)}findIndex(l,d){return this.items.findIndex(l,d)}fill(l,d,v){throw new Error("ArraySchema#fill() not implemented")}copyWithin(l,d,v){throw new Error("ArraySchema#copyWithin() not implemented")}toString(){return this.items.toString()}toLocaleString(){return this.items.toLocaleString()}[Symbol.iterator](){return this.items[Symbol.iterator]()}static get[Symbol.species](){return jn}entries(){return this.items.entries()}keys(){return this.items.keys()}values(){return this.items.values()}includes(l,d){return this.items.includes(l,d)}flatMap(l,d){throw new Error("ArraySchema#flatMap() is not supported.")}flat(l){throw new Error("ArraySchema#flat() is not supported.")}findLast(){return this.items.findLast.apply(this.items,arguments)}findLastIndex(...l){return this.items.findLastIndex.apply(this.items,arguments)}with(l,d){const v=this.items.slice();return l<0&&(l+=this.length),v[l]=d,new jn(...v)}toReversed(){return this.items.slice().reverse()}toSorted(l){return this.items.slice().sort(l)}toSpliced(l,d,...v){return this.items.toSpliced.apply(copy,arguments)}shuffle(){return this.move(l=>{let d=this.items.length;for(;d!=0;){let v=Math.floor(Math.random()*d);d--,[this[d],this[v]]=[this[v],this[d]]}})}move(l){return this.isMovingItems=!0,l(this),this.isMovingItems=!1,this}[h](l,d=!1){return d?this.items[l]:this.deletedIndexes[l]?this.items[l]:this.tmpItems[l]||this.items[l]}[p](l){this.items[l]=void 0,this.tmpItems[l]=void 0}[m](){this.tmpItems=this.items.slice(),this.deletedIndexes={}}[g](){this.items=this.items.filter(l=>l!==void 0),this.tmpItems=this.items.slice()}toArray(){return this.items.slice(0)}toJSON(){return this.toArray().map(l=>typeof l.toJSON=="function"?l.toJSON():l)}clone(l){let d;return l?(d=new jn,d.push(...this.items)):d=new jn(...this.map(v=>v[c]?v.clone():v)),d}};jn[ir]=Pn,jn[sr]=Fr;let In=jn;je("array",{constructor:In});var kr,zr;const Ri=class Ri{static[(kr=o,zr=a,u)](l,d,v){return!v||typeof l[f]=="string"||v.isChangeTreeVisible((l[h](d)??l.deletedItems[d])[c])}static is(l){return l.map!==void 0}constructor(l){this.$items=new Map,this.$indexes=new Map,this.deletedItems={};const d=new nt(this);if(d.indexes={},Object.defineProperty(this,c,{value:d,enumerable:!1,writable:!0}),l)if(l instanceof Map||l instanceof Ri)l.forEach((v,S)=>this.set(S,v));else for(const v in l)this.set(v,l[v]);Object.defineProperty(this,f,{value:void 0,enumerable:!1,writable:!0,configurable:!0})}[Symbol.iterator](){return this.$items[Symbol.iterator]()}get[Symbol.toStringTag](){return this.$items[Symbol.toStringTag]}static get[Symbol.species](){return Ri}set(l,d){var Q;if(d==null)throw new Error(`MapSchema#set('${l}', ${d}): trying to set ${d} value on '${l}'.`);typeof d=="object"&&this[f]&&di(d,this[f],this,l),l=l.toString();const v=this[c],S=d[c]!==void 0;let D,G;if(typeof v.indexes[l]<"u"){D=v.indexes[l],G=t.OPERATION.REPLACE;const J=this.$items.get(l);if(J===d)return;S&&(G=t.OPERATION.DELETE_AND_ADD,J!==void 0&&((Q=J[c].root)==null||Q.remove(J[c]))),this.deletedItems[D]&&delete this.deletedItems[D]}else D=v.indexes[x]??0,G=t.OPERATION.ADD,this.$indexes.set(D,l),v.indexes[l]=D,v.indexes[x]=D+1;return this.$items.set(l,d),v.change(D,G),S&&d[c].setParent(this,v.root,D),this}get(l){return this.$items.get(l)}delete(l){if(!this.$items.has(l))return!1;const d=this[c].indexes[l];return this.deletedItems[d]=this[c].delete(d),this.$items.delete(l)}clear(){const l=this[c];l.discard(!0),l.indexes={},l.forEachChild((d,v)=>{var S;(S=l.root)==null||S.remove(d)}),this.$indexes.clear(),this.$items.clear(),l.operation(t.OPERATION.CLEAR)}has(l){return this.$items.has(l)}forEach(l){this.$items.forEach(l)}entries(){return this.$items.entries()}keys(){return this.$items.keys()}values(){return this.$items.values()}get size(){return this.$items.size}setIndex(l,d){this.$indexes.set(l,d)}getIndex(l){return this.$indexes.get(l)}[h](l){return this.$items.get(this.$indexes.get(l))}[p](l){const d=this.$indexes.get(l);this.$items.delete(d),this.$indexes.delete(l)}[m](){const l=this[c];for(const d in this.deletedItems){const v=parseInt(d),S=this.$indexes.get(v);delete l.indexes[S],this.$indexes.delete(v)}this.deletedItems={}}toJSON(){const l={};return this.forEach((d,v)=>{l[v]=typeof d.toJSON=="function"?d.toJSON():d}),l}clone(l){let d;return l?d=Object.assign(new Ri,this):(d=new Ri,this.forEach((v,S)=>{v[c]?d.set(S,v.clone()):d.set(S,v)})),d}};Ri[kr]=An,Ri[zr]=Yi;let Xn=Ri;je("map",{constructor:Xn});var Hr,R;const _s=class _s{static[(Hr=o,R=a,u)](l,d,v){return!v||typeof l[f]=="string"||v.isChangeTreeVisible((l[h](d)??l.deletedItems[d])[c])}static is(l){return l.collection!==void 0}constructor(l){this.$items=new Map,this.$indexes=new Map,this.deletedItems={},this.$refId=0,this[c]=new nt(this),this[c].indexes={},l&&l.forEach(d=>this.add(d)),Object.defineProperty(this,f,{value:void 0,enumerable:!1,writable:!0,configurable:!0})}add(l){const d=this.$refId++;return l[c]!==void 0&&l[c].setParent(this,this[c].root,d),this[c].indexes[d]=d,this.$indexes.set(d,d),this.$items.set(d,l),this[c].change(d),d}at(l){const d=Array.from(this.$items.keys())[l];return this.$items.get(d)}entries(){return this.$items.entries()}delete(l){const d=this.$items.entries();let v,S;for(;(S=d.next())&&!S.done;)if(l===S.value[1]){v=S.value[0];break}return v===void 0?!1:(this.deletedItems[v]=this[c].delete(v),this.$indexes.delete(v),this.$items.delete(v))}clear(){const l=this[c];l.discard(!0),l.indexes={},l.forEachChild((d,v)=>{var S;(S=l.root)==null||S.remove(d)}),this.$indexes.clear(),this.$items.clear(),l.operation(t.OPERATION.CLEAR)}has(l){return Array.from(this.$items.values()).some(d=>d===l)}forEach(l){this.$items.forEach((d,v,S)=>l(d,v,this))}values(){return this.$items.values()}get size(){return this.$items.size}[Symbol.iterator](){return this.$items.values()}setIndex(l,d){this.$indexes.set(l,d)}getIndex(l){return this.$indexes.get(l)}[h](l){return this.$items.get(this.$indexes.get(l))}[p](l){const d=this.$indexes.get(l);this.$items.delete(d),this.$indexes.delete(l)}[m](){this.deletedItems={}}toArray(){return Array.from(this.$items.values())}toJSON(){const l=[];return this.forEach((d,v)=>{l.push(typeof d.toJSON=="function"?d.toJSON():d)}),l}clone(l){let d;return l?d=Object.assign(new _s,this):(d=new _s,this.forEach(v=>{v[c]?d.add(v.clone()):d.add(v)})),d}};_s[Hr]=An,_s[R]=Yi;let q=_s;je("collection",{constructor:q});var ne,ie;const vs=class vs{static[(ne=o,ie=a,u)](l,d,v){return!v||typeof l[f]=="string"||v.visible.has((l[h](d)??l.deletedItems[d])[c])}static is(l){return l.set!==void 0}constructor(l){this.$items=new Map,this.$indexes=new Map,this.deletedItems={},this.$refId=0,this[c]=new nt(this),this[c].indexes={},l&&l.forEach(d=>this.add(d)),Object.defineProperty(this,f,{value:void 0,enumerable:!1,writable:!0,configurable:!0})}add(l){var S;if(this.has(l))return!1;const d=this.$refId++;l[c]!==void 0&&l[c].setParent(this,this[c].root,d);const v=((S=this[c].indexes[d])==null?void 0:S.op)??t.OPERATION.ADD;return this[c].indexes[d]=d,this.$indexes.set(d,d),this.$items.set(d,l),this[c].change(d,v),d}entries(){return this.$items.entries()}delete(l){const d=this.$items.entries();let v,S;for(;(S=d.next())&&!S.done;)if(l===S.value[1]){v=S.value[0];break}return v===void 0?!1:(this.deletedItems[v]=this[c].delete(v),this.$indexes.delete(v),this.$items.delete(v))}clear(){const l=this[c];l.discard(!0),l.indexes={},this.$indexes.clear(),this.$items.clear(),l.operation(t.OPERATION.CLEAR)}has(l){const d=this.$items.values();let v=!1,S;for(;(S=d.next())&&!S.done;)if(l===S.value){v=!0;break}return v}forEach(l){this.$items.forEach((d,v,S)=>l(d,v,this))}values(){return this.$items.values()}get size(){return this.$items.size}[Symbol.iterator](){return this.$items.values()}setIndex(l,d){this.$indexes.set(l,d)}getIndex(l){return this.$indexes.get(l)}[h](l){return this.$items.get(this.$indexes.get(l))}[p](l){const d=this.$indexes.get(l);this.$items.delete(d),this.$indexes.delete(l)}[m](){this.deletedItems={}}toArray(){return Array.from(this.$items.values())}toJSON(){const l=[];return this.forEach((d,v)=>{l.push(typeof d.toJSON=="function"?d.toJSON():d)}),l}clone(l){let d;return l?d=Object.assign(new vs,this):(d=new vs,this.forEach(v=>{v[c]?d.add(v.clone()):d.add(v)})),d}};vs[ne]=An,vs[ie]=Yi;let K=vs;je("set",{constructor:K});const ge=-1;function Ie(M){return Qe.register(M),M}function Ve(M=ge){return function(l,d){var Q;const v=l.constructor,D=Object.getPrototypeOf(v)[Symbol.metadata],G=v[Q=Symbol.metadata]??(v[Q]=Object.assign({},v[Symbol.metadata],D??Object.create(null)));xe.setTag(G,d,M)}}function Ae(M,l){return function(d,v){const S=d.constructor;if(!M)throw new Error(`${S.name}: @type() reference provided for "${v}" is undefined. Make sure you don't have any circular dependencies.`);M=V(M),Qe.register(S);const G=Object.getPrototypeOf(S)[Symbol.metadata],Q=xe.initialize(S);let J=Q[v];if(Q[J]!==void 0){if(Q[J].deprecated)return;if(Q[J].type!==void 0)try{throw new Error(`@colyseus/schema: Duplicate '${v}' definition on '${S.name}'.
Check @type() annotation`)}catch(se){const le=se.stack.split(`
`)[4].trim();throw new Error(`${se.message} ${le}`)}}else J=Q[x]??(G&&G[x])??-1,J++;if(l&&l.manual)xe.addField(Q,J,v,M,{enumerable:!0,configurable:!0,writable:!0});else{const se=typeof Object.keys(M)[0]=="string"&&$e(Object.keys(M)[0]),le=se?Object.values(M)[0]:M;xe.addField(Q,J,v,M,et(`_${v}`,J,le,se))}}}function et(M,l,d,v){return{get:function(){return this[M]},set:function(S){var G,Q;const D=this[M]??void 0;if(S!==D){if(S!=null){v?(v.constructor===In&&!(S instanceof In)&&(S=new In(...S)),v.constructor===Xn&&!(S instanceof Xn)&&(S=new Xn(S)),S[f]=d):typeof d!="string"?di(S,d,this,M.substring(1)):Br(S,d,this,M.substring(1));const J=this[c];D!==void 0&&D[c]?((G=J.root)==null||G.remove(D[c]),this.constructor[r](J,l,t.OPERATION.DELETE_AND_ADD)):this.constructor[r](J,l,t.OPERATION.ADD),(Q=S[c])==null||Q.setParent(this,J.root,l)}else D!==void 0&&this[c].delete(l);this[M]=S}},enumerable:!0,configurable:!0}}function it(M=!0){return function(l,d){var J;const v=l.constructor,D=Object.getPrototypeOf(v)[Symbol.metadata],G=v[J=Symbol.metadata]??(v[J]=Object.assign({},v[Symbol.metadata],D??Object.create(null))),Q=G[d];G[Q].deprecated=!0,M&&(G[y]??(G[y]={}),G[y][d]={get:function(){throw new Error(`${d} is deprecated.`)},set:function(se){},enumerable:!1,configurable:!0}),Object.defineProperty(G,Q,{value:G[Q],enumerable:!1,configurable:!0})}}function Ye(M,l,d){for(let v in l)Ae(l[v],d)(M.prototype,v);return M}function ut(M,l,d=De){const v={},S={},D={},G={};for(let le in M){const oe=M[le];typeof oe=="object"?(oe.view!==void 0&&(G[le]=typeof oe.view=="boolean"?ge:oe.view),v[le]=V(oe),Object.prototype.hasOwnProperty.call(oe,"default")?D[le]=oe.default:Array.isArray(oe)||oe.array!==void 0?D[le]=new In:oe.map!==void 0?D[le]=new Xn:oe.collection!==void 0?D[le]=new q:oe.set!==void 0?D[le]=new K:oe.type!==void 0&&De.is(oe.type)&&(!oe.type.prototype.initialize||oe.type.prototype.initialize.length===0)&&(D[le]=new oe.type)):typeof oe=="function"?De.is(oe)?((!oe.prototype.initialize||oe.prototype.initialize.length===0)&&(D[le]=new oe),v[le]=V(oe)):S[le]=oe:v[le]=V(oe)}const Q=()=>{const le={};for(const oe in D){const he=D[oe];he&&typeof he.clone=="function"?le[oe]=he.clone():le[oe]=he}return le},J=le=>{const oe=Object.keys(v),he={};for(const Le in le)oe.includes(Le)||(he[Le]=le[Le]);return he},se=xe.setFields(class extends d{constructor(...le){S.initialize&&typeof S.initialize=="function"?(super(Object.assign({},Q(),J(le[0]||{}))),new.target===se&&S.initialize.apply(this,le)):super(Object.assign({},Q(),le[0]||{}))}},v);se._getDefaultValues=Q,Object.assign(se.prototype,S);for(let le in G)Ve(G[le])(se.prototype,le);return l&&Object.defineProperty(se,"name",{value:l}),se.extends=(le,oe)=>ut(le,oe,se),se}function xt(M){return new Array(M).fill(0).map((l,d)=>d===M-1?"└─ ":"   ").join("")}function zt(M){const l=M[c].root,d={ops:{},refs:[]};let v=l.changes.next;for(;v;){const S=v.changeTree;if(S===void 0){v=v.next;continue}const D=S.indexedOperations;d.refs.push(`refId#${S.refId}`);for(const G in D){const Q=D[G],J=t.OPERATION[Q];d.ops[J]||(d.ops[J]=0),d.ops[t.OPERATION[Q]]++}v=v.next}return d}var Rt,Tt;const xs=class xs{static initialize(l){var d;Object.defineProperty(l,c,{value:new nt(l),enumerable:!1,writable:!0}),Object.defineProperties(l,((d=l.constructor[Symbol.metadata])==null?void 0:d[y])||{})}static is(l){return typeof l[Symbol.metadata]=="object"}static[(Rt=o,Tt=a,r)](l,d,v=t.OPERATION.ADD){l.change(d,v)}static[u](l,d,v){var G,Q;const D=(G=l.constructor[Symbol.metadata][d])==null?void 0:G.tag;if(v===void 0)return D===void 0;if(D===void 0)return!0;if(D===ge)return v.isChangeTreeVisible(l[c]);{const J=(Q=v.tags)==null?void 0:Q.get(l[c]);return J&&J.has(D)}}constructor(l){xs.initialize(this),l&&Object.assign(this,l)}assign(l){return Object.assign(this,l),this}setDirty(l,d){const v=this.constructor[Symbol.metadata];this[c].change(v[v[l]].index,d)}clone(){var v;const l=Object.create(this.constructor.prototype);xs.initialize(l);const d=this.constructor[Symbol.metadata];for(const S in d){const D=d[S].name;typeof this[D]=="object"&&typeof((v=this[D])==null?void 0:v.clone)=="function"?l[D]=this[D].clone():l[D]=this[D]}return l}toJSON(){const l={},d=this.constructor[Symbol.metadata];for(const v in d){const S=d[v],D=S.name;!S.deprecated&&this[D]!==null&&typeof this[D]<"u"&&(l[D]=typeof this[D].toJSON=="function"?this[D].toJSON():this[D])}return l}discardAllChanges(){this[c].discardAll()}[h](l){const d=this.constructor[Symbol.metadata];return this[d[l].name]}[p](l){const d=this.constructor[Symbol.metadata];this[d[l].name]=void 0}static debugRefIds(l,d=!1,v=0,S,D=""){var he;const G=d?` - ${JSON.stringify(l.toJSON())}`:"",Q=l[c],J=S?S.root.refIds.get(l):Q.refId,se=S?S.root:Q.root,le=((he=se==null?void 0:se.refCount)==null?void 0:he[J])>1?` [×${se.refCount[J]}]`:"";let oe=`${xt(v)}${D}${l.constructor.name} (refId: ${J})${le}${G}
`;return Q.forEachChild((Le,Be)=>{let Te=Be;typeof Be=="number"&&l.$indexes&&(Te=l.$indexes.get(Be)??Be);const _e=l.forEach!==void 0&&Te!==void 0?`["${Te}"]: `:"";oe+=this.debugRefIds(Le.ref,d,v+1,S,_e)}),oe}static debugRefIdEncodingOrder(l,d="allChanges"){let v=[],S=l[c].root[d].next;for(;S;)S.changeTree&&v.push(S.changeTree.refId),S=S.next;return v}static debugRefIdsFromDecoder(l){return this.debugRefIds(l.state,!1,0,l)}static debugChanges(l,d=!1){const v=l[c],S=d?v.allChanges:v.changes,D=d?"allChanges":"changes";let G=`${l.constructor.name} (${v.refId}) -> .${D}:
`;function Q(J){J.operations.filter(se=>se).forEach(se=>{const le=v.indexedOperations[se];G+=`- [${se}]: ${t.OPERATION[le]} (${JSON.stringify(v.getValue(Number(se),d))})
`})}return Q(S),!d&&v.filteredChanges&&v.filteredChanges.operations.filter(J=>J).length>0&&(G+=`${l.constructor.name} (${v.refId}) -> .filteredChanges:
`,Q(v.filteredChanges)),d&&v.allFilteredChanges&&v.allFilteredChanges.operations.filter(J=>J).length>0&&(G+=`${l.constructor.name} (${v.refId}) -> .allFilteredChanges:
`,Q(v.allFilteredChanges)),G}static debugChangesDeep(l,d="changes"){var le,oe;let v="";const S=l[c],D=S.root,G=new Map,Q=[];let J=0;for(const[he,Le]of Object.entries(D[d])){const Be=D.changeTrees[he];if(!Be)continue;let Te=!1,_e=[],Ge=(le=Be.parent)==null?void 0:le[c];if(Be===S)Te=!0;else for(;Ge!==void 0;){if(_e.push(Ge),Ge.ref===l){Te=!0;break}Ge=(oe=Ge.parent)==null?void 0:oe[c]}Te&&(Q.push(Be.refId),J+=Object.keys(Le).length,G.set(Be,_e.reverse()))}v+=`---
`,v+=`root refId: ${S.refId}
`,v+=`Total instances: ${Q.length} (refIds: ${Q.join(", ")})
`,v+=`Total changes: ${J}
`,v+=`---
`;const se=new WeakSet;for(const[he,Le]of G.entries()){Le.forEach((wt,Nt)=>{se.has(wt)||(v+=`${xt(Nt)}${wt.ref.constructor.name} (refId: ${wt.refId})
`,se.add(wt))});const Be=he.indexedOperations,Te=Le.length,_e=xt(Te),Ge=Te>0?`(${he.parentIndex}) `:"";v+=`${_e}${Ge}${he.ref.constructor.name} (refId: ${he.refId}) - changes: ${Object.keys(Be).length}
`;for(const wt in Be){const Nt=Be[wt];v+=`${xt(Te+1)}${t.OPERATION[Nt]}: ${wt}
`}}return`${v}`}};xs[Rt]=vt,xs[Tt]=gs;let De=xs;function yt(M,l,d,v){var S=arguments.length,D=S<3?l:v,G;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")D=Reflect.decorate(M,l,d,v);else for(var Q=M.length-1;Q>=0;Q--)(G=M[Q])&&(D=(S<3?G(D):S>3?G(l,d,D):G(l,d))||D);return S>3&&D&&Object.defineProperty(l,d,D),D}typeof SuppressedError=="function"&&SuppressedError;class _t{constructor(l){this.types=l,this.nextUniqueId=0,this.refCount={},this.changeTrees={},this.allChanges=ve(),this.allFilteredChanges=ve(),this.changes=ve(),this.filteredChanges=ve()}getNextUniqueId(){return this.nextUniqueId++}add(l){l.refId===void 0&&(l.refId=this.getNextUniqueId());const d=this.changeTrees[l.refId]===void 0;d&&(this.changeTrees[l.refId]=l);const v=this.refCount[l.refId];if(v===0){const S=l.allChanges.operations;let D=S.length;for(;D--;)l.indexedOperations[S[D]]=t.OPERATION.ADD,ae(l.changes,D)}return this.refCount[l.refId]=(v||0)+1,d}remove(l){const d=this.refCount[l.refId]-1;return d<=0?(l.root=void 0,delete this.changeTrees[l.refId],this.removeChangeFromChangeSet("allChanges",l),this.removeChangeFromChangeSet("changes",l),l.filteredChanges&&(this.removeChangeFromChangeSet("allFilteredChanges",l),this.removeChangeFromChangeSet("filteredChanges",l)),this.refCount[l.refId]=0,l.forEachChild((v,S)=>{v.removeParent(l.ref)&&(v.parentChain===void 0||v.parentChain&&this.refCount[v.refId]>0?this.remove(v):v.parentChain&&this.moveNextToParent(v))})):(this.refCount[l.refId]=d,this.recursivelyMoveNextToParent(l)),d}recursivelyMoveNextToParent(l){this.moveNextToParent(l),l.forEachChild((d,v)=>this.recursivelyMoveNextToParent(d))}moveNextToParent(l){l.filteredChanges?(this.moveNextToParentInChangeTreeList("filteredChanges",l),this.moveNextToParentInChangeTreeList("allFilteredChanges",l)):(this.moveNextToParentInChangeTreeList("changes",l),this.moveNextToParentInChangeTreeList("allChanges",l))}moveNextToParentInChangeTreeList(l,d){var se;const v=this[l],S=d[l].queueRootNode;if(!S)return;const D=d.parent;if(!D||!D[c])return;const G=(se=D[c][l])==null?void 0:se.queueRootNode;if(!G||G===S)return;const Q=G.position;S.position>Q||(S.prev?S.prev.next=S.next:v.next=S.next,S.next?S.next.prev=S.prev:v.tail=S.prev,S.prev=G,S.next=G.next,G.next?G.next.prev=S:v.tail=S,G.next=S,this.updatePositionsAfterMove(v,S,Q+1))}enqueueChangeTree(l,d,v=l[d].queueRootNode){v||(l[d].queueRootNode=this.addToChangeTreeList(this[d],l))}addToChangeTreeList(l,d){const v={changeTree:d,next:void 0,prev:void 0,position:l.tail?l.tail.position+1:0};return l.next?(v.prev=l.tail,l.tail.next=v,l.tail=v):(l.next=v,l.tail=v),v}updatePositionsAfterRemoval(l,d){let v=l.next,S=0;for(;v;)S>=d&&(v.position=S),v=v.next,S++}updatePositionsAfterMove(l,d,v){let S=l.next,D=0;for(;S;)S.position=D,S=S.next,D++}removeChangeFromChangeSet(l,d){const v=this[l],S=d[l].queueRootNode;if(S&&S.changeTree===d){const D=S.position;return S.prev?S.prev.next=S.next:v.next=S.next,S.next?S.next.prev=S.prev:v.tail=S.prev,this.updatePositionsAfterRemoval(v,D),d[l].queueRootNode=void 0,!0}return!1}}const Vr=class Vr{constructor(l){this.sharedBuffer=Buffer.allocUnsafe(Vr.BUFFER_SIZE),this.context=Qe.cache(l.constructor),this.root=new _t(this.context),this.setState(l)}setState(l){this.state=l,this.state[c].setRoot(this.root)}encode(l={offset:0},d,v=this.sharedBuffer,S="changes",D=S==="allChanges",G=l.offset){const Q=d!==void 0,J=this.state[c];let se=this.root[S];for(;se=se.next;){const le=se.changeTree;if(Q){if(!d.isChangeTreeVisible(le)){d.invisible.add(le);continue}d.invisible.delete(le)}const oe=le[S],he=le.ref,Le=oe.operations.length;if(Le===0)continue;const Be=he.constructor,Te=Be[o],_e=Be[u],Ge=Be[Symbol.metadata];(Q||l.offset>G||le!==J)&&(v[l.offset++]=255,we.number(v,le.refId,l));for(let wt=0;wt<Le;wt++){const Nt=oe.operations[wt];if(Nt<0){v[l.offset++]=Math.abs(Nt)&255;continue}const yn=D?t.OPERATION.ADD:le.indexedOperations[Nt];Nt===void 0||yn===void 0||_e&&!_e(he,Nt,d)||Te(this,v,le,Nt,yn,l,D,Q,Ge)}}if(l.offset>v.byteLength){const le=Math.ceil(l.offset/(Buffer.poolSize??8192))*(Buffer.poolSize??8192);return console.warn(`@colyseus/schema buffer overflow. Encoded state is higher than default BUFFER_SIZE. Use the following to increase default BUFFER_SIZE:

    import { Encoder } from "@colyseus/schema";
    Encoder.BUFFER_SIZE = ${Math.round(le/1024)} * 1024; // ${Math.round(le/1024)} KB
`),v=Buffer.alloc(le,v),v===this.sharedBuffer&&(this.sharedBuffer=v),this.encode({offset:G},d,v,S,D)}else return v.subarray(0,l.offset)}encodeAll(l={offset:0},d=this.sharedBuffer){return this.encode(l,void 0,d,"allChanges",!0)}encodeAllView(l,d,v,S=this.sharedBuffer){const D=v.offset;return this.encode(v,l,S,"allFilteredChanges",!0,D),Buffer.concat([S.subarray(0,d),S.subarray(D,v.offset)])}encodeView(l,d,v,S=this.sharedBuffer){const D=v.offset;for(const[G,Q]of l.changes){const J=this.root.changeTrees[G];if(J===void 0){l.changes.delete(G);continue}const se=Object.keys(Q);if(se.length===0)continue;const oe=J.ref.constructor,he=oe[o],Le=oe[Symbol.metadata];S[v.offset++]=255,we.number(S,J.refId,v);for(let Be=0,Te=se.length;Be<Te;Be++){const _e=Number(se[Be]),wt=J.ref[h](_e)!==void 0&&Q[_e]||t.OPERATION.DELETE;he(this,S,J,_e,wt,v,!1,!0,Le)}}return l.changes.clear(),this.encode(v,l,S,"filteredChanges",!1,D),Buffer.concat([S.subarray(0,d),S.subarray(D,v.offset)])}discardChanges(){let l=this.root.changes.next;for(;l;)l.changeTree.endEncode("changes"),l=l.next;for(this.root.changes=ve(),l=this.root.filteredChanges.next;l;)l.changeTree.endEncode("filteredChanges"),l=l.next;this.root.filteredChanges=ve()}tryEncodeTypeId(l,d,v,S){const D=this.context.getTypeId(d),G=this.context.getTypeId(v);if(G===void 0){console.warn(`@colyseus/schema WARNING: Class "${v.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`);return}D!==G&&(l[S.offset++]=213,we.number(l,G,S))}get hasChanges(){return this.root.changes.next!==void 0||this.root.filteredChanges.next!==void 0}};Vr.BUFFER_SIZE=typeof Buffer<"u"&&Buffer.poolSize||8*1024;let ln=Vr;function pi(M,l){if(l===-1||l>=M.length)return!1;const d=M.length-1;for(let v=l;v<d;v++)M[v]=M[v+1];return M.length=d,!0}class dn extends Error{constructor(l){super(l),this.name="DecodingWarning"}}class Zi{constructor(){this.refs=new Map,this.refIds=new WeakMap,this.refCount={},this.deletedRefs=new Set,this.callbacks={},this.nextUniqueId=0}getNextUniqueId(){return this.nextUniqueId++}addRef(l,d,v=!0){this.refs.set(l,d),this.refIds.set(d,l),v&&(this.refCount[l]=(this.refCount[l]||0)+1),this.deletedRefs.has(l)&&this.deletedRefs.delete(l)}removeRef(l){const d=this.refCount[l];if(d===void 0){try{throw new dn("trying to remove refId that doesn't exist: "+l)}catch(v){console.warn(v)}return}if(d===0){try{const v=this.refs.get(l);throw new dn(`trying to remove refId '${l}' with 0 refCount (${v.constructor.name}: ${JSON.stringify(v)})`)}catch(v){console.warn(v)}return}(this.refCount[l]=d-1)<=0&&this.deletedRefs.add(l)}clearRefs(){this.refs.clear(),this.deletedRefs.clear(),this.callbacks={},this.refCount={}}garbageCollectDeletedRefs(){this.deletedRefs.forEach(l=>{if(this.refCount[l]>0)return;const d=this.refs.get(l);if(d.constructor[Symbol.metadata]!==void 0){const v=d.constructor[Symbol.metadata];for(const S in v){const D=v[S].name,G=typeof d[D]=="object"&&this.refIds.get(d[D]);G&&!this.deletedRefs.has(G)&&this.removeRef(G)}}else typeof d[f]=="function"&&Array.from(d.values()).forEach(v=>{const S=this.refIds.get(v);this.deletedRefs.has(S)||this.removeRef(S)});this.refs.delete(l),delete this.refCount[l],delete this.callbacks[l]}),this.deletedRefs.clear()}addCallback(l,d,v){if(l===void 0){const S=typeof d=="number"?t.OPERATION[d]:d;throw new Error(`Can't addCallback on '${S}' (refId is undefined)`)}return this.callbacks[l]||(this.callbacks[l]={}),this.callbacks[l][d]||(this.callbacks[l][d]=[]),this.callbacks[l][d].push(v),()=>this.removeCallback(l,d,v)}removeCallback(l,d,v){var D,G,Q;const S=(Q=(G=(D=this.callbacks)==null?void 0:D[l])==null?void 0:G[d])==null?void 0:Q.indexOf(v);S!==void 0&&S!==-1&&pi(this.callbacks[l][d],S)}}class Lt{constructor(l,d){this.currentRefId=0,this.setState(l),this.context=d||new Qe(l.constructor)}setState(l){this.state=l,this.root=new Zi,this.root.addRef(0,l)}decode(l,d={offset:0},v=this.state){var J,se,le;const S=[],D=this.root,G=l.byteLength;let Q=v.constructor[a];for(this.currentRefId=0;d.offset<G;){if(l[d.offset]==255){d.offset++,(J=v[g])==null||J.call(v);const he=Ne.number(l,d),Le=D.refs.get(he);Le?(v=Le,Q=v.constructor[a],this.currentRefId=he):(console.error(`"refId" not found: ${he}`,{previousRef:v,previousRefId:this.currentRefId}),console.warn("Please report this issue to the developers."),this.skipCurrentStructure(l,d,G));continue}if(Q(this,l,d,v,S)===nr){console.warn("@colyseus/schema: definition mismatch"),this.skipCurrentStructure(l,d,G);continue}}return(se=v[g])==null||se.call(v),(le=this.triggerChanges)==null||le.call(this,S),D.garbageCollectDeletedRefs(),S}skipCurrentStructure(l,d,v){const S={offset:d.offset};for(;d.offset<v&&!(l[d.offset]===255&&(S.offset=d.offset+1,this.root.refs.has(Ne.number(l,S))));)d.offset++}getInstanceType(l,d,v){let S;if(l[d.offset]===213){d.offset++;const D=Ne.number(l,d);S=this.context.get(D)}return S||v}createInstanceOfType(l){return new l}removeChildRefs(l,d){const v=typeof l[f]!="string",S=this.root.refIds.get(l);l.forEach((D,G)=>{d.push({ref:l,refId:S,op:t.OPERATION.DELETE,field:G,value:void 0,previousValue:D}),v&&this.root.removeRef(this.root.refIds.get(D))})}}class Qt extends De{}yt([Ae("string")],Qt.prototype,"name",void 0),yt([Ae("string")],Qt.prototype,"type",void 0),yt([Ae("number")],Qt.prototype,"referencedType",void 0);class en extends De{constructor(){super(...arguments),this.fields=new In}}yt([Ae("number")],en.prototype,"id",void 0),yt([Ae("number")],en.prototype,"extendsId",void 0),yt([Ae([Qt])],en.prototype,"fields",void 0);class Gt extends De{constructor(){super(...arguments),this.types=new In}static encode(l,d={offset:0}){const v=l.context,S=new Gt,D=new ln(S),G=v.schemas.get(l.state.constructor);G>0&&(S.rootType=G);const Q=new Set,J={},se=oe=>{if(oe.extendsId===void 0||Q.has(oe.extendsId)){Q.add(oe.id),S.types.push(oe);const he=J[oe.id];he!==void 0&&(delete J[oe.id],he.forEach(Le=>se(Le)))}else J[oe.extendsId]===void 0&&(J[oe.extendsId]=[]),J[oe.extendsId].push(oe)};v.schemas.forEach((oe,he)=>{const Le=new en;Le.id=Number(oe);const Be=Object.getPrototypeOf(he);Be!==De&&(Le.extendsId=v.schemas.get(Be));const Te=he[Symbol.metadata];if(Te!==Be[Symbol.metadata])for(const _e in Te){const Ge=Number(_e),wt=Te[Ge].name;if(!Object.prototype.hasOwnProperty.call(Te,wt))continue;const Nt=new Qt;Nt.name=wt;let yn;const si=Te[Ge];if(typeof si.type=="string")yn=si.type;else{let or;De.is(si.type)?(yn="ref",or=si.type):(yn=Object.keys(si.type)[0],typeof si.type[yn]=="string"?yn+=":"+si.type[yn]:or=si.type[yn]),Nt.referencedType=or?v.getTypeId(or):-1}Nt.type=yn,Le.fields.push(Nt)}se(Le)});for(const oe in J)J[oe].forEach(he=>S.types.push(he));return D.encodeAll(d).slice(0,d.offset)}static decode(l,d){const v=new Gt;new Lt(v).decode(l,d);const D=new Qe;v.types.forEach(J=>{const se=D.get(J.extendsId)??De,le=class extends se{};Qe.register(le),D.add(le,J.id)},{});const G=(J,se,le)=>{se.fields.forEach((oe,he)=>{const Le=le+he;if(oe.referencedType!==void 0){let Be=oe.type,Te=D.get(oe.referencedType);if(!Te){const _e=oe.type.split(":");Be=_e[0],Te=_e[1]}Be==="ref"?xe.addField(J,Le,oe.name,Te):xe.addField(J,Le,oe.name,{[Be]:Te})}else xe.addField(J,Le,oe.name,oe.type)})};v.types.forEach(J=>{const se=D.get(J.id),le=xe.initialize(se),oe=[];let he=J;do oe.push(he),he=v.types.find(Be=>Be.id===he.extendsId);while(he);let Le=0;oe.reverse().forEach(Be=>{G(le,Be,Le),Le+=Be.fields.length})});const Q=new(D.get(v.rootType||0));return new Lt(Q,D)}}yt([Ae([en])],Gt.prototype,"types",void 0),yt([Ae("number")],Gt.prototype,"rootType",void 0);function pn(M){const l=M.root,d=l.callbacks,v=new WeakMap;let S;M.triggerChanges=function(Q){var se;const J=new Set;for(let le=0,oe=Q.length;le<oe;le++){const he=Q[le],Le=he.refId,Be=he.ref,Te=d[Le];if(Te){if((he.op&t.OPERATION.DELETE)===t.OPERATION.DELETE&&he.previousValue instanceof De){const _e=(se=d[l.refIds.get(he.previousValue)])==null?void 0:se[t.OPERATION.DELETE];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge]()}if(Be instanceof De){if(!J.has(Le)){const _e=Te==null?void 0:Te[t.OPERATION.REPLACE];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge]()}if(Te.hasOwnProperty(he.field)){const _e=Te[he.field];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge](he.value,he.previousValue)}}else{if((he.op&t.OPERATION.DELETE)===t.OPERATION.DELETE){if(he.previousValue!==void 0){const _e=Te[t.OPERATION.DELETE];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge](he.previousValue,he.dynamicIndex??he.field)}if((he.op&t.OPERATION.ADD)===t.OPERATION.ADD){const _e=Te[t.OPERATION.ADD];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge](he.value,he.dynamicIndex??he.field)}}else if((he.op&t.OPERATION.ADD)===t.OPERATION.ADD&&he.previousValue!==he.value){const _e=Te[t.OPERATION.ADD];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge](he.value,he.dynamicIndex??he.field)}if(he.value!==he.previousValue&&(he.value!==void 0||he.previousValue!==void 0)){const _e=Te[t.OPERATION.REPLACE];for(let Ge=(_e==null?void 0:_e.length)-1;Ge>=0;Ge--)_e[Ge](he.value,he.dynamicIndex??he.field)}}J.add(Le)}}};function D(Q,J){var oe;let se=((oe=J.instance)==null?void 0:oe.constructor[Symbol.metadata])||Q,le=J.instance&&typeof J.instance.forEach=="function"||Q&&typeof Q[Symbol.metadata]>"u";if(se&&!le){const he=function(Le,Be,Te,_e){return _e&&J.instance[Be]!==void 0&&!v.has(S)&&Te(J.instance[Be],void 0),l.addCallback(l.refIds.get(Le),Be,Te)};return new Proxy({listen:function(Be,Te,_e=!0){if(J.instance)return he(J.instance,Be,Te,_e);{let Ge=()=>{};return J.onInstanceAvailable((wt,Nt)=>{Ge=he(wt,Be,Te,_e&&Nt&&!v.has(S))}),()=>Ge()}},onChange:function(Be){return l.addCallback(l.refIds.get(J.instance),t.OPERATION.REPLACE,Be)},bindTo:function(Be,Te){return Te||(Te=Object.keys(se).map(_e=>se[_e].name)),l.addCallback(l.refIds.get(J.instance),t.OPERATION.REPLACE,()=>{Te.forEach(_e=>Be[_e]=J.instance[_e])})}},{get(Le,Be){var _e;const Te=se[se[Be]];if(Te){const Ge=(_e=J.instance)==null?void 0:_e[Be],wt=(Nt=>{const yn=G(J.instance).listen(Be,(si,or)=>{Nt(si,!1),yn==null||yn()},!1);l.refIds.get(Ge)!==void 0&&Nt(Ge,!0)});return D(Te.type,{instance:l.refIds.get(Ge)&&Ge,parentInstance:J.instance,onInstanceAvailable:wt})}else return Le[Be]},has(Le,Be){return se[Be]!==void 0},set(Le,Be,Te){throw new Error("not allowed")},deleteProperty(Le,Be){throw new Error("not allowed")}})}else{const he=function(Te,_e,Ge){return Ge&&Te.forEach((wt,Nt)=>_e(wt,Nt)),l.addCallback(l.refIds.get(Te),t.OPERATION.ADD,(wt,Nt)=>{v.set(_e,!0),S=_e,_e(wt,Nt),v.delete(_e),S=void 0})},Le=function(Te,_e){return l.addCallback(l.refIds.get(Te),t.OPERATION.DELETE,_e)},Be=function(Te,_e){return l.addCallback(l.refIds.get(Te),t.OPERATION.REPLACE,_e)};return new Proxy({onAdd:function(Te,_e=!0){if(J.instance)return he(J.instance,Te,_e&&!v.has(S));if(J.onInstanceAvailable){let Ge=()=>{};return J.onInstanceAvailable((wt,Nt)=>{Ge=he(wt,Te,_e&&Nt&&!v.has(S))}),()=>Ge()}},onRemove:function(Te){if(J.instance)return Le(J.instance,Te);if(J.onInstanceAvailable){let _e=()=>{};return J.onInstanceAvailable(Ge=>{_e=Le(Ge,Te)}),()=>_e()}},onChange:function(Te){if(J.instance)return Be(J.instance,Te);if(J.onInstanceAvailable){let _e=()=>{};return J.onInstanceAvailable(Ge=>{_e=Be(Ge,Te)}),()=>_e()}}},{get(Te,_e){if(!Te[_e])throw new Error(`Can't access '${_e}' through callback proxy. access the instance directly.`);return Te[_e]},has(Te,_e){return Te[_e]!==void 0},set(Te,_e,Ge){throw new Error("not allowed")},deleteProperty(Te,_e){throw new Error("not allowed")}})}}function G(Q){return D(void 0,{instance:Q})}return G}function rr(M,l){M.triggerChanges=l}class mi{constructor(l=!1){this.iterable=l,this.visible=new WeakSet,this.invisible=new WeakSet,this.changes=new Map,l&&(this.items=[])}add(l,d=ge,v=!0){var se,le;const S=l==null?void 0:l[c],D=S.parent;if(S){if(!D&&S.refId!==0)throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${S.ref.constructor.name}" instance to the state before calling view.add()`)}else return console.warn("StateView#add(), invalid object:",l),!1;const G=l.constructor[Symbol.metadata];this.visible.add(S),this.iterable&&v&&this.items.push(l),v&&D&&this.addParentOf(S,d);let Q=this.changes.get(S.refId);Q===void 0&&(Q={},this.changes.set(S.refId,Q));let J=!1;if(S.forEachChild((oe,he)=>{G&&G[he].tag!==void 0&&G[he].tag!==d||this.add(oe.ref,d,!1)&&(J=!0)}),d!==ge){this.tags||(this.tags=new WeakMap);let oe;this.tags.has(S)?oe=this.tags.get(S):(oe=new Set,this.tags.set(S,oe)),oe.add(d),(le=(se=G==null?void 0:G[C])==null?void 0:se[d])==null||le.forEach(he=>{S.getChange(he)!==t.OPERATION.DELETE&&(Q[he]=t.OPERATION.ADD)})}else if(!S.isNew||J){const oe=S.filteredChanges!==void 0?S.allFilteredChanges:S.allChanges,he=this.invisible.has(S);for(let Le=0,Be=oe.operations.length;Le<Be;Le++){const Te=oe.operations[Le];if(Te===void 0)continue;const _e=S.indexedOperations[Te]??t.OPERATION.ADD,Ge=G==null?void 0:G[Te].tag;_e!==t.OPERATION.DELETE&&(he||Ge===void 0||Ge===d)&&(Q[Te]=_e,J=!0)}}return J}addParentOf(l,d){var D;const v=l.parent[c],S=l.parentIndex;if(!this.visible.has(v)){this.visible.add(v);const G=(D=v.parent)==null?void 0:D[c];G&&G.filteredChanges!==void 0&&this.addParentOf(v,d)}if(v.getChange(S)!==t.OPERATION.DELETE){let G=this.changes.get(v.refId);G===void 0&&(G={},this.changes.set(v.refId,G)),this.tags||(this.tags=new WeakMap);let Q;this.tags.has(v)?Q=this.tags.get(v):(Q=new Set,this.tags.set(v,Q)),Q.add(d),G[S]=t.OPERATION.ADD}}remove(l,d=ge,v=!1){var J;const S=l[c];if(!S)return console.warn("StateView#remove(), invalid object:",l),this;this.visible.delete(S),this.iterable&&!v&&pi(this.items,this.items.indexOf(l));const G=S.ref.constructor[Symbol.metadata];let Q=this.changes.get(S.refId);if(Q===void 0&&(Q={},this.changes.set(S.refId,Q)),d===ge){const se=S.parent;if(se&&!xe.isValidInstance(se)&&S.isFiltered){const le=se[c];let oe=this.changes.get(le.refId);oe===void 0?(oe={},this.changes.set(le.refId,oe)):oe[S.parentIndex]===t.OPERATION.ADD&&this.changes.delete(S.refId),oe[S.parentIndex]=t.OPERATION.DELETE,this._recursiveDeleteVisibleChangeTree(S)}else(J=G==null?void 0:G[T])==null||J.forEach(le=>Q[le]=t.OPERATION.DELETE)}else G==null||G[C][d].forEach(se=>Q[se]=t.OPERATION.DELETE);if(this.tags&&this.tags.has(S)){const se=this.tags.get(S);d===void 0?this.tags.delete(S):(se.delete(d),se.size===0&&this.tags.delete(S))}return this}has(l){return this.visible.has(l[c])}hasTag(l,d=ge){var S;const v=(S=this.tags)==null?void 0:S.get(l[c]);return(v==null?void 0:v.has(d))??!1}clear(){if(!this.iterable)throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");for(let l=0,d=this.items.length;l<d;l++)this.remove(this.items[l],ge,!0);this.items.length=0}isChangeTreeVisible(l){let d=this.visible.has(l);return!d&&l.isVisibilitySharedWithParent&&this.visible.has(l.parent[c])&&(this.visible.add(l),d=!0),d}_recursiveDeleteVisibleChangeTree(l){l.forEachChild(d=>{this.visible.delete(d),this._recursiveDeleteVisibleChangeTree(d)})}}je("map",{constructor:Xn}),je("array",{constructor:In}),je("set",{constructor:K}),je("collection",{constructor:q}),t.$changes=c,t.$childType=f,t.$decoder=a,t.$deleteByIndex=p,t.$encoder=o,t.$filter=u,t.$getByIndex=h,t.$track=r,t.ArraySchema=In,t.ChangeTree=nt,t.CollectionSchema=q,t.Decoder=Lt,t.Encoder=ln,t.MapSchema=Xn,t.Metadata=xe,t.Reflection=Gt,t.ReflectionField=Qt,t.ReflectionType=en,t.Schema=De,t.SetSchema=K,t.StateView=mi,t.TypeContext=Qe,t.decode=Ne,t.decodeKeyValueOperation=Yi,t.decodeSchemaOperation=gs,t.defineCustomTypes=Re,t.defineTypes=Ye,t.deprecated=it,t.dumpChanges=zt,t.encode=we,t.encodeArray=Pn,t.encodeKeyValueOperation=An,t.encodeSchemaOperation=vt,t.entity=Ie,t.getDecoderStateCallbacks=pn,t.getRawChangesCallback=rr,t.registerType=je,t.schema=ut,t.type=Ae,t.view=Ve}))})(_r,_r.exports)),_r.exports}var Nc;function gd(){if(Nc)return la;Nc=1;var i=Xo,e=tc();class t{constructor(s){this.events=s,this.isOpen=!1,this.lengthPrefixBuffer=new Uint8Array(9)}connect(s,r={}){const o=r.fingerprint&&{serverCertificateHashes:[{algorithm:"sha-256",value:new Uint8Array(r.fingerprint).buffer}]}||void 0;this.wt=new WebTransport(s,o),this.wt.ready.then(a=>{console.log("WebTransport ready!",a),this.isOpen=!0,this.unreliableReader=this.wt.datagrams.readable.getReader(),this.unreliableWriter=this.wt.datagrams.writable.getWriter(),this.wt.incomingBidirectionalStreams.getReader().read().then(h=>{this.reader=h.value.readable.getReader(),this.writer=h.value.writable.getWriter(),this.sendSeatReservation(r.room.roomId,r.sessionId,r.reconnectionToken),this.readIncomingData(),this.readIncomingUnreliableData()}).catch(h=>{console.error("failed to read incoming stream",h),console.error("TODO: close the connection")})}).catch(a=>{console.log("WebTransport not ready!",a),this._close()}),this.wt.closed.then(a=>{console.log("WebTransport closed w/ success",a),this.events.onclose({code:a.closeCode,reason:a.reason})}).catch(a=>{console.log("WebTransport closed w/ error",a),this.events.onerror(a),this.events.onclose({code:a.closeCode,reason:a.reason})}).finally(()=>{this._close()})}send(s){const r=e.encode.number(this.lengthPrefixBuffer,s.length,{offset:0}),o=new Uint8Array(r+s.length);o.set(this.lengthPrefixBuffer.subarray(0,r),0),o.set(s,r),this.writer.write(o)}sendUnreliable(s){const r=e.encode.number(this.lengthPrefixBuffer,s.length,{offset:0}),o=new Uint8Array(r+s.length);o.set(this.lengthPrefixBuffer.subarray(0,r),0),o.set(s,r),this.unreliableWriter.write(o)}close(s,r){try{this.wt.close({closeCode:s,reason:r})}catch(o){console.error(o)}}readIncomingData(){return i.__awaiter(this,void 0,void 0,function*(){let s;for(;this.isOpen;){try{s=yield this.reader.read();const r=s.value,o={offset:0};do{const a=e.decode.number(r,o);this.events.onmessage({data:r.subarray(o.offset,o.offset+a)}),o.offset+=a}while(o.offset<r.length)}catch(r){r.message.indexOf("session is closed")===-1&&console.error("H3Transport: failed to read incoming data",r);break}if(s.done)break}})}readIncomingUnreliableData(){return i.__awaiter(this,void 0,void 0,function*(){let s;for(;this.isOpen;){try{s=yield this.unreliableReader.read();const r=s.value,o={offset:0};do{const a=e.decode.number(r,o);this.events.onmessage({data:r.subarray(o.offset,o.offset+a)}),o.offset+=a}while(o.offset<r.length)}catch(r){r.message.indexOf("session is closed")===-1&&console.error("H3Transport: failed to read incoming data",r);break}if(s.done)break}})}sendSeatReservation(s,r,o){const a={offset:0},u=[];e.encode.string(u,s,a),e.encode.string(u,r,a),o&&e.encode.string(u,o,a),this.writer.write(new Uint8Array(u).buffer)}_close(){this.isOpen=!1}}return la.H3TransportTransport=t,la}var ca={},ha,Fc;function _d(){return Fc||(Fc=1,ha=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}),ha}var Bc;function vd(){if(Bc)return ca;Bc=1;var i=_d();const e=globalThis.WebSocket||i;let t=class{constructor(s){this.events=s}send(s){this.ws.send(s)}sendUnreliable(s){console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")}connect(s,r){try{this.ws=new e(s,{headers:r,protocols:this.protocols})}catch{this.ws=new e(s,this.protocols)}this.ws.binaryType="arraybuffer",this.ws.onopen=this.events.onopen,this.ws.onmessage=this.events.onmessage,this.ws.onclose=this.events.onclose,this.ws.onerror=this.events.onerror}close(s,r){this.ws.close(s,r)}get isOpen(){return this.ws.readyState===e.OPEN}};return ca.WebSocketTransport=t,ca}var kc;function xd(){if(kc)return aa;kc=1;var i=gd(),e=vd();let t=class{constructor(s){switch(this.events={},s){case"h3":this.transport=new i.H3TransportTransport(this.events);break;default:this.transport=new e.WebSocketTransport(this.events);break}}connect(s,r){this.transport.connect.call(this.transport,s,r)}send(s){this.transport.send(s)}sendUnreliable(s){this.transport.sendUnreliable(s)}close(s,r){this.transport.close(s,r)}get isOpen(){return this.transport.isOpen}};return aa.Connection=t,aa}var ua={},zc;function nf(){return zc||(zc=1,(function(i){i.Protocol=void 0,(function(e){e[e.HANDSHAKE=9]="HANDSHAKE",e[e.JOIN_ROOM=10]="JOIN_ROOM",e[e.ERROR=11]="ERROR",e[e.LEAVE_ROOM=12]="LEAVE_ROOM",e[e.ROOM_DATA=13]="ROOM_DATA",e[e.ROOM_STATE=14]="ROOM_STATE",e[e.ROOM_STATE_PATCH=15]="ROOM_STATE_PATCH",e[e.ROOM_DATA_SCHEMA=16]="ROOM_DATA_SCHEMA",e[e.ROOM_DATA_BYTES=17]="ROOM_DATA_BYTES"})(i.Protocol||(i.Protocol={})),i.ErrorCode=void 0,(function(e){e[e.MATCHMAKE_NO_HANDLER=4210]="MATCHMAKE_NO_HANDLER",e[e.MATCHMAKE_INVALID_CRITERIA=4211]="MATCHMAKE_INVALID_CRITERIA",e[e.MATCHMAKE_INVALID_ROOM_ID=4212]="MATCHMAKE_INVALID_ROOM_ID",e[e.MATCHMAKE_UNHANDLED=4213]="MATCHMAKE_UNHANDLED",e[e.MATCHMAKE_EXPIRED=4214]="MATCHMAKE_EXPIRED",e[e.AUTH_FAILED=4215]="AUTH_FAILED",e[e.APPLICATION_ERROR=4216]="APPLICATION_ERROR"})(i.ErrorCode||(i.ErrorCode={}))})(ua)),ua}var Wr={},Hc;function sf(){if(Hc)return Wr;Hc=1;const i={};function e(n,s){i[n]=s}function t(n){const s=i[n];if(!s)throw new Error("missing serializer: "+n);return s}return Wr.getSerializer=t,Wr.registerSerializer=e,Wr}var fa={},Vc;function rf(){if(Vc)return fa;Vc=1;const i=()=>({emit(e,...t){let n=this.events[e]||[];for(let s=0,r=n.length;s<r;s++)n[s](...t)},events:{},on(e,t){var n;return!((n=this.events[e])===null||n===void 0)&&n.push(t)||(this.events[e]=[t]),()=>{var s;this.events[e]=(s=this.events[e])===null||s===void 0?void 0:s.filter(r=>t!==r)}}});return fa.createNanoEvents=i,fa}var $r={},Gc;function yd(){if(Gc)return $r;Gc=1;class i{constructor(){this.handlers=[]}register(n,s=!1){return this.handlers.push(n),this}invoke(...n){this.handlers.forEach(s=>s.apply(this,n))}invokeAsync(...n){return Promise.all(this.handlers.map(s=>s.apply(this,n)))}remove(n){const s=this.handlers.indexOf(n);this.handlers[s]=this.handlers[this.handlers.length-1],this.handlers.pop()}clear(){this.handlers=[]}}function e(){const t=new i;function n(s){return t.register(s,this===null)}return n.once=s=>{const r=function(...o){s.apply(this,o),t.remove(r)};t.register(r)},n.remove=s=>t.remove(s),n.invoke=(...s)=>t.invoke(...s),n.invokeAsync=(...s)=>t.invokeAsync(...s),n.clear=()=>t.clear(),n}return $r.EventEmitter=i,$r.createSignal=e,$r}var Xr={},Wc;function of(){if(Wc)return Xr;Wc=1;var i=tc();function e(n){try{return i.getDecoderStateCallbacks(n.serializer.decoder)}catch{return}}let t=class{setState(s,r){this.decoder.decode(s,r)}getState(){return this.state}patch(s,r){return this.decoder.decode(s,r)}teardown(){this.decoder.root.clearRefs()}handshake(s,r){this.state?(i.Reflection.decode(s,r),this.decoder=new i.Decoder(this.state)):(this.decoder=i.Reflection.decode(s,r),this.state=this.decoder.state)}};return Xr.SchemaSerializer=t,Xr.getStateCallbacks=e,Xr}var sl;try{sl=new TextDecoder}catch{}var Pe,hi,j=0,Ft={},gt,Bi,kn=0,ai=0,un,Ti,xn=[],pt,$c={useRecords:!1,mapsAsObjects:!0};class af{}const nc=new af;nc.name="MessagePack 0xC1";var zi=!1,lf=2,Sd;try{new Function("")}catch{lf=1/0}class $i{constructor(e){e&&(e.useRecords===!1&&e.mapsAsObjects===void 0&&(e.mapsAsObjects=!0),e.sequential&&e.trusted!==!1&&(e.trusted=!0,!e.structures&&e.useRecords!=!1&&(e.structures=[],e.maxSharedStructures||(e.maxSharedStructures=0))),e.structures?e.structures.sharedLength=e.structures.length:e.getStructures&&((e.structures=[]).uninitialized=!0,e.structures.sharedLength=0),e.int64AsNumber&&(e.int64AsType="number")),Object.assign(this,e)}unpack(e,t){if(Pe)return pf(()=>(Uo(),this?this.unpack(e,t):$i.prototype.unpack.call($c,e,t)));!e.buffer&&e.constructor===ArrayBuffer&&(e=typeof Buffer<"u"?Buffer.from(e):new Uint8Array(e)),typeof t=="object"?(hi=t.end||e.length,j=t.start||0):(j=0,hi=t>-1?t:e.length),ai=0,Bi=null,un=null,Pe=e;try{pt=e.dataView||(e.dataView=new DataView(e.buffer,e.byteOffset,e.byteLength))}catch(n){throw Pe=null,e instanceof Uint8Array?n:new Error("Source must be a Uint8Array or Buffer but was a "+(e&&typeof e=="object"?e.constructor.name:typeof e))}if(this instanceof $i){if(Ft=this,this.structures)return gt=this.structures,jr(t);(!gt||gt.length>0)&&(gt=[])}else Ft=$c,(!gt||gt.length>0)&&(gt=[]);return jr(t)}unpackMultiple(e,t){let n,s=0;try{zi=!0;let r=e.length,o=this?this.unpack(e,r):Yo.unpack(e,r);if(t){if(t(o,s,j)===!1)return;for(;j<r;)if(s=j,t(jr(),s,j)===!1)return}else{for(n=[o];j<r;)s=j,n.push(jr());return n}}catch(r){throw r.lastPosition=s,r.values=n,r}finally{zi=!1,Uo()}}_mergeStructures(e,t){e=e||[],Object.isFrozen(e)&&(e=e.map(n=>n.slice(0)));for(let n=0,s=e.length;n<s;n++){let r=e[n];r&&(r.isShared=!0,n>=32&&(r.highByte=n-32>>5))}e.sharedLength=e.length;for(let n in t||[])if(n>=0){let s=e[n],r=t[n];r&&(s&&((e.restoreStructures||(e.restoreStructures=[]))[n]=s),e[n]=r)}return this.structures=e}decode(e,t){return this.unpack(e,t)}}function jr(i){try{if(!Ft.trusted&&!zi){let t=gt.sharedLength||0;t<gt.length&&(gt.length=t)}let e;if(Ft.randomAccessStructure&&Pe[j]<64&&Pe[j]>=32&&Sd||(e=Kt()),un&&(j=un.postBundlePosition,un=null),zi&&(gt.restoreStructures=null),j==hi)gt&&gt.restoreStructures&&Xc(),gt=null,Pe=null,Ti&&(Ti=null);else{if(j>hi)throw new Error("Unexpected end of MessagePack data");if(!zi){let t;try{t=JSON.stringify(e,(n,s)=>typeof s=="bigint"?`${s}n`:s).slice(0,100)}catch(n){t="(JSON view not available "+n+")"}throw new Error("Data read, but end of buffer not reached "+t)}}return e}catch(e){throw gt&&gt.restoreStructures&&Xc(),Uo(),(e instanceof RangeError||e.message.startsWith("Unexpected end of buffer")||j>hi)&&(e.incomplete=!0),e}}function Xc(){for(let i in gt.restoreStructures)gt[i]=gt.restoreStructures[i];gt.restoreStructures=null}function Kt(){let i=Pe[j++];if(i<160)if(i<128){if(i<64)return i;{let e=gt[i&63]||Ft.getStructures&&cf()[i&63];return e?(e.read||(e.read=ic(e,i&63)),e.read()):i}}else if(i<144)if(i-=128,Ft.mapsAsObjects){let e={};for(let t=0;t<i;t++){let n=uf();n==="__proto__"&&(n="__proto_"),e[n]=Kt()}return e}else{let e=new Map;for(let t=0;t<i;t++)e.set(Kt(),Kt());return e}else{i-=144;let e=new Array(i);for(let t=0;t<i;t++)e[t]=Kt();return Ft.freezeData?Object.freeze(e):e}else if(i<192){let e=i-160;if(ai>=j)return Bi.slice(j-kn,(j+=e)-kn);if(ai==0&&hi<140){let t=e<16?sc(e):hf(e);if(t!=null)return t}return rl(e)}else{let e;switch(i){case 192:return null;case 193:return un?(e=Kt(),e>0?un[1].slice(un.position1,un.position1+=e):un[0].slice(un.position0,un.position0-=e)):nc;case 194:return!1;case 195:return!0;case 196:if(e=Pe[j++],e===void 0)throw new Error("Unexpected end of buffer");return da(e);case 197:return e=pt.getUint16(j),j+=2,da(e);case 198:return e=pt.getUint32(j),j+=4,da(e);case 199:return Ji(Pe[j++]);case 200:return e=pt.getUint16(j),j+=2,Ji(e);case 201:return e=pt.getUint32(j),j+=4,Ji(e);case 202:if(e=pt.getFloat32(j),Ft.useFloat32>2){let t=qo[(Pe[j]&127)<<1|Pe[j+1]>>7];return j+=4,(t*e+(e>0?.5:-.5)>>0)/t}return j+=4,e;case 203:return e=pt.getFloat64(j),j+=8,e;case 204:return Pe[j++];case 205:return e=pt.getUint16(j),j+=2,e;case 206:return e=pt.getUint32(j),j+=4,e;case 207:return Ft.int64AsType==="number"?(e=pt.getUint32(j)*4294967296,e+=pt.getUint32(j+4)):Ft.int64AsType==="string"?e=pt.getBigUint64(j).toString():Ft.int64AsType==="auto"?(e=pt.getBigUint64(j),e<=BigInt(2)<<BigInt(52)&&(e=Number(e))):e=pt.getBigUint64(j),j+=8,e;case 208:return pt.getInt8(j++);case 209:return e=pt.getInt16(j),j+=2,e;case 210:return e=pt.getInt32(j),j+=4,e;case 211:return Ft.int64AsType==="number"?(e=pt.getInt32(j)*4294967296,e+=pt.getUint32(j+4)):Ft.int64AsType==="string"?e=pt.getBigInt64(j).toString():Ft.int64AsType==="auto"?(e=pt.getBigInt64(j),e>=BigInt(-2)<<BigInt(52)&&e<=BigInt(2)<<BigInt(52)&&(e=Number(e))):e=pt.getBigInt64(j),j+=8,e;case 212:if(e=Pe[j++],e==114)return Jc(Pe[j++]&63);{let t=xn[e];if(t)return t.read?(j++,t.read(Kt())):t.noBuffer?(j++,t()):t(Pe.subarray(j,++j));throw new Error("Unknown extension "+e)}case 213:return e=Pe[j],e==114?(j++,Jc(Pe[j++]&63,Pe[j++])):Ji(2);case 214:return Ji(4);case 215:return Ji(8);case 216:return Ji(16);case 217:return e=Pe[j++],ai>=j?Bi.slice(j-kn,(j+=e)-kn):Ed(e);case 218:return e=pt.getUint16(j),j+=2,ai>=j?Bi.slice(j-kn,(j+=e)-kn):bd(e);case 219:return e=pt.getUint32(j),j+=4,ai>=j?Bi.slice(j-kn,(j+=e)-kn):Td(e);case 220:return e=pt.getUint16(j),j+=2,qc(e);case 221:return e=pt.getUint32(j),j+=4,qc(e);case 222:return e=pt.getUint16(j),j+=2,Yc(e);case 223:return e=pt.getUint32(j),j+=4,Yc(e);default:if(i>=224)return i-256;if(i===void 0){let t=new Error("Unexpected end of MessagePack data");throw t.incomplete=!0,t}throw new Error("Unknown MessagePack token "+i)}}}const Md=/^[a-zA-Z_$][a-zA-Z\d_$]*$/;function ic(i,e){function t(){if(t.count++>lf){let s=i.read=new Function("r","return function(){return "+(Ft.freezeData?"Object.freeze":"")+"({"+i.map(r=>r==="__proto__"?"__proto_:r()":Md.test(r)?r+":r()":"["+JSON.stringify(r)+"]:r()").join(",")+"})}")(Kt);return i.highByte===0&&(i.read=jc(e,i.read)),s()}let n={};for(let s=0,r=i.length;s<r;s++){let o=i[s];o==="__proto__"&&(o="__proto_"),n[o]=Kt()}return Ft.freezeData?Object.freeze(n):n}return t.count=0,i.highByte===0?jc(e,t):t}const jc=(i,e)=>function(){let t=Pe[j++];if(t===0)return e();let n=i<32?-(i+(t<<5)):i+(t<<5),s=gt[n]||cf()[n];if(!s)throw new Error("Record id is not defined for "+n);return s.read||(s.read=ic(s,i)),s.read()};function cf(){let i=pf(()=>(Pe=null,Ft.getStructures()));return gt=Ft._mergeStructures(i,gt)}var rl=Dr,Ed=Dr,bd=Dr,Td=Dr;let wd=!1;function Dr(i){let e;if(i<16&&(e=sc(i)))return e;if(i>64&&sl)return sl.decode(Pe.subarray(j,j+=i));const t=j+i,n=[];for(e="";j<t;){const s=Pe[j++];if((s&128)===0)n.push(s);else if((s&224)===192){const r=Pe[j++]&63;n.push((s&31)<<6|r)}else if((s&240)===224){const r=Pe[j++]&63,o=Pe[j++]&63;n.push((s&31)<<12|r<<6|o)}else if((s&248)===240){const r=Pe[j++]&63,o=Pe[j++]&63,a=Pe[j++]&63;let u=(s&7)<<18|r<<12|o<<6|a;u>65535&&(u-=65536,n.push(u>>>10&1023|55296),u=56320|u&1023),n.push(u)}else n.push(s);n.length>=4096&&(e+=hn.apply(String,n),n.length=0)}return n.length>0&&(e+=hn.apply(String,n)),e}function qc(i){let e=new Array(i);for(let t=0;t<i;t++)e[t]=Kt();return Ft.freezeData?Object.freeze(e):e}function Yc(i){if(Ft.mapsAsObjects){let e={};for(let t=0;t<i;t++){let n=uf();n==="__proto__"&&(n="__proto_"),e[n]=Kt()}return e}else{let e=new Map;for(let t=0;t<i;t++)e.set(Kt(),Kt());return e}}var hn=String.fromCharCode;function hf(i){let e=j,t=new Array(i);for(let n=0;n<i;n++){const s=Pe[j++];if((s&128)>0){j=e;return}t[n]=s}return hn.apply(String,t)}function sc(i){if(i<4)if(i<2){if(i===0)return"";{let e=Pe[j++];if((e&128)>1){j-=1;return}return hn(e)}}else{let e=Pe[j++],t=Pe[j++];if((e&128)>0||(t&128)>0){j-=2;return}if(i<3)return hn(e,t);let n=Pe[j++];if((n&128)>0){j-=3;return}return hn(e,t,n)}else{let e=Pe[j++],t=Pe[j++],n=Pe[j++],s=Pe[j++];if((e&128)>0||(t&128)>0||(n&128)>0||(s&128)>0){j-=4;return}if(i<6){if(i===4)return hn(e,t,n,s);{let r=Pe[j++];if((r&128)>0){j-=5;return}return hn(e,t,n,s,r)}}else if(i<8){let r=Pe[j++],o=Pe[j++];if((r&128)>0||(o&128)>0){j-=6;return}if(i<7)return hn(e,t,n,s,r,o);let a=Pe[j++];if((a&128)>0){j-=7;return}return hn(e,t,n,s,r,o,a)}else{let r=Pe[j++],o=Pe[j++],a=Pe[j++],u=Pe[j++];if((r&128)>0||(o&128)>0||(a&128)>0||(u&128)>0){j-=8;return}if(i<10){if(i===8)return hn(e,t,n,s,r,o,a,u);{let h=Pe[j++];if((h&128)>0){j-=9;return}return hn(e,t,n,s,r,o,a,u,h)}}else if(i<12){let h=Pe[j++],p=Pe[j++];if((h&128)>0||(p&128)>0){j-=10;return}if(i<11)return hn(e,t,n,s,r,o,a,u,h,p);let c=Pe[j++];if((c&128)>0){j-=11;return}return hn(e,t,n,s,r,o,a,u,h,p,c)}else{let h=Pe[j++],p=Pe[j++],c=Pe[j++],f=Pe[j++];if((h&128)>0||(p&128)>0||(c&128)>0||(f&128)>0){j-=12;return}if(i<14){if(i===12)return hn(e,t,n,s,r,o,a,u,h,p,c,f);{let m=Pe[j++];if((m&128)>0){j-=13;return}return hn(e,t,n,s,r,o,a,u,h,p,c,f,m)}}else{let m=Pe[j++],g=Pe[j++];if((m&128)>0||(g&128)>0){j-=14;return}if(i<15)return hn(e,t,n,s,r,o,a,u,h,p,c,f,m,g);let y=Pe[j++];if((y&128)>0){j-=15;return}return hn(e,t,n,s,r,o,a,u,h,p,c,f,m,g,y)}}}}}function Kc(){let i=Pe[j++],e;if(i<192)e=i-160;else switch(i){case 217:e=Pe[j++];break;case 218:e=pt.getUint16(j),j+=2;break;case 219:e=pt.getUint32(j),j+=4;break;default:throw new Error("Expected string")}return Dr(e)}function da(i){return Ft.copyBuffers?Uint8Array.prototype.slice.call(Pe,j,j+=i):Pe.subarray(j,j+=i)}function Ji(i){let e=Pe[j++];if(xn[e]){let t;return xn[e](Pe.subarray(j,t=j+=i),n=>{j=n;try{return Kt()}finally{j=t}})}else throw new Error("Unknown extension type "+e)}var Zc=new Array(4096);function uf(){let i=Pe[j++];if(i>=160&&i<192){if(i=i-160,ai>=j)return Bi.slice(j-kn,(j+=i)-kn);if(!(ai==0&&hi<180))return rl(i)}else return j--,ff(Kt());let e=(i<<5^(i>1?pt.getUint16(j):i>0?Pe[j]:0))&4095,t=Zc[e],n=j,s=j+i-3,r,o=0;if(t&&t.bytes==i){for(;n<s;){if(r=pt.getUint32(n),r!=t[o++]){n=1879048192;break}n+=4}for(s+=3;n<s;)if(r=Pe[n++],r!=t[o++]){n=1879048192;break}if(n===s)return j=n,t.string;s-=3,n=j}for(t=[],Zc[e]=t,t.bytes=i;n<s;)r=pt.getUint32(n),t.push(r),n+=4;for(s+=3;n<s;)r=Pe[n++],t.push(r);let a=i<16?sc(i):hf(i);return a!=null?t.string=a:t.string=rl(i)}function ff(i){if(typeof i=="string")return i;if(typeof i=="number"||typeof i=="boolean"||typeof i=="bigint")return i.toString();if(i==null)return i+"";if(Ft.allowArraysInMapKeys&&Array.isArray(i)&&i.flat().every(e=>["string","number","boolean","bigint"].includes(typeof e)))return i.flat().toString();throw new Error(`Invalid property type for record: ${typeof i}`)}const Jc=(i,e)=>{let t=Kt().map(ff),n=i;e!==void 0&&(i=i<32?-((e<<5)+i):(e<<5)+i,t.highByte=e);let s=gt[i];return s&&(s.isShared||zi)&&((gt.restoreStructures||(gt.restoreStructures=[]))[i]=s),gt[i]=t,t.read=ic(t,n),t.read()};xn[0]=()=>{};xn[0].noBuffer=!0;xn[66]=i=>{let e=i.length,t=BigInt(i[0]&128?i[0]-256:i[0]);for(let n=1;n<e;n++)t<<=BigInt(8),t+=BigInt(i[n]);return t};let Ad={Error,TypeError,ReferenceError};xn[101]=()=>{let i=Kt();return(Ad[i[0]]||Error)(i[1],{cause:i[2]})};xn[105]=i=>{if(Ft.structuredClone===!1)throw new Error("Structured clone extension is disabled");let e=pt.getUint32(j-4);Ti||(Ti=new Map);let t=Pe[j],n;t>=144&&t<160||t==220||t==221?n=[]:n={};let s={target:n};Ti.set(e,s);let r=Kt();return s.used?Object.assign(n,r):(s.target=r,r)};xn[112]=i=>{if(Ft.structuredClone===!1)throw new Error("Structured clone extension is disabled");let e=pt.getUint32(j-4),t=Ti.get(e);return t.used=!0,t.target};xn[115]=()=>new Set(Kt());const df=["Int8","Uint8","Uint8Clamped","Int16","Uint16","Int32","Uint32","Float32","Float64","BigInt64","BigUint64"].map(i=>i+"Array");let Rd=typeof globalThis=="object"?globalThis:window;xn[116]=i=>{let e=i[0],t=df[e];if(!t){if(e===16){let n=new ArrayBuffer(i.length-1);return new Uint8Array(n).set(i.subarray(1)),n}throw new Error("Could not find typed array for code "+e)}return new Rd[t](Uint8Array.prototype.slice.call(i,1).buffer)};xn[120]=()=>{let i=Kt();return new RegExp(i[0],i[1])};const Cd=[];xn[98]=i=>{let e=(i[0]<<24)+(i[1]<<16)+(i[2]<<8)+i[3],t=j;return j+=e-i.length,un=Cd,un=[Kc(),Kc()],un.position0=0,un.position1=0,un.postBundlePosition=j,j=t,Kt()};xn[255]=i=>i.length==4?new Date((i[0]*16777216+(i[1]<<16)+(i[2]<<8)+i[3])*1e3):i.length==8?new Date(((i[0]<<22)+(i[1]<<14)+(i[2]<<6)+(i[3]>>2))/1e6+((i[3]&3)*4294967296+i[4]*16777216+(i[5]<<16)+(i[6]<<8)+i[7])*1e3):i.length==12?new Date(((i[0]<<24)+(i[1]<<16)+(i[2]<<8)+i[3])/1e6+((i[4]&128?-281474976710656:0)+i[6]*1099511627776+i[7]*4294967296+i[8]*16777216+(i[9]<<16)+(i[10]<<8)+i[11])*1e3):new Date("invalid");function pf(i){let e=hi,t=j,n=kn,s=ai,r=Bi,o=Ti,a=un,u=new Uint8Array(Pe.slice(0,hi)),h=gt,p=gt.slice(0,gt.length),c=Ft,f=zi,m=i();return hi=e,j=t,kn=n,ai=s,Bi=r,Ti=o,un=a,Pe=u,zi=f,gt=h,gt.splice(0,gt.length,...p),Ft=c,pt=new DataView(Pe.buffer,Pe.byteOffset,Pe.byteLength),m}function Uo(){Pe=null,Ti=null,gt=null}function Pd(i){i.unpack?xn[i.type]=i.unpack:xn[i.type]=i}const qo=new Array(147);for(let i=0;i<256;i++)qo[i]=+("1e"+Math.floor(45.15-i*.30103));const Id=$i;var Yo=new $i({useRecords:!1});const Dd=Yo.unpack,Ld=Yo.unpackMultiple,Od=Yo.unpack,mf={NEVER:0,ALWAYS:1,DECIMAL_ROUND:3,DECIMAL_FIT:4};let gf=new Float32Array(1),Qc=new Uint8Array(gf.buffer,0,4);function Ud(i){gf[0]=i;let e=qo[(Qc[3]&127)<<1|Qc[2]>>7];return(e*i+(i>0?.5:-.5)>>0)/e}let wo;try{wo=new TextEncoder}catch{}let No,rc;const Ko=typeof Buffer<"u",qr=Ko?function(i){return Buffer.allocUnsafeSlow(i)}:Uint8Array,_f=Ko?Buffer:Uint8Array,eh=Ko?4294967296:2144337920;let te,ar,Ot,Y=0,Sn,Ht=null,Nd;const Fd=21760,Bd=/[\u0080-\uFFFF]/,ys=Symbol("record-id");class Lr extends $i{constructor(e){super(e),this.offset=0;let t,n,s,r,o=_f.prototype.utf8Write?function(P,H){return te.utf8Write(P,H,te.byteLength-H)}:wo&&wo.encodeInto?function(P,H){return wo.encodeInto(P,te.subarray(H)).written}:!1,a=this;e||(e={});let u=e&&e.sequential,h=e.structures||e.saveStructures,p=e.maxSharedStructures;if(p==null&&(p=h?32:0),p>8160)throw new Error("Maximum maxSharedStructure is 8160");e.structuredClone&&e.moreTypes==null&&(this.moreTypes=!0);let c=e.maxOwnStructures;c==null&&(c=h?32:64),!this.structures&&e.useRecords!=!1&&(this.structures=[]);let f=p>32||c+p>64,m=p+64,g=p+c+64;if(g>8256)throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");let y=[],x=0,_=0;this.pack=this.encode=function(P,H){if(te||(te=new qr(8192),Ot=te.dataView||(te.dataView=new DataView(te.buffer,0,8192)),Y=0),Sn=te.length-10,Sn-Y<2048?(te=new qr(te.length),Ot=te.dataView||(te.dataView=new DataView(te.buffer,0,te.length)),Sn=te.length-10,Y=0):Y=Y+7&2147483640,t=Y,H&Sf&&(Y+=H&255),r=a.structuredClone?new Map:null,a.bundleStrings&&typeof P!="string"?(Ht=[],Ht.size=1/0):Ht=null,s=a.structures,s){s.uninitialized&&(s=a._mergeStructures(a.getStructures()));let B=s.sharedLength||0;if(B>p)throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to "+s.sharedLength);if(!s.transitions){s.transitions=Object.create(null);for(let W=0;W<B;W++){let X=s[W];if(!X)continue;let fe,de=s.transitions;for(let Me=0,Fe=X.length;Me<Fe;Me++){let ot=X[Me];fe=de[ot],fe||(fe=de[ot]=Object.create(null)),de=fe}de[ys]=W+64}this.lastNamedStructuresLength=B}u||(s.nextId=B+64)}n&&(n=!1);let z;try{a.randomAccessStructure&&P&&P.constructor&&P.constructor===Object?Z(P):E(P);let B=Ht;if(Ht&&ih(t,E,0),r&&r.idsToInsert){let W=r.idsToInsert.sort((Me,Fe)=>Me.offset>Fe.offset?1:-1),X=W.length,fe=-1;for(;B&&X>0;){let Me=W[--X].offset+t;Me<B.stringsPosition+t&&fe===-1&&(fe=0),Me>B.position+t?fe>=0&&(fe+=6):(fe>=0&&(Ot.setUint32(B.position+t,Ot.getUint32(B.position+t)+fe),fe=-1),B=B.previous,X++)}fe>=0&&B&&Ot.setUint32(B.position+t,Ot.getUint32(B.position+t)+fe),Y+=W.length*6,Y>Sn&&w(Y),a.offset=Y;let de=zd(te.subarray(t,Y),W);return r=null,de}return a.offset=Y,H&xf?(te.start=t,te.end=Y,te):te.subarray(t,Y)}catch(B){throw z=B,B}finally{if(s&&(T(),n&&a.saveStructures)){let B=s.sharedLength||0,W=te.subarray(t,Y),X=Vd(s,a);if(!z)return a.saveStructures(X,X.isCompatible)===!1?a.pack(P,H):(a.lastNamedStructuresLength=B,te.length>1073741824&&(te=null),W)}te.length>1073741824&&(te=null),H&yf&&(Y=t)}};const T=()=>{_<10&&_++;let P=s.sharedLength||0;if(s.length>P&&!u&&(s.length=P),x>1e4)s.transitions=null,_=0,x=0,y.length>0&&(y=[]);else if(y.length>0&&!u){for(let H=0,z=y.length;H<z;H++)y[H][ys]=0;y=[]}},C=P=>{var H=P.length;H<16?te[Y++]=144|H:H<65536?(te[Y++]=220,te[Y++]=H>>8,te[Y++]=H&255):(te[Y++]=221,Ot.setUint32(Y,H),Y+=4);for(let z=0;z<H;z++)E(P[z])},E=P=>{Y>Sn&&(te=w(Y));var H=typeof P,z;if(H==="string"){let B=P.length;if(Ht&&B>=4&&B<4096){if((Ht.size+=B)>Fd){let de,Me=(Ht[0]?Ht[0].length*3+Ht[1].length:0)+10;Y+Me>Sn&&(te=w(Y+Me));let Fe;Ht.position?(Fe=Ht,te[Y]=200,Y+=3,te[Y++]=98,de=Y-t,Y+=4,ih(t,E,0),Ot.setUint16(de+t-3,Y-t-de)):(te[Y++]=214,te[Y++]=98,de=Y-t,Y+=4),Ht=["",""],Ht.previous=Fe,Ht.size=0,Ht.position=de}let fe=Bd.test(P);Ht[fe?0:1]+=P,te[Y++]=193,E(fe?-B:B);return}let W;B<32?W=1:B<256?W=2:B<65536?W=3:W=5;let X=B*3;if(Y+X>Sn&&(te=w(Y+X)),B<64||!o){let fe,de,Me,Fe=Y+W;for(fe=0;fe<B;fe++)de=P.charCodeAt(fe),de<128?te[Fe++]=de:de<2048?(te[Fe++]=de>>6|192,te[Fe++]=de&63|128):(de&64512)===55296&&((Me=P.charCodeAt(fe+1))&64512)===56320?(de=65536+((de&1023)<<10)+(Me&1023),fe++,te[Fe++]=de>>18|240,te[Fe++]=de>>12&63|128,te[Fe++]=de>>6&63|128,te[Fe++]=de&63|128):(te[Fe++]=de>>12|224,te[Fe++]=de>>6&63|128,te[Fe++]=de&63|128);z=Fe-Y-W}else z=o(P,Y+W);z<32?te[Y++]=160|z:z<256?(W<2&&te.copyWithin(Y+2,Y+1,Y+1+z),te[Y++]=217,te[Y++]=z):z<65536?(W<3&&te.copyWithin(Y+3,Y+2,Y+2+z),te[Y++]=218,te[Y++]=z>>8,te[Y++]=z&255):(W<5&&te.copyWithin(Y+5,Y+3,Y+3+z),te[Y++]=219,Ot.setUint32(Y,z),Y+=4),Y+=z}else if(H==="number")if(P>>>0===P)P<32||P<128&&this.useRecords===!1||P<64&&!this.randomAccessStructure?te[Y++]=P:P<256?(te[Y++]=204,te[Y++]=P):P<65536?(te[Y++]=205,te[Y++]=P>>8,te[Y++]=P&255):(te[Y++]=206,Ot.setUint32(Y,P),Y+=4);else if(P>>0===P)P>=-32?te[Y++]=256+P:P>=-128?(te[Y++]=208,te[Y++]=P+256):P>=-32768?(te[Y++]=209,Ot.setInt16(Y,P),Y+=2):(te[Y++]=210,Ot.setInt32(Y,P),Y+=4);else{let B;if((B=this.useFloat32)>0&&P<4294967296&&P>=-2147483648){te[Y++]=202,Ot.setFloat32(Y,P);let W;if(B<4||(W=P*qo[(te[Y]&127)<<1|te[Y+1]>>7])>>0===W){Y+=4;return}else Y--}te[Y++]=203,Ot.setFloat64(Y,P),Y+=8}else if(H==="object"||H==="function")if(!P)te[Y++]=192;else{if(r){let W=r.get(P);if(W){if(!W.id){let X=r.idsToInsert||(r.idsToInsert=[]);W.id=X.push(W)}te[Y++]=214,te[Y++]=112,Ot.setUint32(Y,W.id),Y+=4;return}else r.set(P,{offset:Y-t})}let B=P.constructor;if(B===Object)F(P);else if(B===Array)C(P);else if(B===Map)if(this.mapAsEmptyObject)te[Y++]=128;else{z=P.size,z<16?te[Y++]=128|z:z<65536?(te[Y++]=222,te[Y++]=z>>8,te[Y++]=z&255):(te[Y++]=223,Ot.setUint32(Y,z),Y+=4);for(let[W,X]of P)E(W),E(X)}else{for(let W=0,X=No.length;W<X;W++){let fe=rc[W];if(P instanceof fe){let de=No[W];if(de.write){de.type&&(te[Y++]=212,te[Y++]=de.type,te[Y++]=0);let at=de.write.call(this,P);at===P?Array.isArray(P)?C(P):F(P):E(at);return}let Me=te,Fe=Ot,ot=Y;te=null;let ct;try{ct=de.pack.call(this,P,at=>(te=Me,Me=null,Y+=at,Y>Sn&&w(Y),{target:te,targetView:Ot,position:Y-at}),E)}finally{Me&&(te=Me,Ot=Fe,Y=ot,Sn=te.length-10)}ct&&(ct.length+Y>Sn&&w(ct.length+Y),Y=kd(ct,te,Y,de.type));return}}if(Array.isArray(P))C(P);else{if(P.toJSON){const W=P.toJSON();if(W!==P)return E(W)}if(H==="function")return E(this.writeFunction&&this.writeFunction(P));F(P)}}}else if(H==="boolean")te[Y++]=P?195:194;else if(H==="bigint"){if(P<BigInt(1)<<BigInt(63)&&P>=-(BigInt(1)<<BigInt(63)))te[Y++]=211,Ot.setBigInt64(Y,P);else if(P<BigInt(1)<<BigInt(64)&&P>0)te[Y++]=207,Ot.setBigUint64(Y,P);else if(this.largeBigIntToFloat)te[Y++]=203,Ot.setFloat64(Y,Number(P));else{if(this.largeBigIntToString)return E(P.toString());if(this.useBigIntExtension&&P<BigInt(2)**BigInt(1023)&&P>-(BigInt(2)**BigInt(1023))){te[Y++]=199,Y++,te[Y++]=66;let B=[],W;do{let X=P&BigInt(255);W=(X&BigInt(128))===(P<BigInt(0)?BigInt(128):BigInt(0)),B.push(X),P>>=BigInt(8)}while(!((P===BigInt(0)||P===BigInt(-1))&&W));te[Y-2]=B.length;for(let X=B.length;X>0;)te[Y++]=Number(B[--X]);return}else throw new RangeError(P+" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")}Y+=8}else if(H==="undefined")this.encodeUndefinedAsNil?te[Y++]=192:(te[Y++]=212,te[Y++]=0,te[Y++]=0);else throw new Error("Unknown type: "+H)},L=this.variableMapSize||this.coercibleKeyAsNumber||this.skipValues?P=>{let H;if(this.skipValues){H=[];for(let W in P)(typeof P.hasOwnProperty!="function"||P.hasOwnProperty(W))&&!this.skipValues.includes(P[W])&&H.push(W)}else H=Object.keys(P);let z=H.length;z<16?te[Y++]=128|z:z<65536?(te[Y++]=222,te[Y++]=z>>8,te[Y++]=z&255):(te[Y++]=223,Ot.setUint32(Y,z),Y+=4);let B;if(this.coercibleKeyAsNumber)for(let W=0;W<z;W++){B=H[W];let X=Number(B);E(isNaN(X)?B:X),E(P[B])}else for(let W=0;W<z;W++)E(B=H[W]),E(P[B])}:P=>{te[Y++]=222;let H=Y-t;Y+=2;let z=0;for(let B in P)(typeof P.hasOwnProperty!="function"||P.hasOwnProperty(B))&&(E(B),E(P[B]),z++);if(z>65535)throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');te[H+++t]=z>>8,te[H+t]=z&255},I=this.useRecords===!1?L:e.progressiveRecords&&!f?P=>{let H,z=s.transitions||(s.transitions=Object.create(null)),B=Y++-t,W;for(let X in P)if(typeof P.hasOwnProperty!="function"||P.hasOwnProperty(X)){if(H=z[X],H)z=H;else{let fe=Object.keys(P),de=z;z=s.transitions;let Me=0;for(let Fe=0,ot=fe.length;Fe<ot;Fe++){let ct=fe[Fe];H=z[ct],H||(H=z[ct]=Object.create(null),Me++),z=H}B+t+1==Y?(Y--,A(z,fe,Me)):k(z,fe,B,Me),W=!0,z=de[X]}E(P[X])}if(!W){let X=z[ys];X?te[B+t]=X:k(z,Object.keys(P),B,0)}}:P=>{let H,z=s.transitions||(s.transitions=Object.create(null)),B=0;for(let X in P)(typeof P.hasOwnProperty!="function"||P.hasOwnProperty(X))&&(H=z[X],H||(H=z[X]=Object.create(null),B++),z=H);let W=z[ys];W?W>=96&&f?(te[Y++]=((W-=96)&31)+96,te[Y++]=W>>5):te[Y++]=W:A(z,z.__keys__||Object.keys(P),B);for(let X in P)(typeof P.hasOwnProperty!="function"||P.hasOwnProperty(X))&&E(P[X])},O=typeof this.useRecords=="function"&&this.useRecords,F=O?P=>{O(P)?I(P):L(P)}:I,w=P=>{let H;if(P>16777216){if(P-t>eh)throw new Error("Packed buffer would be larger than maximum buffer size");H=Math.min(eh,Math.round(Math.max((P-t)*(P>67108864?1.25:2),4194304)/4096)*4096)}else H=(Math.max(P-t<<2,te.length-1)>>12)+1<<12;let z=new qr(H);return Ot=z.dataView||(z.dataView=new DataView(z.buffer,0,H)),P=Math.min(P,te.length),te.copy?te.copy(z,0,t,P):z.set(te.slice(t,P)),Y-=t,t=0,Sn=z.length-10,te=z},A=(P,H,z)=>{let B=s.nextId;B||(B=64),B<m&&this.shouldShareStructure&&!this.shouldShareStructure(H)?(B=s.nextOwnId,B<g||(B=m),s.nextOwnId=B+1):(B>=g&&(B=m),s.nextId=B+1);let W=H.highByte=B>=96&&f?B-96>>5:-1;P[ys]=B,P.__keys__=H,s[B-64]=H,B<m?(H.isShared=!0,s.sharedLength=B-63,n=!0,W>=0?(te[Y++]=(B&31)+96,te[Y++]=W):te[Y++]=B):(W>=0?(te[Y++]=213,te[Y++]=114,te[Y++]=(B&31)+96,te[Y++]=W):(te[Y++]=212,te[Y++]=114,te[Y++]=B),z&&(x+=_*z),y.length>=c&&(y.shift()[ys]=0),y.push(P),E(H))},k=(P,H,z,B)=>{let W=te,X=Y,fe=Sn,de=t;te=ar,Y=0,t=0,te||(ar=te=new qr(8192)),Sn=te.length-10,A(P,H,B),ar=te;let Me=Y;if(te=W,Y=X,Sn=fe,t=de,Me>1){let Fe=Y+Me-1;Fe>Sn&&w(Fe);let ot=z+t;te.copyWithin(ot+Me,ot+1,Y),te.set(ar.slice(0,Me),ot),Y=Fe}else te[z+t]=ar[0]},Z=P=>{let H=Nd(P,te,t,Y,s,w,(z,B,W)=>{if(W)return n=!0;Y=B;let X=te;return E(z),T(),X!==te?{position:Y,targetView:Ot,target:te}:Y},this);if(H===0)return F(P);Y=H}}useBuffer(e){te=e,te.dataView||(te.dataView=new DataView(te.buffer,te.byteOffset,te.byteLength)),Ot=te.dataView,Y=0}set position(e){Y=e}get position(){return Y}set buffer(e){te=e}get buffer(){return te}clearSharedData(){this.structures&&(this.structures=[]),this.typedStructs&&(this.typedStructs=[])}}rc=[Date,Set,Error,RegExp,ArrayBuffer,Object.getPrototypeOf(Uint8Array.prototype).constructor,af];No=[{pack(i,e,t){let n=i.getTime()/1e3;if((this.useTimestamp32||i.getMilliseconds()===0)&&n>=0&&n<4294967296){let{target:s,targetView:r,position:o}=e(6);s[o++]=214,s[o++]=255,r.setUint32(o,n)}else if(n>0&&n<4294967296){let{target:s,targetView:r,position:o}=e(10);s[o++]=215,s[o++]=255,r.setUint32(o,i.getMilliseconds()*4e6+(n/1e3/4294967296>>0)),r.setUint32(o+4,n)}else if(isNaN(n)){if(this.onInvalidDate)return e(0),t(this.onInvalidDate());let{target:s,targetView:r,position:o}=e(3);s[o++]=212,s[o++]=255,s[o++]=255}else{let{target:s,targetView:r,position:o}=e(15);s[o++]=199,s[o++]=12,s[o++]=255,r.setUint32(o,i.getMilliseconds()*1e6),r.setBigInt64(o+4,BigInt(Math.floor(n)))}}},{pack(i,e,t){if(this.setAsEmptyObject)return e(0),t({});let n=Array.from(i),{target:s,position:r}=e(this.moreTypes?3:0);this.moreTypes&&(s[r++]=212,s[r++]=115,s[r++]=0),t(n)}},{pack(i,e,t){let{target:n,position:s}=e(this.moreTypes?3:0);this.moreTypes&&(n[s++]=212,n[s++]=101,n[s++]=0),t([i.name,i.message,i.cause])}},{pack(i,e,t){let{target:n,position:s}=e(this.moreTypes?3:0);this.moreTypes&&(n[s++]=212,n[s++]=120,n[s++]=0),t([i.source,i.flags])}},{pack(i,e){this.moreTypes?th(i,16,e):nh(Ko?Buffer.from(i):new Uint8Array(i),e)}},{pack(i,e){let t=i.constructor;t!==_f&&this.moreTypes?th(i,df.indexOf(t.name),e):nh(i,e)}},{pack(i,e){let{target:t,position:n}=e(1);t[n]=193}}];function th(i,e,t,n){let s=i.byteLength;if(s+1<256){var{target:r,position:o}=t(4+s);r[o++]=199,r[o++]=s+1}else if(s+1<65536){var{target:r,position:o}=t(5+s);r[o++]=200,r[o++]=s+1>>8,r[o++]=s+1&255}else{var{target:r,position:o,targetView:a}=t(7+s);r[o++]=201,a.setUint32(o,s+1),o+=4}r[o++]=116,r[o++]=e,i.buffer||(i=new Uint8Array(i)),r.set(new Uint8Array(i.buffer,i.byteOffset,i.byteLength),o)}function nh(i,e){let t=i.byteLength;var n,s;if(t<256){var{target:n,position:s}=e(t+2);n[s++]=196,n[s++]=t}else if(t<65536){var{target:n,position:s}=e(t+3);n[s++]=197,n[s++]=t>>8,n[s++]=t&255}else{var{target:n,position:s,targetView:r}=e(t+5);n[s++]=198,r.setUint32(s,t),s+=4}n.set(i,s)}function kd(i,e,t,n){let s=i.length;switch(s){case 1:e[t++]=212;break;case 2:e[t++]=213;break;case 4:e[t++]=214;break;case 8:e[t++]=215;break;case 16:e[t++]=216;break;default:s<256?(e[t++]=199,e[t++]=s):s<65536?(e[t++]=200,e[t++]=s>>8,e[t++]=s&255):(e[t++]=201,e[t++]=s>>24,e[t++]=s>>16&255,e[t++]=s>>8&255,e[t++]=s&255)}return e[t++]=n,e.set(i,t),t+=s,t}function zd(i,e){let t,n=e.length*6,s=i.length-n;for(;t=e.pop();){let r=t.offset,o=t.id;i.copyWithin(r+n,r,s),n-=6;let a=r+n;i[a++]=214,i[a++]=105,i[a++]=o>>24,i[a++]=o>>16&255,i[a++]=o>>8&255,i[a++]=o&255,s=r}return i}function ih(i,e,t){if(Ht.length>0){Ot.setUint32(Ht.position+i,Y+t-Ht.position-i),Ht.stringsPosition=Y-i;let n=Ht;Ht=null,e(n[0]),e(n[1])}}function Hd(i){if(i.Class){if(!i.pack&&!i.write)throw new Error("Extension has no pack or write function");if(i.pack&&!i.type)throw new Error("Extension has no type (numeric code to identify the extension)");rc.unshift(i.Class),No.unshift(i)}Pd(i)}function Vd(i,e){return i.isCompatible=t=>{let n=!t||(e.lastNamedStructuresLength||0)===t.length;return n||e._mergeStructures(t),n},i}let vf=new Lr({useRecords:!1});const Gd=vf.pack,Wd=vf.pack,$d=Lr,{NEVER:Xd,ALWAYS:jd,DECIMAL_ROUND:qd,DECIMAL_FIT:Yd}=mf,xf=512,yf=1024,Sf=2048;function Kd(i,e={}){if(!i||typeof i!="object")throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable");if(typeof i[Symbol.iterator]=="function")return Zd(i,e);if(typeof i.then=="function"||typeof i[Symbol.asyncIterator]=="function")return Jd(i,e);throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")}function*Zd(i,e){const t=new Lr(e);for(const n of i)yield t.pack(n)}async function*Jd(i,e){const t=new Lr(e);for await(const n of i)yield t.pack(n)}function Qd(i,e={}){if(!i||typeof i!="object")throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");const t=new $i(e);let n;const s=r=>{let o;n&&(r=Buffer.concat([n,r]),n=void 0);try{o=t.unpackMultiple(r)}catch(a){if(a.incomplete)n=r.slice(a.lastPosition),o=a.values;else throw a}return o};if(typeof i[Symbol.iterator]=="function")return(function*(){for(const o of i)yield*s(o)})();if(typeof i[Symbol.asyncIterator]=="function")return(async function*(){for await(const o of i)yield*s(o)})()}const ep=Qd,tp=Kd,np=!1,ip=!0,sp=Object.freeze(Object.defineProperty({__proto__:null,ALWAYS:jd,C1:nc,DECIMAL_FIT:Yd,DECIMAL_ROUND:qd,Decoder:Id,Encoder:$d,FLOAT32_OPTIONS:mf,NEVER:Xd,Packr:Lr,RESERVE_START_SPACE:Sf,RESET_BUFFER_MODE:yf,REUSE_BUFFER_MODE:xf,Unpackr:$i,addExtension:Hd,clearSource:Uo,decode:Od,decodeIter:ep,encode:Wd,encodeIter:tp,isNativeAccelerationEnabled:wd,mapsAsObjects:ip,pack:Gd,roundFloat32:Ud,unpack:Dd,unpackMultiple:Ld,useRecords:np},Symbol.toStringTag,{value:"Module"})),rp=Ql(sp);var sh;function Ef(){if(sh)return oa;sh=1;var i=xd(),e=nf(),t=sf(),n=rf(),s=yd(),r=tc(),o=of(),a=jo(),u=rp;let h=class Mf{constructor(c,f){this.onStateChange=s.createSignal(),this.onError=s.createSignal(),this.onLeave=s.createSignal(),this.onJoin=s.createSignal(),this.hasJoined=!1,this.onMessageHandlers=n.createNanoEvents(),this.roomId=null,this.name=c,this.packr=new u.Packr,this.packr.encode(void 0),f&&(this.serializer=new(t.getSerializer("schema")),this.rootSchema=f,this.serializer.state=new f),this.onError((m,g)=>{var y;return(y=console.warn)===null||y===void 0?void 0:y.call(console,`colyseus.js - onError => (${m}) ${g}`)}),this.onLeave(()=>this.removeAllListeners())}connect(c,f,m=this,g,y){const x=new i.Connection(g.protocol);if(m.connection=x,x.events.onmessage=Mf.prototype.onMessageCallback.bind(m),x.events.onclose=function(_){var T;if(!m.hasJoined){(T=console.warn)===null||T===void 0||T.call(console,`Room connection was closed unexpectedly (${_.code}): ${_.reason}`),m.onError.invoke(_.code,_.reason);return}_.code===a.CloseCode.DEVMODE_RESTART&&f?f():(m.onLeave.invoke(_.code,_.reason),m.destroy())},x.events.onerror=function(_){var T;(T=console.warn)===null||T===void 0||T.call(console,`Room, onError (${_.code}): ${_.reason}`),m.onError.invoke(_.code,_.reason)},g.protocol==="h3"){const _=new URL(c);x.connect(_.origin,g)}else x.connect(c,y)}leave(c=!0){return new Promise(f=>{this.onLeave(m=>f(m)),this.connection?c?(this.packr.buffer[0]=e.Protocol.LEAVE_ROOM,this.connection.send(this.packr.buffer.subarray(0,1))):this.connection.close():this.onLeave.invoke(a.CloseCode.CONSENTED)})}onMessage(c,f){return this.onMessageHandlers.on(this.getMessageHandlerKey(c),f)}send(c,f){const m={offset:1};this.packr.buffer[0]=e.Protocol.ROOM_DATA,typeof c=="string"?r.encode.string(this.packr.buffer,c,m):r.encode.number(this.packr.buffer,c,m),this.packr.position=0;const g=f!==void 0?this.packr.pack(f,2048+m.offset):this.packr.buffer.subarray(0,m.offset);this.connection.send(g)}sendUnreliable(c,f){const m={offset:1};this.packr.buffer[0]=e.Protocol.ROOM_DATA,typeof c=="string"?r.encode.string(this.packr.buffer,c,m):r.encode.number(this.packr.buffer,c,m),this.packr.position=0;const g=f!==void 0?this.packr.pack(f,2048+m.offset):this.packr.buffer.subarray(0,m.offset);this.connection.sendUnreliable(g)}sendBytes(c,f){const m={offset:1};if(this.packr.buffer[0]=e.Protocol.ROOM_DATA_BYTES,typeof c=="string"?r.encode.string(this.packr.buffer,c,m):r.encode.number(this.packr.buffer,c,m),f.byteLength+m.offset>this.packr.buffer.byteLength){const g=new Uint8Array(m.offset+f.byteLength);g.set(this.packr.buffer),this.packr.useBuffer(g)}this.packr.buffer.set(f,m.offset),this.connection.send(this.packr.buffer.subarray(0,m.offset+f.byteLength))}get state(){return this.serializer.getState()}removeAllListeners(){this.onJoin.clear(),this.onStateChange.clear(),this.onError.clear(),this.onLeave.clear(),this.onMessageHandlers.events={},this.serializer instanceof o.SchemaSerializer&&(this.serializer.decoder.root.callbacks={})}onMessageCallback(c){const f=new Uint8Array(c.data),m={offset:1},g=f[0];if(g===e.Protocol.JOIN_ROOM){const y=r.decode.utf8Read(f,m,f[m.offset++]);if(this.serializerId=r.decode.utf8Read(f,m,f[m.offset++]),!this.serializer){const x=t.getSerializer(this.serializerId);this.serializer=new x}f.byteLength>m.offset&&this.serializer.handshake&&this.serializer.handshake(f,m),this.reconnectionToken=`${this.roomId}:${y}`,this.hasJoined=!0,this.onJoin.invoke(),this.packr.buffer[0]=e.Protocol.JOIN_ROOM,this.connection.send(this.packr.buffer.subarray(0,1))}else if(g===e.Protocol.ERROR){const y=r.decode.number(f,m),x=r.decode.string(f,m);this.onError.invoke(y,x)}else if(g===e.Protocol.LEAVE_ROOM)this.leave();else if(g===e.Protocol.ROOM_STATE)this.serializer.setState(f,m),this.onStateChange.invoke(this.serializer.getState());else if(g===e.Protocol.ROOM_STATE_PATCH)this.serializer.patch(f,m),this.onStateChange.invoke(this.serializer.getState());else if(g===e.Protocol.ROOM_DATA){const y=r.decode.stringCheck(f,m)?r.decode.string(f,m):r.decode.number(f,m),x=f.byteLength>m.offset?u.unpack(f,{start:m.offset}):void 0;this.dispatchMessage(y,x)}else if(g===e.Protocol.ROOM_DATA_BYTES){const y=r.decode.stringCheck(f,m)?r.decode.string(f,m):r.decode.number(f,m);this.dispatchMessage(y,f.subarray(m.offset))}}dispatchMessage(c,f){var m;const g=this.getMessageHandlerKey(c);this.onMessageHandlers.events[g]?this.onMessageHandlers.emit(g,f):this.onMessageHandlers.events["*"]?this.onMessageHandlers.emit("*",c,f):(m=console.warn)===null||m===void 0||m.call(console,`colyseus.js: onMessage() not registered for type '${c}'.`)}destroy(){this.serializer&&this.serializer.teardown()}getMessageHandlerKey(c){switch(typeof c){case"string":return c;case"number":return`i${c}`;default:throw new Error("invalid message type.")}}};return oa.Room=h,oa}var pa={};function rh(i,e){e.headers=i.headers||{},e.statusMessage=i.statusText,e.statusCode=i.status,e.data=i.response}function ti(i,e,t){return new Promise(function(n,s){t=t||{};var r=new XMLHttpRequest,o,a,u,h=t.body,p=t.headers||{};t.timeout&&(r.timeout=t.timeout),r.ontimeout=r.onerror=function(c){c.timeout=c.type=="timeout",s(c)},r.onabort=function(c){c.aborted=!0,s(c)},r.open(i,e.href||e),r.onload=function(){for(u=r.getAllResponseHeaders().trim().split(/[\r\n]+/),rh(r,r);a=u.shift();)a=a.split(": "),r.headers[a.shift().toLowerCase()]=a.join(": ");if(a=r.headers["content-type"],a&&~a.indexOf("application/json"))try{r.data=JSON.parse(r.data,t.reviver)}catch(c){return rh(r,c),s(c)}(r.status>=400?s:n)(r)},typeof FormData<"u"&&h instanceof FormData||h&&typeof h=="object"&&(p["content-type"]="application/json",h=JSON.stringify(h)),r.withCredentials=!!t.withCredentials;for(o in p)r.setRequestHeader(o,p[o]);r.send(h),t.signal&&t.signal.addEventListener("abort",function(){r.abort()})})}var op=ti.bind(ti,"GET"),ap=ti.bind(ti,"POST"),lp=ti.bind(ti,"PATCH"),cp=ti.bind(ti,"DELETE"),hp=ti.bind(ti,"PUT");const up=Object.freeze(Object.defineProperty({__proto__:null,del:cp,get:op,patch:lp,post:ap,put:hp,send:ti},Symbol.toStringTag,{value:"Module"})),fp=Ql(up);var oh;function dp(){if(oh)return pa;oh=1;var i=jo(),e=fp;function t(r){var o=Object.create(null);return r&&Object.keys(r).forEach(function(a){if(a!=="default"){var u=Object.getOwnPropertyDescriptor(r,a);Object.defineProperty(o,a,u.get?u:{enumerable:!0,get:function(){return r[a]}})}}),o.default=r,Object.freeze(o)}var n=t(e);let s=class{constructor(o,a={}){this.client=o,this.headers=a}get(o,a={}){return this.request("get",o,a)}post(o,a={}){return this.request("post",o,a)}del(o,a={}){return this.request("del",o,a)}put(o,a={}){return this.request("put",o,a)}request(o,a,u={}){return n[o](this.client.getHttpEndpoint(a),this.getOptions(u)).catch(h=>{var p;if(h.aborted)throw new i.AbortError("Request aborted");const c=h.statusCode,f=((p=h.data)===null||p===void 0?void 0:p.error)||h.statusMessage||h.message;throw!c&&!f?h:new i.ServerError(c,f)})}getOptions(o){return o.headers=Object.assign({},this.headers,o.headers),this.authToken&&(o.headers.Authorization=`Bearer ${this.authToken}`),typeof cc<"u"&&cc.sys&&cc.sys.isNative||(o.withCredentials=!0),o}};return pa.HTTP=s,pa}var ma={},lr={},ah;function pp(){if(ah)return lr;ah=1;var i=Xo;let e;function t(){if(!e)try{e=typeof cc<"u"&&cc.sys&&cc.sys.localStorage?cc.sys.localStorage:window.localStorage}catch{}return!e&&typeof globalThis.indexedDB<"u"&&(e=new o),e||(e={cache:{},setItem:function(a,u){this.cache[a]=u},getItem:function(a){this.cache[a]},removeItem:function(a){delete this.cache[a]}}),e}function n(a,u){t().setItem(a,u)}function s(a){t().removeItem(a)}function r(a,u){const h=t().getItem(a);typeof Promise>"u"||!(h instanceof Promise)?u(h):h.then(p=>u(p))}class o{constructor(){this.dbPromise=new Promise(u=>{const h=indexedDB.open("_colyseus_storage",1);h.onupgradeneeded=()=>h.result.createObjectStore("store"),h.onsuccess=()=>u(h.result)})}tx(u,h){return i.__awaiter(this,void 0,void 0,function*(){const c=(yield this.dbPromise).transaction("store",u).objectStore("store");return h(c)})}setItem(u,h){return this.tx("readwrite",p=>p.put(h,u)).then()}getItem(u){return i.__awaiter(this,void 0,void 0,function*(){const h=yield this.tx("readonly",p=>p.get(u));return new Promise(p=>{h.onsuccess=()=>p(h.result)})})}removeItem(u){return this.tx("readwrite",h=>h.delete(u)).then()}}return lr.getItem=r,lr.removeItem=s,lr.setItem=n,lr}var lh;function bf(){if(lh)return ma;lh=1;var i=Xo,e=pp(),t=rf(),n,s,r,o;let a=class{constructor(h){this.http=h,this.settings={path:"/auth",key:"colyseus-auth-token"},n.set(this,!1),s.set(this,void 0),r.set(this,void 0),o.set(this,t.createNanoEvents()),e.getItem(this.settings.key,p=>this.token=p)}set token(h){this.http.authToken=h}get token(){return this.http.authToken}onChange(h){const p=i.__classPrivateFieldGet(this,o,"f").on("change",h);return i.__classPrivateFieldGet(this,n,"f")||i.__classPrivateFieldSet(this,s,new Promise((c,f)=>{this.getUserData().then(m=>{this.emitChange(Object.assign(Object.assign({},m),{token:this.token}))}).catch(m=>{this.emitChange({user:null,token:void 0})}).finally(()=>{c()})}),"f"),i.__classPrivateFieldSet(this,n,!0,"f"),p}getUserData(){return i.__awaiter(this,void 0,void 0,function*(){if(this.token)return(yield this.http.get(`${this.settings.path}/userdata`)).data;throw new Error("missing auth.token")})}registerWithEmailAndPassword(h,p,c){return i.__awaiter(this,void 0,void 0,function*(){const f=(yield this.http.post(`${this.settings.path}/register`,{body:{email:h,password:p,options:c}})).data;return this.emitChange(f),f})}signInWithEmailAndPassword(h,p){return i.__awaiter(this,void 0,void 0,function*(){const c=(yield this.http.post(`${this.settings.path}/login`,{body:{email:h,password:p}})).data;return this.emitChange(c),c})}signInAnonymously(h){return i.__awaiter(this,void 0,void 0,function*(){const p=(yield this.http.post(`${this.settings.path}/anonymous`,{body:{options:h}})).data;return this.emitChange(p),p})}sendPasswordResetEmail(h){return i.__awaiter(this,void 0,void 0,function*(){return(yield this.http.post(`${this.settings.path}/forgot-password`,{body:{email:h}})).data})}signInWithProvider(h){return i.__awaiter(this,arguments,void 0,function*(p,c={}){return new Promise((f,m)=>{const g=c.width||480,y=c.height||768,x=this.token?`?token=${this.token}`:"",_=`Login with ${p[0].toUpperCase()+p.substring(1)}`,T=this.http.client.getHttpEndpoint(`${c.prefix||`${this.settings.path}/provider`}/${p}${x}`),C=screen.width/2-g/2,E=screen.height/2-y/2;i.__classPrivateFieldSet(this,r,window.open(T,_,"toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width="+g+", height="+y+", top="+E+", left="+C),"f");const L=O=>{O.data.user===void 0&&O.data.token===void 0||(clearInterval(I),i.__classPrivateFieldGet(this,r,"f").close(),i.__classPrivateFieldSet(this,r,void 0,"f"),window.removeEventListener("message",L),O.data.error!==void 0?m(O.data.error):(f(O.data),this.emitChange(O.data)))},I=setInterval(()=>{(!i.__classPrivateFieldGet(this,r,"f")||i.__classPrivateFieldGet(this,r,"f").closed)&&(i.__classPrivateFieldSet(this,r,void 0,"f"),m("cancelled"),window.removeEventListener("message",L))},200);window.addEventListener("message",L)})})}signOut(){return i.__awaiter(this,void 0,void 0,function*(){this.emitChange({user:null,token:null})})}emitChange(h){h.token!==void 0&&(this.token=h.token,h.token===null?e.removeItem(this.settings.key):e.setItem(this.settings.key,h.token)),i.__classPrivateFieldGet(this,o,"f").emit("change",h)}};return n=new WeakMap,s=new WeakMap,r=new WeakMap,o=new WeakMap,ma.Auth=a,ma}var ga={},ch;function mp(){if(ch)return ga;ch=1;function i(e){var t;const n=((t=window==null?void 0:window.location)===null||t===void 0?void 0:t.hostname)||"localhost",s=e.hostname.split("."),r=!e.hostname.includes("trycloudflare.com")&&!e.hostname.includes("discordsays.com")&&s.length>2?`/${s[0]}`:"";return e.pathname.startsWith("/.proxy")?`${e.protocol}//${n}${r}${e.pathname}${e.search}`:`${e.protocol}//${n}/.proxy/colyseus${r}${e.pathname}${e.search}`}return ga.discordURLBuilder=i,ga}var hh;function gp(){if(hh)return Gr;hh=1;var i=Xo,e=jo(),t=Ef(),n=dp(),s=bf(),r=mp(),o;class a extends Error{constructor(c,f){super(c),this.code=f,this.name="MatchMakeError",Object.setPrototypeOf(this,a.prototype)}}const u=typeof window<"u"&&typeof((o=window==null?void 0:window.location)===null||o===void 0?void 0:o.hostname)<"u"?`${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}`:"ws://127.0.0.1:2567";let h=class{constructor(c=u,f){var m,g;if(typeof c=="string"){const y=c.startsWith("/")?new URL(c,u):new URL(c),x=y.protocol==="https:"||y.protocol==="wss:",_=Number(y.port||(x?443:80));this.settings={hostname:y.hostname,pathname:y.pathname,port:_,secure:x,searchParams:y.searchParams.toString()||void 0}}else c.port===void 0&&(c.port=c.secure?443:80),c.pathname===void 0&&(c.pathname=""),this.settings=c;this.settings.pathname.endsWith("/")&&(this.settings.pathname=this.settings.pathname.slice(0,-1)),this.http=new n.HTTP(this,(f==null?void 0:f.headers)||{}),this.auth=new s.Auth(this.http),this.urlBuilder=f==null?void 0:f.urlBuilder,!this.urlBuilder&&typeof window<"u"&&(!((g=(m=window==null?void 0:window.location)===null||m===void 0?void 0:m.hostname)===null||g===void 0)&&g.includes("discordsays.com"))&&(this.urlBuilder=r.discordURLBuilder,console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))}joinOrCreate(c){return i.__awaiter(this,arguments,void 0,function*(f,m={},g){return yield this.createMatchMakeRequest("joinOrCreate",f,m,g)})}create(c){return i.__awaiter(this,arguments,void 0,function*(f,m={},g){return yield this.createMatchMakeRequest("create",f,m,g)})}join(c){return i.__awaiter(this,arguments,void 0,function*(f,m={},g){return yield this.createMatchMakeRequest("join",f,m,g)})}joinById(c){return i.__awaiter(this,arguments,void 0,function*(f,m={},g){return yield this.createMatchMakeRequest("joinById",f,m,g)})}reconnect(c,f){return i.__awaiter(this,void 0,void 0,function*(){if(typeof c=="string"&&typeof f=="string")throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");const[m,g]=c.split(":");if(!m||!g)throw new Error(`Invalid reconnection token format.
The format should be roomId:reconnectionToken`);return yield this.createMatchMakeRequest("reconnect",m,{reconnectionToken:g},f)})}consumeSeatReservation(c,f,m){return i.__awaiter(this,void 0,void 0,function*(){const g=this.createRoom(c.room.name,f);g.roomId=c.room.roomId,g.sessionId=c.sessionId;const y={sessionId:g.sessionId};c.reconnectionToken&&(y.reconnectionToken=c.reconnectionToken);const x=m||g;return g.connect(this.buildEndpoint(c.room,y,c.protocol),c.devMode&&(()=>i.__awaiter(this,void 0,void 0,function*(){console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${g.roomId}'...`);let _=0,T=8;const C=()=>i.__awaiter(this,void 0,void 0,function*(){_++;try{yield this.consumeSeatReservation(c,f,x),console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${g.roomId}'`)}catch{_<T?(console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${_} out of ${T})`),setTimeout(C,2e3)):console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)}});setTimeout(C,2e3)})),x,c,this.http.headers),new Promise((_,T)=>{const C=(E,L)=>T(new e.ServerError(E,L));x.onError.once(C),x.onJoin.once(()=>{x.onError.remove(C),_(x)})})})}createMatchMakeRequest(c,f){return i.__awaiter(this,arguments,void 0,function*(m,g,y={},x,_){const T=(yield this.http.post(`matchmake/${m}/${g}`,{headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(y)})).data;if(T.error)throw new a(T.error,T.code);return m==="reconnect"&&(T.reconnectionToken=y.reconnectionToken),yield this.consumeSeatReservation(T,x,_)})}createRoom(c,f){return new t.Room(c,f)}buildEndpoint(c,f={},m="ws"){let g=this.settings.searchParams||"";this.http.authToken&&(f._authToken=this.http.authToken);for(const _ in f)f.hasOwnProperty(_)&&(g+=(g?"&":"")+`${_}=${f[_]}`);m==="h3"&&(m="http");let y=this.settings.secure?`${m}s://`:`${m}://`;c.publicAddress?y+=`${c.publicAddress}`:y+=`${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;const x=`${y}/${c.processId}/${c.roomId}?${g}`;return this.urlBuilder?this.urlBuilder(new URL(x)):x}getHttpEndpoint(c=""){const f=c.startsWith("/")?c:`/${c}`;let m=`${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${f}`;return this.settings.searchParams&&(m+=`?${this.settings.searchParams}`),this.urlBuilder?this.urlBuilder(new URL(m)):m}getEndpointPort(){return this.settings.port!==80&&this.settings.port!==443?`:${this.settings.port}`:""}};return h.VERSION="0.16.22",Gr.Client=h,Gr.MatchMakeError=a,Gr}var _a={},uh;function _p(){if(uh)return _a;uh=1;let i=class{setState(t){}getState(){return null}patch(t){}teardown(){}handshake(t){}};return _a.NoneSerializer=i,_a}var fh;function vp(){return fh||(fh=1,(function(i){hd();var e=gp(),t=nf(),n=Ef(),s=bf(),r=jo(),o=of(),a=_p(),u=sf();u.registerSerializer("schema",o.SchemaSerializer),u.registerSerializer("none",a.NoneSerializer),i.Client=e.Client,i.MatchMakeError=e.MatchMakeError,Object.defineProperty(i,"ErrorCode",{enumerable:!0,get:function(){return t.ErrorCode}}),Object.defineProperty(i,"Protocol",{enumerable:!0,get:function(){return t.Protocol}}),i.Room=n.Room,i.Auth=s.Auth,i.ServerError=r.ServerError,i.SchemaSerializer=o.SchemaSerializer,i.getStateCallbacks=o.getStateCallbacks,i.registerSerializer=u.registerSerializer})(sa)),sa}var xp=vp();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="180",Hi={ROTATE:0,DOLLY:1,PAN:2},ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yp=0,dh=1,Sp=2,ac=1,Mp=2,Si=3,Xi=0,Cn=1,Jn=2,Vi=0,Gs=1,ph=2,mh=3,gh=4,Ep=5,as=100,bp=101,Tp=102,wp=103,Ap=104,Rp=200,Cp=201,Pp=202,Ip=203,ol=204,al=205,Dp=206,Lp=207,Op=208,Up=209,Np=210,Fp=211,Bp=212,kp=213,zp=214,ll=0,cl=1,hl=2,js=3,ul=4,fl=5,dl=6,pl=7,lc=0,Hp=1,Vp=2,Gi=0,Gp=1,Wp=2,$p=3,Tf=4,Xp=5,jp=6,qp=7,wf=300,qs=301,Ys=302,ml=303,gl=304,Zo=306,Fo=1e3,hs=1001,_l=1002,Fn=1003,Yp=1004,Yr=1005,Vn=1006,va=1007,bi=1008,ui=1009,Af=1010,Rf=1011,Er=1012,hc=1013,us=1014,li=1015,Or=1016,uc=1017,fc=1018,br=1020,Cf=35902,Pf=35899,If=1021,Df=1022,Gn=1023,Tr=1026,wr=1027,Jo=1028,dc=1029,Lf=1030,pc=1031,mc=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,vl=35840,xl=35841,yl=35842,Sl=35843,Ml=36196,El=37492,bl=37496,Tl=37808,wl=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Dl=37815,Ll=37816,Ol=37817,Ul=37818,Nl=37819,Fl=37820,Bl=37821,kl=36492,zl=36494,Hl=36495,Vl=36283,Gl=36284,Wl=36285,$l=36286,Kp=3200,Zp=3201,gc=0,Jp=1,Fi="",_n="srgb",Ks="srgb-linear",Bo="linear",Ct="srgb",Ss=7680,_h=519,Qp=512,em=513,tm=514,Of=515,nm=516,im=517,sm=518,rm=519,vh=35044,xh="300 es",ci=2e3,ko=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yh=1234567;const xr=Math.PI/180,Ar=180/Math.PI;function Js(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function _c(i,e){return(i%e+e)%e}function om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function am(i,e,t){return i!==e?(t-i)/(e-i):0}function yr(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return yr(i,e,1-Math.exp(-t*n))}function cm(i,e=1){return e-Math.abs(_c(i,e*2)-e)}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dm(i,e){return i+Math.random()*(e-i)}function pm(i){return i*(.5-Math.random())}function mm(i){i!==void 0&&(yh=i);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(i){return i*xr}function _m(i){return i*Ar}function vm(i){return(i&i-1)===0&&i!==0}function xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ym(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),u=o(t/2),h=r((e+n)/2),p=o((e+n)/2),c=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*p,u*c,u*f,a*h);break;case"YZY":i.set(u*f,a*p,u*c,a*h);break;case"ZXZ":i.set(u*c,u*f,a*p,a*h);break;case"XZX":i.set(a*p,u*g,u*m,a*h);break;case"YXY":i.set(u*m,a*p,u*g,a*h);break;case"ZYZ":i.set(u*g,u*m,a*p,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zn={DEG2RAD:xr,RAD2DEG:Ar,generateUUID:Js,clamp:dt,euclideanModulo:_c,mapLinear:om,inverseLerp:am,lerp:yr,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:fm,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:_m,isPowerOfTwo:vm,ceilPowerOfTwo:xm,floorPowerOfTwo:ym,setQuaternionFromProperEuler:Sm,normalize:Mn,denormalize:Fs};class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let u=n[s+0],h=n[s+1],p=n[s+2],c=n[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=c;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(c!==y||u!==f||h!==m||p!==g){let x=1-a;const _=u*f+h*m+p*g+c*y,T=_>=0?1:-1,C=1-_*_;if(C>Number.EPSILON){const L=Math.sqrt(C),I=Math.atan2(L,_*T);x=Math.sin(x*I)/L,a=Math.sin(a*I)/L}const E=a*T;if(u=u*x+f*E,h=h*x+m*E,p=p*x+g*E,c=c*x+y*E,x===1-a){const L=1/Math.sqrt(u*u+h*h+p*p+c*c);u*=L,h*=L,p*=L,c*=L}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],u=n[s+1],h=n[s+2],p=n[s+3],c=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+p*c+u*m-h*f,e[t+1]=u*g+p*f+h*c-a*m,e[t+2]=h*g+p*m+a*f-u*c,e[t+3]=p*g-a*c-u*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,u=Math.sin,h=a(n/2),p=a(s/2),c=a(r/2),f=u(n/2),m=u(s/2),g=u(r/2);switch(o){case"XYZ":this._x=f*p*c+h*m*g,this._y=h*m*c-f*p*g,this._z=h*p*g+f*m*c,this._w=h*p*c-f*m*g;break;case"YXZ":this._x=f*p*c+h*m*g,this._y=h*m*c-f*p*g,this._z=h*p*g-f*m*c,this._w=h*p*c+f*m*g;break;case"ZXY":this._x=f*p*c-h*m*g,this._y=h*m*c+f*p*g,this._z=h*p*g+f*m*c,this._w=h*p*c-f*m*g;break;case"ZYX":this._x=f*p*c-h*m*g,this._y=h*m*c+f*p*g,this._z=h*p*g-f*m*c,this._w=h*p*c+f*m*g;break;case"YZX":this._x=f*p*c+h*m*g,this._y=h*m*c+f*p*g,this._z=h*p*g-f*m*c,this._w=h*p*c-f*m*g;break;case"XZY":this._x=f*p*c-h*m*g,this._y=h*m*c-f*p*g,this._z=h*p*g+f*m*c,this._w=h*p*c+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],u=t[9],h=t[2],p=t[6],c=t[10],f=n+a+c;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(p-u)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>c){const m=2*Math.sqrt(1+n-a-c);this._w=(p-u)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>c){const m=2*Math.sqrt(1+a-n-c);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(u+p)/m}else{const m=2*Math.sqrt(1+c-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(u+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+o*a+s*h-r*u,this._y=s*p+o*u+r*a-n*h,this._z=r*p+o*h+n*u-s*a,this._w=o*p-n*a-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const u=1-a*a;if(u<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const h=Math.sqrt(u),p=Math.atan2(h,a),c=Math.sin((1-t)*p)/h,f=Math.sin(t*p)/h;return this._w=o*c+this._w*f,this._x=n*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,u=e.w,h=2*(o*s-a*n),p=2*(a*t-r*s),c=2*(r*n-o*t);return this.x=t+u*h+o*c-a*p,this.y=n+u*p+a*h-r*c,this.z=s+u*c+r*p-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,u=t.z;return this.x=s*u-r*a,this.y=r*o-n*u,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new $,Sh=new fs;class lt{constructor(e,t,n,s,r,o,a,u,h){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,h)}set(e,t,n,s,r,o,a,u,h){const p=this.elements;return p[0]=e,p[1]=s,p[2]=a,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=o,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],u=n[6],h=n[1],p=n[4],c=n[7],f=n[2],m=n[5],g=n[8],y=s[0],x=s[3],_=s[6],T=s[1],C=s[4],E=s[7],L=s[2],I=s[5],O=s[8];return r[0]=o*y+a*T+u*L,r[3]=o*x+a*C+u*I,r[6]=o*_+a*E+u*O,r[1]=h*y+p*T+c*L,r[4]=h*x+p*C+c*I,r[7]=h*_+p*E+c*O,r[2]=f*y+m*T+g*L,r[5]=f*x+m*C+g*I,r[8]=f*_+m*E+g*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],h=e[7],p=e[8];return t*o*p-t*a*h-n*r*p+n*a*u+s*r*h-s*o*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],h=e[7],p=e[8],c=p*o-a*h,f=a*u-p*r,m=h*r-o*u,g=t*c+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=c*y,e[1]=(s*h-p*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(p*t-s*u)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(n*u-h*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*a)+o+e,-s*h,s*u,-s*(-h*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new lt;function Uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mm(){const i=Rr("canvas");return i.style.display="block",i}const Mh={};function Cr(i){i in Mh||(Mh[i]=!0,console.warn(i))}function Em(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Eh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){const i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:Eh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Eh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const Mt=bm();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ms;class Tm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=Rr("canvas")),Ms.width=e.width,Ms.height=e.height;const s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wm=0;class vc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Am=0;const Ma=new $;class vn extends ps{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=hs,s=hs,r=Vn,o=bi,a=Gn,u=ui,h=vn.DEFAULT_ANISOTROPY,p=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Js(),this.name="",this.source=new vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=u,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ma).x}get height(){return this.source.getSize(Ma).y}get depth(){return this.source.getSize(Ma).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fo:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fo:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=wf;vn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,n=0,s=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,h=u[0],p=u[4],c=u[8],f=u[1],m=u[5],g=u[9],y=u[2],x=u[6],_=u[10];if(Math.abs(p-f)<.01&&Math.abs(c-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(p+f)<.1&&Math.abs(c+y)<.1&&Math.abs(g+x)<.1&&Math.abs(h+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(h+1)/2,E=(m+1)/2,L=(_+1)/2,I=(p+f)/4,O=(c+y)/4,F=(g+x)/4;return C>E&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=I/n,r=O/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=O/r,s=F/r),this.set(n,s,r,t),this}let T=Math.sqrt((x-g)*(x-g)+(c-y)*(c-y)+(f-p)*(f-p));return Math.abs(T)<.001&&(T=1),this.x=(x-g)/T,this.y=(c-y)/T,this.z=(f-p)/T,this.w=Math.acos((h+m+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rm extends ps{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new vn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends Rm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nf extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cm extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),Zr.subVectors(this.max,cr),Es.subVectors(e.a,cr),bs.subVectors(e.b,cr),Ts.subVectors(e.c,cr),Ci.subVectors(bs,Es),Pi.subVectors(Ts,bs),Qi.subVectors(Es,Ts);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!Ea(t,Es,bs,Ts,Zr)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,Es,bs,Ts,Zr))?!1:(Jr.crossVectors(Ci,Pi),t=[Jr.x,Jr.y,Jr.z],Ea(t,Es,bs,Ts,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new $,new $,new $,new $,new $,new $,new $,new $],qn=new $,Kr=new qi,Es=new $,bs=new $,Ts=new $,Ci=new $,Pi=new $,Qi=new $,cr=new $,Zr=new $,Jr=new $,es=new $;function Ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);const a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),u=e.dot(es),h=t.dot(es),p=n.dot(es);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>a)return!1}return!0}const Pm=new qi,hr=new $,ba=new $;class Qs{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(ba)),this.expandByPoint(hr.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new $,Ta=new $,Qr=new $,Ii=new $,wa=new $,eo=new $,Aa=new $;class Qo{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ta.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=Ii.dot(this.direction),u=-Ii.dot(Qr),h=Ii.lengthSq(),p=Math.abs(1-o*o);let c,f,m,g;if(p>0)if(c=o*u-a,f=o*a-u,g=r*p,c>=0)if(f>=-g)if(f<=g){const y=1/p;c*=y,f*=y,m=c*(c+o*f+2*a)+f*(o*c+f+2*u)+h}else f=r,c=Math.max(0,-(o*f+a)),m=-c*c+f*(f+2*u)+h;else f=-r,c=Math.max(0,-(o*f+a)),m=-c*c+f*(f+2*u)+h;else f<=-g?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-u),r),m=-c*c+f*(f+2*u)+h):f<=g?(c=0,f=Math.min(Math.max(-r,-u),r),m=f*(f+2*u)+h):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-u),r),m=-c*c+f*(f+2*u)+h);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),m=-c*c+f*(f+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ta).addScaledVector(Qr,f),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,u;const h=1/this.direction.x,p=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),p>=0?(r=(e.min.y-f.y)*p,o=(e.max.y-f.y)*p):(r=(e.max.y-f.y)*p,o=(e.min.y-f.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-f.z)*c,u=(e.max.z-f.z)*c):(a=(e.max.z-f.z)*c,u=(e.min.z-f.z)*c),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){wa.subVectors(t,e),eo.subVectors(n,e),Aa.crossVectors(wa,eo);let o=this.direction.dot(Aa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);const u=a*this.direction.dot(eo.crossVectors(Ii,eo));if(u<0)return null;const h=a*this.direction.dot(wa.cross(Ii));if(h<0||u+h>o)return null;const p=-a*Ii.dot(Aa);return p<0?null:this.at(p/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut{constructor(e,t,n,s,r,o,a,u,h,p,c,f,m,g,y,x){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,h,p,c,f,m,g,y,x)}set(e,t,n,s,r,o,a,u,h,p,c,f,m,g,y,x){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=u,_[2]=h,_[6]=p,_[10]=c,_[14]=f,_[3]=m,_[7]=g,_[11]=y,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const f=o*p,m=o*c,g=a*p,y=a*c;t[0]=u*p,t[4]=-u*c,t[8]=h,t[1]=m+g*h,t[5]=f-y*h,t[9]=-a*u,t[2]=y-f*h,t[6]=g+m*h,t[10]=o*u}else if(e.order==="YXZ"){const f=u*p,m=u*c,g=h*p,y=h*c;t[0]=f+y*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*c,t[5]=o*p,t[9]=-a,t[2]=m*a-g,t[6]=y+f*a,t[10]=o*u}else if(e.order==="ZXY"){const f=u*p,m=u*c,g=h*p,y=h*c;t[0]=f-y*a,t[4]=-o*c,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*p,t[9]=y-f*a,t[2]=-o*h,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){const f=o*p,m=o*c,g=a*p,y=a*c;t[0]=u*p,t[4]=g*h-m,t[8]=f*h+y,t[1]=u*c,t[5]=y*h+f,t[9]=m*h-g,t[2]=-h,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){const f=o*u,m=o*h,g=a*u,y=a*h;t[0]=u*p,t[4]=y-f*c,t[8]=g*c+m,t[1]=c,t[5]=o*p,t[9]=-a*p,t[2]=-h*p,t[6]=m*c+g,t[10]=f-y*c}else if(e.order==="XZY"){const f=o*u,m=o*h,g=a*u,y=a*h;t[0]=u*p,t[4]=-c,t[8]=h*p,t[1]=f*c+y,t[5]=o*p,t[9]=m*c-g,t[2]=g*c-m,t[6]=a*p,t[10]=y*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Dm)}lookAt(e,t,n){const s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Di.crossVectors(n,Dn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Di.crossVectors(n,Dn)),Di.normalize(),to.crossVectors(Dn,Di),s[0]=Di.x,s[4]=to.x,s[8]=Dn.x,s[1]=Di.y,s[5]=to.y,s[9]=Dn.y,s[2]=Di.z,s[6]=to.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],u=n[8],h=n[12],p=n[1],c=n[5],f=n[9],m=n[13],g=n[2],y=n[6],x=n[10],_=n[14],T=n[3],C=n[7],E=n[11],L=n[15],I=s[0],O=s[4],F=s[8],w=s[12],A=s[1],k=s[5],Z=s[9],P=s[13],H=s[2],z=s[6],B=s[10],W=s[14],X=s[3],fe=s[7],de=s[11],Me=s[15];return r[0]=o*I+a*A+u*H+h*X,r[4]=o*O+a*k+u*z+h*fe,r[8]=o*F+a*Z+u*B+h*de,r[12]=o*w+a*P+u*W+h*Me,r[1]=p*I+c*A+f*H+m*X,r[5]=p*O+c*k+f*z+m*fe,r[9]=p*F+c*Z+f*B+m*de,r[13]=p*w+c*P+f*W+m*Me,r[2]=g*I+y*A+x*H+_*X,r[6]=g*O+y*k+x*z+_*fe,r[10]=g*F+y*Z+x*B+_*de,r[14]=g*w+y*P+x*W+_*Me,r[3]=T*I+C*A+E*H+L*X,r[7]=T*O+C*k+E*z+L*fe,r[11]=T*F+C*Z+E*B+L*de,r[15]=T*w+C*P+E*W+L*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],u=e[9],h=e[13],p=e[2],c=e[6],f=e[10],m=e[14],g=e[3],y=e[7],x=e[11],_=e[15];return g*(+r*u*c-s*h*c-r*a*f+n*h*f+s*a*m-n*u*m)+y*(+t*u*m-t*h*f+r*o*f-s*o*m+s*h*p-r*u*p)+x*(+t*h*c-t*a*m-r*o*c+n*o*m+r*a*p-n*h*p)+_*(-s*a*p-t*u*c+t*a*f+s*o*c-n*o*f+n*u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],h=e[7],p=e[8],c=e[9],f=e[10],m=e[11],g=e[12],y=e[13],x=e[14],_=e[15],T=c*x*h-y*f*h+y*u*m-a*x*m-c*u*_+a*f*_,C=g*f*h-p*x*h-g*u*m+o*x*m+p*u*_-o*f*_,E=p*y*h-g*c*h+g*a*m-o*y*m-p*a*_+o*c*_,L=g*c*u-p*y*u-g*a*f+o*y*f+p*a*x-o*c*x,I=t*T+n*C+s*E+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=T*O,e[1]=(y*f*r-c*x*r-y*s*m+n*x*m+c*s*_-n*f*_)*O,e[2]=(a*x*r-y*u*r+y*s*h-n*x*h-a*s*_+n*u*_)*O,e[3]=(c*u*r-a*f*r-c*s*h+n*f*h+a*s*m-n*u*m)*O,e[4]=C*O,e[5]=(p*x*r-g*f*r+g*s*m-t*x*m-p*s*_+t*f*_)*O,e[6]=(g*u*r-o*x*r-g*s*h+t*x*h+o*s*_-t*u*_)*O,e[7]=(o*f*r-p*u*r+p*s*h-t*f*h-o*s*m+t*u*m)*O,e[8]=E*O,e[9]=(g*c*r-p*y*r-g*n*m+t*y*m+p*n*_-t*c*_)*O,e[10]=(o*y*r-g*a*r+g*n*h-t*y*h-o*n*_+t*a*_)*O,e[11]=(p*a*r-o*c*r-p*n*h+t*c*h+o*n*m-t*a*m)*O,e[12]=L*O,e[13]=(p*y*s-g*c*s+g*n*f-t*y*f-p*n*x+t*c*x)*O,e[14]=(g*a*s-o*y*s-g*n*u+t*y*u+o*n*x-t*a*x)*O,e[15]=(o*c*s-p*a*s+p*n*u-t*c*u-o*n*f+t*a*f)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,u=e.z,h=r*o,p=r*a;return this.set(h*o+n,h*a-s*u,h*u+s*a,0,h*a+s*u,p*a+n,p*u-s*o,0,h*u-s*a,p*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,u=t._w,h=r+r,p=o+o,c=a+a,f=r*h,m=r*p,g=r*c,y=o*p,x=o*c,_=a*c,T=u*h,C=u*p,E=u*c,L=n.x,I=n.y,O=n.z;return s[0]=(1-(y+_))*L,s[1]=(m+E)*L,s[2]=(g-C)*L,s[3]=0,s[4]=(m-E)*I,s[5]=(1-(f+_))*I,s[6]=(x+T)*I,s[7]=0,s[8]=(g+C)*O,s[9]=(x-T)*O,s[10]=(1-(f+y))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);const h=1/r,p=1/o,c=1/a;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=p,Yn.elements[5]*=p,Yn.elements[6]*=p,Yn.elements[8]*=c,Yn.elements[9]*=c,Yn.elements[10]*=c,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ci,u=!1){const h=this.elements,p=2*r/(t-e),c=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s);let g,y;if(u)g=r/(o-r),y=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=p,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,u=!1){const h=this.elements,p=2/(t-e),c=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s);let g,y;if(u)g=1/(o-r),y=o/(o-r);else if(a===ci)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=p,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ws=new $,Yn=new Ut,Im=new $(0,0,0),Dm=new $(1,1,1),Di=new $,to=new $,Dn=new $,Th=new Ut,wh=new fs;class ni{constructor(e=0,t=0,n=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],u=s[1],h=s[5],p=s[9],c=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lm=0;const Ah=new $,As=new fs,vi=new Ut,no=new $,ur=new $,Om=new $,Um=new fs,Rh=new $(1,0,0),Ch=new $(0,1,0),Ph=new $(0,0,1),Ih={type:"added"},Nm={type:"removed"},Rs={type:"childadded",child:null},Ra={type:"childremoved",child:null};class rn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new $,t=new ni,n=new fs,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new lt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ch,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ch,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ur,no,this.up):vi.lookAt(no,ur,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(vi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){const c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,h=this.material.length;u<h;u++)a.push(r(e.materials,this.material[u]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];s.animations.push(r(e.animations,u))}}if(t){const a=o(e.geometries),u=o(e.materials),h=o(e.textures),p=o(e.images),c=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const u=[];for(const h in a){const p=a[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new $(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new $,xi=new $,Ca=new $,yi=new $,Cs=new $,Ps=new $,Dh=new $,Pa=new $,Ia=new $,Da=new $,La=new $t,Oa=new $t,Ua=new $t;class Qn{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),xi.subVectors(n,t),Ca.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(xi),u=Kn.dot(Ca),h=xi.dot(xi),p=xi.dot(Ca),c=o*h-a*a;if(c===0)return r.set(0,0,0),null;const f=1/c,m=(h*u-a*p)*f,g=(o*p-a*u)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,u){return this.getBarycoord(e,t,n,s,yi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,yi.x),u.addScaledVector(o,yi.y),u.addScaledVector(a,yi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return La.setScalar(0),Oa.setScalar(0),Ua.setScalar(0),La.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,n),Ua.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Oa,r.y),o.addScaledVector(Ua,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),xi.subVectors(e,t),Kn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Kn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Cs.subVectors(s,n),Ps.subVectors(r,n),Pa.subVectors(e,n);const u=Cs.dot(Pa),h=Ps.dot(Pa);if(u<=0&&h<=0)return t.copy(n);Ia.subVectors(e,s);const p=Cs.dot(Ia),c=Ps.dot(Ia);if(p>=0&&c<=p)return t.copy(s);const f=u*c-p*h;if(f<=0&&u>=0&&p<=0)return o=u/(u-p),t.copy(n).addScaledVector(Cs,o);Da.subVectors(e,r);const m=Cs.dot(Da),g=Ps.dot(Da);if(g>=0&&m<=g)return t.copy(r);const y=m*h-u*g;if(y<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(n).addScaledVector(Ps,a);const x=p*g-m*c;if(x<=0&&c-p>=0&&m-g>=0)return Dh.subVectors(r,s),a=(c-p)/(c-p+(m-g)),t.copy(s).addScaledVector(Dh,a);const _=1/(x+y+f);return o=y*_,a=f*_,t.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},io={h:0,s:0,l:0};function Na(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=_c(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Na(o,r,e+1/3),this.g=Na(o,r,e),this.b=Na(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Mt.workingToColorSpace(gn.copy(this),e),Math.round(dt(gn.r*255,0,255))*65536+Math.round(dt(gn.g*255,0,255))*256+Math.round(dt(gn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(gn.copy(this),t);const n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let u,h;const p=(a+o)/2;if(a===o)u=0,h=0;else{const c=o-a;switch(h=p<=.5?c/(o+a):c/(2-o-a),o){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=_n){Mt.workingToColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,s=gn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(io);const n=yr(Li.h,io.h,t),s=yr(Li.s,io.s,t),r=yr(Li.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new mt;mt.NAMES=Ff;let Fm=0;class ms extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Gs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const u=r[a];delete u.metadata,o.push(u)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zo extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new $,so=new st;let Bm=0;class ei{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}}class yc extends ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bf extends ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends ei{constructor(e,t,n){super(new Float32Array(e),t,n)}}let km=0;const Bn=new Ut,Fa=new rn,Is=new $,Ln=new qi,fr=new qi,cn=new $;class wn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?Bf:yc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Ln.min,fr.min),Ln.expandByPoint(cn),cn.addVectors(Ln.max,fr.max),Ln.expandByPoint(cn)):(Ln.expandByPoint(fr.min),Ln.expandByPoint(fr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],u=this.morphTargetsRelative;for(let h=0,p=a.count;h<p;h++)cn.fromBufferAttribute(a,h),u&&(Is.fromBufferAttribute(e,h),cn.add(Is)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let F=0;F<n.count;F++)a[F]=new $,u[F]=new $;const h=new $,p=new $,c=new $,f=new st,m=new st,g=new st,y=new $,x=new $;function _(F,w,A){h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,w),c.fromBufferAttribute(n,A),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,A),p.sub(h),c.sub(h),m.sub(f),g.sub(f);const k=1/(m.x*g.y-g.x*m.y);isFinite(k)&&(y.copy(p).multiplyScalar(g.y).addScaledVector(c,-m.y).multiplyScalar(k),x.copy(c).multiplyScalar(m.x).addScaledVector(p,-g.x).multiplyScalar(k),a[F].add(y),a[w].add(y),a[A].add(y),u[F].add(x),u[w].add(x),u[A].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,w=T.length;F<w;++F){const A=T[F],k=A.start,Z=A.count;for(let P=k,H=k+Z;P<H;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const C=new $,E=new $,L=new $,I=new $;function O(F){L.fromBufferAttribute(s,F),I.copy(L);const w=a[F];C.copy(w),C.sub(L.multiplyScalar(L.dot(w))).normalize(),E.crossVectors(I,w);const k=E.dot(u[F])<0?-1:1;o.setXYZW(F,C.x,C.y,C.z,k)}for(let F=0,w=T.length;F<w;++F){const A=T[F],k=A.start,Z=A.count;for(let P=k,H=k+Z;P<H;P+=3)O(e.getX(P+0)),O(e.getX(P+1)),O(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,a=new $,u=new $,h=new $,p=new $,c=new $;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),p.subVectors(o,r),c.subVectors(s,r),p.cross(c),a.fromBufferAttribute(n,g),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),a.add(p),u.add(p),h.add(p),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,u.x,u.y,u.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),p.subVectors(o,r),c.subVectors(s,r),p.cross(c),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,u){const h=a.array,p=a.itemSize,c=a.normalized,f=new h.constructor(u.length*p);let m=0,g=0;for(let y=0,x=u.length;y<x;y++){a.isInterleavedBufferAttribute?m=u[y]*a.data.stride+a.offset:m=u[y]*p;for(let _=0;_<p;_++)f[g++]=h[m++]}return new ei(f,p,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wn,n=this.index.array,s=this.attributes;for(const a in s){const u=s[a],h=e(u,n);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const u=[],h=r[a];for(let p=0,c=h.length;p<c;p++){const f=h[p],m=e(f,n);u.push(m)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],p=[];for(let c=0,f=h.length;c<f;c++){const m=h[c];p.push(m.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const p=s[h];this.setAttribute(h,p.clone(t))}const r=e.morphAttributes;for(const h in r){const p=[],c=r[h];for(let f=0,m=c.length;f<m;f++)p.push(c[f].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,p=o.length;h<p;h++){const c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new Ut,ts=new Qo,ro=new Qs,Oh=new $,oo=new $,ao=new $,lo=new $,Ba=new $,co=new $,Uh=new $,ho=new $;class Yt extends rn{constructor(e=new wn,t=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let u=0,h=r.length;u<h;u++){const p=a[u],c=r[u];p!==0&&(Ba.fromBufferAttribute(c,e),o?co.addScaledVector(Ba,p):co.addScaledVector(Ba.sub(t),p))}t.add(co)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ro.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ro,Oh)===null||ts.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),ts.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,c=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const x=f[g],_=o[x.materialIndex],T=Math.max(x.start,m.start),C=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let E=T,L=C;E<L;E+=3){const I=a.getX(E),O=a.getX(E+1),F=a.getX(E+2);s=uo(this,_,e,n,h,p,c,I,O,F),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let x=g,_=y;x<_;x+=3){const T=a.getX(x),C=a.getX(x+1),E=a.getX(x+2);s=uo(this,o,e,n,h,p,c,T,C,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const x=f[g],_=o[x.materialIndex],T=Math.max(x.start,m.start),C=Math.min(u.count,Math.min(x.start+x.count,m.start+m.count));for(let E=T,L=C;E<L;E+=3){const I=E,O=E+1,F=E+2;s=uo(this,_,e,n,h,p,c,I,O,F),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),y=Math.min(u.count,m.start+m.count);for(let x=g,_=y;x<_;x+=3){const T=x,C=x+1,E=x+2;s=uo(this,o,e,n,h,p,c,T,C,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function zm(i,e,t,n,s,r,o,a){let u;if(e.side===Cn?u=n.intersectTriangle(o,r,s,!0,a):u=n.intersectTriangle(s,r,o,e.side===Xi,a),u===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(ho);return h<t.near||h>t.far?null:{distance:h,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,o,a,u,h){i.getVertexPosition(a,oo),i.getVertexPosition(u,ao),i.getVertexPosition(h,lo);const p=zm(i,e,t,n,oo,ao,lo,Uh);if(p){const c=new $;Qn.getBarycoord(Uh,oo,ao,lo,c),s&&(p.uv=Qn.getInterpolatedAttribute(s,a,u,h,c,new st)),r&&(p.uv1=Qn.getInterpolatedAttribute(r,a,u,h,c,new st)),o&&(p.normal=Qn.getInterpolatedAttribute(o,a,u,h,c,new $),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const f={a,b:u,c:h,normal:new $,materialIndex:0};Qn.getNormal(oo,ao,lo,f.normal),p.face=f,p.barycoord=c}return p}class er extends wn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const u=[],h=[],p=[],c=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(c,2));function g(y,x,_,T,C,E,L,I,O,F,w){const A=E/O,k=L/F,Z=E/2,P=L/2,H=I/2,z=O+1,B=F+1;let W=0,X=0;const fe=new $;for(let de=0;de<B;de++){const Me=de*k-P;for(let Fe=0;Fe<z;Fe++){const ot=Fe*A-Z;fe[y]=ot*T,fe[x]=Me*C,fe[_]=H,h.push(fe.x,fe.y,fe.z),fe[y]=0,fe[x]=0,fe[_]=I>0?1:-1,p.push(fe.x,fe.y,fe.z),c.push(Fe/O),c.push(1-de/F),W+=1}}for(let de=0;de<F;de++)for(let Me=0;Me<O;Me++){const Fe=f+Me+z*de,ot=f+Me+z*(de+1),ct=f+(Me+1)+z*(de+1),at=f+(Me+1)+z*de;u.push(Fe,ot,at),u.push(ot,ct,at),X+=6}a.addGroup(m,X,w),m+=X,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){const e={};for(let t=0;t<i.length;t++){const n=Zs(i[t]);for(const s in n)e[s]=n[s]}return e}function Hm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const Vm={clone:Zs,merge:En};var Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zf extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new $,Nh=new st,Fh=new st;class Hn extends zf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,Fh),t.subVectors(Fh,Nh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ds=-90,Ls=1;class $m extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(Ds,Ls,e,t);s.layers=this.layers,this.add(s);const r=new Hn(Ds,Ls,e,t);r.layers=this.layers,this.add(r);const o=new Hn(Ds,Ls,e,t);o.layers=this.layers,this.add(o);const a=new Hn(Ds,Ls,e,t);a.layers=this.layers,this.add(a);const u=new Hn(Ds,Ls,e,t);u.layers=this.layers,this.add(u);const h=new Hn(Ds,Ls,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,u]=t;for(const h of t)this.remove(h);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,u,h,p]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,p),e.setRenderTarget(c,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hf extends vn{constructor(e=[],t=qs,n,s,r,o,a,u,h,p){super(e,t,n,s,r,o,a,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xm extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Vi});r.uniforms.tEquirect.value=t;const o=new Yt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Vn),new $m(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Un extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jm={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const y of e.hand.values()){const x=t.getJointPose(y,n),_=this._getHandJoint(h,y);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}const p=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=p.position.distanceTo(c.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Sc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new Sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qm extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Mc extends vn{constructor(e=null,t=1,n=1,s,r,o,a,u,h=Fn,p=Fn,c,f){super(null,o,a,u,h,p,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr extends ei{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Os=new Ut,Bh=new Ut,fo=[],kh=new qi,Ym=new Ut,dr=new Yt,pr=new Qs;class po extends Yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ym)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),kh.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(kh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),pr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Bh.multiplyMatrices(n,Os),dr.matrixWorld=Bh,dr.raycast(e,fo);for(let o=0,a=fo.length;o<a;o++){const u=fo[o];u.instanceId=r,u.object=this,t.push(u)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mc(new Float32Array(s*this.count),s,this.count,Jo,li));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const a=this.geometry.morphTargetsRelative?1:1-o,u=s*e;r[u]=a,r.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const za=new $,Km=new $,Zm=new lt;class Mi{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=za.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new Qs,Jm=new st(.5,.5),mo=new $;class ea{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],u=r[2],h=r[3],p=r[4],c=r[5],f=r[6],m=r[7],g=r[8],y=r[9],x=r[10],_=r[11],T=r[12],C=r[13],E=r[14],L=r[15];if(s[0].setComponents(h-o,m-p,_-g,L-T).normalize(),s[1].setComponents(h+o,m+p,_+g,L+T).normalize(),s[2].setComponents(h+a,m+c,_+y,L+C).normalize(),s[3].setComponents(h-a,m-c,_-y,L-C).normalize(),n)s[4].setComponents(u,f,x,E).normalize(),s[5].setComponents(h-u,m-f,_-x,L-E).normalize();else if(s[4].setComponents(h-u,m-f,_-x,L-E).normalize(),t===ci)s[5].setComponents(h+u,m+f,_+x,L+E).normalize();else if(t===ko)s[5].setComponents(u,f,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=Jm.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xl extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ho=new $,Vo=new $,zh=new Ut,mr=new Qo,go=new Qs,Ha=new $,Hh=new $;class Va extends rn{constructor(e=new wn,t=new Xl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ho.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Vo);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;zh.copy(s).invert(),mr.copy(e.ray).applyMatrix4(zh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,h=this.isLineSegments?2:1,p=n.index,f=n.attributes.position;if(p!==null){const m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=m,x=g-1;y<x;y+=h){const _=p.getX(y),T=p.getX(y+1),C=_o(this,e,mr,u,_,T,y);C&&t.push(C)}if(this.isLineLoop){const y=p.getX(g-1),x=p.getX(m),_=_o(this,e,mr,u,y,x,g-1);_&&t.push(_)}}else{const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=m,x=g-1;y<x;y+=h){const _=_o(this,e,mr,u,y,y+1,y);_&&t.push(_)}if(this.isLineLoop){const y=_o(this,e,mr,u,g-1,m,g-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _o(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Ho.fromBufferAttribute(a,s),Vo.fromBufferAttribute(a,r),t.distanceSqToSegment(Ho,Vo,Ha,Hh)>n)return;Ha.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ha);if(!(h<e.near||h>e.far))return{distance:h,point:Hh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Vf extends vn{constructor(e,t,n=us,s,r,o,a=Fn,u=Fn,h,p=Tr,c=1){if(p!==Tr&&p!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:c};super(f,s,r,o,a,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Gf extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ta extends wn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:u};const h=this;s=Math.floor(s),r=Math.floor(r);const p=[],c=[],f=[],m=[];let g=0;const y=[],x=n/2;let _=0;T(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(p),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(m,2));function T(){const E=new $,L=new $;let I=0;const O=(t-e)/n;for(let F=0;F<=r;F++){const w=[],A=F/r,k=A*(t-e)+e;for(let Z=0;Z<=s;Z++){const P=Z/s,H=P*u+a,z=Math.sin(H),B=Math.cos(H);L.x=k*z,L.y=-A*n+x,L.z=k*B,c.push(L.x,L.y,L.z),E.set(z,O,B).normalize(),f.push(E.x,E.y,E.z),m.push(P,1-A),w.push(g++)}y.push(w)}for(let F=0;F<s;F++)for(let w=0;w<r;w++){const A=y[w][F],k=y[w+1][F],Z=y[w+1][F+1],P=y[w][F+1];(e>0||w!==0)&&(p.push(A,k,P),I+=3),(t>0||w!==r-1)&&(p.push(k,Z,P),I+=3)}h.addGroup(_,I,0),_+=I}function C(E){const L=g,I=new st,O=new $;let F=0;const w=E===!0?e:t,A=E===!0?1:-1;for(let Z=1;Z<=s;Z++)c.push(0,x*A,0),f.push(0,A,0),m.push(.5,.5),g++;const k=g;for(let Z=0;Z<=s;Z++){const H=Z/s*u+a,z=Math.cos(H),B=Math.sin(H);O.x=w*B,O.y=x*A,O.z=w*z,c.push(O.x,O.y,O.z),f.push(0,A,0),I.x=z*.5+.5,I.y=B*.5*A+.5,m.push(I.x,I.y),g++}for(let Z=0;Z<s;Z++){const P=L+Z,H=k+Z;E===!0?p.push(H,H+1,P):p.push(H+1,H,P),F+=3}h.addGroup(_,F,E===!0?1:2),_+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ec extends ta{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ec(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends wn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),h(n),p(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const C=new $,E=new $,L=new $;for(let I=0;I<t.length;I+=3)m(t[I+0],C),m(t[I+1],E),m(t[I+2],L),u(C,E,L,T)}function u(T,C,E,L){const I=L+1,O=[];for(let F=0;F<=I;F++){O[F]=[];const w=T.clone().lerp(E,F/I),A=C.clone().lerp(E,F/I),k=I-F;for(let Z=0;Z<=k;Z++)Z===0&&F===I?O[F][Z]=w:O[F][Z]=w.clone().lerp(A,Z/k)}for(let F=0;F<I;F++)for(let w=0;w<2*(I-F)-1;w++){const A=Math.floor(w/2);w%2===0?(f(O[F][A+1]),f(O[F+1][A]),f(O[F][A])):(f(O[F][A+1]),f(O[F+1][A+1]),f(O[F+1][A]))}}function h(T){const C=new $;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(T),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function p(){const T=new $;for(let C=0;C<r.length;C+=3){T.x=r[C+0],T.y=r[C+1],T.z=r[C+2];const E=x(T)/2/Math.PI+.5,L=_(T)/Math.PI+.5;o.push(E,1-L)}g(),c()}function c(){for(let T=0;T<o.length;T+=6){const C=o[T+0],E=o[T+2],L=o[T+4],I=Math.max(C,E,L),O=Math.min(C,E,L);I>.9&&O<.1&&(C<.2&&(o[T+0]+=1),E<.2&&(o[T+2]+=1),L<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function m(T,C){const E=T*3;C.x=e[E+0],C.y=e[E+1],C.z=e[E+2]}function g(){const T=new $,C=new $,E=new $,L=new $,I=new st,O=new st,F=new st;for(let w=0,A=0;w<r.length;w+=9,A+=6){T.set(r[w+0],r[w+1],r[w+2]),C.set(r[w+3],r[w+4],r[w+5]),E.set(r[w+6],r[w+7],r[w+8]),I.set(o[A+0],o[A+1]),O.set(o[A+2],o[A+3]),F.set(o[A+4],o[A+5]),L.copy(T).add(C).add(E).divideScalar(3);const k=x(L);y(I,A+0,T,k),y(O,A+2,C,k),y(F,A+4,E,k)}}function y(T,C,E,L){L<0&&T.x===1&&(o[C]=T.x-1),E.x===0&&E.z===0&&(o[C]=L/2/Math.PI+.5)}function x(T){return Math.atan2(T.z,-T.x)}function _(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.vertices,e.indices,e.radius,e.details)}}class Tc extends bc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tc(e.radius,e.detail)}}class Ur extends wn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),u=Math.floor(s),h=a+1,p=u+1,c=e/a,f=t/u,m=[],g=[],y=[],x=[];for(let _=0;_<p;_++){const T=_*f-o;for(let C=0;C<h;C++){const E=C*c-r;g.push(E,-T,0),y.push(0,0,1),x.push(C/a),x.push(1-_/u)}}for(let _=0;_<u;_++)for(let T=0;T<a;T++){const C=T+h*_,E=T+h*(_+1),L=T+1+h*(_+1),I=T+1+h*_;m.push(C,E,I),m.push(E,L,I)}this.setIndex(m),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wf extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wc extends ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qm extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eg extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class tg{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,c){return h.push(p,c),this},this.removeHandler=function(p){const c=h.indexOf(p);return c!==-1&&h.splice(c,2),this},this.getHandler=function(p){for(let c=0,f=h.length;c<f;c+=2){const m=h[c],g=h[c+1];if(m.global&&(m.lastIndex=0),m.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ng=new tg;class Ac{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";const Us=new WeakMap;class ig extends Ac{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let c=Us.get(o);c===void 0&&(c=[],Us.set(o,c)),c.push({onLoad:t,onError:s})}return o}const a=Rr("img");function u(){p(),t&&t(this);const c=Us.get(this)||[];for(let f=0;f<c.length;f++){const m=c[f];m.onLoad&&m.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function h(c){p(),s&&s(c),Ga.remove(`image:${e}`);const f=Us.get(this)||[];for(let m=0;m<f.length;m++){const g=f[m];g.onError&&g.onError(c)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){a.removeEventListener("load",u,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",u,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class sg extends Ac{constructor(e){super(e)}load(e,t,n,s){const r=new vn,o=new ig(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class $f extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class rg extends $f{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wa=new Ut,Vh=new $,Gh=new $;class og{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xf extends zf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=p*this.view.offsetY,u=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ag extends og{constructor(){super(new Xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lg extends $f{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new ag}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class cg extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class hg extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Wh=new Ut;class ug{constructor(e,t,n=0,s=1/0){this.ray=new Qo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort($h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jl(e[s],this,n,t);return n.sort($h),n}}function $h(i,e){return i.distance-e.distance}function jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)jl(r[o],e,t,!0)}}class Xh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fg extends ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function jh(i,e,t,n){const s=dg(n);switch(t){case If:return i*e;case Jo:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case Lf:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case Df:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case yl:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case zl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(i){switch(i){case ui:case Af:return{byteLength:1,components:1};case Er:case Rf:case Or:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case us:case hc:case li:return{byteLength:4,components:1};case Cf:case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pg(i){const e=new WeakMap;function t(a,u){const h=a.array,p=a.usage,c=h.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,h,p),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,u,h){const p=u.array,c=u.updateRanges;if(i.bindBuffer(h,a),c.length===0)i.bufferSubData(h,0,p);else{c.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<c.length;m++){const g=c[f],y=c[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,c[f]=y)}c.length=f+1;for(let m=0,g=c.length;m<g;m++){const y=c[m];i.bufferSubData(h,y.start*p.BYTES_PER_ELEMENT,p,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=e.get(a);(!p||p.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,u));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,u),h.version=a.version}}return{get:s,remove:r,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,e_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,M_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,B_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,H_=`#define TOON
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
}`,V_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:_g,alphamap_pars_fragment:vg,alphatest_fragment:xg,alphatest_pars_fragment:yg,aomap_fragment:Sg,aomap_pars_fragment:Mg,batching_pars_vertex:Eg,batching_vertex:bg,begin_vertex:Tg,beginnormal_vertex:wg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Lg,color_fragment:Og,color_pars_fragment:Ug,color_pars_vertex:Ng,color_vertex:Fg,common:Bg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Vg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Wg,colorspace_fragment:$g,colorspace_pars_fragment:Xg,envmap_fragment:jg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:a0,envmap_vertex:Zg,fog_vertex:Jg,fog_pars_vertex:Qg,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:y0,map_fragment:S0,map_pars_fragment:M0,map_particle_fragment:E0,map_particle_pars_fragment:b0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:w0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:D0,normal_fragment_maps:L0,normal_pars_fragment:O0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:W0,project_vertex:$0,dithering_fragment:X0,dithering_pars_fragment:j0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:Q0,skinbase_vertex:e_,skinning_pars_vertex:t_,skinning_vertex:n_,skinnormal_vertex:i_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:l_,transmission_pars_fragment:c_,uv_pars_fragment:h_,uv_pars_vertex:u_,uv_vertex:f_,worldpos_vertex:d_,background_vert:p_,background_frag:m_,backgroundCube_vert:g_,backgroundCube_frag:__,cube_vert:v_,cube_frag:x_,depth_vert:y_,depth_frag:S_,distanceRGBA_vert:M_,distanceRGBA_frag:E_,equirect_vert:b_,equirect_frag:T_,linedashed_vert:w_,linedashed_frag:A_,meshbasic_vert:R_,meshbasic_frag:C_,meshlambert_vert:P_,meshlambert_frag:I_,meshmatcap_vert:D_,meshmatcap_frag:L_,meshnormal_vert:O_,meshnormal_frag:U_,meshphong_vert:N_,meshphong_frag:F_,meshphysical_vert:B_,meshphysical_frag:k_,meshtoon_vert:z_,meshtoon_frag:H_,points_vert:V_,points_frag:G_,shadow_vert:W_,shadow_frag:$_,sprite_vert:X_,sprite_frag:j_},Ce={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},oi={basic:{uniforms:En([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:En([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:En([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:En([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:En([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:En([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:En([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:En([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:En([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:En([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:En([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:En([Ce.common,Ce.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:En([Ce.lights,Ce.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};oi.physical={uniforms:En([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const vo={r:0,b:0,g:0},is=new ni,q_=new Ut;function Y_(i,e,t,n,s,r,o){const a=new mt(0);let u=r===!0?0:1,h,p,c=null,f=0,m=null;function g(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?t:e).get(E)),E}function y(C){let E=!1;const L=g(C);L===null?_(a,u):L&&L.isColor&&(_(L,1),E=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(C,E){const L=g(E);L&&(L.isCubeTexture||L.mapping===Zo)?(p===void 0&&(p=new Yt(new er(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Zs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),is.copy(E.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.material.uniforms.envMap.value=L,p.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(is)),p.material.toneMapped=Mt.getTransfer(L.colorSpace)!==Ct,(c!==L||f!==L.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,c=L,f=L.version,m=i.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new Yt(new Ur(2,2),new fi({name:"BackgroundMaterial",uniforms:Zs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Mt.getTransfer(L.colorSpace)!==Ct,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(c!==L||f!==L.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,c=L,f=L.version,m=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function _(C,E){C.getRGB(vo,kf(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,E,o)}function T(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),u=E,_(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(C){u=C,_(a,u)},render:y,addToRenderList:x,dispose:T}}function K_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(A,k,Z,P,H){let z=!1;const B=c(P,Z,k);r!==B&&(r=B,h(r.object)),z=m(A,P,Z,H),z&&g(A,P,Z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,E(A,k,Z,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function u(){return i.createVertexArray()}function h(A){return i.bindVertexArray(A)}function p(A){return i.deleteVertexArray(A)}function c(A,k,Z){const P=Z.wireframe===!0;let H=n[A.id];H===void 0&&(H={},n[A.id]=H);let z=H[k.id];z===void 0&&(z={},H[k.id]=z);let B=z[P];return B===void 0&&(B=f(u()),z[P]=B),B}function f(A){const k=[],Z=[],P=[];for(let H=0;H<t;H++)k[H]=0,Z[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Z,attributeDivisors:P,object:A,attributes:{},index:null}}function m(A,k,Z,P){const H=r.attributes,z=k.attributes;let B=0;const W=Z.getAttributes();for(const X in W)if(W[X].location>=0){const de=H[X];let Me=z[X];if(Me===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(Me=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(Me=A.instanceColor)),de===void 0||de.attribute!==Me||Me&&de.data!==Me.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(A,k,Z,P){const H={},z=k.attributes;let B=0;const W=Z.getAttributes();for(const X in W)if(W[X].location>=0){let de=z[X];de===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(de=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(de=A.instanceColor));const Me={};Me.attribute=de,de&&de.data&&(Me.data=de.data),H[X]=Me,B++}r.attributes=H,r.attributesNum=B,r.index=P}function y(){const A=r.newAttributes;for(let k=0,Z=A.length;k<Z;k++)A[k]=0}function x(A){_(A,0)}function _(A,k){const Z=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;Z[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),H[A]!==k&&(i.vertexAttribDivisor(A,k),H[A]=k)}function T(){const A=r.newAttributes,k=r.enabledAttributes;for(let Z=0,P=k.length;Z<P;Z++)k[Z]!==A[Z]&&(i.disableVertexAttribArray(Z),k[Z]=0)}function C(A,k,Z,P,H,z,B){B===!0?i.vertexAttribIPointer(A,k,Z,H,z):i.vertexAttribPointer(A,k,Z,P,H,z)}function E(A,k,Z,P){y();const H=P.attributes,z=Z.getAttributes(),B=k.defaultAttributeValues;for(const W in z){const X=z[W];if(X.location>=0){let fe=H[W];if(fe===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor)),fe!==void 0){const de=fe.normalized,Me=fe.itemSize,Fe=e.get(fe);if(Fe===void 0)continue;const ot=Fe.buffer,ct=Fe.type,at=Fe.bytesPerElement,ue=ct===i.INT||ct===i.UNSIGNED_INT||fe.gpuType===hc;if(fe.isInterleavedBufferAttribute){const pe=fe.data,we=pe.stride,Ze=fe.offset;if(pe.isInstancedInterleavedBuffer){for(let ke=0;ke<X.locationSize;ke++)_(X.location+ke,pe.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ke=0;ke<X.locationSize;ke++)x(X.location+ke);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ke=0;ke<X.locationSize;ke++)C(X.location+ke,Me/X.locationSize,ct,de,we*at,(Ze+Me/X.locationSize*ke)*at,ue)}else{if(fe.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)_(X.location+pe,fe.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let pe=0;pe<X.locationSize;pe++)x(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let pe=0;pe<X.locationSize;pe++)C(X.location+pe,Me/X.locationSize,ct,de,Me*at,Me/X.locationSize*pe*at,ue)}}else if(B!==void 0){const de=B[W];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}T()}function L(){F();for(const A in n){const k=n[A];for(const Z in k){const P=k[Z];for(const H in P)p(P[H].object),delete P[H];delete k[Z]}delete n[A]}}function I(A){if(n[A.id]===void 0)return;const k=n[A.id];for(const Z in k){const P=k[Z];for(const H in P)p(P[H].object),delete P[H];delete k[Z]}delete n[A.id]}function O(A){for(const k in n){const Z=n[k];if(Z[A.id]===void 0)continue;const P=Z[A.id];for(const H in P)p(P[H].object),delete P[H];delete Z[A.id]}}function F(){w(),o=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:x,disableUnusedAttributes:T}}function Z_(i,e,t){let n;function s(h){n=h}function r(h,p){i.drawArrays(n,h,p),t.update(p,n,1)}function o(h,p,c){c!==0&&(i.drawArraysInstanced(n,h,p,c),t.update(p,n,c))}function a(h,p,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,c);let m=0;for(let g=0;g<c;g++)m+=p[g];t.update(m,n,1)}function u(h,p,c,f){if(c===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],p[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,p,0,f,0,c);let g=0;for(let y=0;y<c;y++)g+=p[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function J_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==Gn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const F=O===Or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ui&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==li&&!F)}function u(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=u(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const c=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:L,maxSamples:I}}function Q_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Mi,a=new lt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const m=c.length!==0||f||n!==0||s;return s=f,n=c.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=p(c,f,0)},this.setState=function(c,f,m){const g=c.clippingPlanes,y=c.clipIntersection,x=c.clipShadows,_=i.get(c);if(!s||g===null||g.length===0||r&&!x)r?p(null):h();else{const T=r?0:n,C=T*4;let E=_.clippingState||null;u.value=E,E=p(g,f,C,m);for(let L=0;L!==C;++L)E[L]=t[L];_.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(c,f,m,g){const y=c!==null?c.length:0;let x=null;if(y!==0){if(x=u.value,g!==!0||x===null){const _=m+y*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(x===null||x.length<_)&&(x=new Float32Array(_));for(let C=0,E=m;C!==y;++C,E+=4)o.copy(c[C]).applyMatrix4(T,a),o.normal.toArray(x,E),x[E+3]=o.constant}u.value=x,u.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function ev(i){let e=new WeakMap;function t(o,a){return a===ml?o.mapping=qs:a===gl&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ml||a===gl)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const h=new Xm(u.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zs=4,qh=[.125,.215,.35,.446,.526,.582],ls=20,$a=new Xf,Yh=new mt;let Xa=null,ja=0,qa=0,Ya=!1;const rs=(1+Math.sqrt(5))/2,Ns=1/rs,Kh=[new $(-rs,Ns,0),new $(rs,Ns,0),new $(-Ns,0,rs),new $(Ns,0,rs),new $(0,rs,-Ns),new $(0,rs,Ns),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],tv=new $;class Zh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=tv}=r;Xa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,ja,qa),this._renderer.xr.enabled=Ya,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Or,format:Gn,colorSpace:Ks,depthBuffer:!1},s=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,e,t)}return s}_compileMaterial(e){const t=new Yt(this._lodPlanes[0],e);this._renderer.compile(t,$a)}_sceneToCubeUV(e,t,n,s,r){const u=new Hn(90,1,t,n),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,m=c.toneMapping;c.getClearColor(Yh),c.toneMapping=Gi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const y=new zo({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),x=new Yt(new er,y);let _=!1;const T=e.background;T?T.isColor&&(y.color.copy(T),e.background=null,_=!0):(y.color.copy(Yh),_=!0);for(let C=0;C<6;C++){const E=C%3;E===0?(u.up.set(0,h[C],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+p[C],r.y,r.z)):E===1?(u.up.set(0,0,h[C]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+p[C],r.z)):(u.up.set(0,h[C],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+p[C]));const L=this._cubeSize;xo(s,E*L,C>2?L:0,L,L),c.setRenderTarget(s),_&&c.render(x,u),c.render(e,u)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=m,c.autoClear=f,e.background=T}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const u=this._cubeSize;xo(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,$a)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kh[(s-r-1)%Kh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const u=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,c=new Yt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ls-1),y=r/g,x=isFinite(r)?1+Math.floor(p*y):ls;x>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ls}`);const _=[];let T=0;for(let O=0;O<ls;++O){const F=O/y,w=Math.exp(-F*F/2);_.push(w),O===0?T+=w:O<x&&(T+=2*w)}for(let O=0;O<_.length;O++)_[O]=_[O]/T;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=_,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:C}=this;f.dTheta.value=g,f.mipInt.value=C-n;const E=this._sizeLods[s],L=3*E*(s>C-zs?s-C+zs:0),I=4*(this._cubeSize-E);xo(t,L,I,3*E,2*E),u.setRenderTarget(t),u.render(c,$a)}}function nv(i){const e=[],t=[],n=[];let s=i;const r=i-zs+1+qh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let u=1/a;o>i-zs?u=qh[o-i+zs-1]:o===0&&(u=0),n.push(u);const h=1/(a-2),p=-h,c=1+h,f=[p,p,c,p,c,c,p,p,c,c,p,c],m=6,g=6,y=3,x=2,_=1,T=new Float32Array(y*g*m),C=new Float32Array(x*g*m),E=new Float32Array(_*g*m);for(let I=0;I<m;I++){const O=I%3*2/3-1,F=I>2?0:-1,w=[O,F,0,O+2/3,F,0,O+2/3,F+1,0,O,F,0,O+2/3,F+1,0,O,F+1,0];T.set(w,y*g*I),C.set(f,x*g*I);const A=[I,I,I,I,I,I];E.set(A,_*g*I)}const L=new wn;L.setAttribute("position",new ei(T,y)),L.setAttribute("uv",new ei(C,x)),L.setAttribute("faceIndex",new ei(E,_)),e.push(L),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(i,e,t){const n=new ds(i,e,t);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iv(i,e,t){const n=new Float32Array(ls),s=new $(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Qh(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function eu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function sv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const u=a.mapping,h=u===ml||u===gl,p=u===qs||u===Ys;if(h||p){let c=e.get(a);const f=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zh(i)),c=h?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{const m=a.image;return h&&m&&m.height>0||p&&m&&s(m)?(t===null&&(t=new Zh(i)),c=h?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let u=0;const h=6;for(let p=0;p<h;p++)a[p]!==void 0&&u++;return u===h}function r(a){const u=a.target;u.removeEventListener("dispose",r);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,e,t,n){const s={},r=new WeakMap;function o(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(c,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function u(c){const f=c.attributes;for(const m in f)e.update(f[m],i.ARRAY_BUFFER)}function h(c){const f=[],m=c.index,g=c.attributes.position;let y=0;if(m!==null){const T=m.array;y=m.version;for(let C=0,E=T.length;C<E;C+=3){const L=T[C+0],I=T[C+1],O=T[C+2];f.push(L,I,I,O,O,L)}}else if(g!==void 0){const T=g.array;y=g.version;for(let C=0,E=T.length/3-1;C<E;C+=3){const L=C+0,I=C+1,O=C+2;f.push(L,I,I,O,O,L)}}else return;const x=new(Uf(f)?Bf:yc)(f,1);x.version=y;const _=r.get(c);_&&e.remove(_),r.set(c,x)}function p(c){const f=r.get(c);if(f){const m=c.index;m!==null&&f.version<m.version&&h(c)}else h(c);return r.get(c)}return{get:a,update:u,getWireframeAttribute:p}}function av(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function u(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function h(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),t.update(m,n,g))}function p(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let x=0;for(let _=0;_<g;_++)x+=m[_];t.update(x,n,1)}function c(f,m,g,y){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<f.length;_++)h(f[_]/o,m[_],y[_]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,y,0,g);let _=0;for(let T=0;T<g;T++)_+=m[T]*y[T];t.update(_,n,1)}}this.setMode=s,this.setIndex=a,this.render=u,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=c}function lv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,e,t){const n=new WeakMap,s=new $t;function r(o,a,u){const h=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=p!==void 0?p.length:0;let f=n.get(a);if(f===void 0||f.count!==c){let A=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let E=0;g===!0&&(E=1),y===!0&&(E=2),x===!0&&(E=3);let L=a.attributes.position.count*E,I=1;L>e.maxTextureSize&&(I=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const O=new Float32Array(L*I*4*c),F=new Nf(O,L,I,c);F.type=li,F.needsUpdate=!0;const w=E*4;for(let k=0;k<c;k++){const Z=_[k],P=T[k],H=C[k],z=L*I*4*k;for(let B=0;B<Z.count;B++){const W=B*w;g===!0&&(s.fromBufferAttribute(Z,B),O[z+W+0]=s.x,O[z+W+1]=s.y,O[z+W+2]=s.z,O[z+W+3]=0),y===!0&&(s.fromBufferAttribute(P,B),O[z+W+4]=s.x,O[z+W+5]=s.y,O[z+W+6]=s.z,O[z+W+7]=0),x===!0&&(s.fromBufferAttribute(H,B),O[z+W+8]=s.x,O[z+W+9]=s.y,O[z+W+10]=s.z,O[z+W+11]=H.itemSize===4?s.w:1)}}f={count:c,texture:F,size:new st(L,I)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<h.length;x++)g+=h[x];const y=a.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hv(i,e,t,n){let s=new WeakMap;function r(u){const h=n.render.frame,p=u.geometry,c=e.get(u,p);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),s.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return c}function o(){s=new WeakMap}function a(u){const h=u.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const qf=new vn,tu=new Vf(1,1),Yf=new Nf,Kf=new Cm,Zf=new Hf,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function na(i,e){let t=iu[e];t===void 0&&(t=new Int32Array(e),iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),an(t,n)}}function gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),an(t,n)}}function _v(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),an(t,n)}}function vv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tu.compareFunction=Of,r=tu):r=qf,t.setTexture2D(e||r,s)}function Av(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function Rv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zf,s)}function Cv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yf,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Sv;case 5125:return Mv;case 36294:return Ev;case 36295:return bv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(i,e){i.uniform1fv(this.addr,e)}function Dv(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Lv(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ov(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nv(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function kv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function Hv(i,e){i.uniform4iv(this.addr,e)}function Vv(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Wv(i,e){i.uniform3uiv(this.addr,e)}function $v(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){const n=this.cache,s=e.length,r=na(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qf,r[o])}function jv(i,e,t){const n=this.cache,s=e.length,r=na(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kf,r[o])}function qv(i,e,t){const n=this.cache,s=e.length,r=na(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zf,r[o])}function Yv(i,e,t){const n=this.cache,s=e.length,r=na(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function Kv(i){switch(i){case 5126:return Iv;case 35664:return Dv;case 35665:return Lv;case 35666:return Ov;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Gv;case 36295:return Wv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}}class Jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}}class Qv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function au(i,e){i.seq.push(e),i.map[e.id]=e}function ex(i,e,t){const n=i.name,s=n.length;for(Ka.lastIndex=0;;){const r=Ka.exec(n),o=Ka.lastIndex;let a=r[1];const u=r[2]==="]",h=r[3];if(u&&(a=a|0),h===void 0||h==="["&&o+2===s){au(t,h===void 0?new Zv(a,i,e):new Jv(a,i,e));break}else{let c=t.map[a];c===void 0&&(c=new Qv(a),au(t,c)),t=c}}}class Io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ex(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function lu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const tx=37297;let nx=0;function ix(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cu=new lt;function sx(i){Mt._getMatrix(cu,Mt.workingColorSpace,i);const e=`mat3( ${cu.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(e),a)}else return r}function rx(i,e){const t=sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ox(i,e){let t;switch(e){case Gp:t="Linear";break;case Wp:t="Reinhard";break;case $p:t="Cineon";break;case Tf:t="ACESFilmic";break;case jp:t="AgX";break;case qp:t="Neutral";break;case Xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new $;function ax(){Mt.getLuminanceCoefficients(yo);const i=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function cx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vr(i){return i!==""}function uu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(ux,dx)}const fx=new Map;function dx(i,e){let t=ht[e];if(t===void 0){const n=fx.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(px,mx)}function mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function _x(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function xx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function yx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const u=gx(t),h=_x(t),p=vx(t),c=xx(t),f=yx(t),m=lx(t),g=cx(r),y=s.createProgram();let x,_,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),_.length>0&&(_+=`
`)):(x=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),_=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Gi?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),o=ql(o),o=uu(o,t),o=fu(o,t),a=ql(a),a=uu(a,t),a=fu(a,t),o=du(o),a=du(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const C=T+x+o,E=T+_+a,L=lu(s,s.VERTEX_SHADER,C),I=lu(s,s.FRAGMENT_SHADER,E);s.attachShader(y,L),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function O(k){if(i.debug.checkShaderErrors){const Z=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(L)||"",H=s.getShaderInfoLog(I)||"",z=Z.trim(),B=P.trim(),W=H.trim();let X=!0,fe=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,I);else{const de=hu(s,L,"vertex"),Me=hu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+de+`
`+Me)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||W==="")&&(fe=!1);fe&&(k.diagnostics={runnable:X,programLog:z,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:_}})}s.deleteShader(L),s.deleteShader(I),F=new Io(s,y),w=hx(s,y)}let F;this.getUniforms=function(){return F===void 0&&O(this),F};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,tx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=I,this}let Mx=0;class Ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bx(e),t.set(e,n)),n}}class bx{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}}function Tx(i,e,t,n,s,r,o){const a=new xc,u=new Ex,h=new Set,p=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return h.add(w),w===0?"uv":`uv${w}`}function x(w,A,k,Z,P){const H=Z.fog,z=P.geometry,B=w.isMeshStandardMaterial?Z.environment:null,W=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),X=W&&W.mapping===Zo?W.image.height:null,fe=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const de=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=de!==void 0?de.length:0;let Fe=0;z.morphAttributes.position!==void 0&&(Fe=1),z.morphAttributes.normal!==void 0&&(Fe=2),z.morphAttributes.color!==void 0&&(Fe=3);let ot,ct,at,ue;if(fe){const vt=oi[fe];ot=vt.vertexShader,ct=vt.fragmentShader}else ot=w.vertexShader,ct=w.fragmentShader,u.update(w),at=u.getVertexShaderID(w),ue=u.getFragmentShaderID(w);const pe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ze=P.isInstancedMesh===!0,ke=P.isBatchedMesh===!0,ft=!!w.map,Zt=!!w.matcap,N=!!W,At=!!w.aoMap,rt=!!w.lightMap,tt=!!w.bumpMap,ze=!!w.normalMap,Dt=!!w.displacementMap,He=!!w.emissiveMap,Je=!!w.metalnessMap,Bt=!!w.roughnessMap,kt=w.anisotropy>0,U=w.clearcoat>0,b=w.dispersion>0,ee=w.iridescence>0,ce=w.sheen>0,me=w.transmission>0,re=kt&&!!w.anisotropyMap,qe=U&&!!w.clearcoatMap,Ee=U&&!!w.clearcoatNormalMap,Xe=U&&!!w.clearcoatRoughnessMap,Ne=ee&&!!w.iridescenceMap,ye=ee&&!!w.iridescenceThicknessMap,Oe=ce&&!!w.sheenColorMap,je=ce&&!!w.sheenRoughnessMap,$e=!!w.specularMap,Re=!!w.specularColorMap,Qe=!!w.specularIntensityMap,V=me&&!!w.transmissionMap,Se=me&&!!w.thicknessMap,xe=!!w.gradientMap,Ue=!!w.alphaMap,ve=w.alphaTest>0,ae=!!w.alphaHash,We=!!w.extensions;let nt=Gi;w.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(nt=i.toneMapping);const bt={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:ot,fragmentShader:ct,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:ue,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:ke,batchingColor:ke&&P._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&P.instanceColor!==null,instancingMorph:Ze&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ks,alphaToCoverage:!!w.alphaToCoverage,map:ft,matcap:Zt,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:X,aoMap:At,lightMap:rt,bumpMap:tt,normalMap:ze,displacementMap:f&&Dt,emissiveMap:He,normalMapObjectSpace:ze&&w.normalMapType===Jp,normalMapTangentSpace:ze&&w.normalMapType===gc,metalnessMap:Je,roughnessMap:Bt,anisotropy:kt,anisotropyMap:re,clearcoat:U,clearcoatMap:qe,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Xe,dispersion:b,iridescence:ee,iridescenceMap:Ne,iridescenceThicknessMap:ye,sheen:ce,sheenColorMap:Oe,sheenRoughnessMap:je,specularMap:$e,specularColorMap:Re,specularIntensityMap:Qe,transmission:me,transmissionMap:V,thicknessMap:Se,gradientMap:xe,opaque:w.transparent===!1&&w.blending===Gs&&w.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ve,alphaHash:ae,combine:w.combine,mapUv:ft&&y(w.map.channel),aoMapUv:At&&y(w.aoMap.channel),lightMapUv:rt&&y(w.lightMap.channel),bumpMapUv:tt&&y(w.bumpMap.channel),normalMapUv:ze&&y(w.normalMap.channel),displacementMapUv:Dt&&y(w.displacementMap.channel),emissiveMapUv:He&&y(w.emissiveMap.channel),metalnessMapUv:Je&&y(w.metalnessMap.channel),roughnessMapUv:Bt&&y(w.roughnessMap.channel),anisotropyMapUv:re&&y(w.anisotropyMap.channel),clearcoatMapUv:qe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:je&&y(w.sheenRoughnessMap.channel),specularMapUv:$e&&y(w.specularMap.channel),specularColorMapUv:Re&&y(w.specularColorMap.channel),specularIntensityMapUv:Qe&&y(w.specularIntensityMap.channel),transmissionMapUv:V&&y(w.transmissionMap.channel),thicknessMapUv:Se&&y(w.thicknessMap.channel),alphaMapUv:Ue&&y(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ze||kt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(ft||Ue),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:we,skinning:P.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Fe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:ft&&w.map.isVideoTexture===!0&&Mt.getTransfer(w.map.colorSpace)===Ct,decodeVideoTextureEmissive:He&&w.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(w.emissiveMap.colorSpace)===Ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jn,flipSided:w.side===Cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:We&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&w.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function _(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)A.push(k),A.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(T(A,w),C(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function T(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function C(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function E(w){const A=g[w.type];let k;if(A){const Z=oi[A];k=Vm.clone(Z.uniforms)}else k=w.uniforms;return k}function L(w,A){let k;for(let Z=0,P=p.length;Z<P;Z++){const H=p[Z];if(H.cacheKey===A){k=H,++k.usedTimes;break}}return k===void 0&&(k=new Sx(i,A,w,r),p.push(k)),k}function I(w){if(--w.usedTimes===0){const A=p.indexOf(w);p[A]=p[p.length-1],p.pop(),w.destroy()}}function O(w){u.remove(w)}function F(){u.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:E,acquireProgram:L,releaseProgram:I,releaseShaderCache:O,programs:p,dispose:F}}function wx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,u){i.get(o)[a]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ax(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c,f,m,g,y,x){let _=i[e];return _===void 0?(_={id:c.id,object:c,geometry:f,material:m,groupOrder:g,renderOrder:c.renderOrder,z:y,group:x},i[e]=_):(_.id=c.id,_.object=c,_.geometry=f,_.material=m,_.groupOrder=g,_.renderOrder=c.renderOrder,_.z=y,_.group=x),e++,_}function a(c,f,m,g,y,x){const _=o(c,f,m,g,y,x);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function u(c,f,m,g,y,x){const _=o(c,f,m,g,y,x);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(c,f){t.length>1&&t.sort(c||Ax),n.length>1&&n.sort(f||mu),s.length>1&&s.sort(f||mu)}function p(){for(let c=e,f=i.length;c<f;c++){const m=i[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:u,finish:p,sort:h}}function Rx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gu,i.set(n,[o])):s>=r.length?(o=new gu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new mt};break;case"SpotLight":t={position:new $,direction:new $,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Px(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ix=0;function Dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lx(i){const e=new Cx,t=Px(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new $);const s=new $,r=new Ut,o=new Ut;function a(h){let p=0,c=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,y=0,x=0,_=0,T=0,C=0,E=0,L=0,I=0,O=0;h.sort(Dx);for(let w=0,A=h.length;w<A;w++){const k=h[w],Z=k.color,P=k.intensity,H=k.distance,z=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)p+=Z.r*P,c+=Z.g*P,f+=Z.b*P;else if(k.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(k.sh.coefficients[B],P);O++}else if(k.isDirectionalLight){const B=e.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const W=k.shadow,X=t.get(k);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=k.shadow.matrix,T++}n.directional[m]=B,m++}else if(k.isSpotLight){const B=e.get(k);B.position.setFromMatrixPosition(k.matrixWorld),B.color.copy(Z).multiplyScalar(P),B.distance=H,B.coneCos=Math.cos(k.angle),B.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),B.decay=k.decay,n.spot[y]=B;const W=k.shadow;if(k.map&&(n.spotLightMap[L]=k.map,L++,W.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[y]=W.matrix,k.castShadow){const X=t.get(k);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=z,E++}y++}else if(k.isRectAreaLight){const B=e.get(k);B.color.copy(Z).multiplyScalar(P),B.halfWidth.set(k.width*.5,0,0),B.halfHeight.set(0,k.height*.5,0),n.rectArea[x]=B,x++}else if(k.isPointLight){const B=e.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),B.distance=k.distance,B.decay=k.decay,k.castShadow){const W=k.shadow,X=t.get(k);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=k.shadow.matrix,C++}n.point[g]=B,g++}else if(k.isHemisphereLight){const B=e.get(k);B.skyColor.copy(k.color).multiplyScalar(P),B.groundColor.copy(k.groundColor).multiplyScalar(P),n.hemi[_]=B,_++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=c,n.ambient[2]=f;const F=n.hash;(F.directionalLength!==m||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==x||F.hemiLength!==_||F.numDirectionalShadows!==T||F.numPointShadows!==C||F.numSpotShadows!==E||F.numSpotMaps!==L||F.numLightProbes!==O)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=x,n.point.length=g,n.hemi.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=E+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=O,F.directionalLength=m,F.pointLength=g,F.spotLength=y,F.rectAreaLength=x,F.hemiLength=_,F.numDirectionalShadows=T,F.numPointShadows=C,F.numSpotShadows=E,F.numSpotMaps=L,F.numLightProbes=O,n.version=Ix++)}function u(h,p){let c=0,f=0,m=0,g=0,y=0;const x=p.matrixWorldInverse;for(let _=0,T=h.length;_<T;_++){const C=h[_];if(C.isDirectionalLight){const E=n.directional[c];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),c++}else if(C.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(C.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(C.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(C.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(x),f++}else if(C.isHemisphereLight){const E=n.hemi[y];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(x),y++}}}return{setup:a,setupView:u,state:n}}function _u(i){const e=new Lx(i),t=[],n=[];function s(p){h.camera=p,t.length=0,n.length=0}function r(p){t.push(p)}function o(p){n.push(p)}function a(){e.setup(t)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:u,pushLight:r,pushShadow:o}}function Ox(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new _u(i),e.set(s,[a])):r>=o.length?(a=new _u(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(i,e,t){let n=new ea;const s=new st,r=new st,o=new $t,a=new Qm({depthPacking:Zp}),u=new eg,h={},p=t.maxTextureSize,c={[Xi]:Cn,[Cn]:Xi,[Jn]:Jn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new wn;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Yt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let _=this.type;this.render=function(I,O,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const w=i.getRenderTarget(),A=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Vi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const P=_!==Si&&this.type===Si,H=_===Si&&this.type!==Si;for(let z=0,B=I.length;z<B;z++){const W=I[z],X=W.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const fe=X.getFrameExtents();if(s.multiply(fe),r.copy(X.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/fe.x),s.x=r.x*fe.x,X.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/fe.y),s.y=r.y*fe.y,X.mapSize.y=r.y)),X.map===null||P===!0||H===!0){const Me=this.type!==Si?{minFilter:Fn,magFilter:Fn}:{};X.map!==null&&X.map.dispose(),X.map=new ds(s.x,s.y,Me),X.map.texture.name=W.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const de=X.getViewportCount();for(let Me=0;Me<de;Me++){const Fe=X.getViewport(Me);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),Z.viewport(o),X.updateMatrices(W,Me),n=X.getFrustum(),E(O,F,X.camera,W,this.type)}X.isPointLightShadow!==!0&&this.type===Si&&T(X,F),X.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(w,A,k)};function T(I,O){const F=e.update(y);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ds(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(O,null,F,f,y,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(O,null,F,m,y,null)}function C(I,O,F,w){let A=null;const k=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(k!==void 0)A=k;else if(A=F.isPointLight===!0?u:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Z=A.uuid,P=O.uuid;let H=h[Z];H===void 0&&(H={},h[Z]=H);let z=H[P];z===void 0&&(z=A.clone(),H[P]=z,O.addEventListener("dispose",L)),A=z}if(A.visible=O.visible,A.wireframe=O.wireframe,w===Si?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:c[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Z=i.properties.get(A);Z.light=F}return A}function E(I,O,F,w,A){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===Si)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);const P=e.update(I),H=I.material;if(Array.isArray(H)){const z=P.groups;for(let B=0,W=z.length;B<W;B++){const X=z[B],fe=H[X.materialIndex];if(fe&&fe.visible){const de=C(I,fe,w,A);I.onBeforeShadow(i,I,O,F,P,de,X),i.renderBufferDirect(F,null,P,de,I,X),I.onAfterShadow(i,I,O,F,P,de,X)}}}else if(H.visible){const z=C(I,H,w,A);I.onBeforeShadow(i,I,O,F,P,z,null),i.renderBufferDirect(F,null,P,z,I,null),I.onAfterShadow(i,I,O,F,P,z,null)}}const Z=I.children;for(let P=0,H=Z.length;P<H;P++)E(Z[P],O,F,w,A)}function L(I){I.target.removeEventListener("dispose",L);for(const F in h){const w=h[F],A=I.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const Bx={[ll]:cl,[hl]:dl,[ul]:pl,[js]:fl,[cl]:ll,[dl]:hl,[pl]:ul,[fl]:js};function kx(i,e){function t(){let V=!1;const Se=new $t;let xe=null;const Ue=new $t(0,0,0,0);return{setMask:function(ve){xe!==ve&&!V&&(i.colorMask(ve,ve,ve,ve),xe=ve)},setLocked:function(ve){V=ve},setClear:function(ve,ae,We,nt,bt){bt===!0&&(ve*=nt,ae*=nt,We*=nt),Se.set(ve,ae,We,nt),Ue.equals(Se)===!1&&(i.clearColor(ve,ae,We,nt),Ue.copy(Se))},reset:function(){V=!1,xe=null,Ue.set(-1,0,0,0)}}}function n(){let V=!1,Se=!1,xe=null,Ue=null,ve=null;return{setReversed:function(ae){if(Se!==ae){const We=e.get("EXT_clip_control");ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Se=ae;const nt=ve;ve=null,this.setClear(nt)}},getReversed:function(){return Se},setTest:function(ae){ae?pe(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ae){xe!==ae&&!V&&(i.depthMask(ae),xe=ae)},setFunc:function(ae){if(Se&&(ae=Bx[ae]),Ue!==ae){switch(ae){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=ae}},setLocked:function(ae){V=ae},setClear:function(ae){ve!==ae&&(Se&&(ae=1-ae),i.clearDepth(ae),ve=ae)},reset:function(){V=!1,xe=null,Ue=null,ve=null,Se=!1}}}function s(){let V=!1,Se=null,xe=null,Ue=null,ve=null,ae=null,We=null,nt=null,bt=null;return{setTest:function(vt){V||(vt?pe(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(vt){Se!==vt&&!V&&(i.stencilMask(vt),Se=vt)},setFunc:function(vt,An,Pn){(xe!==vt||Ue!==An||ve!==Pn)&&(i.stencilFunc(vt,An,Pn),xe=vt,Ue=An,ve=Pn)},setOp:function(vt,An,Pn){(ae!==vt||We!==An||nt!==Pn)&&(i.stencilOp(vt,An,Pn),ae=vt,We=An,nt=Pn)},setLocked:function(vt){V=vt},setClear:function(vt){bt!==vt&&(i.clearStencil(vt),bt=vt)},reset:function(){V=!1,Se=null,xe=null,Ue=null,ve=null,ae=null,We=null,nt=null,bt=null}}}const r=new t,o=new n,a=new s,u=new WeakMap,h=new WeakMap;let p={},c={},f=new WeakMap,m=[],g=null,y=!1,x=null,_=null,T=null,C=null,E=null,L=null,I=null,O=new mt(0,0,0),F=0,w=!1,A=null,k=null,Z=null,P=null,H=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=W>=2);let fe=null,de={};const Me=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),ot=new $t().fromArray(Me),ct=new $t().fromArray(Fe);function at(V,Se,xe,Ue){const ve=new Uint8Array(4),ae=i.createTexture();i.bindTexture(V,ae),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<xe;We++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ae}const ue={};ue[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(js),tt(!1),ze(dh),pe(i.CULL_FACE),At(Vi);function pe(V){p[V]!==!0&&(i.enable(V),p[V]=!0)}function we(V){p[V]!==!1&&(i.disable(V),p[V]=!1)}function Ze(V,Se){return c[V]!==Se?(i.bindFramebuffer(V,Se),c[V]=Se,V===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Se),V===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ke(V,Se){let xe=m,Ue=!1;if(V){xe=f.get(Se),xe===void 0&&(xe=[],f.set(Se,xe));const ve=V.textures;if(xe.length!==ve.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,We=ve.length;ae<We;ae++)xe[ae]=i.COLOR_ATTACHMENT0+ae;xe.length=ve.length,Ue=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(xe)}function ft(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const Zt={[as]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};Zt[wp]=i.MIN,Zt[Ap]=i.MAX;const N={[Rp]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Lp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function At(V,Se,xe,Ue,ve,ae,We,nt,bt,vt){if(V===Vi){y===!0&&(we(i.BLEND),y=!1);return}if(y===!1&&(pe(i.BLEND),y=!0),V!==Ep){if(V!==x||vt!==w){if((_!==as||E!==as)&&(i.blendEquation(i.FUNC_ADD),_=as,E=as),vt)switch(V){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}T=null,C=null,L=null,I=null,O.set(0,0,0),F=0,x=V,w=vt}return}ve=ve||Se,ae=ae||xe,We=We||Ue,(Se!==_||ve!==E)&&(i.blendEquationSeparate(Zt[Se],Zt[ve]),_=Se,E=ve),(xe!==T||Ue!==C||ae!==L||We!==I)&&(i.blendFuncSeparate(N[xe],N[Ue],N[ae],N[We]),T=xe,C=Ue,L=ae,I=We),(nt.equals(O)===!1||bt!==F)&&(i.blendColor(nt.r,nt.g,nt.b,bt),O.copy(nt),F=bt),x=V,w=!1}function rt(V,Se){V.side===Jn?we(i.CULL_FACE):pe(i.CULL_FACE);let xe=V.side===Cn;Se&&(xe=!xe),tt(xe),V.blending===Gs&&V.transparent===!1?At(Vi):At(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const Ue=V.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),He(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function ze(V){V!==yp?(pe(i.CULL_FACE),V!==k&&(V===dh?i.cullFace(i.BACK):V===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),k=V}function Dt(V){V!==Z&&(B&&i.lineWidth(V),Z=V)}function He(V,Se,xe){V?(pe(i.POLYGON_OFFSET_FILL),(P!==Se||H!==xe)&&(i.polygonOffset(Se,xe),P=Se,H=xe)):we(i.POLYGON_OFFSET_FILL)}function Je(V){V?pe(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Bt(V){V===void 0&&(V=i.TEXTURE0+z-1),fe!==V&&(i.activeTexture(V),fe=V)}function kt(V,Se,xe){xe===void 0&&(fe===null?xe=i.TEXTURE0+z-1:xe=fe);let Ue=de[xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},de[xe]=Ue),(Ue.type!==V||Ue.texture!==Se)&&(fe!==xe&&(i.activeTexture(xe),fe=xe),i.bindTexture(V,Se||ue[V]),Ue.type=V,Ue.texture=Se)}function U(){const V=de[fe];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xe(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(V){ot.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ot.copy(V))}function je(V){ct.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ct.copy(V))}function $e(V,Se){let xe=h.get(Se);xe===void 0&&(xe=new WeakMap,h.set(Se,xe));let Ue=xe.get(V);Ue===void 0&&(Ue=i.getUniformBlockIndex(Se,V.name),xe.set(V,Ue))}function Re(V,Se){const Ue=h.get(Se).get(V);u.get(Se)!==Ue&&(i.uniformBlockBinding(Se,Ue,V.__bindingPointIndex),u.set(Se,Ue))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},fe=null,de={},c={},f=new WeakMap,m=[],g=null,y=!1,x=null,_=null,T=null,C=null,E=null,L=null,I=null,O=new mt(0,0,0),F=0,w=!1,A=null,k=null,Z=null,P=null,H=null,ot.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:we,bindFramebuffer:Ze,drawBuffers:ke,useProgram:ft,setBlending:At,setMaterial:rt,setFlipSided:tt,setCullFace:ze,setLineWidth:Dt,setPolygonOffset:He,setScissorTest:Je,activeTexture:Bt,bindTexture:kt,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:ee,texImage2D:Ne,texImage3D:ye,updateUBOMapping:$e,uniformBlockBinding:Re,texStorage2D:Ee,texStorage3D:Xe,texSubImage2D:ce,texSubImage3D:me,compressedTexSubImage2D:re,compressedTexSubImage3D:qe,scissor:Oe,viewport:je,reset:Qe}}function zx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,p=new WeakMap;let c;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,b){return m?new OffscreenCanvas(U,b):Rr("canvas")}function y(U,b,ee){let ce=1;const me=kt(U);if((me.width>ee||me.height>ee)&&(ce=ee/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const re=Math.floor(ce*me.width),qe=Math.floor(ce*me.height);c===void 0&&(c=g(re,qe));const Ee=b?g(re,qe):c;return Ee.width=re,Ee.height=qe,Ee.getContext("2d").drawImage(U,0,0,re,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+re+"x"+qe+")."),Ee}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function x(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(U,b,ee,ce,me=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let re=b;if(b===i.RED&&(ee===i.FLOAT&&(re=i.R32F),ee===i.HALF_FLOAT&&(re=i.R16F),ee===i.UNSIGNED_BYTE&&(re=i.R8)),b===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.R8UI),ee===i.UNSIGNED_SHORT&&(re=i.R16UI),ee===i.UNSIGNED_INT&&(re=i.R32UI),ee===i.BYTE&&(re=i.R8I),ee===i.SHORT&&(re=i.R16I),ee===i.INT&&(re=i.R32I)),b===i.RG&&(ee===i.FLOAT&&(re=i.RG32F),ee===i.HALF_FLOAT&&(re=i.RG16F),ee===i.UNSIGNED_BYTE&&(re=i.RG8)),b===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RG8UI),ee===i.UNSIGNED_SHORT&&(re=i.RG16UI),ee===i.UNSIGNED_INT&&(re=i.RG32UI),ee===i.BYTE&&(re=i.RG8I),ee===i.SHORT&&(re=i.RG16I),ee===i.INT&&(re=i.RG32I)),b===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(re=i.RGB16UI),ee===i.UNSIGNED_INT&&(re=i.RGB32UI),ee===i.BYTE&&(re=i.RGB8I),ee===i.SHORT&&(re=i.RGB16I),ee===i.INT&&(re=i.RGB32I)),b===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),ee===i.UNSIGNED_INT&&(re=i.RGBA32UI),ee===i.BYTE&&(re=i.RGBA8I),ee===i.SHORT&&(re=i.RGBA16I),ee===i.INT&&(re=i.RGBA32I)),b===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),b===i.RGBA){const qe=me?Bo:Mt.getTransfer(ce);ee===i.FLOAT&&(re=i.RGBA32F),ee===i.HALF_FLOAT&&(re=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(re=qe===Ct?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function E(U,b){let ee;return U?b===null||b===us||b===br?ee=i.DEPTH24_STENCIL8:b===li?ee=i.DEPTH32F_STENCIL8:b===Er&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===us||b===br?ee=i.DEPTH_COMPONENT24:b===li?ee=i.DEPTH_COMPONENT32F:b===Er&&(ee=i.DEPTH_COMPONENT16),ee}function L(U,b){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Fn&&U.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function I(U){const b=U.target;b.removeEventListener("dispose",I),F(b),b.isVideoTexture&&p.delete(b)}function O(U){const b=U.target;b.removeEventListener("dispose",O),A(b)}function F(U){const b=n.get(U);if(b.__webglInit===void 0)return;const ee=U.source,ce=f.get(ee);if(ce){const me=ce[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(U),Object.keys(ce).length===0&&f.delete(ee)}n.remove(U)}function w(U){const b=n.get(U);i.deleteTexture(b.__webglTexture);const ee=U.source,ce=f.get(ee);delete ce[b.__cacheKey],o.memory.textures--}function A(U){const b=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let me=0;me<b.__webglFramebuffer[ce].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[ce][me]);else i.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ce]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ee=U.textures;for(let ce=0,me=ee.length;ce<me;ce++){const re=n.get(ee[ce]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(ee[ce])}n.remove(U)}let k=0;function Z(){k=0}function P(){const U=k;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),k+=1,U}function H(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function z(U,b){const ee=n.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){const ce=U.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(ee,U,b);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+b)}function B(U,b){const ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){ue(ee,U,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+b)}function W(U,b){const ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){ue(ee,U,b);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+b)}function X(U,b){const ee=n.get(U);if(U.version>0&&ee.__version!==U.version){pe(ee,U,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+b)}const fe={[Fo]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},de={[Fn]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Me={[Qp]:i.NEVER,[rm]:i.ALWAYS,[em]:i.LESS,[Of]:i.LEQUAL,[tm]:i.EQUAL,[sm]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function Fe(U,b){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===va||b.magFilter===Yr||b.magFilter===bi||b.minFilter===Vn||b.minFilter===va||b.minFilter===Yr||b.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,fe[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,fe[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,fe[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,de[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,de[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fn||b.minFilter!==Yr&&b.minFilter!==bi||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(U,b){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",I));const ce=b.source;let me=f.get(ce);me===void 0&&(me={},f.set(ce,me));const re=H(b);if(re!==U.__cacheKey){me[re]===void 0&&(me[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[re].usedTimes++;const qe=me[U.__cacheKey];qe!==void 0&&(me[U.__cacheKey].usedTimes--,qe.usedTimes===0&&w(b)),U.__cacheKey=re,U.__webglTexture=me[re].texture}return ee}function ct(U,b,ee){return Math.floor(Math.floor(U/ee)/b)}function at(U,b,ee,ce){const re=U.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ee,ce,b.data);else{re.sort((ye,Oe)=>ye.start-Oe.start);let qe=0;for(let ye=1;ye<re.length;ye++){const Oe=re[qe],je=re[ye],$e=Oe.start+Oe.count,Re=ct(je.start,b.width,4),Qe=ct(Oe.start,b.width,4);je.start<=$e+1&&Re===Qe&&ct(je.start+je.count-1,b.width,4)===Re?Oe.count=Math.max(Oe.count,je.start+je.count-Oe.start):(++qe,re[qe]=je)}re.length=qe+1;const Ee=i.getParameter(i.UNPACK_ROW_LENGTH),Xe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ye=0,Oe=re.length;ye<Oe;ye++){const je=re[ye],$e=Math.floor(je.start/4),Re=Math.ceil(je.count/4),Qe=$e%b.width,V=Math.floor($e/b.width),Se=Re,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Qe,V,Se,xe,ee,ce,b.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ue(U,b,ee){let ce=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=i.TEXTURE_3D);const me=ot(U,b),re=b.source;t.bindTexture(ce,U.__webglTexture,i.TEXTURE0+ee);const qe=n.get(re);if(re.version!==qe.__version||me===!0){t.activeTexture(i.TEXTURE0+ee);const Ee=Mt.getPrimaries(Mt.workingColorSpace),Xe=b.colorSpace===Fi?null:Mt.getPrimaries(b.colorSpace),Ne=b.colorSpace===Fi||Ee===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ye=y(b.image,!1,s.maxTextureSize);ye=Bt(b,ye);const Oe=r.convert(b.format,b.colorSpace),je=r.convert(b.type);let $e=C(b.internalFormat,Oe,je,b.colorSpace,b.isVideoTexture);Fe(ce,b);let Re;const Qe=b.mipmaps,V=b.isVideoTexture!==!0,Se=qe.__version===void 0||me===!0,xe=re.dataReady,Ue=L(b,ye);if(b.isDepthTexture)$e=E(b.format===wr,b.type),Se&&(V?t.texStorage2D(i.TEXTURE_2D,1,$e,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,$e,ye.width,ye.height,0,Oe,je,null));else if(b.isDataTexture)if(Qe.length>0){V&&Se&&t.texStorage2D(i.TEXTURE_2D,Ue,$e,Qe[0].width,Qe[0].height);for(let ve=0,ae=Qe.length;ve<ae;ve++)Re=Qe[ve],V?xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Oe,je,Re.data):t.texImage2D(i.TEXTURE_2D,ve,$e,Re.width,Re.height,0,Oe,je,Re.data);b.generateMipmaps=!1}else V?(Se&&t.texStorage2D(i.TEXTURE_2D,Ue,$e,ye.width,ye.height),xe&&at(b,ye,Oe,je)):t.texImage2D(i.TEXTURE_2D,0,$e,ye.width,ye.height,0,Oe,je,ye.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,$e,Qe[0].width,Qe[0].height,ye.depth);for(let ve=0,ae=Qe.length;ve<ae;ve++)if(Re=Qe[ve],b.format!==Gn)if(Oe!==null)if(V){if(xe)if(b.layerUpdates.size>0){const We=jh(Re.width,Re.height,b.format,b.type);for(const nt of b.layerUpdates){const bt=Re.data.subarray(nt*We/Re.data.BYTES_PER_ELEMENT,(nt+1)*We/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,nt,Re.width,Re.height,1,Oe,bt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Re.width,Re.height,ye.depth,Oe,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,$e,Re.width,Re.height,ye.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Re.width,Re.height,ye.depth,Oe,je,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,$e,Re.width,Re.height,ye.depth,0,Oe,je,Re.data)}else{V&&Se&&t.texStorage2D(i.TEXTURE_2D,Ue,$e,Qe[0].width,Qe[0].height);for(let ve=0,ae=Qe.length;ve<ae;ve++)Re=Qe[ve],b.format!==Gn?Oe!==null?V?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Oe,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,$e,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Oe,je,Re.data):t.texImage2D(i.TEXTURE_2D,ve,$e,Re.width,Re.height,0,Oe,je,Re.data)}else if(b.isDataArrayTexture)if(V){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,$e,ye.width,ye.height,ye.depth),xe)if(b.layerUpdates.size>0){const ve=jh(ye.width,ye.height,b.format,b.type);for(const ae of b.layerUpdates){const We=ye.data.subarray(ae*ve/ye.data.BYTES_PER_ELEMENT,(ae+1)*ve/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ye.width,ye.height,1,Oe,je,We)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,je,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,ye.width,ye.height,ye.depth,0,Oe,je,ye.data);else if(b.isData3DTexture)V?(Se&&t.texStorage3D(i.TEXTURE_3D,Ue,$e,ye.width,ye.height,ye.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,je,ye.data)):t.texImage3D(i.TEXTURE_3D,0,$e,ye.width,ye.height,ye.depth,0,Oe,je,ye.data);else if(b.isFramebufferTexture){if(Se)if(V)t.texStorage2D(i.TEXTURE_2D,Ue,$e,ye.width,ye.height);else{let ve=ye.width,ae=ye.height;for(let We=0;We<Ue;We++)t.texImage2D(i.TEXTURE_2D,We,$e,ve,ae,0,Oe,je,null),ve>>=1,ae>>=1}}else if(Qe.length>0){if(V&&Se){const ve=kt(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,$e,ve.width,ve.height)}for(let ve=0,ae=Qe.length;ve<ae;ve++)Re=Qe[ve],V?xe&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Oe,je,Re):t.texImage2D(i.TEXTURE_2D,ve,$e,Oe,je,Re);b.generateMipmaps=!1}else if(V){if(Se){const ve=kt(ye);t.texStorage2D(i.TEXTURE_2D,Ue,$e,ve.width,ve.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,je,ye)}else t.texImage2D(i.TEXTURE_2D,0,$e,Oe,je,ye);x(b)&&_(ce),qe.__version=re.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function pe(U,b,ee){if(b.image.length!==6)return;const ce=ot(U,b),me=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ee);const re=n.get(me);if(me.version!==re.__version||ce===!0){t.activeTexture(i.TEXTURE0+ee);const qe=Mt.getPrimaries(Mt.workingColorSpace),Ee=b.colorSpace===Fi?null:Mt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Fi||qe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const Ne=b.isCompressedTexture||b.image[0].isCompressedTexture,ye=b.image[0]&&b.image[0].isDataTexture,Oe=[];for(let ae=0;ae<6;ae++)!Ne&&!ye?Oe[ae]=y(b.image[ae],!0,s.maxCubemapSize):Oe[ae]=ye?b.image[ae].image:b.image[ae],Oe[ae]=Bt(b,Oe[ae]);const je=Oe[0],$e=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),Qe=C(b.internalFormat,$e,Re,b.colorSpace),V=b.isVideoTexture!==!0,Se=re.__version===void 0||ce===!0,xe=me.dataReady;let Ue=L(b,je);Fe(i.TEXTURE_CUBE_MAP,b);let ve;if(Ne){V&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Qe,je.width,je.height);for(let ae=0;ae<6;ae++){ve=Oe[ae].mipmaps;for(let We=0;We<ve.length;We++){const nt=ve[We];b.format!==Gn?$e!==null?V?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We,0,0,nt.width,nt.height,$e,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We,Qe,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We,0,0,nt.width,nt.height,$e,Re,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We,Qe,nt.width,nt.height,0,$e,Re,nt.data)}}}else{if(ve=b.mipmaps,V&&Se){ve.length>0&&Ue++;const ae=kt(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Qe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ye){V?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Oe[ae].width,Oe[ae].height,$e,Re,Oe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,Oe[ae].width,Oe[ae].height,0,$e,Re,Oe[ae].data);for(let We=0;We<ve.length;We++){const bt=ve[We].image[ae].image;V?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We+1,0,0,bt.width,bt.height,$e,Re,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We+1,Qe,bt.width,bt.height,0,$e,Re,bt.data)}}else{V?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,$e,Re,Oe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,$e,Re,Oe[ae]);for(let We=0;We<ve.length;We++){const nt=ve[We];V?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We+1,0,0,$e,Re,nt.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,We+1,Qe,$e,Re,nt.image[ae])}}}x(b)&&_(i.TEXTURE_CUBE_MAP),re.__version=me.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function we(U,b,ee,ce,me,re){const qe=r.convert(ee.format,ee.colorSpace),Ee=r.convert(ee.type),Xe=C(ee.internalFormat,qe,Ee,ee.colorSpace),Ne=n.get(b),ye=n.get(ee);if(ye.__renderTarget=b,!Ne.__hasExternalTextures){const Oe=Math.max(1,b.width>>re),je=Math.max(1,b.height>>re);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,re,Xe,Oe,je,b.depth,0,qe,Ee,null):t.texImage2D(me,re,Xe,Oe,je,0,qe,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),He(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,me,ye.__webglTexture,0,Dt(b)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,me,ye.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(U,b,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){const ce=b.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,re=E(b.stencilBuffer,me),qe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=Dt(b);He(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,re,b.width,b.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,U)}else{const ce=b.textures;for(let me=0;me<ce.length;me++){const re=ce[me],qe=r.convert(re.format,re.colorSpace),Ee=r.convert(re.type),Xe=C(re.internalFormat,qe,Ee,re.colorSpace),Ne=Dt(b);ee&&He(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Xe,b.width,b.height):He(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=n.get(b.depthTexture);ce.__renderTarget=b,(!ce.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const me=ce.__webglTexture,re=Dt(b);if(b.depthTexture.format===Tr)He(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(b.depthTexture.format===wr)He(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ft(U){const b=n.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const ce=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){const me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ce}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");const ce=U.texture.mipmaps;ce&&ce.length>0?ke(b.__webglFramebuffer[0],U):ke(b.__webglFramebuffer,U)}else if(ee){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ze(b.__webglDepthbuffer[ce],U,!1);else{const me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,re)}}else{const ce=U.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ze(b.__webglDepthbuffer,U,!1);else{const me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(U,b,ee){const ce=n.get(U);b!==void 0&&we(ce.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&ft(U)}function N(U){const b=U.texture,ee=n.get(U),ce=n.get(b);U.addEventListener("dispose",O);const me=U.textures,re=U.isWebGLCubeRenderTarget===!0,qe=me.length>1;if(qe||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=b.version,o.memory.textures++),re){ee.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[Ee]=[];for(let Xe=0;Xe<b.mipmaps.length;Xe++)ee.__webglFramebuffer[Ee][Xe]=i.createFramebuffer()}else ee.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)ee.__webglFramebuffer[Ee]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(qe)for(let Ee=0,Xe=me.length;Ee<Xe;Ee++){const Ne=n.get(me[Ee]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&He(U)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ee=0;Ee<me.length;Ee++){const Xe=me[Ee];ee.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ee]);const Ne=r.convert(Xe.format,Xe.colorSpace),ye=r.convert(Xe.type),Oe=C(Xe.internalFormat,Ne,ye,Xe.colorSpace,U.isXRRenderTarget===!0),je=Dt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Oe,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,b);for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0)for(let Xe=0;Xe<b.mipmaps.length;Xe++)we(ee.__webglFramebuffer[Ee][Xe],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Xe);else we(ee.__webglFramebuffer[Ee],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);x(b)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ee=0,Xe=me.length;Ee<Xe;Ee++){const Ne=me[Ee],ye=n.get(Ne);let Oe=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ye.__webglTexture),Fe(Oe,Ne),we(ee.__webglFramebuffer,U,Ne,i.COLOR_ATTACHMENT0+Ee,Oe,0),x(Ne)&&_(Oe)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ce.__webglTexture),Fe(Ee,b),b.mipmaps&&b.mipmaps.length>0)for(let Xe=0;Xe<b.mipmaps.length;Xe++)we(ee.__webglFramebuffer[Xe],U,b,i.COLOR_ATTACHMENT0,Ee,Xe);else we(ee.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,Ee,0);x(b)&&_(Ee),t.unbindTexture()}U.depthBuffer&&ft(U)}function At(U){const b=U.textures;for(let ee=0,ce=b.length;ee<ce;ee++){const me=b[ee];if(x(me)){const re=T(U),qe=n.get(me).__webglTexture;t.bindTexture(re,qe),_(re),t.unbindTexture()}}}const rt=[],tt=[];function ze(U){if(U.samples>0){if(He(U)===!1){const b=U.textures,ee=U.width,ce=U.height;let me=i.COLOR_BUFFER_BIT;const re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(U),Ee=b.length>1;if(Ee)for(let Ne=0;Ne<b.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);const Xe=U.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Ne=0;Ne<b.length;Ne++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ne]);const ye=n.get(b[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,me,i.NEAREST),u===!0&&(rt.length=0,tt.length=0,rt.push(i.COLOR_ATTACHMENT0+Ne),U.depthBuffer&&U.resolveDepthBuffer===!1&&(rt.push(re),tt.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Ne=0;Ne<b.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Ne]);const ye=n.get(b[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&u){const b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Dt(U){return Math.min(s.maxSamples,U.samples)}function He(U){const b=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(U){const b=o.render.frame;p.get(U)!==b&&(p.set(U,b),U.update())}function Bt(U,b){const ee=U.colorSpace,ce=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==Ks&&ee!==Fi&&(Mt.getTransfer(ee)===Ct?(ce!==Gn||me!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=Z,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=X,this.rebindTextures=Zt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=we,this.useMultisampledRTT=He}function Hx(i,e){function t(n,s=Fi){let r;const o=Mt.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return i.BYTE;if(n===Rf)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Or)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Df)return i.RGB;if(n===Gn)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Lf)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Po)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===xl||n===yl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===El||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===El)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Ol||n===Ul||n===Nl||n===Fl||n===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===zl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===Wl||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $x extends ps{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",u=1,h=null,p=null,c=null,f=null,m=null,g=null;const y=typeof XRWebGLBinding<"u",x=new Wx,_={},T=t.getContextAttributes();let C=null,E=null;const L=[],I=[],O=new st;let F=null;const w=new Hn;w.viewport=new $t;const A=new Hn;A.viewport=new $t;const k=[w,A],Z=new hg;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let pe=L[ue];return pe===void 0&&(pe=new ka,L[ue]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ue){let pe=L[ue];return pe===void 0&&(pe=new ka,L[ue]=pe),pe.getGripSpace()},this.getHand=function(ue){let pe=L[ue];return pe===void 0&&(pe=new ka,L[ue]=pe),pe.getHandSpace()};function z(ue){const pe=I.indexOf(ue.inputSource);if(pe===-1)return;const we=L[pe];we!==void 0&&(we.update(ue.inputSource,ue.frame,h||o),we.dispatchEvent({type:ue.type,data:ue.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let ue=0;ue<L.length;ue++){const pe=I[ue];pe!==null&&(I[ue]=null,L[ue].disconnect(pe))}P=null,H=null,x.reset();for(const ue in _)delete _[ue];e.setRenderTarget(C),m=null,f=null,c=null,s=null,E=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ue){h=ue},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return c===null&&y&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),T.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(O),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ze=null,ke=null;T.depth&&(ke=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=T.stencil?wr:Tr,Ze=T.stencil?br:us);const ft={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new ds(f.textureWidth,f.textureHeight,{format:Gn,type:ui,depthTexture:new Vf(f.textureWidth,f.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ds(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(ue){for(let pe=0;pe<ue.removed.length;pe++){const we=ue.removed[pe],Ze=I.indexOf(we);Ze>=0&&(I[Ze]=null,L[Ze].disconnect(we))}for(let pe=0;pe<ue.added.length;pe++){const we=ue.added[pe];let Ze=I.indexOf(we);if(Ze===-1){for(let ft=0;ft<L.length;ft++)if(ft>=I.length){I.push(we),Ze=ft;break}else if(I[ft]===null){I[ft]=we,Ze=ft;break}if(Ze===-1)break}const ke=L[Ze];ke&&ke.connect(we)}}const X=new $,fe=new $;function de(ue,pe,we){X.setFromMatrixPosition(pe.matrixWorld),fe.setFromMatrixPosition(we.matrixWorld);const Ze=X.distanceTo(fe),ke=pe.projectionMatrix.elements,ft=we.projectionMatrix.elements,Zt=ke[14]/(ke[10]-1),N=ke[14]/(ke[10]+1),At=(ke[9]+1)/ke[5],rt=(ke[9]-1)/ke[5],tt=(ke[8]-1)/ke[0],ze=(ft[8]+1)/ft[0],Dt=Zt*tt,He=Zt*ze,Je=Ze/(-tt+ze),Bt=Je*-tt;if(pe.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Bt),ue.translateZ(Je),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),ke[10]===-1)ue.projectionMatrix.copy(pe.projectionMatrix),ue.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const kt=Zt+Je,U=N+Je,b=Dt-Bt,ee=He+(Ze-Bt),ce=At*N/U*kt,me=rt*N/U*kt;ue.projectionMatrix.makePerspective(b,ee,ce,me,kt,U),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function Me(ue,pe){pe===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(pe.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let pe=ue.near,we=ue.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(we=x.depthFar)),Z.near=A.near=w.near=pe,Z.far=A.far=w.far=we,(P!==Z.near||H!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,H=Z.far),Z.layers.mask=ue.layers.mask|6,w.layers.mask=Z.layers.mask&3,A.layers.mask=Z.layers.mask&5;const Ze=ue.parent,ke=Z.cameras;Me(Z,Ze);for(let ft=0;ft<ke.length;ft++)Me(ke[ft],Ze);ke.length===2?de(Z,w,A):Z.projectionMatrix.copy(w.projectionMatrix),Fe(ue,Z,Ze)};function Fe(ue,pe,we){we===null?ue.matrix.copy(pe.matrixWorld):(ue.matrix.copy(we.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(pe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(pe.projectionMatrix),ue.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Ar*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&m===null))return u},this.setFoveation=function(ue){u=ue,f!==null&&(f.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(ue){return _[ue]};let ot=null;function ct(ue,pe){if(p=pe.getViewerPose(h||o),g=pe,p!==null){const we=p.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ze=!1;we.length!==Z.cameras.length&&(Z.cameras.length=0,Ze=!0);for(let N=0;N<we.length;N++){const At=we[N];let rt=null;if(m!==null)rt=m.getViewport(At);else{const ze=c.getViewSubImage(f,At);rt=ze.viewport,N===0&&(e.setRenderTargetTextures(E,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(E))}let tt=k[N];tt===void 0&&(tt=new Hn,tt.layers.enable(N),tt.viewport=new $t,k[N]=tt),tt.matrix.fromArray(At.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(At.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(rt.x,rt.y,rt.width,rt.height),N===0&&(Z.matrix.copy(tt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ze===!0&&Z.cameras.push(tt)}const ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){c=n.getBinding();const N=c.getDepthInformation(we[0]);N&&N.isValid&&N.texture&&x.init(N,s.renderState)}if(ke&&ke.includes("camera-access")&&y){e.state.unbindTexture(),c=n.getBinding();for(let N=0;N<we.length;N++){const At=we[N].camera;if(At){let rt=_[At];rt||(rt=new Gf,_[At]=rt);const tt=c.getCameraImage(At);rt.sourceTexture=tt}}}}for(let we=0;we<L.length;we++){const Ze=I[we],ke=L[we];Ze!==null&&ke!==void 0&&ke.update(Ze,pe,h||o)}ot&&ot(ue,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}const at=new jf;at.setAnimationLoop(ct),this.setAnimationLoop=function(ue){ot=ue},this.dispose=function(){}}}const ss=new ni,Xx=new Ut;function jx(i,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,kf(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,T,C,E){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(x,_):_.isMeshToonMaterial?(r(x,_),c(x,_)):_.isMeshPhongMaterial?(r(x,_),p(x,_)):_.isMeshStandardMaterial?(r(x,_),f(x,_),_.isMeshPhysicalMaterial&&m(x,_,E)):_.isMeshMatcapMaterial?(r(x,_),g(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),y(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?u(x,_,T,C):_.isSpriteMaterial?h(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Cn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Cn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);const T=e.get(_),C=T.envMap,E=T.envMapRotation;C&&(x.envMap.value=C,ss.copy(E),ss.x*=-1,ss.y*=-1,ss.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),x.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(ss)),x.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function u(x,_,T,C){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*T,x.scale.value=C*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function p(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function c(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function f(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function m(x,_,T){x.ior.value=_.ior,_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Cn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,_){_.matcap&&(x.matcap.value=_.matcap)}function y(x,_){const T=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,C){const E=C.program;n.uniformBlockBinding(T,E)}function h(T,C){let E=s[T.id];E===void 0&&(g(T),E=p(T),s[T.id]=E,T.addEventListener("dispose",x));const L=C.program;n.updateUBOMapping(T,L);const I=e.render.frame;r[T.id]!==I&&(f(T),r[T.id]=I)}function p(T){const C=c();T.__bindingPointIndex=C;const E=i.createBuffer(),L=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,E),E}function c(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const C=s[T.id],E=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,O=E.length;I<O;I++){const F=Array.isArray(E[I])?E[I]:[E[I]];for(let w=0,A=F.length;w<A;w++){const k=F[w];if(m(k,I,w,L)===!0){const Z=k.__offset,P=Array.isArray(k.value)?k.value:[k.value];let H=0;for(let z=0;z<P.length;z++){const B=P[z],W=y(B);typeof B=="number"||typeof B=="boolean"?(k.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,Z+H,k.__data)):B.isMatrix3?(k.__data[0]=B.elements[0],k.__data[1]=B.elements[1],k.__data[2]=B.elements[2],k.__data[3]=0,k.__data[4]=B.elements[3],k.__data[5]=B.elements[4],k.__data[6]=B.elements[5],k.__data[7]=0,k.__data[8]=B.elements[6],k.__data[9]=B.elements[7],k.__data[10]=B.elements[8],k.__data[11]=0):(B.toArray(k.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,C,E,L){const I=T.value,O=C+"_"+E;if(L[O]===void 0)return typeof I=="number"||typeof I=="boolean"?L[O]=I:L[O]=I.clone(),!0;{const F=L[O];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return L[O]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function g(T){const C=T.uniforms;let E=0;const L=16;for(let O=0,F=C.length;O<F;O++){const w=Array.isArray(C[O])?C[O]:[C[O]];for(let A=0,k=w.length;A<k;A++){const Z=w[A],P=Array.isArray(Z.value)?Z.value:[Z.value];for(let H=0,z=P.length;H<z;H++){const B=P[H],W=y(B),X=E%L,fe=X%W.boundary,de=X+fe;E+=fe,de!==0&&L-de<W.storage&&(E+=L-de),Z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=E,E+=W.storage}}}const I=E%L;return I>0&&(E+=L-I),T.__size=E,T.__cache={},this}function y(T){const C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=48,C.storage=48):T.isMatrix4?(C.boundary=64,C.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),C}function x(T){const C=T.target;C.removeEventListener("dispose",x);const E=o.indexOf(C.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:u,update:h,dispose:_}}class Yx{constructor(e={}){const{canvas:t=Mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),y=new Int32Array(4);let x=null,_=null;const T=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let L=!1;this._outputColorSpace=_n;let I=0,O=0,F=null,w=-1,A=null;const k=new $t,Z=new $t;let P=null;const H=new mt(0);let z=0,B=t.width,W=t.height,X=1,fe=null,de=null;const Me=new $t(0,0,B,W),Fe=new $t(0,0,B,W);let ot=!1;const ct=new ea;let at=!1,ue=!1;const pe=new Ut,we=new $,Ze=new $t,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Zt(){return F===null?X:1}let N=n;function At(R,q){return t.getContext(R,q)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){const q="webgl2";if(N=At(q,R),N===null)throw At(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let rt,tt,ze,Dt,He,Je,Bt,kt,U,b,ee,ce,me,re,qe,Ee,Xe,Ne,ye,Oe,je,$e,Re,Qe;function V(){rt=new rv(N),rt.init(),$e=new Hx(N,rt),tt=new J_(N,rt,e,$e),ze=new kx(N,rt),tt.reversedDepthBuffer&&f&&ze.buffers.depth.setReversed(!0),Dt=new lv(N),He=new wx,Je=new zx(N,rt,ze,He,tt,$e,Dt),Bt=new ev(E),kt=new sv(E),U=new pg(N),Re=new K_(N,U),b=new ov(N,U,Dt,Re),ee=new hv(N,b,U,Dt),ye=new cv(N,tt,Je),Ee=new Q_(He),ce=new Tx(E,Bt,kt,rt,tt,Re,Ee),me=new jx(E,He),re=new Rx,qe=new Ox(rt),Ne=new Y_(E,Bt,kt,ze,ee,m,u),Xe=new Fx(E,ee,tt),Qe=new qx(N,Dt,tt,ze),Oe=new Z_(N,rt,Dt),je=new av(N,rt,Dt),Dt.programs=ce.programs,E.capabilities=tt,E.extensions=rt,E.properties=He,E.renderLists=re,E.shadowMap=Xe,E.state=ze,E.info=Dt}V();const Se=new $x(E,N);this.xr=Se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(B,W,!1))},this.getSize=function(R){return R.set(B,W)},this.setSize=function(R,q,ne=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,W=q,t.width=Math.floor(R*X),t.height=Math.floor(q*X),ne===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(B*X,W*X).floor()},this.setDrawingBufferSize=function(R,q,ne){B=R,W=q,X=ne,t.width=Math.floor(R*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(Me)},this.setViewport=function(R,q,ne,ie){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,q,ne,ie),ze.viewport(k.copy(Me).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Fe)},this.setScissor=function(R,q,ne,ie){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,q,ne,ie),ze.scissor(Z.copy(Fe).multiplyScalar(X).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(R){ze.setScissorTest(ot=R)},this.setOpaqueSort=function(R){fe=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ne=!0){let ie=0;if(R){let K=!1;if(F!==null){const ge=F.texture.format;K=ge===mc||ge===pc||ge===dc}if(K){const ge=F.texture.type,Ie=ge===ui||ge===us||ge===Er||ge===br||ge===uc||ge===fc,Ve=Ne.getClearColor(),Ae=Ne.getClearAlpha(),et=Ve.r,it=Ve.g,Ye=Ve.b;Ie?(g[0]=et,g[1]=it,g[2]=Ye,g[3]=Ae,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=et,y[1]=it,y[2]=Ye,y[3]=Ae,N.clearBufferiv(N.COLOR,0,y))}else ie|=N.COLOR_BUFFER_BIT}q&&(ie|=N.DEPTH_BUFFER_BIT),ne&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ne.dispose(),re.dispose(),qe.dispose(),He.dispose(),Bt.dispose(),kt.dispose(),ee.dispose(),Re.dispose(),Qe.dispose(),ce.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Pn),Se.removeEventListener("sessionend",nr),$n.stop()};function xe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const R=Dt.autoReset,q=Xe.enabled,ne=Xe.autoUpdate,ie=Xe.needsUpdate,K=Xe.type;V(),Dt.autoReset=R,Xe.enabled=q,Xe.autoUpdate=ne,Xe.needsUpdate=ie,Xe.type=K}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){const q=R.target;q.removeEventListener("dispose",ae),We(q)}function We(R){nt(R),He.remove(R)}function nt(R){const q=He.get(R).programs;q!==void 0&&(q.forEach(function(ne){ce.releaseProgram(ne)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ne,ie,K,ge){q===null&&(q=ke);const Ie=K.isMesh&&K.matrixWorld.determinant()<0,Ve=ia(R,q,ne,ie,K);ze.setMaterial(ie,Ie);let Ae=ne.index,et=1;if(ie.wireframe===!0){if(Ae=b.getWireframeAttribute(ne),Ae===void 0)return;et=2}const it=ne.drawRange,Ye=ne.attributes.position;let ut=it.start*et,xt=(it.start+it.count)*et;ge!==null&&(ut=Math.max(ut,ge.start*et),xt=Math.min(xt,(ge.start+ge.count)*et)),Ae!==null?(ut=Math.max(ut,0),xt=Math.min(xt,Ae.count)):Ye!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,Ye.count));const zt=xt-ut;if(zt<0||zt===1/0)return;Re.setup(K,ie,Ve,ne,Ae);let Rt,Tt=Oe;if(Ae!==null&&(Rt=U.get(Ae),Tt=je,Tt.setIndex(Rt)),K.isMesh)ie.wireframe===!0?(ze.setLineWidth(ie.wireframeLinewidth*Zt()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(K.isLine){let De=ie.linewidth;De===void 0&&(De=1),ze.setLineWidth(De*Zt()),K.isLineSegments?Tt.setMode(N.LINES):K.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else K.isPoints?Tt.setMode(N.POINTS):K.isSprite&&Tt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const De=K._multiDrawStarts,yt=K._multiDrawCounts,_t=K._multiDrawCount,ln=Ae?U.get(Ae).bytesPerElement:1,pi=He.get(ie).currentProgram.getUniforms();for(let dn=0;dn<_t;dn++)pi.setValue(N,"_gl_DrawID",dn),Tt.render(De[dn]/ln,yt[dn])}else if(K.isInstancedMesh)Tt.renderInstances(ut,zt,K.count);else if(ne.isInstancedBufferGeometry){const De=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,yt=Math.min(ne.instanceCount,De);Tt.renderInstances(ut,zt,yt)}else Tt.render(ut,zt)};function bt(R,q,ne){R.transparent===!0&&R.side===Jn&&R.forceSinglePass===!1?(R.side=Cn,R.needsUpdate=!0,di(R,q,ne),R.side=Xi,R.needsUpdate=!0,di(R,q,ne),R.side=Jn):di(R,q,ne)}this.compile=function(R,q,ne=null){ne===null&&(ne=R),_=qe.get(ne),_.init(q),C.push(_),ne.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),R!==ne&&R.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights();const ie=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ge=K.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){const Ve=ge[Ie];bt(Ve,ne,K),ie.add(Ve)}else bt(ge,ne,K),ie.add(ge)}),_=C.pop(),ie},this.compileAsync=function(R,q,ne=null){const ie=this.compile(R,q,ne);return new Promise(K=>{function ge(){if(ie.forEach(function(Ie){He.get(Ie).currentProgram.isReady()&&ie.delete(Ie)}),ie.size===0){K(R);return}setTimeout(ge,10)}rt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let vt=null;function An(R){vt&&vt(R)}function Pn(){$n.stop()}function nr(){$n.start()}const $n=new jf;$n.setAnimationLoop(An),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(R){vt=R,Se.setAnimationLoop(R),R===null?$n.stop():$n.start()},Se.addEventListener("sessionstart",Pn),Se.addEventListener("sessionend",nr),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(q),q=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,q,F),_=qe.get(R,C.length),_.init(q),C.push(_),pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ct.setFromProjectionMatrix(pe,ci,q.reversedDepth),ue=this.localClippingEnabled,at=Ee.init(this.clippingPlanes,ue),x=re.get(R,T.length),x.init(),T.push(x),Se.enabled===!0&&Se.isPresenting===!0){const ge=E.xr.getDepthSensingMesh();ge!==null&&gs(ge,q,-1/0,E.sortObjects)}gs(R,q,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(fe,de),ft=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ft&&Ne.addToRenderList(x,R),this.info.render.frame++,at===!0&&Ee.beginShadows();const ne=_.state.shadowsArray;Xe.render(ne,R,q),at===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=x.opaque,K=x.transmissive;if(_.setupLights(),q.isArrayCamera){const ge=q.cameras;if(K.length>0)for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++){const Ae=ge[Ie];Fr(ie,K,R,Ae)}ft&&Ne.render(R);for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++){const Ae=ge[Ie];Yi(x,R,Ae,Ae.viewport)}}else K.length>0&&Fr(ie,K,R,q),ft&&Ne.render(R),Yi(x,R,q);F!==null&&O===0&&(Je.updateMultisampleRenderTarget(F),Je.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(E,R,q),Re.resetDefaultState(),w=-1,A=null,C.pop(),C.length>0?(_=C[C.length-1],at===!0&&Ee.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function gs(R,q,ne,ie){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ct.intersectsSprite(R)){ie&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);const Ie=ee.update(R),Ve=R.material;Ve.visible&&x.push(R,Ie,Ve,ne,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ct.intersectsObject(R))){const Ie=ee.update(R),Ve=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ze.copy(Ie.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Ve)){const Ae=Ie.groups;for(let et=0,it=Ae.length;et<it;et++){const Ye=Ae[et],ut=Ve[Ye.materialIndex];ut&&ut.visible&&x.push(R,Ie,ut,ne,Ze.z,Ye)}}else Ve.visible&&x.push(R,Ie,Ve,ne,Ze.z,null)}}const ge=R.children;for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++)gs(ge[Ie],q,ne,ie)}function Yi(R,q,ne,ie){const K=R.opaque,ge=R.transmissive,Ie=R.transparent;_.setupLightsView(ne),at===!0&&Ee.setGlobalState(E.clippingPlanes,ne),ie&&ze.viewport(k.copy(ie)),K.length>0&&Ki(K,q,ne),ge.length>0&&Ki(ge,q,ne),Ie.length>0&&Ki(Ie,q,ne),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Fr(R,q,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ie.id]===void 0&&(_.state.transmissionRenderTarget[ie.id]=new ds(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Or:ui,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const ge=_.state.transmissionRenderTarget[ie.id],Ie=ie.viewport||k;ge.setSize(Ie.z*E.transmissionResolutionScale,Ie.w*E.transmissionResolutionScale);const Ve=E.getRenderTarget(),Ae=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(H),z=E.getClearAlpha(),z<1&&E.setClearColor(16777215,.5),E.clear(),ft&&Ne.render(ne);const it=E.toneMapping;E.toneMapping=Gi;const Ye=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),_.setupLightsView(ie),at===!0&&Ee.setGlobalState(E.clippingPlanes,ie),Ki(R,ne,ie),Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let xt=0,zt=q.length;xt<zt;xt++){const Rt=q[xt],Tt=Rt.object,De=Rt.geometry,yt=Rt.material,_t=Rt.group;if(yt.side===Jn&&Tt.layers.test(ie.layers)){const ln=yt.side;yt.side=Cn,yt.needsUpdate=!0,Br(Tt,ne,ie,De,yt,_t),yt.side=ln,yt.needsUpdate=!0,ut=!0}}ut===!0&&(Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge))}E.setRenderTarget(Ve,Ae,et),E.setClearColor(H,z),Ye!==void 0&&(ie.viewport=Ye),E.toneMapping=it}function Ki(R,q,ne){const ie=q.isScene===!0?q.overrideMaterial:null;for(let K=0,ge=R.length;K<ge;K++){const Ie=R[K],Ve=Ie.object,Ae=Ie.geometry,et=Ie.group;let it=Ie.material;it.allowOverride===!0&&ie!==null&&(it=ie),Ve.layers.test(ne.layers)&&Br(Ve,q,ne,Ae,it,et)}}function Br(R,q,ne,ie,K,ge){R.onBeforeRender(E,q,ne,ie,K,ge),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(E,q,ne,ie,R,ge),K.transparent===!0&&K.side===Jn&&K.forceSinglePass===!1?(K.side=Cn,K.needsUpdate=!0,E.renderBufferDirect(ne,q,ie,K,R,ge),K.side=Xi,K.needsUpdate=!0,E.renderBufferDirect(ne,q,ie,K,R,ge),K.side=Jn):E.renderBufferDirect(ne,q,ie,K,R,ge),R.onAfterRender(E,q,ne,ie,K,ge)}function di(R,q,ne){q.isScene!==!0&&(q=ke);const ie=He.get(R),K=_.state.lights,ge=_.state.shadowsArray,Ie=K.state.version,Ve=ce.getParameters(R,K.state,ge,q,ne),Ae=ce.getProgramCacheKey(Ve);let et=ie.programs;ie.environment=R.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(R.isMeshStandardMaterial?kt:Bt).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",ae),et=new Map,ie.programs=et);let it=et.get(Ae);if(it!==void 0){if(ie.currentProgram===it&&ie.lightsStateVersion===Ie)return sr(R,Ve),it}else Ve.uniforms=ce.getUniforms(R),R.onBeforeCompile(Ve,E),it=ce.acquireProgram(Ve,Ae),et.set(Ae,it),ie.uniforms=Ve.uniforms;const Ye=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=Ee.uniform),sr(R,Ve),ie.needsLights=kr(R),ie.lightsStateVersion=Ie,ie.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMap.value=K.state.directionalShadowMap,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotShadowMap.value=K.state.spotShadowMap,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMap.value=K.state.pointShadowMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=it,ie.uniformsList=null,it}function ir(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Io.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function sr(R,q){const ne=He.get(R);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function ia(R,q,ne,ie,K){q.isScene!==!0&&(q=ke),Je.resetTextureUnits();const ge=q.fog,Ie=ie.isMeshStandardMaterial?q.environment:null,Ve=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ks,Ae=(ie.isMeshStandardMaterial?kt:Bt).get(ie.envMap||Ie),et=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,xt=!!ne.morphAttributes.color;let zt=Gi;ie.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(zt=E.toneMapping);const Rt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Tt=Rt!==void 0?Rt.length:0,De=He.get(ie),yt=_.state.lights;if(at===!0&&(ue===!0||R!==A)){const Gt=R===A&&ie.id===w;Ee.setState(ie,R,Gt)}let _t=!1;ie.version===De.__version?(De.needsLights&&De.lightsStateVersion!==yt.state.version||De.outputColorSpace!==Ve||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==Ae||ie.fog===!0&&De.fog!==ge||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ee.numPlanes||De.numIntersection!==Ee.numIntersection)||De.vertexAlphas!==et||De.vertexTangents!==it||De.morphTargets!==Ye||De.morphNormals!==ut||De.morphColors!==xt||De.toneMapping!==zt||De.morphTargetsCount!==Tt)&&(_t=!0):(_t=!0,De.__version=ie.version);let ln=De.currentProgram;_t===!0&&(ln=di(ie,q,K));let pi=!1,dn=!1,Zi=!1;const Lt=ln.getUniforms(),Qt=De.uniforms;if(ze.useProgram(ln.program)&&(pi=!0,dn=!0,Zi=!0),ie.id!==w&&(w=ie.id,dn=!0),pi||A!==R){ze.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(N,"projectionMatrix",R.projectionMatrix),Lt.setValue(N,"viewMatrix",R.matrixWorldInverse);const pn=Lt.map.cameraPosition;pn!==void 0&&pn.setValue(N,we.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,dn=!0,Zi=!0)}if(K.isSkinnedMesh){Lt.setOptional(N,K,"bindMatrix"),Lt.setOptional(N,K,"bindMatrixInverse");const Gt=K.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Lt.setValue(N,"boneTexture",Gt.boneTexture,Je))}K.isBatchedMesh&&(Lt.setOptional(N,K,"batchingTexture"),Lt.setValue(N,"batchingTexture",K._matricesTexture,Je),Lt.setOptional(N,K,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",K._indirectTexture,Je),Lt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",K._colorsTexture,Je));const en=ne.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ye.update(K,ne,ln),(dn||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,Lt.setValue(N,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Qt.envMap.value=Ae,Qt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&q.environment!==null&&(Qt.envMapIntensity.value=q.environmentIntensity),dn&&(Lt.setValue(N,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&In(Qt,Zi),ge&&ie.fog===!0&&me.refreshFogUniforms(Qt,ge),me.refreshMaterialUniforms(Qt,ie,X,W,_.state.transmissionRenderTarget[R.id]),Io.upload(N,ir(De),Qt,Je)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Io.upload(N,ir(De),Qt,Je),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Lt.setValue(N,"center",K.center),Lt.setValue(N,"modelViewMatrix",K.modelViewMatrix),Lt.setValue(N,"normalMatrix",K.normalMatrix),Lt.setValue(N,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Gt=ie.uniformsGroups;for(let pn=0,rr=Gt.length;pn<rr;pn++){const mi=Gt[pn];Qe.update(mi,ln),Qe.bind(mi,ln)}}return ln}function In(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function kr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,q,ne){const ie=He.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),He.get(R.texture).__webglTexture=q,He.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const ne=He.get(R);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};const zr=N.createFramebuffer();this.setRenderTarget=function(R,q=0,ne=0){F=R,I=q,O=ne;let ie=!0,K=null,ge=!1,Ie=!1;if(R){const Ae=He.get(R);if(Ae.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(Ae.__webglFramebuffer===void 0)Je.setupRenderTarget(R);else if(Ae.__hasExternalTextures)Je.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ye=R.depthTexture;if(Ae.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(R)}}const et=R.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);const it=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[q])?K=it[q][ne]:K=it[q],ge=!0):R.samples>0&&Je.useMultisampledRTT(R)===!1?K=He.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[ne]:K=it,k.copy(R.viewport),Z.copy(R.scissor),P=R.scissorTest}else k.copy(Me).multiplyScalar(X).floor(),Z.copy(Fe).multiplyScalar(X).floor(),P=ot;if(ne!==0&&(K=zr),ze.bindFramebuffer(N.FRAMEBUFFER,K)&&ie&&ze.drawBuffers(R,K),ze.viewport(k),ze.scissor(Z),ze.setScissorTest(P),ge){const Ae=He.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ae.__webglTexture,ne)}else if(Ie){const Ae=q;for(let et=0;et<R.textures.length;et++){const it=He.get(R.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,it.__webglTexture,ne,Ae)}}else if(R!==null&&ne!==0){const Ae=He.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,ne)}w=-1},this.readRenderTargetPixels=function(R,q,ne,ie,K,ge,Ie,Ve=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Ae){ze.bindFramebuffer(N.FRAMEBUFFER,Ae);try{const et=R.textures[Ve],it=et.format,Ye=et.type;if(!tt.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ie&&ne>=0&&ne<=R.height-K&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(q,ne,ie,K,$e.convert(it),$e.convert(Ye),ge))}finally{const et=F!==null?He.get(F).__webglFramebuffer:null;ze.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,q,ne,ie,K,ge,Ie,Ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Ae)if(q>=0&&q<=R.width-ie&&ne>=0&&ne<=R.height-K){ze.bindFramebuffer(N.FRAMEBUFFER,Ae);const et=R.textures[Ve],it=et.format,Ye=et.type;if(!tt.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(q,ne,ie,K,$e.convert(it),$e.convert(Ye),0);const xt=F!==null?He.get(F).__webglFramebuffer:null;ze.bindFramebuffer(N.FRAMEBUFFER,xt);const zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Em(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.deleteBuffer(ut),N.deleteSync(zt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ne=0){const ie=Math.pow(2,-ne),K=Math.floor(R.image.width*ie),ge=Math.floor(R.image.height*ie),Ie=q!==null?q.x:0,Ve=q!==null?q.y:0;Je.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,Ie,Ve,K,ge),ze.unbindTexture()};const Xn=N.createFramebuffer(),Hr=N.createFramebuffer();this.copyTextureToTexture=function(R,q,ne=null,ie=null,K=0,ge=null){ge===null&&(K!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=K,K=0):ge=0);let Ie,Ve,Ae,et,it,Ye,ut,xt,zt;const Rt=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(ne!==null)Ie=ne.max.x-ne.min.x,Ve=ne.max.y-ne.min.y,Ae=ne.isBox3?ne.max.z-ne.min.z:1,et=ne.min.x,it=ne.min.y,Ye=ne.isBox3?ne.min.z:0;else{const en=Math.pow(2,-K);Ie=Math.floor(Rt.width*en),Ve=Math.floor(Rt.height*en),R.isDataArrayTexture?Ae=Rt.depth:R.isData3DTexture?Ae=Math.floor(Rt.depth*en):Ae=1,et=0,it=0,Ye=0}ie!==null?(ut=ie.x,xt=ie.y,zt=ie.z):(ut=0,xt=0,zt=0);const Tt=$e.convert(q.format),De=$e.convert(q.type);let yt;q.isData3DTexture?(Je.setTexture3D(q,0),yt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Je.setTexture2DArray(q,0),yt=N.TEXTURE_2D_ARRAY):(Je.setTexture2D(q,0),yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const _t=N.getParameter(N.UNPACK_ROW_LENGTH),ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=N.getParameter(N.UNPACK_SKIP_PIXELS),dn=N.getParameter(N.UNPACK_SKIP_ROWS),Zi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);const Lt=R.isDataArrayTexture||R.isData3DTexture,Qt=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const en=He.get(R),Gt=He.get(q),pn=He.get(en.__renderTarget),rr=He.get(Gt.__renderTarget);ze.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),ze.bindFramebuffer(N.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let mi=0;mi<Ae;mi++)Lt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(R).__webglTexture,K,Ye+mi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(q).__webglTexture,ge,zt+mi)),N.blitFramebuffer(et,it,Ie,Ve,ut,xt,Ie,Ve,N.DEPTH_BUFFER_BIT,N.NEAREST);ze.bindFramebuffer(N.READ_FRAMEBUFFER,null),ze.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||He.has(R)){const en=He.get(R),Gt=He.get(q);ze.bindFramebuffer(N.READ_FRAMEBUFFER,Xn),ze.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hr);for(let pn=0;pn<Ae;pn++)Lt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,en.__webglTexture,K,Ye+pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,en.__webglTexture,K),Qt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,ge,zt+pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,ge),K!==0?N.blitFramebuffer(et,it,Ie,Ve,ut,xt,Ie,Ve,N.COLOR_BUFFER_BIT,N.NEAREST):Qt?N.copyTexSubImage3D(yt,ge,ut,xt,zt+pn,et,it,Ie,Ve):N.copyTexSubImage2D(yt,ge,ut,xt,et,it,Ie,Ve);ze.bindFramebuffer(N.READ_FRAMEBUFFER,null),ze.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qt?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(yt,ge,ut,xt,zt,Ie,Ve,Ae,Tt,De,Rt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(yt,ge,ut,xt,zt,Ie,Ve,Ae,Tt,Rt.data):N.texSubImage3D(yt,ge,ut,xt,zt,Ie,Ve,Ae,Tt,De,Rt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,ut,xt,Ie,Ve,Tt,De,Rt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,ut,xt,Rt.width,Rt.height,Tt,Rt.data):N.texSubImage2D(N.TEXTURE_2D,ge,ut,xt,Ie,Ve,Tt,De,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,dn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Zi),ge===0&&q.generateMipmaps&&N.generateMipmap(yt),ze.unbindTexture()},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&Je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Je.setTextureCube(R,0):R.isData3DTexture?Je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Je.setTexture2DArray(R,0):Je.setTexture2D(R,0),ze.unbindTexture()},this.resetState=function(){I=0,O=0,F=null,ze.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const vu={"River Basin":{climate:"Temperate",landform:"Basin",amplitude:2,riverWidth:1,crossings:[5,14,23]},"Frost Valley":{climate:"Temperate",landform:"Valley",amplitude:1,riverWidth:1,crossings:[7,14,21]},"Tidal Coast":{climate:"Tropical",landform:"Coast",amplitude:2,riverWidth:2,crossings:[5,14,23]},"Trade Wind Isles":{climate:"Tropical",landform:"Archipelago",amplitude:0,riverWidth:0,crossings:[]}},Jf=[["Alder Reach",6,4],["Northmere",21,4],["Greyhaven",23,10],["Eastwatch",22,18],["Fox Hollow",21,24],["Southbank",6,24],["Willow Bend",5,18],["Westmarch",5,10]],Qf=[[14,14],[10.7,10],[18.7,12],[11.1,21],[16.1,5.9]],Kx=[...Jf.map(([,i,e],t)=>[i,e,t%3===0?3.3:2.6,t%2===0?2.1:2.65]),...Qf.map(([i,e],t)=>[i,e,t===0?2.4:1.05,t===0?2:1.6]),[14,25,1.75,1.15],[25.2,15,1.18,1.7],[3,14,1.1,1.1],[17,19,.95,1.2]],xu=i=>i*i*(3-2*i);function Ei(i,e,t){const n=(u,h)=>{let p=Math.imul(u,374761393)^Math.imul(h,668265263)^t;return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},s=Math.floor(i),r=Math.floor(e),o=xu(i-s),a=xu(e-r);return(1-a)*((1-o)*n(s,r)+o*n(s+1,r))+a*((1-o)*n(s,r+1)+o*n(s+1,r+1))}const Wn=768,ed=[384,576,768],td=["River Basin","Tidal Coast","Frost Valley","Trade Wind Isles"],Zx=["Hold the Capital","Conquest","Territorial Control"],nd=15,id=nd*4,Jx=[80,160,180,200],sd=["Idle","Forager","Fisher","Water carrier","Woodcutter","Mason","Farmer","Builder","Blacksmith","Artificer","Shipwright","Herdsman","Infantry","Archer","Cavalry","Gunner","Scout","Diver"],Qx=["Infantry","Archer","Cavalry","Gunner","Scout","Diver"],yu=["Housing","Walls","Granary","Barracks","Smithy","Workshop","Boatyard","Stable","Gate","Watchtower","Field depot"],Yl={Housing:[24,4],Walls:[26,45],Granary:[6,1],Barracks:[8,2],Smithy:[6,3],Workshop:[9,3],Boatyard:[8,1],Stable:[7,1],Gate:[8,3],Watchtower:[5,2],"Field depot":[6,1]},rd=["food","water","wood","stone","seeds","rye","arms","guns","carts","boats","horses","sheep"];function Nr(i){let e=i>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}const Pt=(i,e)=>e*Wn+i,nn=i=>({x:i%Wn,z:Math.floor(i/Wn)});function Wi(i,e){const t=nn(i),n=nn(e);return Math.abs(t.x-n.x)+Math.abs(t.z-n.z)}function Pr(i){const{x:e,z:t}=nn(i);return[e>0?i-1:-1,e<Wn-1?i+1:-1,t>0?i-Wn:-1,t<Wn-1?i+Wn:-1].filter(n=>n>=0)}function Cc(i,e,t=ed[0]){const n=Nr(i),s=[],r=vu[e]??vu["River Basin"],o=Math.floor(t/2),a=T=>Math.round(T*(t-1)/28),u=r.crossings.map(a),h={ground:"river",fertility:0,elevation:0,depth:1},p=t/384,c=(T,C,E,L)=>Ei(T*E/p,C*E/p,i^L),f=T=>Math.round(r.amplitude*(t/40)*Math.sin(T/(t/8)+i%13)),m=T=>t-p*(42+26*c(t,T,.027,258)+10*Math.sin(T*.07/p));for(let T=0;T<t;T++)for(let C=0;C<Wn;C++){if(C>=t){s.push(h);continue}const E=C*28/(t-1),L=T*28/(t-1),I=c(C,T,.02,720),O=c(C,T,.053,116),F=c(C,T,.14,147),w=.64*c(C,T,.038,514)+.36*c(C,T,.102,196),A=Math.abs(C-o-f(T)),k=A<=r.riverWidth*2,Z=r.landform==="Coast"?Math.min(m(T)-C,(t-36*p-T)*1.3+Math.max(0,o+f(T)-C)*2):1/0,P=r.landform==="Basin"?Math.min(Math.hypot((E-8.6)*1.14,(L-8.7)*.82)-1.65,Math.hypot((E-20)*.9,(L-20.6)*1.15)-1.33)-(O-.5)*.9:1/0;let H=-1;if(r.landform==="Archipelago"){for(const[ke,ft,Zt,N]of Kx){const At=1-Math.hypot((E-ke)/Zt,(L-ft)/N);H=Math.max(H,At)}H+=(O-.5)*.32+(F-.5)*.09}const z=r.landform==="Archipelago"?H<0:Z<=0,B=r.landform==="Archipelago"?z:z||k||P<0,W=r.landform==="Archipelago"?H*22:Math.min(Z/p,P*9,A-r.riverWidth*2),X=3+7*I+3*O,fe=Math.min(1,Math.max(0,(A/t-.035)*3.6)),de=r.landform==="Valley"?fe*(16+62*Math.pow(.7*I+.3*O,1.8)):0,Me=r.landform==="Archipelago"?Math.max(0,H)*(14+30*I):0,Fe=r.landform==="Coast"?Math.min(1,Math.max(0,W/35))*.82:1,ot=r.landform==="Valley"?Math.min(1,A/(32*p)):.95,ct=!B&&(r.landform==="Archipelago"||r.landform==="Coast")&&W<3.6,at=B?0:p*Math.max(.1,Math.min(1,Math.max(0,W+1)/9)*(X*Fe*ot+de+Me)),ue=!ct&&w>(r.climate==="Tropical"?.44:.51)&&at/p<39,pe=!ct&&(at/p>39||O>.7&&w<.48),we=B?k&&!z&&u.includes(T)?"bridge":"river":ct?"beach":pe?"rock":ue?"forest":"meadow",Ze=z?Math.max(.04,Math.min(1,r.landform==="Archipelago"?-H*1.45:-Z/(38*p))):.35;s.push({ground:we,elevation:at,depth:B?Ze:0,fertility:.74+n()*.42+w*.13})}const g=Jf.map(([T,C,E])=>{let L=a(C);const I=a(E);L+=Math.floor(n()*3)-1;const O=Pt(L,I),F=Pt(L+1,I+1),w=Pt(L-1,I),A=Pt(L,I+1),k=Pt(L+1,I),Z=s[O].elevation;for(let P=-16;P<=16;P++)for(let H=-16;H<=16;H++){const z=s[Pt(L+H,I+P)];if(z&&z.ground!=="river"&&z.ground!=="bridge"){const B=Math.hypot(H,P);if(B>12+(Ei((L+H)*.28,(I+P)*.28,i)-.4)*5)continue;z.ground="meadow";const W=Math.min(1,B/13);z.elevation=Z+(z.elevation-Z)*W*W}}return s[O].ground="meadow",s[F].ground="river",s[F].elevation=Z-.15,s[F].depth=.12,s[w].ground="forest",s[A].ground="rock",s[k].ground="field",{at:O,name:T,river:r.climate==="Tropical"||Math.abs(L-o-f(I))<=a(8),road:r.landform!=="Archipelago"&&(E<=10||E>=23),water:F,wood:w,stone:A,forage:k}}),y=a(14),x=Pt(o+f(y),y),_=r.landform==="Archipelago"?Qf.map(([T,C])=>Pt(a(T),a(C))):[x,Pt(a(7),y),Pt(a(22),y),Pt(a(10),a(3)),Pt(a(18),a(25))];for(const T of _)s[T].ground==="river"&&(s[T].ground="bridge");return{size:t,seed:i,template:e,climateType:r.climate,tiles:s,sites:g,capital:_[0],objectives:_}}function ey(i,e,t,n=!1,s){if(!Number.isInteger(t)||t<0||t>=i.tiles.length||nn(t).x>=i.size)return null;const r=f=>!(s!=null&&s(f))&&(n?["river","bridge"].includes(i.tiles[f].ground):i.tiles[f].ground!=="river");if(!r(t))return null;const o=new Int32Array(i.tiles.length),a=new Uint32Array(i.tiles.length),u=[],h=(f,m)=>f.score<m.score||f.score===m.score&&f.walked>m.walked,p=f=>{let m=u.length;for(u.push(f);m>0;){const g=m-1>>1;if(!h(f,u[g]))break;u[m]=u[g],m=g}u[m]=f},c=()=>{const f=u[0],m=u.pop();if(!u.length)return f;let g=0;for(;2*g+1<u.length;){let y=2*g+1;if(y+1<u.length&&h(u[y+1],u[y])&&y++,!h(u[y],m))break;u[g]=u[y],g=y}return u[g]=m,f};for(a[e]=1,p({at:e,walked:1,score:Wi(e,t)});u.length;){const f=c(),m=f.at;if(f.walked!==a[m])continue;if(m===t){const y=[];for(let x=m;x!==e;x=o[x])y.push(x);return y.reverse()}const g=f.walked+1;for(const y of Pr(m))y>=i.tiles.length||y%Wn>=i.size||!r(y)||a[y]&&a[y]<=g||(o[y]=m,a[y]=g,p({at:y,walked:g,score:g+Wi(y,t)}))}return null}const ty=["Spring","Summer","Autumn","Winter"],ny=["Dry season","Wet season"];function Pc(i,e){const t=i.climateType==="Tropical"?ny:ty,n=id/t.length,s=Math.floor(e/n)%t.length;return{name:t[s],length:n,next:(Math.floor(e/n)+1)*n}}function iy(i,e,t){const{name:n}=Pc(i,t),{x:s,z:r}=nn(e),o=Math.floor(s/(i.size/4))+Math.floor(r/(i.size/4))*4;let a=i.seed^Math.imul(1+Math.floor(t/nd),2654435761)^Math.imul(o+1,2246822519);a=Math.imul(a^a>>>16,2246822519),a=Math.imul(a^a>>>13,3266489917);const u=((a^a>>>16)>>>0)/4294967296;if(n==="Wet season")return u<.22?"Storm":u<.72?"Rain":u<.85?"Wind":"Clear";if(n==="Dry season")return u<.24?"Drought":u<.36?"Rain":u<.53?"Wind":"Clear";if(n==="Winter"){const h=i.template==="Frost Valley"?.82:.43;return u<h?"Snow":u<h+.06?"Rain":u<.92?"Wind":"Clear"}return n==="Summer"?u<.19?"Drought":u<.3?"Storm":u<.48?"Rain":u<.6?"Wind":"Clear":u<.42?"Rain":u<.51?"Storm":u<.74?"Wind":"Clear"}const ri=24,sy=168;class ry{constructor(e,t){be(this,"group",new Un);be(this,"groves",[]);be(this,"material");be(this,"shadowMaterial",new fi({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 tree;
      attribute vec2 slope;
      varying vec2 disc;
      void main(){
        disc=uv*2.-1.;
        vec2 offset=(disc*vec2(.40,.25)+vec2(.19,-.08))*tree.w;
        vec3 p=tree.xyz+vec3(offset.x,.065+dot(offset,slope),offset.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec2 disc;
      void main(){float alpha=1.-smoothstep(.08,1.,dot(disc,disc));
        gl_FragColor=vec4(.029,.043,.021,.34*alpha);}`,side:Jn,forceSinglePass:!0}));be(this,"frustum",new ea);be(this,"projection",new Ut);this.land=e;const{size:n}=e.world;this.material=new fi({uniforms:{canopy:{value:t},winter:{value:0},sight:{value:e.sightTexture},veil:e.fogStrength,worldSize:{value:n}},vertexShader:`
        attribute vec4 tree;
        attribute vec3 variety;
        uniform float worldSize;
        varying vec2 groundUV;
        varying vec2 atlasUv;
        varying float shade;
        void main() {
          vec4 base = viewMatrix * vec4(tree.xyz,1.);
          float far = 1.-smoothstep(102.,165.,-base.z);
          // Thin the grove gradually before it blends into the aerial forest colour.
          float presence = smoothstep(variety.z*.92,variety.z*.92+.08,far);
          vec2 size = vec2(variety.y,1.) * tree.w * presence;
          base.xy += vec2(position.x*size.x, position.y*size.y);
          gl_Position = projectionMatrix * base;
          groundUV=tree.xz/worldSize+.5;
          float flip=step(.5,fract(variety.z*17.7));
          atlasUv = vec2((variety.x+mix(uv.x,1.-uv.x,flip))/3.,uv.y);
          shade = .80 + .29*variety.z;
        }`,fragmentShader:`
        uniform sampler2D canopy;
        uniform float winter,veil;
        uniform sampler2D sight;
        varying vec2 groundUV;
        varying vec2 atlasUv;
        varying float shade;
        void main() {
          vec4 leaf=texture2D(canopy,atlasUv);
          if(leaf.a<.57) discard;
          float frost = winter * smoothstep(.07,.32,leaf.g) * .55;
          float light=mix(1.,.47+.53*texture2D(sight,groundUV).r,veil);
          vec3 tint=vec3(.92+(shade-.9)*.68,1.,.95+(shade-.9)*.45);
          gl_FragColor=vec4(mix(leaf.rgb*shade*tint,vec3(.66,.72,.71),frost)*light,1.);
          #include <colorspace_fragment>
        }`});for(let s=0;s<n;s+=ri)for(let r=0;r<n;r+=ri){let o=1/0,a=-1/0;for(let h=s;h<Math.min(s+ri,n);h++)for(let p=r;p<Math.min(r+ri,n);p++){const c=e.world.tiles[Pt(p,h)].elevation;o=Math.min(o,c),a=Math.max(a,c)}const u=(n-1)/2;this.groves.push({x:r,z:s,bounds:new qi(new $(r-u-3,o-3,s-u-3),new $(r+ri-u+3,a+5,s+ri-u+3))})}}plant(e){const{world:t}=this.land,n=Nr(t.seed^Math.imul(e.x+1,73471)^Math.imul(e.z+1,9811)),s=[],r=[],o=[],a=t.climateType==="Tropical";for(let p=0;p<ri*ri*1.3;p++){const c=e.x+n()*ri-.5,f=e.z+n()*ri-.5,m=Math.round(c),g=Math.round(f);if(m<0||g<0||m>=t.size||g>=t.size)continue;const y=t.tiles[Pt(m,g)],x=y.ground;if(x!=="forest"&&x!=="meadow"&&x!=="field")continue;const _=Ei(c*.22,f*.22,t.seed^67),T=x!=="forest";if(T&&(x==="meadow"&&_<.66||n()>.15)||T&&t.sites.some(O=>Math.abs(m-O.at%Wn)<9&&Math.abs(g-Math.floor(O.at/Wn))<9)&&x!=="field"||!T&&n()>.47+.51*_)continue;const C=this.land.point(c,f),E=a?n()<.4&&y.elevation<8*t.size/384?2:0:(t.template==="Frost Valley"?n()<.87:n()<.19)?1:0,L=(T?.24+.54*n():1.05+1.48*n())*(.83+.35*_),I=(O,F)=>t.tiles[Pt(Math.min(t.size-1,Math.max(0,m+O)),Math.min(t.size-1,Math.max(0,g+F)))].elevation;o.push((I(1,0)-I(-1,0))*.5,(I(0,1)-I(0,-1))*.5),s.push(C.x,C.y-.035,C.z,L),r.push(E,.82+.34*n(),n())}const u=new cg;u.setIndex([0,1,2,2,1,3]),u.setAttribute("position",new Xt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),u.setAttribute("uv",new Xt([0,0,1,0,0,1,1,1],2)),u.setAttribute("tree",new Sr(new Float32Array(s),4)),u.setAttribute("variety",new Sr(new Float32Array(r),3)),u.instanceCount=s.length/4;const h=new Yt(u,this.material);h.frustumCulled=!1,e.mesh=h,u.setAttribute("slope",new Sr(new Float32Array(o),2)),e.shadow=new Yt(u,this.shadowMaterial),e.shadow.frustumCulled=!1,this.group.add(h,e.shadow)}update(e,t){this.material.uniforms.winter.value=Number(t),e.updateMatrixWorld(),this.projection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projection);let n=0,s=!1;for(const r of this.groves){const o=r.bounds.distanceToPoint(e.position),a=o<sy&&this.frustum.intersectsBox(r.bounds);if(a&&!r.mesh){if(n>=4){s=!0;continue}this.plant(r),n++}r.mesh&&(r.mesh.visible=a),r.shadow&&(r.shadow.visible=a&&o<76)}return s}dispose(){var e;for(const t of this.groves)(e=t.mesh)==null||e.geometry.dispose();this.material.dispose(),this.shadowMaterial.dispose()}}function oy(){const e=new Uint8Array(65536),t=Nr(8281);for(let s=0;s<128;s++)for(let r=0;r<128;r++){const o=(r+.5)/128,a=(s+.5)/128,u=Ei(o*14,a*14,123),h=t(),c=.71+(.5+.5*Math.cos((o-.5)*8*2*Math.PI+u*.64))*.26+u*.22+h*.22,f=Math.min(o,a,1-o,1-a),m=(s*128+r)*4;e.set([85*c,69*c,47*c,255*zn.clamp((f-.008-.03*u)*43,0,1)],m)}const n=new Mc(e,128,128);return n.colorSpace=_n,n.generateMipmaps=!0,n.magFilter=Vn,n.minFilter=bi,n.needsUpdate=!0,new wc({map:n,alphaTest:.4})}function ay(i,e){const t=Nr(7861),n=[],s=[],r=[],o=[],a=i===0?0:i===3?2:1,u=[.085,.15,.225,.28][i]*(e?1.12:1);for(let p=0;p<8;p++)for(let c=0;c<17;c++){const f=(p-3.5)*.109+(t()-.5)*.04,m=(c-8)*.051+(t()-.5)*.035,g=u*(.76+.49*t()),y=(i===0?.082:.134)*(.8+t()*.45),x=t()*Math.PI,_=(t()-.25)*g*.21,T=.66+t()*.31;for(let C=0;C<2;C++){const E=x+C*Math.PI/2,L=Math.cos(E)*y/2,I=Math.sin(E)*y/2,O=n.length/3;n.push(f-L,0,m-I,f+L,0,m+I,f-L+_,g,m-I,f+L+_,g,m+I),o.push(O,O+1,O+2,O+2,O+1,O+3);const F=(a+.005)/3,w=(a+.995)/3;r.push(F,0,w,0,F,1,w,1);for(let A=0;A<4;A++)s.push(T*(A<2?.55:1)*(e?.94:1),T*(A<2?.5:.89),T*(A<2?.43:i===3?.64:.84))}}const h=new wn;return h.setIndex(o),h.setAttribute("position",new Xt(n,3)),h.setAttribute("color",new Xt(s,3)),h.setAttribute("uv",new Xt(r,2)),h}const Su=i=>i*i*(3-2*i),So=32,ki=16;function Za(i){const e=[];for(let t=0;t<ki;t+=i)for(let n=0;n<ki;n+=i){const s=t*(ki+1)+n,r=s+i,o=s+i*(ki+1);e.push(s,o,r,r,o,o+i)}return new yc(e,1)}function Mu(i,e,t){const n=new Mc(i,e,e,t);return n.minFilter=n.magFilter=Vn,n.needsUpdate=!0,n}class ly{constructor(e,t){be(this,"mesh",new Un);be(this,"material",new wc);be(this,"indices",[Za(1),Za(2),Za(4)]);be(this,"level",0);be(this,"previous","");be(this,"pigment");be(this,"visibility");be(this,"visibleCells");be(this,"winter",{value:0});be(this,"veil",{value:0});this.world=e;const{size:n,seed:s}=e,r=e.climateType==="Tropical",o=new Uint8Array(n*n*4);this.visibleCells=new Uint8Array(n*n),this.visibility=Mu(this.visibleCells,n,Jo);const a=r?[104,128,75]:[128,139,91],u=r?[48,84,53]:[64,88,56],h=r?[73,153,146]:[85,132,130],p=r?[27,75,99]:[43,77,91],c=e.template==="Frost Valley";for(let f=0;f<n;f++)for(let m=0;m<n;m++){const g=e.tiles[Pt(m,f)],y=g.ground,x=y==="river"||y==="bridge",_=x?h:y==="forest"?u:y==="rock"?[136,132,118]:y==="beach"?[198,184,145]:a,T=Ei(m*.11,f*.11,s),C=Ei(m*.83,f*.83,s^991),E=.84+.18*T+(y==="forest"?.3:.11)*C,L=c&&!x?zn.clamp((g.elevation/(n/384)-37)/15,0,.93):0,I=(f*n+m)*4;for(let O=0;O<3;O++){const F=x?zn.lerp(_[O],p[O],g.depth):_[O]*E;o[I+O]=zn.lerp(F,219+O*3,L)}o[I+3]=x?0:y==="beach"?100:255}this.pigment=Mu(o,n,Gn),this.pigment.colorSpace=_n,this.pigment.generateMipmaps=!0,this.pigment.minFilter=bi,this.material.onBeforeCompile=f=>{Object.assign(f.uniforms,{groundColor:{value:this.pigment},groundDetail:{value:t},groundSight:{value:this.visibility},winter:this.winter,veil:this.veil,worldSize:{value:n}}),f.vertexShader=`varying vec2 landUV; varying float altitude;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
landUV=uv; altitude=position.y;`),f.fragmentShader=`varying vec2 landUV; varying float altitude;
        uniform sampler2D groundColor,groundDetail,groundSight;
        uniform float worldSize,winter,veil;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec4 land = texture2D(groundColor, landUV);
          vec2 metres = landUV * worldSize;
          float grass = texture2D(groundDetail, metres*.29).g;
          float second = texture2D(groundDetail, vec2(-metres.y,metres.x)*.167).r;
          float ripple = sin(metres.y*5.2+sin(metres.x*2.6))*.035/(1.+length(fwidth(metres))*4.);
          vec3 surface = land.rgb * mix(1.+ripple, .26 + grass*1.62 + second*.55, smoothstep(.1,.8,land.a));
          float frost = winter*smoothstep(.1,.9,land.a)*clamp(.19+altitude/(worldSize/384.)*.035,0.,.83);
          float light = mix(1.,.47+.53*texture2D(groundSight,landUV).r,veil);
          diffuseColor.rgb = mix(surface,vec3(.7,.77,.80),frost)*light;`)};for(let f=0;f<n;f+=So)for(let m=0;m<n;m+=So){const g=[],y=[],x=[];for(let C=0;C<=ki;C++)for(let E=0;E<=ki;E++){const L=m-.5+E*So/ki,I=f-.5+C*So/ki,O=this.sample(L,I).height,F=this.point(L,I,O);g.push(F.x,F.y,F.z),y.push((L+.5)/n,(I+.5)/n);const w=(k,Z)=>e.tiles[Pt(this.clamp(Math.round(k)),this.clamp(Math.round(Z)))].elevation,A=new $(w(L-1,I)-w(L+1,I),2,w(L,I-1)-w(L,I+1)).normalize();x.push(A.x,A.y,A.z)}const _=new wn;_.setAttribute("position",new Xt(g,3)),_.setAttribute("uv",new Xt(y,2)),_.setAttribute("normal",new Xt(x,3)),_.setIndex(this.indices[0]),_.computeBoundingSphere();const T=new Yt(_,this.material);T.receiveShadow=!0,this.mesh.add(T)}}detail(e){const t=e>260?2:e>110?1:0;if(t!==this.level){for(const n of this.mesh.children)n.geometry.setIndex(this.indices[t]);this.level=t}}get sightTexture(){return this.visibility}get fogStrength(){return this.veil}get half(){return(this.world.size-1)/2}clamp(e){return Math.min(this.world.size-1,Math.max(0,e))}blend(e,t){e=this.clamp(e),t=this.clamp(t);const n=Math.floor(e),s=Math.floor(t),r=Su(e-n),o=Su(t-s);return{indices:[Pt(n,s),Pt(this.clamp(n+1),s),Pt(n,this.clamp(s+1)),Pt(this.clamp(n+1),this.clamp(s+1))],weights:[(1-r)*(1-o),r*(1-o),(1-r)*o,r*o]}}sample(e,t){const n=this.world.seed,{indices:s,weights:r}=this.blend(e,t),o=s.reduce((c,f,m)=>c+(["river","bridge"].includes(this.world.tiles[f].ground)?0:r[m]),0),a=s.reduce((c,f,m)=>c+this.world.tiles[f].elevation*r[m],0),u=s.reduce((c,f,m)=>c+this.world.tiles[f].depth*r[m],0),h=.64*Ei(e*.15,t*.15,n)+.25*Ei(e*.5,t*.5,n)+.11*Ei(e*3,t*3,n);return{height:a+o*.13*h-(1-o)*u*.14,shore:o,depth:u,texture:h,indices:s,weights:r}}offset(e,t){const n=this.world.seed%41;return[.34*Math.sin(.73*t+n)+.11*Math.sin(.43*e+.9*t),.28*Math.sin(.67*e+n)+.13*Math.sin(.77*t+.41*e)]}point(e,t,n=this.sample(e,t).height){const[s,r]=this.offset(e,t);return new $(e-this.half+s,n,t-this.half+r)}location(e,t){const n=this.half;let s=e+n,r=t+n;for(let o=0;o<12;o++){const[a,u]=this.offset(s,r);s=e+n-a,r=t+n-u}return Pt(this.clamp(Math.round(s)),this.clamp(Math.round(r)))}fog(e,t=!1){this.winter.value=Number(t),this.veil.value=e!=null&&e.length?1:0;const n=(e==null?void 0:e.join(";"))??"";if(n===this.previous)return!1;this.previous=n,this.visibleCells.fill(0);const s=this.world.size;for(const[r,o]of e??[]){const{x:a,z:u}=nn(r);for(let h=Math.max(0,u-o);h<=Math.min(s-1,u+o);h++){const p=o-Math.abs(h-u);this.visibleCells.fill(255,h*s+Math.max(0,a-p),h*s+Math.min(s-1,a+p)+1)}}return this.visibility.needsUpdate=!0,!0}dispose(){for(const e of this.mesh.children)e.geometry.dispose();this.pigment.dispose(),this.visibility.dispose(),this.material.dispose()}}const Eu={type:"change"},Ic={type:"start"},od={type:"end"},Mo=new Qo,bu=new Mi,cy=Math.cos(70*zn.DEG2RAD),tn=new $,Rn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ja=1e-6;class hy extends fg{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:ks.ROTATE,TWO:ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new fs,this._lastTargetPosition=new $,this._quat=new fs().setFromUnitVectors(e.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xh,this._sphericalDelta=new Xh,this._scale=1,this._panOffset=new $,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new $,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fy.bind(this),this._onPointerDown=uy.bind(this),this._onPointerUp=dy.bind(this),this._onContextMenu=yy.bind(this),this._onMouseWheel=gy.bind(this),this._onKeyDown=_y.bind(this),this._onTouchStart=vy.bind(this),this._onTouchMove=xy.bind(this),this._onMouseDown=py.bind(this),this._onMouseMove=my.bind(this),this._interceptControlDown=Sy.bind(this),this._interceptControlUp=My.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Eu),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=tn.length();o=this._clampDistance(a*this._scale);const u=a-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),r=!!u}else if(this.object.isOrthographicCamera){const a=new $(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=u!==this.object.zoom;const h=new $(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Mo.origin.copy(this.object.position),Mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mo.direction))<cy?this.object.lookAt(this.target):(bu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mo.intersectPlane(bu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ja||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ja||this._lastTargetPosition.distanceToSquared(this.target)>Ja?(this.dispatchEvent(Eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new st,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function uy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function fy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(od),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function py(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=It.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ic)}function my(i){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gy(i){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(i.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(od))}function _y(i){this.enabled!==!1&&this._handleKeyDown(i)}function vy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ks.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=It.TOUCH_ROTATE;break;case ks.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=It.TOUCH_DOLLY_PAN;break;case ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Ic)}function xy(i){switch(this._trackPointer(i),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=It.NONE}}function yy(i){this.enabled!==!1&&i.preventDefault()}function Sy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function My(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ey=i=>new Wf({color:i,roughness:.92,flatShading:!0}),Zn=new er(1,1,1),Eo=new Tc(1,1),Qa=new Ec(1,1,7),gr=new ta(.75,1,1,7),bo=["#f3c168","#8bc8ef","#f08378","#ba95dd","#b4ce70","#e1a1c1","#66cccc","#d98952"];class by{constructor(e){be(this,"scene",new qm);be(this,"camera",new Hn(36,1,.1,3500));be(this,"renderer");be(this,"controls");be(this,"ground",new Un);be(this,"pieces",new Un);be(this,"marker",new Un);be(this,"landscape");be(this,"woodland");be(this,"meadow");be(this,"canopy");be(this,"winter",!1);be(this,"pieceKey","");be(this,"markerKey","");be(this,"crops",new Map);be(this,"soil",oy());be(this,"bed",new Ur(1,1).rotateX(-Math.PI/2));be(this,"cropMaterial",new zo({vertexColors:!0,side:Jn}));be(this,"batchMaterial",new wc({color:16777215}));be(this,"sunlight");be(this,"picked");be(this,"pickedAt",-1);be(this,"map");be(this,"ray",new ug);be(this,"point",new st);be(this,"selected",-1);be(this,"materials",new Map);be(this,"snap");be(this,"dirty",!0);be(this,"lastMode","");be(this,"commandPosition",new $);be(this,"key","");be(this,"drag");be(this,"lastClick");be(this,"clickTimer");be(this,"strategy");be(this,"selection",new Un);be(this,"preview",new Un);be(this,"previewMaterials",[]);be(this,"highlights",[]);be(this,"highlightTown");be(this,"selectionKey","");be(this,"orderPoint");be(this,"elevation",0);be(this,"selectionBox",document.createElement("div"));be(this,"onLeft",()=>{});be(this,"onRight",()=>{});be(this,"onBox",()=>{});be(this,"onHover",()=>{});be(this,"placing",!1);this.el=e,this.renderer=new Yx({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ac,this.renderer.shadowMap.autoUpdate=!1;const t=new sg,n=()=>{this.dirty=!0};this.meadow=t.load("/vegetation/meadow.webp",n),this.meadow.wrapS=this.meadow.wrapT=Fo,this.meadow.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.canopy=t.load("/vegetation/canopy.webp",n),this.canopy.colorSpace=_n;const s=t.load("/vegetation/cereal.webp",n);s.colorSpace=_n,this.cropMaterial.map=s,this.cropMaterial.alphaTest=.54,this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.35)),this.renderer.setClearColor(1058085),this.renderer.toneMapping=Tf,this.renderer.toneMappingExposure=1.02,e.append(this.renderer.domElement),this.scene.fog=new Sc(1256235,45e-5),this.scene.add(new rg(16773076,4810360,1.65));const r=new lg(16772558,2.15);r.position.set(-12,21,8),r.castShadow=!0,this.sunlight=r,this.scene.add(r.target),Object.assign(r.shadow.camera,{left:-23,right:23,top:23,bottom:-23,far:65}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.025,this.scene.add(r,this.ground,this.pieces,this.marker,this.selection,this.preview),this.selectionBox.className="selection-box",e.append(this.selectionBox),this.controls=new hy(this.camera,this.renderer.domElement);const o=this.renderer.getPixelRatio();let a=-1/0,u=!1,h=performance.now(),p=-1/0,c=o;this.controls.addEventListener("change",()=>{const g=performance.now();g-a>260&&(p=g),a=g,this.dirty=!0}),this.controls.enableDamping=!0,this.controls.zoomSpeed=1.35,this.controls.minDistance=this.nearLimit(),this.controls.maxDistance=3500,this.controls.maxPolarAngle=Math.PI*.46,this.controls.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.camera.position.set(25,32,35),this.controls.target.set(0,0,0);const f=this.renderer.domElement;f.addEventListener("contextmenu",g=>g.preventDefault()),f.addEventListener("wheel",g=>{if(this.lastMode||!this.map)return;g.preventDefault(),g.stopImmediatePropagation();const y=this.rayAt(g.clientX,g.clientY),x=this.camera.position.clone().sub(this.controls.target).normalize(),_=this.controls.getDistance(),T=this.mapLimit(x),C=g.deltaY*(g.deltaMode===1?16:g.deltaMode===2?180:1),E=zn.clamp(_*Math.exp(C*.0015),this.nearLimit(),T);this.camera.position.copy(this.controls.target).addScaledVector(x,E);const L=zn.smoothstep(E/T,.67,1);if(y&&E<T){const I=this.planeAt(g.clientX,g.clientY,y.y);I&&this.translate(y.sub(I).multiplyScalar(1-L))}if(E>_&&L>0){const I=zn.smoothstep(_/T,.67,1);this.translate(this.controls.target.clone().multiplyScalar(-(L-I)/Math.max(.001,1-I)))}E>=T&&this.translate(this.controls.target.clone().negate()),this.dirty=!0},{capture:!0,passive:!1}),f.addEventListener("pointerdown",g=>{if(g.pointerType!=="mouse"||g.button>2)return;const y=performance.now(),x=this.lastClick,_=g.button===0&&!g.altKey&&!this.placing&&x&&y-x.time<=300&&Math.hypot(g.clientX-x.x,g.clientY-x.y)<=6;_&&(window.clearTimeout(this.clickTimer),this.lastClick=void 0),g.altKey&&g.button===0&&(this.controls.mouseButtons.LEFT=Hi.ROTATE),this.drag={id:g.pointerId,button:g.button,x:g.clientX,y:g.clientY,pan:g.button===1||!!_,moved:!1,shift:g.shiftKey},f.setPointerCapture(g.pointerId)},!0),f.addEventListener("pointermove",g=>{const y=this.drag;if(!y){this.placing&&this.onHover(this.at(g.clientX,g.clientY));return}if(y.id===g.pointerId&&!(!y.moved&&Math.hypot(g.clientX-y.x,g.clientY-y.y)<=6)){if(y.moved=!0,y.pan&&!this.lastMode){const x=this.planeAt(y.x,y.y,this.controls.target.y),_=this.planeAt(g.clientX,g.clientY,this.controls.target.y);x&&_&&this.translate(x.sub(_)),y.x=g.clientX,y.y=g.clientY}else if(y.button===0&&!g.altKey&&!this.placing&&!this.lastMode){const x=f.getBoundingClientRect(),_=this.selectionBox.style;_.display="block",_.left=Math.min(y.x,g.clientX)-x.left+"px",_.top=Math.min(y.y,g.clientY)-x.top+"px",_.width=Math.abs(y.x-g.clientX)+"px",_.height=Math.abs(y.y-g.clientY)+"px"}}}),f.addEventListener("pointerup",g=>{var L;const y=this.drag;if(!y||g.pointerId!==y.id)return;this.drag=void 0,this.selectionBox.style.display="none";const x=this.controls.mouseButtons.LEFT===Hi.ROTATE;if(this.controls.mouseButtons.LEFT=null,y.pan){if(!y.moved&&y.button===0){const I=this.rayAt(g.clientX,g.clientY);I&&this.translate(I.sub(this.controls.target))}return}if(x||y.button===1)return;if(y.moved){y.button===0&&!this.placing&&!this.lastMode&&this.boxSelect(y.x,y.y,g.clientX,g.clientY,y.shift);return}const _=g.clientX,T=g.clientY,C=this.at(_,T);if(y.button===2){this.onRight(C,this.hit(_,T,!0));return}if(C===void 0)return;const E=()=>{this.lastClick=void 0,this.onLeft(C,this.hit(_,T),y.shift)};this.placing||this.lastMode||y.shift||!((L=this.snap)!=null&&L.active)?E():(this.lastClick&&(window.clearTimeout(this.clickTimer),this.onLeft(this.at(this.lastClick.x,this.lastClick.y)??C,this.hit(this.lastClick.x,this.lastClick.y),!1)),this.lastClick={x:_,y:T,time:performance.now()},this.clickTimer=window.setTimeout(E,300))}),f.addEventListener("pointercancel",()=>this.cancelGesture()),f.addEventListener("lostpointercapture",()=>{this.drag&&this.cancelGesture()}),f.addEventListener("pointerleave",()=>{this.placing&&!this.drag&&this.onHover(void 0)}),new ResizeObserver(()=>{if(this.camera.aspect=e.clientWidth/e.clientHeight,this.camera.updateProjectionMatrix(),this.dirty=!0,this.renderer.setSize(e.clientWidth,e.clientHeight),this.map&&!this.lastMode){const g=this.camera.position.clone().sub(this.controls.target).normalize();this.controls.getDistance()>this.mapLimit(g)*.98&&this.overview()}}).observe(e);const m=()=>{var x,_;this.controls.update();const g=performance.now(),y=g-h;if(g-a>260?c=o:u&&h>=p&&y>32&&(c=Math.min(c,y>65?.55:.77)),h=g,u=!1,this.renderer.getPixelRatio()!==c&&(this.renderer.setPixelRatio(c),this.dirty=!0),this.dirty){u=!0,this.dirty=!1,(x=this.landscape)==null||x.detail(this.controls.getDistance());const T=(_=this.woodland)==null?void 0:_.update(this.camera,this.winter);this.renderer.render(this.scene,this.camera),T&&(this.dirty=!0)}requestAnimationFrame(m)};m()}mat(e){let t=this.materials.get(e);return t||(t=Ey(e),this.materials.set(e,t)),t}shape(e,t,n,s,r,o,a,u,h){const p=new Yt(t,this.mat(n));return p.position.set(s,r,o),p.scale.set(a,u,h),p.castShadow=!0,e.add(p),p}pos(e){const t=nn(e);return this.landscape.point(t.x,t.z)}setMap(e){var h,p;const t=e.seed+e.template+e.size;if(this.key===t)return;this.key=t,this.map=e,this.elevation=e.tiles.reduce((c,f)=>Math.max(c,f.elevation),0),this.overview(),(h=this.landscape)==null||h.dispose(),(p=this.woodland)==null||p.dispose(),this.markerKey=this.pieceKey=this.selectionKey="";for(const c of this.ground.children)c instanceof po&&c.dispose();this.ground.clear(),this.picked=void 0,this.pickedAt=-1,this.landscape=new ly(e,this.meadow),this.woodland=new ry(this.landscape,this.canopy),this.ground.add(this.woodland.group),this.renderer.shadowMap.needsUpdate=!0,this.ground.add(this.landscape.mesh);const n=[],s=new rn,r=Nr(e.seed+3571),o=(c,f,m,g,y,x,_,T,C=0)=>{s.position.set(m,g,y),s.rotation.set(0,C,0),s.scale.set(x,_,T),s.updateMatrix(),n.push({geo:c,c:f,m:s.matrix.clone()})};e.tiles.forEach((c,f)=>{const{x:m,z:g}=nn(f);if(m>=e.size||c.ground!=="bridge"&&!(c.ground==="rock"&&e.sites.some(C=>C.stone===f)))return;const y=this.landscape.point(m,g),x=y.x,_=y.z,T=y.y;if(c.ground==="rock")for(let C=0;C<3;C++)o(Eo,"#839186",x+(r()-.5)*.7,T+.1,_+(r()-.5)*.7,.2+r()*.16,.22,.27,r()*6);if(c.ground==="bridge"){const C=this.landscape.point(m-.5,g),E=this.landscape.point(m+.5,g),L=E.clone().sub(C),I=Math.hypot(L.x,L.z),O=-Math.atan2(L.z,L.x);for(let F=0;F<6;F++){const w=C.clone().lerp(E,(F+.5)/6);o(Zn,"#9a7956",w.x,.21,w.z,I/6,.095,.53,O)}for(const F of[-.25,.25])o(Zn,"#715843",(C.x+E.x)/2+Math.sin(O)*F,.36,(C.z+E.z)/2+Math.cos(O)*F,I,.055,.045,O)}});const a=new Map;for(const c of n){const f=c.geo.uuid+c.c,m=a.get(f)??[];a.has(f)||a.set(f,m),m.push(c)}for(const c of a.values()){const f=new po(c[0].geo,this.mat(c[0].c),c.length);c.forEach((m,g)=>f.setMatrixAt(g,m.m)),f.castShadow=!0,f.receiveShadow=!0,this.ground.add(f)}const u=this.pos(e.capital);this.hut(this.ground,u,"#d4b983","Capital")}city(e,t,n,s){if(!t)return;const r=nn(e),o=(c,f)=>this.landscape.point(r.x+c,r.z+f),a=(c,f,m,g,y,x,_=Zn)=>{const T=o(c,f);return this.shape(this.pieces,_,m,T.x,T.y+y/2,T.z,g,y,x)};for(let c=-7;c<=7;c++)a(0,c,"#a69b7b",.86,.04,1.05),c!==0&&a(c,0,"#ac9e7b",1.05,.04,.8);const u=Math.min(24,8+Math.floor(s/12));for(let c=0;c<u;c++){const f=-2-c%4*1.35,m=-5.6+Math.floor(c/4)*2.28,g=o(f,m);this.hut(this.pieces,g,c%3===0?"#774334":"#ad664c","House")}for(const c of[2.2,4,5.8])for(const f of[-4,-2.3])this.field(r.x+c,r.z+f,2,!1,1.35,1.14);if(!n)return;const h="#c1b5a0",p="#80786b";for(let c=-7;c<=7;c++){for(const f of[-7.5,7.5])a(f,c,h,.53,1.15,1.13),a(f,c,p,.68,.18,1.09).position.y+=1.1;for(const f of[-7.5,7.5])c!==0&&(a(c,f,h,1.13,1.15,.53),a(c,f,p,1.09,.18,.68).position.y+=1.1)}for(const c of[-7.5,7.5])for(const f of[-7.5,7.5]){const m=a(c,f,h,.7,1.35,.7,gr);a(c,f,p,.8,.48,.8,Qa).position.y=m.position.y+1}for(const c of[-7.5,7.5]){for(const f of[-.85,.85])a(f,c,h,.76,1.7,.83);a(0,c,p,2,.38,.78).position.y+=1.42}}cancelGesture(){const e=this.drag;this.drag=void 0,e&&this.renderer.domElement.hasPointerCapture(e.id)&&this.renderer.domElement.releasePointerCapture(e.id),this.selectionBox.style.display="none",this.lastClick=void 0,window.clearTimeout(this.clickTimer),this.controls.mouseButtons.LEFT=null}nearLimit(){return 2.1/(2*Math.tan(zn.degToRad(this.camera.fov/2))*.125)}mapLimit(e){const t=(this.map.size+2)/2,n=this.elevation+.25,s=new $().crossVectors(new $(0,1,0),e).normalize(),r=new $().crossVectors(e,s),o=Math.tan(zn.degToRad(this.camera.fov/2))*.9;let a=0;for(const u of[-t,t])for(const h of[-t,t])for(const p of[-1,n]){const c=new $(u,p,h);a=Math.max(a,c.dot(e)+Math.abs(c.dot(r))/o,c.dot(e)+Math.abs(c.dot(s))/(o*this.camera.aspect))}return a}overview(){if(!this.map)return;const e=this.camera.position.clone().sub(this.controls.target).normalize();(!Number.isFinite(e.x)||e.y<.1)&&e.set(.55,.65,.55).normalize(),this.controls.target.set(0,0,0),this.camera.position.copy(e).multiplyScalar(this.mapLimit(e)),this.dirty=!0}translate(e){const t=this.controls.target.clone().add(e),n=this.map.size/2;t.x=zn.clamp(t.x,-n,n),t.z=zn.clamp(t.z,-n,n),this.camera.position.add(t.clone().sub(this.controls.target)),this.controls.target.copy(t),this.dirty=!0}pointerRay(e,t){const n=this.renderer.domElement.getBoundingClientRect();return this.point.set(2*(e-n.left)/n.width-1,1-2*(t-n.top)/n.height),this.camera.updateMatrixWorld(),this.ray.setFromCamera(this.point,this.camera),this.ray}rayAt(e,t){var n;return this.landscape&&((n=this.pointerRay(e,t).intersectObject(this.landscape.mesh)[0])==null?void 0:n.point)}planeAt(e,t,n){return this.pointerRay(e,t).ray.intersectPlane(new Mi(new $(0,1,0),-n),new $)}at(e,t){const n=this.rayAt(e,t);if(n)return this.picked=n.clone(),this.pickedAt=this.landscape.location(n.x,n.z),this.pickedAt}project(e){const t=this.renderer.domElement.getBoundingClientRect(),n=e.clone().project(this.camera);return{x:t.left+(n.x+1)*t.width/2,y:t.top+(1-n.y)*t.height/2,visible:n.z>=-1&&n.z<=1}}ownTargets(){var t;const e=(t=this.snap)==null?void 0:t.realm;return e?[...e.parties.filter(n=>n.insideTown===void 0).map(n=>({id:n.id,at:n.at,p:this.partyPosition(n.id,n.at)})),...e.civilians.map(n=>({id:"civil:"+n.id,at:n.at,p:this.pos(n.at)}))]:[]}partyPosition(e,t){var o,a;const n=((a=(o=this.snap)==null?void 0:o.realm)==null?void 0:a.parties.filter(u=>u.at===t&&u.insideTown===void 0))??[],s=this.pos(t),r=n.findIndex(u=>u.id===e);return n.length>1&&r>=0&&(s.x+=(r%5-(Math.min(n.length,5)-1)*.5)*.52,s.z+=Math.floor(r/5)*.46),s}hit(e,t,n=!1){var a,u;const s=n?((u=(a=this.snap)==null?void 0:a.realm)==null?void 0:u.contacts.filter(h=>h.live).map(h=>({id:h.key,p:this.pos(h.at)})))??[]:this.ownTargets();let r=14,o;for(const h of s){const p=this.project(h.p.clone().add(new $(0,.48,0))),c=Math.hypot(e-p.x,t-p.y);p.visible&&c<r&&(r=c,o=h.id)}return o}boxSelect(e,t,n,s,r){var h,p;const o=c=>{const f=this.project(c);return f.visible&&f.x>=Math.min(e,n)&&f.x<=Math.max(e,n)&&f.y>=Math.min(t,s)&&f.y<=Math.max(t,s)},a=this.ownTargets().filter(c=>o(c.p)).map(c=>c.id),u=((p=(h=this.snap)==null?void 0:h.realm)==null?void 0:p.towns.filter(c=>[c.at,...c.region].some(f=>o(this.pos(f)))).map(c=>c.at))??[];this.onBox(a,u,r)}select(e,t,n){this.highlights=e,this.highlightTown=t,this.orderPoint=n,this.drawSelection()}drawSelection(){var s,r;const e=this.ownTargets().filter(o=>this.highlights.includes(o.id)),t=((r=(s=this.snap)==null?void 0:s.realm)==null?void 0:r.parties.filter(o=>this.highlights.includes(o.id)))??[],n=JSON.stringify([this.highlightTown,this.orderPoint,e.map(o=>[o.id,o.p.toArray()]),t.map(o=>o.path)]);if(n!==this.selectionKey){this.selectionKey=n;for(const o of this.selection.children)o instanceof Va&&(o.geometry.dispose(),o.material.dispose());this.selection.clear();for(const o of this.highlights){const a=e.find(h=>h.id===o);if(!a)continue;this.ring(a.p,.38,"#f7d983");const u=t.find(h=>h.id===o);if(u!=null&&u.path.length){const h=[a.p,...u.path.map(p=>this.pos(p))].map(p=>p.clone().add(new $(0,.21,0)));this.selection.add(new Va(new wn().setFromPoints(h),new Xl({color:"#d5ba6a"})))}}this.highlightTown!==void 0&&this.ring(this.pos(this.highlightTown),.82,"#e6cb79"),this.orderPoint!==void 0&&this.ring(this.pos(this.orderPoint),.65,"#9dda9e"),this.dirty=!0}}ring(e,t,n){const s=Array.from({length:33},(r,o)=>{const a=o*Math.PI/16;return new $(e.x+t*Math.cos(a),e.y+.19,e.z+t*Math.sin(a))});this.selection.add(new Va(new wn().setFromPoints(s),new Xl({color:n,depthTest:!1})))}showPreview(e,t,n=[],s=!0,r){if(this.preview.clear(),this.previewMaterials.forEach(u=>u.dispose()),this.previewMaterials=[],this.dirty=!0,!e||t===void 0)return;const o=s?"#77dfa0":"#f07368",a=new zo({color:o,transparent:!0,opacity:.32,depthWrite:!1});this.previewMaterials.push(a);for(const u of n.length?n:[t]){const h=this.pos(u),p=new Yt(Zn,a);p.scale.set(.91,e==="Walls"?.66:.035,.91),p.position.copy(h),p.position.y+=e==="Walls"?.33:.14,this.preview.add(p)}if(e!=="Walls"){const u=this.preview.children.length;this.hut(this.preview,this.pos(t),"#956447",e);for(const h of this.preview.children.slice(u))if(h instanceof Yt){const p=new Wf({color:o,transparent:!0,opacity:.65,depthWrite:!1});h.material=p,h.castShadow=!1,this.previewMaterials.push(p)}}if(r!==void 0){const u=this.pos(r),h=new Yt(Zn,a);h.position.copy(u),h.position.y+=.6,h.scale.set(.34,1.2,.34),this.preview.add(h)}}hut(e,t,n,s){const{x:r,y:o,z:a}=t,u=["Capital","Watchtower","Gate"].includes(s);this.shape(e,Zn,u?"#b3a88d":"#ddc49b",r,o+.25,a,.6,u?.83:.54,.57),this.shape(e,Qa,n,r,o+(u?.91:.65),a,.57,.49,.54).rotation.y=Math.PI/4,this.shape(e,Zn,"#574f40",r,o+.16,a+.296,.16,.32,.05),u&&this.flag(e,t,n,.43)}flag(e,t,n,s=0){this.shape(e,gr,"#594d3b",t.x+s,t.y+.7,t.z,.038,1.4,.038),this.shape(e,Zn,n,t.x+.17+s,t.y+1.22,t.z,.38,.25,.035)}field(e,t,n,s,r=1,o=1){const a=n+(s?4:0);this.crops.has(a)||this.crops.set(a,ay(n,s));const u=this.landscape.point(e,t),h=this.landscape.point(e+r/2,t).sub(this.landscape.point(e-r/2,t)),p=this.landscape.point(e,t+o/2).sub(this.landscape.point(e,t-o/2)),c=new Un;c.matrixAutoUpdate=!1,c.matrix.makeBasis(h,new $(0,1,0),p).setPosition(u.x,u.y+.023,u.z),c.add(new Yt(this.bed,this.soil),new Yt(this.crops.get(a),this.cropMaterial)),this.pieces.add(c)}figure(e,t,n,s=1){const r=new Un;r.position.copy(t),r.scale.setScalar(s),e.add(r);for(const o of[-1,1])this.shape(r,gr,"#4e493b",o*.034,.125,0,.029,.245,.033),this.shape(r,gr,n,o*.085,.305,0,.024,.169,.028).rotation.z=o*.1;this.shape(r,gr,n,0,.291,0,.069,.193,.052),this.shape(r,Eo,"#c99a70",0,.432,0,.042,.055,.043),this.shape(r,Eo,"#574c3b",0,.466,-.004,.043,.027,.043)}batchPieces(){const e=new Map;this.pieces.updateMatrixWorld(!0),this.pieces.traverse(t=>{if(!(t instanceof Yt)||t.material===this.cropMaterial||t.material===this.soil)return;const n=e.get(t.geometry)??[];n.push(t),e.set(t.geometry,n)});for(const[t,n]of e){if(n.length<2)continue;const s=new po(t,this.batchMaterial,n.length);n.forEach((r,o)=>{s.setMatrixAt(o,r.matrixWorld),s.setColorAt(o,r.material.color),r.removeFromParent()}),s.castShadow=!0,this.pieces.add(s)}}update(e,t,n=this.selected){var p,c;this.setMap(e),this.snap=t,this.selected=n;const s=t==null?void 0:t.realm,r=Pc(e,(t==null?void 0:t.time)??0).name==="Winter",o=this.landscape.fog(s==null?void 0:s.sight,r);(this.winter!==r||o)&&(this.dirty=!0),this.winter=r;const a=JSON.stringify([this.key,t==null?void 0:t.active,t==null?void 0:t.you,t==null?void 0:t.members.map(f=>[f.id,f.site]),s==null?void 0:s.town,s==null?void 0:s.control,s==null?void 0:s.foreignTowns,s==null?void 0:s.towns.map(f=>[f.at,f.housing,Math.min(24,Math.floor(f.population/10)),f.crops.map(m=>[m.at,m.kind,Math.floor(m.growth*4)])]),[...(s==null?void 0:s.towns.flatMap(f=>f.works))??[],...(s==null?void 0:s.foreignWorks)??[]].map(f=>[f.kind,f.at,f.progress===1,f.cells]),s==null?void 0:s.occupiedTiles,s==null?void 0:s.civilians.map(f=>[f.at,f.town]),s==null?void 0:s.parties.map(f=>[f.id,f.at,f.kind,f.insideTown]),s==null?void 0:s.contacts.map(f=>[f.at,f.live])]);if(a!==this.pieceKey){this.pieceKey=a;for(const f of this.pieces.children)f instanceof po&&f.dispose();this.pieces.clear(),e.sites.forEach((f,m)=>{const g=t==null?void 0:t.members.find(y=>y.site===m);t!=null&&t.active||this.flag(this.pieces,this.pos(f.at),g?bo[t.members.indexOf(g)]:"#d4bc8a")});for(const f of e.objectives){if(f===e.capital)continue;const m=(p=s==null?void 0:s.control.find(([g])=>g===f))==null?void 0:p[1];this.flag(this.pieces,this.pos(f),m?bo[t.members.findIndex(g=>g.id===m)]:"#d4bc8a")}if(s&&t){const f=bo[t.members.findIndex(m=>m.id===t.you)];for(const m of s.towns)if(this.flag(this.pieces,this.pos(m.at),f),m.housing!==void 0)if(m.works.some(y=>y.kind==="Housing"&&!y.cells))this.city(m.at,!0,m.works.some(y=>y.kind==="Walls"&&y.end===void 0&&y.progress===1),m.population);else{const y=nn(m.housing);for(let x=0;x<Math.min(20,4+Math.floor(m.population/10));x++)this.hut(this.pieces,this.landscape.point(y.x-2.5+x%4*1.65,y.z-3.3+Math.floor(x/4)*1.65),x%3?"#94614a":"#704c3b","House")}for(const m of s.foreignTowns)this.flag(this.pieces,this.pos(m.at),bo[t.members.findIndex(g=>g.id===m.owner)]),m.housing!==void 0&&this.city(m.housing,!0,m.walls,60);for(const m of[...s.towns.flatMap(g=>g.works),...s.foreignWorks]){if(m.kind==="Walls"){for(const y of m.cells??[]){const x=this.pos(y),_=m.progress===1?1.15:.22;this.shape(this.pieces,Zn,"#aaa092",x.x,x.y+_/2,x.z,1.28,_,1.28)}continue}const g=this.pos(m.at);if(m.progress<1&&(g.y-=.34),m.progress===1&&["Workshop","Smithy","Barracks","Stable","Granary"].includes(m.kind)){this.shape(this.pieces,Zn,"#cdb69a",g.x,g.y+.24,g.z,1.03,.49,.72);const y=this.shape(this.pieces,Qa,m.kind==="Barracks"?"#536363":"#8f4f36",g.x,g.y+.68,g.z,.8,.47,.6);y.rotation.y=Math.PI/4,(m.kind==="Workshop"||m.kind==="Smithy")&&this.shape(this.pieces,Zn,"#74665c",g.x+.31,g.y+.64,g.z,.19,1.25,.2);continue}this.hut(this.pieces,g,m.progress<1?"#947f5d":m.kind==="Boatyard"?"#548185":"#a25942",m.kind)}for(const m of s.towns.flatMap(g=>g.crops))this.field(nn(m.at).x,nn(m.at).z,Math.min(3,Math.floor(m.growth*4)),m.kind==="rye");for(const[m,g]of s.occupiedTiles)for(let y=0;y<g;y++){const x=this.pos(m);x.x+=y*.24-.24,this.figure(this.pieces,x,f,.78)}for(const m of s.civilians.filter(g=>g.town!==s.town))this.figure(this.pieces,this.pos(m.at),f,.78);for(const m of s.parties){if(m.insideTown!==void 0)continue;const g=this.partyPosition(m.id,m.at);m.kind==="Vessel"&&this.shape(this.pieces,Eo,"#795936",g.x,g.y+.13,g.z,.35,.18,.6),this.figure(this.pieces,g,f),this.flag(this.pieces,g,f,.31)}for(const m of s.contacts){const g=this.pos(m.at);this.figure(this.pieces,g,m.live?"#be674e":"#88877c",.9)}}this.batchPieces(),this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0}(this.highlights.length||this.highlightTown!==void 0||this.orderPoint!==void 0)&&this.drawSelection();const u=n+"/"+(this.pickedAt===n?(c=this.picked)==null?void 0:c.toArray().join(","):"");if(u!==this.markerKey&&(this.marker.clear(),this.markerKey=u,this.dirty=!0,this.renderer.shadowMap.needsUpdate=!0,n>=0)){const f=this.pickedAt===n&&this.picked?this.picked:this.pos(n);this.flag(this.marker,f,"#ffd984")}const h=(s==null?void 0:s.command)??"";if(h){const f=s.parties.find(m=>m.id===h);if(f){const m=this.pos(f.at);if(this.lastMode!==h)this.lastMode||(this.strategy={camera:this.camera.position.clone(),target:this.controls.target.clone()}),this.camera.position.copy(m).add(new $(0,1.5,1)),this.controls.target.copy(m).add(new $(0,.6,-2));else{const g=m.clone().sub(this.commandPosition);this.camera.position.add(g),this.controls.target.add(g)}this.commandPosition.copy(m),this.controls.minDistance=.5}}else this.lastMode&&(this.strategy&&(this.camera.position.copy(this.strategy.camera),this.controls.target.copy(this.strategy.target)),this.strategy=void 0,this.controls.minDistance=this.nearLimit());(h||this.lastMode)&&(this.dirty=!0),this.lastMode=h}focus(e){const t=this.pos(e);this.controls.target.copy(t),this.camera.position.copy(t).add(new $(15,21,22)),this.renderer.shadowMap.needsUpdate=!0,this.sunlight.target.position.copy(t),this.sunlight.position.copy(t).add(new $(-12,21,8)),this.dirty=!0}}const Ty=12,Kl=96,Tu={wood:24,stone:4},wy=4,Ay=28,cs=(i,e)=>Number.isInteger(e)&&e>=0&&nn(e).x<i.size&&nn(e).z<i.size,Go=(i,e)=>{var t;return i.template==="Frost Valley"&&((t=i.tiles[e])==null?void 0:t.ground)==="rock"&&i.tiles[e].elevation>=30*(i.size/384)},Hs=(i,e)=>cs(i,e)&&i.tiles[e].ground!=="river"&&!Go(i,e);function Zl(i,e){const t=i==="Housing"?[7,9]:["Workshop","Barracks","Stable","Granary","Smithy","Boatyard"].includes(i)?[3,3]:[1,1],{x:n,z:s}=nn(e),r=[];for(let o=-(t[1]>>1);o<=t[1]>>1;o++)for(let a=-(t[0]>>1);a<=t[0]>>1;a++)r.push(n+a<0||n+a>=Wn||s+o<0?-1:Pt(n+a,s+o));return r}function ad(i,e){let{x:t,z:n}=nn(i);const s=nn(e),r=Math.abs(s.x-t),o=Math.abs(s.z-n),a=[i];let u=0,h=0;for(;u<r||h<o;)h===o||u<r&&(u+.5)*o<(h+.5)*r?(t+=Math.sign(s.x-t),u++):(n+=Math.sign(s.z-n),h++),a.push(Pt(t,n));return a}function Ry(i){var e,t;return i.end===void 0?Yl[i.kind]:[2*(((e=i.cells)==null?void 0:e.length)??0),3*(((t=i.cells)==null?void 0:t.length)??0)]}function Cy(i,e,t,n,s,r){const o=g=>({cells:[],port:void 0,reason:g});if(!cs(i,n)||s!==void 0&&!cs(i,s))return o("Outside map");if(t!=="Walls"&&t!=="Boatyard"&&Wi(e,n)>Ty)return o("Outside build area");if(t==="Walls"&&(s===void 0||Wi(n,s)>Kl))return o("Choose a shorter wall segment");if(t==="Walls"&&[n,s].some(g=>Wi(e,g)>Kl))return o("Outside wall area");const a=t==="Walls"?ad(n,s):Zl(t,n),u=a[0],h=a[a.length-1],p=a.filter(g=>!(t==="Walls"&&(g===u||g===h)&&(Go(i,g)||r.get(g)==="Walls"||r.get(g)==="Gate")));if(p.some(g=>!cs(i,g)))return o("Outside map");const c=g=>Pr(g).filter(y=>cs(i,y)&&i.tiles[y].ground==="river"&&Pr(y).some(x=>cs(i,x)&&i.tiles[x].ground==="river")),f=t==="Boatyard"?c(n)[0]??a.filter(g=>Hs(i,g)).flatMap(c)[0]:void 0;if(t==="Boatyard"&&(f===void 0||!Hs(i,n)))return o("Requires shoreline");const m=t==="Boatyard"?p.filter(g=>Hs(i,g)):p;return t==="Boatyard"&&p.some(g=>Go(i,g))||!m.length||m.some(g=>!Hs(i,g))?o("Ground is impassable"):m.some(g=>r.has(g))?o("Occupied"):{cells:m,port:f,reason:""}}function Py(i,e,t){const n=new Map([[e,e]]),s=[e],r=a=>!Hs(i,a)||t.has(a);function o(a){let u=a,h=0,p=a;for(;p!==e;){const{x:c,z:f}=nn(p),m=Number(r(Pt(c-1,f)))+Number(r(Pt(c+1,f))),g=Number(r(Pt(c,f-1)))+Number(r(Pt(c,f+1))),y=Math.max(m,g);y>=h&&y>0&&(u=p,h=y),p=n.get(p)}return{cells:[],opening:u}}for(let a=0;a<s.length;a++){const u=s[a];if(Wi(u,e)>=Kl||Pr(u).length<4)return o(u);for(const h of Pr(u)){if(!cs(i,h))return o(u);r(h)||n.has(h)||(n.set(h,u),s.push(h))}}return{cells:s,opening:void 0}}const Iy={Housing:["#a96f51",0],Walls:["#a99f91",1],Granary:["#9a6c45",2],Barracks:["#5e7770",2],Smithy:["#8c614b",3],Workshop:["#986344",3],Boatyard:["#4d7775",4],Stable:["#7f6b52",2],Gate:["#786353",5],Watchtower:["#756a57",6],"Field depot":["#986f48",0]};function Dy(i){const[e,t]=Iy[i],n=document.createElement("canvas");n.width=104,n.height=70;const s=n.getContext("2d"),r=(p,c)=>{s.fillStyle=p,s.beginPath(),s.moveTo(c[0],c[1]);for(let f=2;f<c.length;f+=2)s.lineTo(c[f],c[f+1]);s.closePath(),s.fill()};r("#364737",[52,31,87,47,48,66,15,50]),t===4&&r("#426767",[47,46,78,40,99,54,68,65]);const o=t===1||t===5?21:29,a=t===1||t===5?49:38,u=t===6?31:t===1?13:18,h=49;return r("#8f7759",[o,h-u,o+a,h-u,o+a,h,o,h]),r("#655242",[o+a,h-u,o+a+13,h-u-9,o+a+13,h-9,o+a,h]),r(e,[o-3,h-u+1,o+a+2,h-u+1,o+a+15,h-u-10,o+12,h-u-10,o+12,h-u-19,o+a+4,h-u-19]),t===0&&r("#b07c58",[25,34,42,22,60,37,47,36]),t===3&&r("#776858",[65,30,65,12,71,12,71,28]),t!==1&&r("#39342b",[o+a*.42,h,o+a*.42,h-10,o+a*.63,h-10,o+a*.63,h]),t===5&&r("#302d27",[40,50,40,33,57,33,57,50]),n.toDataURL()}class Ly{constructor(e,t,n,s,r,o){be(this,"ids",[]);be(this,"town");be(this,"townChoices",[]);be(this,"mode");be(this,"building");be(this,"wallStart");be(this,"hoverAt");be(this,"point");be(this,"pending",!1);be(this,"march");be(this,"cargoId");be(this,"snapshot");be(this,"map");be(this,"lastMarkup","");be(this,"images",new Map(yu.map(e=>[e,Dy(e)])));this.panel=e,this.board=t,this.send=n,this.selectTown=s,this.report=r,this.escape=o,e.addEventListener("click",a=>{const u=a.target.closest("[data-map-action]");u&&this.handle(u.dataset.mapAction,u.dataset.value)}),e.addEventListener("change",a=>{if(a.target.id==="march-kind"){const u=this.value("march-kind"),h=e.querySelector("#march-job");h.innerHTML=this.jobs(u)}a.target.id==="march-all"&&(e.querySelector("#march-number").disabled=this.checked("march-all"))})}update(e,t){var s;this.snapshot=e,this.map=t;const n=e==null?void 0:e.realm;if(!n||e!=null&&e.ended||(s=e==null?void 0:e.members.find(r=>r.id===e.you))!=null&&s.out){this.panel.hidden=!0;return}this.panel.hidden=!1,this.ids=this.ids.filter(r=>n.parties.some(o=>o.id===r&&(o.insideTown===void 0||o.leavesTown))||n.civilians.some(o=>"civil:"+o.id===r)),n.towns.some(r=>r.at===this.town)||(this.town=n.town),this.render()}button(e,t,n){return`<button data-map-action="${e}" ${n===void 0?"":`data-value="${this.escape(n)}"`}>${this.escape(t)}</button>`}jobs(e){return'<option value="all">All professions</option>'+(e==="Army"||e==="Vessel"?Qx:sd).map(t=>`<option>${this.escape(t)}</option>`).join("")}render(){var h;const e=(h=this.snapshot)==null?void 0:h.realm;if(!e)return;this.board.placing=["destination","building","found"].includes(this.mode??"");const t=e.towns.find(p=>p.at===this.town);let n="";const s=e.parties.filter(p=>this.ids.includes(p.id)),r=s.length===1&&this.ids.length===1?s[0]:void 0,o=e.parties.find(p=>p.id===this.cargoId)??r,a=e.parties.filter(p=>p.insideTown===(t==null?void 0:t.at)&&p.insideTown!==void 0&&!p.leavesTown&&p.kind!=="Army"),u=(p,c,f,m=999)=>`<label>${c}<input id="${p}" type="number" min="0" max="${m}" value="${f}"></label>`;this.mode==="catalog"||this.mode==="building"?n=`<h3>Construction</h3><div class="build-cards">${yu.map(p=>{const c=p==="Walls"?"Wall":p,f=p==="Walls"?"2 wood · 3 stone / section":`${Yl[p][0]} wood · ${Yl[p][1]} stone`;return`<button class="build-card ${p===this.building?"on":""}" data-map-action="buildkind" data-value="${p}" aria-label="${c}"><img src="${this.images.get(p)}" alt=""><b>${c}</b><small>${f}</small></button>`}).join("")}</div><div id="map-placement" aria-live="polite">Choose a building.</div>`:this.mode==="march"?n=`<h3>March from ${this.escape(t==null?void 0:t.name)}</h3><div class="rts-fields">
        <label>Expedition<select id="march-kind"><option>Army</option><option>Civilians</option><option>Convoy</option><option>Vessel</option><option value="Mobilize">All adults</option></select></label>
        <label>Profession<select id="march-job">${this.jobs("Army")}</select></label>
        ${u("march-number","Adults",1,9999)}${u("march-food","Food",0)}${u("march-water","Water",0)}
        ${u("march-wood","Wood",0)}${u("march-stone","Stone",0)}${u("march-seeds","Seed",0)}
        <label class="rts-check"><input id="march-all" type="checkbox"> All eligible adults</label></div>${this.button("destination","Choose destination")}`:this.mode==="destination"?n="<p>Click the destination on the map.</p>":this.mode==="found"?n=`<h3>Found village</h3><label>Village name<input id="village-name" placeholder="Village name" maxlength="30"></label><p>At least ${wy} adults, ${Tu.wood} wood and ${Tu.stone} stone. Keep ${Ay} spaces from other towns.</p><p>Click the land under your expedition.</p>`:this.mode==="split"&&r?n=`<h3>Split company</h3>${u("split-count","Adults to detach",Math.floor(r.people/2),r.people-1)}${this.button("split-confirm","Detach wing")}`:this.mode==="cargo"&&o?n=`<h3>Transfer cargo</h3><label>Town<select id="cargo-town">${e.towns.map(p=>`<option value="${p.at}" ${p.at===this.town?"selected":""}>${this.escape(p.name)}</option>`).join("")}</select></label><label>Stock<select id="cargo-good">${rd.map(p=>`<option>${p}</option>`).join("")}</select></label>${u("cargo-count","Amount",1)}${this.button("load","Load")}${this.button("unload","Unload")}${this.button("settle","Settle here")}`:this.ids.length?n=`<b>${this.ids.length} ${this.ids.length===1?"formation":"formations"} selected</b>`+(r?`<span>${this.escape(r.name)} · ${r.people} adults</span>`:"")+((r==null?void 0:r.kind)==="Army"&&r.people>1?this.button("split","Split"):"")+((r==null?void 0:r.kind)==="Civilians"&&r.insideTown===void 0?this.button("found","Found village"):"")+(r?this.button("cargo","Cargo"):""):this.townChoices.length>1?n="<b>Choose a town</b>"+e.towns.filter(p=>this.townChoices.includes(p.at)).map(p=>this.button("town",p.name,String(p.at))).join(""):t&&(n=`<strong>${this.escape(t.name)}</strong><span>${t.population} residents · ${t.garrison} garrison · ${Math.floor(t.food)} food · ${Math.floor(t.water)} water</span>`+this.button("march","March")+this.button("build","Build")+a.map(p=>this.button("arrival",p.name+" cargo",p.id)).join("")),this.mode&&(n+=this.button("cancel","Cancel")),n!==this.lastMarkup&&(this.panel.innerHTML=n,this.lastMarkup=n)}value(e){var t;return((t=this.panel.querySelector("#"+e))==null?void 0:t.value)??""}checked(e){var t;return!!((t=this.panel.querySelector("#"+e))!=null&&t.checked)}number(e){return Number(this.value(e))}handle(e,t){const n=["load","unload","settle"].includes(e)?this.cargoId??this.ids[0]:this.ids[0];if(e==="arrival"){this.cargoId=t,this.mode="cargo",this.render();return}if(e==="town"){this.chooseTown(Number(t));return}if(e==="cancel"){this.cancel();return}if(e==="buildkind"){this.building=t,this.wallStart=void 0,this.mode="building",this.render(),this.hover(this.hoverAt,!0);return}if(e==="destination"){const s=this.value("march-kind");this.march={op:"dispatch",kind:s,town:this.town,job:s==="Mobilize"?"all":this.value("march-job"),n:s==="Mobilize"||this.checked("march-all")?"all":this.number("march-number"),food:this.number("march-food"),water:this.number("march-water"),wood:this.number("march-wood"),stone:this.number("march-stone"),seeds:this.number("march-seeds")},this.mode="destination",this.render();return}if(e==="split-confirm"){this.send({op:"split",id:n,n:this.number("split-count")});return}if(e==="load"||e==="unload"){this.send({op:"cargo",id:n,town:this.number("cargo-town"),good:this.value("cargo-good"),amount:(e==="load"?1:-1)*this.number("cargo-count")});return}if(e==="settle"){this.send({op:"settle",id:n,town:this.number("cargo-town")});return}this.mode=e==="build"?"catalog":e,this.render()}chooseTown(e){this.ids=[],this.townChoices=[],this.town=e,this.point=void 0,this.board.select([],e),this.selectTown(e),this.render()}left(e,t,n){var r;if(!((r=this.snapshot)!=null&&r.realm)||this.snapshot.ended||this.snapshot.realm.command)return!1;if(this.pending)return!0;if(this.mode==="destination"&&this.march)return this.point=e,this.board.select([],this.town,e),this.pending=!0,this.send({...this.march,at:e}),!0;if(this.mode==="found")return this.pending=!0,this.send({op:"found",id:this.ids[0],at:e,name:this.value("village-name")}),!0;if(this.mode==="building"&&this.building){const o=this.building;if(o==="Walls"&&this.wallStart===void 0)return this.town!==void 0&&Wi(this.town,e)<=96?(this.wallStart=e,this.hover(e,!0)):this.report("Outside wall area."),!0;const a=this.placement(e);return!a||a.reason?(this.report((a==null?void 0:a.reason)??"Choose a building site."),!0):(this.pending=!0,this.send({op:"place",kind:o,town:this.town,at:this.wallStart??e,end:o==="Walls"?e:void 0}),!0)}if(t)return this.setUnits([t],n),!0;const s=this.snapshot.realm.towns.find(o=>o.region.length?o.region.includes(e):Wi(o.at,e)<=o.radius);return s?(this.chooseTown(s.at),!1):(this.setUnits([],!1),!1)}right(e,t){if(this.mode){this.cancel();return}if(e===void 0||!this.ids.length)return;this.point=e,this.board.select(this.ids,void 0,e);const n=this.ids.filter(s=>{var r,o,a;return((a=(o=(r=this.snapshot)==null?void 0:r.realm)==null?void 0:o.parties.find(u=>u.id===s))==null?void 0:a.insideTown)===void 0});n.length&&this.send({op:"moveGroup",ids:n,at:e,enemy:t})}box(e,t,n){if(e.length){this.setUnits(e,n);return}if(t.length===1){this.chooseTown(t[0]);return}this.ids=[],this.townChoices=t,this.board.select([]),this.render()}setUnits(e,t){this.cancel();const n=new Set(t?this.ids:[]);for(const s of e)t&&n.has(s)?n.delete(s):n.add(s);this.ids=[...n].slice(0,150),this.townChoices=[],this.point=void 0,this.board.select(this.ids,this.ids.length?void 0:this.town),this.render()}occupied(){const e=this.snapshot.realm,t=new Map;for(const n of[...this.map.objectives,...this.map.sites.map(s=>s.at),...e.foreignTowns.map(s=>s.at)])t.set(n,"reserved");for(const n of e.towns){t.set(n.at,"reserved");for(const s of n.crops)t.set(s.at,"reserved")}for(const n of[...e.towns.flatMap(s=>s.works),...e.foreignWorks])for(const s of n.cells??[n.at])t.set(s,n.kind);return t}placement(e){if(!this.building||this.town===void 0)return;const t=this.building,n=this.wallStart??e,s=this.snapshot.realm,r=s.towns.find(c=>c.at===this.town);if(r!=null&&r.works.some(c=>c.kind===t)&&!["Walls","Watchtower","Field depot","Gate"].includes(t))return{cells:Zl(t,e),reason:"This district is already planned."};const o=Cy(this.map,this.town,t,n,this.wallStart===void 0?void 0:e,this.occupied());if(o.reason)return o;const a=new Set([...s.towns.flatMap(c=>c.works),...s.foreignWorks].filter(c=>c.kind==="Walls"&&c.progress===1).flatMap(c=>c.cells??[])),u=new Set(s.foreignWorks.filter(c=>c.kind==="Gate"&&c.progress===1).flatMap(c=>c.cells??[]));return(t==="Walls"||t==="Boatyard"?o.cells:[e]).some(c=>ey(this.map,this.town,c,!1,f=>a.has(f)||u.has(f)||Go(this.map,f)))?o:{...o,reason:"Builders cannot reach this site."}}hover(e,t=!1){if(!t&&this.hoverAt===e||(this.hoverAt=e,this.mode!=="building"||!this.building))return;const n=this.panel.querySelector("#map-placement");if(e===void 0){this.board.showPreview(void 0,void 0);return}if(this.building==="Walls"&&this.wallStart===void 0){this.board.showPreview("Walls",e,[e],Hs(this.map,e)),n&&(n.textContent="Choose the start of the wall.");return}const s=this.placement(e);if(!s)return;let r;const o=this.building,a=o==="Walls"?e:void 0;if(o==="Walls"&&!s.reason&&this.town!==void 0){const c=new Set(this.snapshot.realm.towns.flatMap(f=>f.works.filter(m=>m.progress===1&&["Walls","Gate"].includes(m.kind)).flatMap(m=>m.cells??[])));for(const f of s.cells)c.add(f);r=Py(this.map,this.town,c).opening}const u=s.cells.length?s.cells:o==="Walls"?ad(this.wallStart??e,e).slice(0,96):Zl(o,e).filter(c=>c>=0);this.board.showPreview(o,e,u,!s.reason,r);const[h,p]=Ry({kind:o,end:a,cells:u});n&&(n.textContent=s.reason||(o==="Walls"?`${u.length} sections · ${h} wood · ${p} stone · ${r!==void 0?"Enclosure open":"Enclosure closed"}`:`${h} wood · ${p} stone`))}cancel(){this.board.cancelGesture(),this.mode=void 0,this.cargoId=void 0,this.building=void 0,this.wallStart=void 0,this.pending=!1,this.board.placing=!1,this.board.showPreview(void 0,void 0),this.render()}result(e){this.pending=!1,!e.rejected&&(e.notice&&this.report(e.notice),(e.selectMany||e.select)&&this.setUnits(e.selectMany??[e.select],!1),e.replacements&&(this.ids=[...new Set(this.ids.map(t=>e.replacements[t]??t))],this.board.select(this.ids,void 0,this.point)),e.town!==void 0&&(this.cancel(),this.chooseTown(e.town)),e.placed&&(this.mode="catalog",this.building=void 0,this.wallStart=void 0,this.board.showPreview(void 0,void 0)),this.render())}}const sn=i=>document.querySelector(i),Et=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Vs=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),jt=i=>{var e;return((e=document.getElementById(i))==null?void 0:e.value)??""},bn=i=>Number(jt(i)),St=(i,e,t="")=>`<button data-action="${i}" class="${t}">${Et(e)}</button>`,Mr=(i,e,t,n="text",s="")=>`<label>${e}<input id="${i}" type="${n}" value="${Et(t)}" ${s}></label>`,On=(i,e,t,n="")=>`<label>${e}<select id="${i}">${t.map(s=>{const[r,o]=typeof s=="string"?[s,s]:s;return`<option value="${Et(r)}" ${r===n?"selected":""}>${Et(o)}</option>`}).join("")}</select></label>`,Bs=(i,e,t)=>Mr(i,e,t,"number",'min="0" max="999"'),Ui=(...i)=>'<div class="row">'+i.join("")+"</div>",To=(i,e)=>'<div class="stat">'+Et(i)+"<b>"+Et(e)+"</b></div>",os=i=>i.map(e=>'<div class="entry">'+e+"</div>").join(""),el=new xp.Client(location.origin.replace(/^http/,"ws"));let Vt,Ke,Ni="People",Nn=-1,Tn="",$s=-1,Wt=Cc(76392,td[0]),fn,wu,tl=!1,Ir=!1;function ji(i){sn("#toast").textContent=i,clearTimeout(wu),wu=window.setTimeout(()=>sn("#toast").textContent="",4800)}try{fn=new by(sn("#map")),fn.update(Wt)}catch{ji("3D rendering is unavailable. Enable WebGL in your browser.")}function Do(i){const{x:e,z:t}=nn(i);return String.fromCharCode(65+Math.floor(e/10))+String(e%10)+" · "+(t+1)}function Oy(i){if(Nn=i,Ke&&!Ke.active){const e=Wt.sites.findIndex(t=>t.at===i);e>=0&&($s=e)}Ai()}const qt=fn?new Ly(sn("#rts-command"),fn,Wo,i=>Vt==null?void 0:Vt.send("town",i),ji,Et):void 0;fn&&(fn.onLeft=(i,e,t)=>{qt!=null&&qt.left(i,e,t)||Oy(i)},fn.onRight=(i,e)=>{var n;const t=(n=Ke==null?void 0:Ke.realm)==null?void 0:n.command;t&&i!==void 0?Wo({op:"order",id:t,mission:"Engage",at:i}):qt==null||qt.right(i,e)},fn.onBox=(i,e,t)=>qt==null?void 0:qt.box(i,e,t),fn.onHover=i=>qt==null?void 0:qt.hover(i));window.addEventListener("keydown",i=>{i.key==="Escape"&&!sn("#manual").open&&(qt==null||qt.cancel())});sn("#overview").onclick=()=>fn==null?void 0:fn.overview();sn("#guide").onclick=()=>sn("#manual").showModal();sn("#closeguide").onclick=()=>sn("#manual").close();sn("#home").onclick=()=>{var e;let i=((e=Ke==null?void 0:Ke.realm)==null?void 0:e.town)??Wt.capital;fn==null||fn.focus(i)};function Wo(i){var e;if(!Ir){ji("The room is disconnected.");return}Vt==null||Vt.send("order",{...i,town:i.town??((e=Ke==null?void 0:Ke.realm)==null?void 0:e.town)})}function Au(i){Vt=i,Ir=!0,sessionStorage.setItem("march-token",i.reconnectionToken),i.onMessage("view",e=>{Ke=e,(Wt.seed!==e.opts.seed||Wt.template!==e.opts.template||Wt.size!==e.opts.mapSize)&&(Wt=Cc(e.opts.seed,e.opts.template,e.opts.mapSize)),Ai()}),i.onMessage("notice",ji),i.onMessage("orderResult",e=>qt==null?void 0:qt.result(e)),i.onLeave(()=>{Ir=!1,ji("Connection closed. Rejoin your room to resume."),Ai()}),i.send("sync")}async function Uy(i){if(!tl){tl=!0;try{if(i==="resume"){const e=sessionStorage.getItem("march-token");if(!e)throw Error("No saved seat in this tab.");Au(await el.reconnect(e))}else{const e=jt("lord").trim()||"Settler";Au(i==="create"?await el.create("march",{name:e,mapSize:bn("mapSize"),population:bn("pop"),minutes:bn("minutes"),solo:jt("roomType")==="solo",mode:jt("mode"),template:jt("template"),seed:bn("seed")}):await el.joinById(jt("code").trim(),{name:e}))}}catch(e){ji(e instanceof Error?e.message:"Unable to join the room.")}finally{tl=!1}}}function Ny(){return'<div class="eyebrow">Multiplayer campaign</div><h1>Found a realm.</h1><p>Claim land, sow your first fields and lead a growing realm to war.</p><hr>'+Mr("lord","Your name","","text",'placeholder="Lord or lady" maxlength="22"')+On("roomType","Room type",[["multi","Multiplayer"],["solo","Solo Dev Test"]],"multi")+On("mode","Victory condition",Zx)+On("template","Map",td)+On("mapSize","Map size",ed.map((i,e)=>[String(i),i+" × "+i+" · up to "+[2,4,8][e]+" players"]),"128")+On("minutes","Campaign length",Jx.map(i=>[String(i),i+" min · "+i+" years"]),"80")+Ui(Bs("pop","Starting settlers",24),Mr("seed","Map seed",Wt.seed,"number",'min="0" max="2147483647"'))+St("create","Create room","primary")+"<hr><h3>Join a campaign</h3>"+Mr("code","Room code","","text",'placeholder="Enter room code"')+St("join","Join room")+(sessionStorage.getItem("march-token")?St("resume","Resume seat"):"")}function Fy(i){const e=i.members.find(n=>n.id===i.you),t=$s>=0?$s:e.site;return'<div class="eyebrow">'+(i.opts.solo?"Solo Dev Test":"Campaign lobby")+"</div><h2>Choose your land</h2>"+(i.opts.solo?"<p>Claim a site to start a private sandbox.</p>":'<p>Share this room code with the other lords.</p><div class="code">'+Et(Vt==null?void 0:Vt.roomId)+"</div>"+St("copy","Copy code"))+"<p>"+(i.opts.solo?"Open-ended sandbox":Et(i.opts.mode))+" · "+i.opts.population+" settlers per realm</p><hr>"+Wt.sites.map((n,s)=>{const r=i.members.find(o=>o.site===s);return`<button class="sitebtn ${t===s?"selected":""}" data-site="${s}">${Et(n.name)} · ${Et((r==null?void 0:r.name)??(n.river?"River access":"Upland"))}</button>`}).join("")+St("claim","Claim selected land","primary")+"<h3>Lords in the room</h3>"+os(i.members.map(n=>Et(n.name)+" · "+(n.site<0?"Choosing land":Wt.sites[n.site].name)+(n.connected?"":" · offline")))+(i.host===i.you?St("start","Begin campaign","primary"):"<p>Waiting for the host.</p>")}function By(i){var o,a;const e=i.realm,t=i.members.find(u=>u.id===i.you);if(i.ended)return'<div class="eyebrow">Campaign ended</div><h2>'+Et(i.winner==="Draw"?"A drawn campaign":i.winner+" prevails")+"</h2><p>"+Et(i.opts.mode)+" · "+Vs(i.time)+"</p>"+St("exit","Leave campaign");if(t.out)return'<div class="eyebrow">Defeated</div><h2>Your realm has fallen</h2><p>You can observe the remaining campaign.</p>'+St("exit","Leave room");const n=["People","Land","Forces","Gate","Reports"],s=e.strain>0?'<p class="warn">Rations are running short.</p>':"";let r="";if(Ni==="People"){const u=e.workforce.filter(h=>h.adults>0);r="<h3>Work assignments</h3>"+Ui(On("from","Reassign from",u.map(({job:h,adults:p})=>[h,h+" · "+p])),On("to","Work as",sd,"Forager"))+Ui(Mr("count","Adults",1,"number",'min="1"'),St("assign","Assign"))+os(u.map(({job:h,adults:p,efficiencySum:c,proficient:f})=>{const m=c/p;return Et(h)+" · "+p+" <small> · "+Math.round(m*100)+"% efficiency · "+f+" proficient</small>"}))+"<h3>Households</h3><p>"+e.births+" births · "+e.children+" children · "+e.gifted+" gifted residents</p><p>"+e.homeAdults+" adults inside town · "+(e.residentsAway+e.deployedAway)+" recorded outside. Households grow over 20 years of residence.</p><p>"+e.ageDeaths+" deaths from old age</p><details id='cohorts'><summary>Age cohorts</summary>"+os(e.cohorts.map(h=>"Age "+h.age+" · "+h.civilians+" civilian / "+h.personnel+" troops"+(h.age>=80?" · "+(85-h.age)+" years left":"")))+"</details><details id='register'><summary>Resident register · "+(e.page+1)+" / "+e.pages+"</summary>"+(e.page>0?St("prevPage","Previous"):"")+(e.page+1<e.pages?St("nextPage","Next"):"")+os(e.people.map(h=>Et(h.id.slice(0,5))+" · "+Et(h.trait)+" · "+Et(h.trade)+(h.parents.length?" · Parents "+h.parents.map(p=>p.slice(0,5)).join(" / "):"")))+"</details>"}if(Ni==="Land"&&(r="<h3>Fields</h3><p>Click open ground near home before sowing.</p>"+Ui(On("grain","Seed",["seeds","rye"]),Bs("sowcount","Quantity",4))+St("sow","Sow selected ground")+Ui(Bs("share","Harvest for food (%)",e.harvest),St("harvest","Set split"))+os(e.crops.map(u=>Do(u.at)+" · "+Et(u.kind)+" · "+Math.min(100,Math.floor(u.growth*100))+"% grown"))+"<h3>Construction queue</h3>"+(e.works.some(u=>u.kind==="Workshop"&&u.progress===1)?On("product","Workshop production",["guns","carts"],e.workshop)+St("workshop","Set production"):"")+os(e.works.map(u=>Et(u.kind)+" · "+Math.floor(u.progress*100)+"%"+(u.kind==="Field depot"?" · food "+Math.floor(u.stock.food)+" / water "+Math.floor(u.stock.water):"")))+'<h3>Supplies</h3><div class="stats">'+rd.map(u=>To(u,Math.floor(e.stock[u]))).join("")+"</div>"),Ni==="Forces"){const u=e.parties.filter(c=>c.insideTown===void 0);u.some(c=>c.id===Tn)||(Tn=((o=u[0])==null?void 0:o.id)??"");const h=u.find(c=>c.id===Tn),p=u.filter(c=>c.id!==Tn).map(c=>[c.id,c.name]);r="<h3>Field formations</h3><p>Select a town and use March to dispatch troops or civilians.</p>",h&&(r+=On("unit","Your formations",u.map(c=>[c.id,c.name+" · "+c.people]),Tn)+"<p>"+Et(h.mission)+(h.eta?" · ETA "+Vs(h.eta)+" at current conditions":"")+" · "+Do(h.at)+" · "+Math.floor(h.stock.food)+" food · "+Math.floor(h.stock.water)+" water · "+Math.floor(Math.min(h.stock.food/(.012*h.rations),h.stock.water/(.0156*h.rations))/60)+" min rations</p><p>Age-adjusted strength · "+Math.round(h.ageStrength)+"%</p>"+(h.nearDeath?'<p class="warn">'+h.nearDeath+" members aged 80–84. Replace them within five years.</p>":"")+Ui(Bs("food","Food",1),Bs("water","Water",1),St("load","Load"))+Ui(On("mission","Support order",["Hold","Return","Escort"]),St("order","Issue order"))+On("targetunit","Recipient / escort target",[...p,["depot","Nearby field depot"]])+'<div class="actions">'+St("deliver","Deliver")+(h.kind==="Vessel"?St("land","Land troops"):h.kind==="Army"?St("board","Board vessel"):"")+St("merge","Merge")+St("scout","Scout")+St("dive","Send divers")+St("disband","Stand down")+"</div>"+(e.command?St("release","Return to Strategy","primary"):h.battle?St("command","Take Command","primary"):"")),e.command&&(r+="<p>Right-click terrain to direct your commander and company. Other fronts keep their orders.</p>")}return Ni==="Gate"&&(r="<h3>At the gate</h3><p>"+(e.works.some(u=>u.kind==="Gate"&&u.progress===1)?"Welcome, trade, inspect or decline travellers.":"Build a gate to receive travellers.")+"</p>"+(e.works.some(u=>u.kind==="Gate"&&u.progress===1)?St("gatePolicy",e.gateOpen?"Close gate":"Open gate"):"")+'<p class="minor">Annual natural settler limit: '+e.policy.annualCap+"</p>"+(e.guests.length?e.guests.map(u=>'<div class="entry">Travelling party · '+Et(u.phase)+'<div class="actions">'+(u.phase==="gate"?["Welcome","Trade","Decline"]:[]).concat(u.inspected?[]:["Inspect"]).map(h=>`<button data-guest="${Et(u.id)}" data-choice="${h}">${h}</button>`).join("")+"</div></div>").join(""):"<p>No travellers waiting.</p>")+"<h3>Dispatch a covert party</h3>"+On("enemy","Destination",i.members.filter(u=>u.id!==i.you&&u.gate&&!u.out).map(u=>[u.id,u.name]))+Ui(Bs("agents","Idle adults",2),St("send","Dispatch"))+'<p class="minor">The party leaves your control. A successful mission returns one messenger.</p>'),Ni==="Reports"&&(r="<h3>Field dispatches</h3>"+os(e.reports.map(u=>Vs(u.time)+" · "+Et(u.text)+(u.at!==void 0?" · "+Do(u.at):"")))+"<h3>Victory</h3><p>"+Et(i.opts.mode)+" · Territory score "+e.score+" · Capital held "+Vs(e.held)+"</p>"+St("surrender","Surrender realm")),'<div class="eyebrow">Your settlement</div><h2>'+Et(((a=e.towns.find(u=>u.at===e.town))==null?void 0:a.name)??Wt.sites[e.site].name)+'</h2><div class="stats">'+To("Settlers",e.population)+To("Food",Math.floor(e.stock.food))+To("Water",Math.floor(e.stock.water))+"</div>"+(i.opts.solo?'<div class="actions">'+St("year","Advance 1 year")+St("fiveYears","Advance 5 years")+St("exit","Exit test")+"</div>":"")+s+'<div class="tabs">'+n.map(u=>`<button data-tab="${u}" class="${Ni===u?"on":""}">${u}</button>`).join("")+"</div>"+r}let Jl="",Ru="";function Ai(){var h,p,c,f;const i=sn("#panel"),t=(Ke?Ke.active?Ke.ended?"end":"play":"lobby":"landing")+Ni+Tn+String(Ir)+"/"+((h=Ke==null?void 0:Ke.realm)==null?void 0:h.town),n=t===Jl,s=n?Array.from(i.querySelectorAll("input,select")).map(m=>[m.id,m.value]):[],r=n?[...i.querySelectorAll("details[open]")].map(m=>m.id):[],o=n?(p=document.activeElement)==null?void 0:p.id:"";if(Jl=t,!(n&&i.contains(document.activeElement)&&((c=document.activeElement)==null?void 0:c.matches("input,select")))){const m=!Ir&&Ke?"<h2>Connection lost</h2><p>Your existing orders continue.</p>"+St("resume","Reconnect","primary"):Ke?Ke.active?By(Ke):Fy(Ke):Ny();(m!==Ru||!n)&&(i.innerHTML=m,Ru=m)}for(const[m,g]of s){const y=document.getElementById(m);y&&(!(y instanceof HTMLSelectElement)||[...y.options].some(x=>x.value===g))&&(y.value=g)}if(!Ke)for(const m of["mode","minutes"]){const g=sn("#"+m);g.disabled=jt("roomType")==="solo",g.parentElement.hidden=g.disabled}for(const m of r){const g=sn("#"+m);g&&(g.open=!0)}o&&((f=document.getElementById(o))==null||f.focus({preventScroll:!0})),sn("#status").textContent=Ke!=null&&Ke.active?Pc(Wt,Ke.time).name+" · Year "+(1+Math.floor(Ke.time/id))+" · "+Vs(Ke.time):Ke?"Room "+(Vt==null?void 0:Vt.roomId):"Campaign setup";const u=Nn>=0?Wt.tiles[Nn]:null;if(sn("#atlas").innerHTML='<div class="eyebrow">'+(Ke!=null&&Ke.realm?Et(Ke.realm.weather)+" · Next season "+Et(Ke.realm.forecast):Wt.climateType+" climate")+"</div><h2>"+Et(Wt.template)+" · "+Wt.size+" × "+Wt.size+"</h2>"+(u?"<p>"+Do(Nn)+" · "+Et(u.ground)+" · "+Et(iy(Wt,Nn,(Ke==null?void 0:Ke.time)??0))+"</p>":""),Ke!=null&&Ke.realm&&Nn>=0){const m=Ke.realm.contacts.filter(g=>g.at===Nn);for(const g of m){const y=document.createElement("p");y.textContent=(g.live?"Formation sighted":"Last sighting "+Vs(g.time))+" · "+(g.types.join(", ")||"Branches unknown"),sn("#atlas").append(y)}}fn==null||fn.update(Wt,Ke,Nn),qt==null||qt.update(Ke,Wt)}sn("#panel").addEventListener("change",i=>{const e=i.target;e.id==="unit"&&(Tn=e.value,Jl="",Ai()),!Ke&&e.id==="roomType"&&Ai(),!Ke&&["seed","template","mapSize"].includes(e.id)&&(Wt=Cc(bn("seed"),jt("template"),bn("mapSize")),Ai())});sn("#panel").addEventListener("click",async i=>{var s;const e=i.target.closest("button");if(!e)return;if(e.dataset.tab){Ni=e.dataset.tab,Ai();return}if(e.dataset.site){$s=Number(e.dataset.site),Nn=Wt.sites[$s].at,Ai();return}if(e.dataset.guest){Wo({op:"guest",id:e.dataset.guest,choice:e.dataset.choice});return}const t=e.dataset.action;if((t==="nextPage"||t==="prevPage")&&(Ke!=null&&Ke.realm)){Vt==null||Vt.send("register",Ke.realm.page+(t==="nextPage"?1:-1));return}if(["join","create","resume"].includes(t)){await Uy(t);return}if(t==="copy"){try{await navigator.clipboard.writeText(Vt.roomId),ji("Room code copied.")}catch{ji("Room code: "+(Vt==null?void 0:Vt.roomId))}return}if(t==="exit"){await(Vt==null?void 0:Vt.leave()),sessionStorage.removeItem("march-token"),location.reload();return}if(t==="surrender"&&!confirm("Surrender your realm and leave the contest?"))return;const n={year:{op:"advance",years:1},fiveYears:{op:"advance",years:5},gatePolicy:{op:t,open:!((s=Ke==null?void 0:Ke.realm)!=null&&s.gateOpen)},workshop:{op:t,product:jt("product")},claim:{op:t,site:$s},start:{op:t},assign:{op:t,from:jt("from"),to:jt("to"),n:bn("count")},build:{op:t,kind:jt("building"),at:Nn},sow:{op:t,kind:jt("grain"),at:Nn,n:bn("sowcount")},harvest:{op:t,percent:bn("share")},form:{op:t,kind:jt("kind"),job:jt("branch"),n:bn("size")},order:{op:t,id:Tn,mission:jt("mission"),target:jt("targetunit"),at:Nn},load:{op:t,id:Tn,food:bn("food"),water:bn("water")},land:{op:t,id:Tn,n:bn("size"),at:Nn},board:{op:t,id:Tn,target:jt("targetunit")},split:{op:t,id:Tn,n:bn("size")},merge:{op:t,id:Tn,target:jt("targetunit")},deliver:{op:t,id:Tn,target:jt("targetunit")},surrender:{op:t},send:{op:t,target:jt("enemy"),n:bn("agents")},release:{op:"command",id:""}};Wo(n[t]??{op:t,id:Tn})});Ai();
